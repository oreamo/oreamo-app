from datetime import datetime
from typing import Any, Self

from cryptography.exceptions import InvalidTag
from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    ModelWrapValidatorHandler,
    SecretStr,
    ValidationError,
    computed_field,
    model_validator,
)
from pydantic.alias_generators import to_camel

from app.common.enums import DataStatus
from app.common.exception import RestException
from app.common.model import LLM, LLMProvider, LLMType
from app.common.translation_key import TranslationKey
from app.common.validation import translate_validation_error
from app.core.cipher import decrypt

PROVIDERS: dict[LLMProvider, dict[str, Any]] = {
    "NVIDIA": {
        "prefix": "nvidia_nim",
        "params": {
            "GENERATION": {"chat_template_kwargs": {"enable_thinking": False}},
            "EMBEDDING": {},
        },
    },
}


class Schema(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        validate_by_name=True,
        validate_by_alias=True,
        from_attributes=True,
    )


class RequestSchema(Schema):
    """Request schema whose first validation error is translated into a failure message/label key."""

    @model_validator(mode="wrap")
    @classmethod
    def translate_failure(
        cls, data: Any, handler: ModelWrapValidatorHandler[Self]
    ) -> Self:
        try:
            return handler(data)
        except ValidationError as exception:
            raise translate_validation_error(
                model=cls, error=exception.errors()[0]
            ) from exception


class DataRecord(Schema):
    data_status: str = Field(
        default=DataStatus.ENABLED.value, description="Data Status"
    )
    created_by: str = Field(
        default="oreamo-system", description="Creator", examples=["oreamo-system"]
    )
    created_at: datetime = Field(
        default_factory=datetime.now,
        description="Created Date Time",
        examples=["2024-01-01T12:00:00"],
    )
    updated_by: str = Field(
        default="oreamo-system", description="Updator", examples=["oreamo-system"]
    )
    updated_at: datetime = Field(
        default_factory=datetime.now,
        description="Updated Date Time",
        examples=["2024-01-02T12:00:00"],
    )

    @computed_field
    @property
    def enabled(self) -> bool:
        return self.data_status == DataStatus.ENABLED


class Pagination(RequestSchema):
    page_num: int | None = Field(default=None, description="Page Number")
    page_size: int | None = Field(default=None, description="Page Size")

    def is_pageable(self) -> bool:
        return (
            self.page_num is not None
            and self.page_num > 0
            and self.page_size is not None
            and self.page_size > 0
        )


class Failure(Schema):
    failure_message_key: str = Field(description="Failure message key")
    failure_label_keys: list[str] = Field(default=[], description="Failure label keys")

    @classmethod
    def of(cls, failure_message_key: str, *failure_label_keys: str) -> Failure:
        return cls(
            failure_message_key=failure_message_key,
            failure_label_keys=list(failure_label_keys),
        )


class RestResponse[T](Schema):
    succeed: bool = Field(description="Succeed or Failure")
    data: T | None = Field(default=None, description="Response data")
    failure: Failure | None = Field(default=None, description="Failure")

    @classmethod
    def of_success(cls, data: T) -> RestResponse[T]:
        return cls(succeed=True, data=data)

    @classmethod
    def of_failure(cls, failure: Failure) -> RestResponse[T]:
        return cls(succeed=False, failure=failure)


class PageResponse[T](Schema):
    page_num: int = Field(description="Page Number")
    page_size: int = Field(description="Page Size")
    pages: int = Field(description="Total Pages")
    total: int = Field(description="Total Count")
    items: list[T] = Field(alias="list", description="Data List")


class LLMConfig(Schema):
    llm_key: str = Field(description="Key of the model")
    llm_type: LLMType = Field(description="Type of the model")
    llm_provider: LLMProvider = Field(description="Provider of the model")
    llm_model: str = Field(description="Model of the provider")
    llm_api_key: SecretStr = Field(description="API key of the provider")

    @classmethod
    def of(cls, *, llm: LLM) -> Self:
        try:
            llm_api_key = decrypt(encrypted=llm.llm_api_key)
        except (InvalidTag, ValueError) as error:
            raise RestException(
                TranslationKey.LLM.Message.LLM_API_KEY_UNREADABLE
            ) from error
        return cls(
            llm_key=llm.llm_key,
            llm_type=llm.llm_type,
            llm_provider=llm.llm_provider,
            llm_model=llm.llm_model,
            llm_api_key=SecretStr(llm_api_key),
        )

    @property
    def litellm_model(self) -> str:
        return f"{PROVIDERS[self.llm_provider]['prefix']}/{self.llm_model}"

    @property
    def extra_body(self) -> dict[str, Any]:
        return {
            **PROVIDERS[self.llm_provider]["params"][self.llm_type],
            "api_key": self.llm_api_key.get_secret_value(),
        }
