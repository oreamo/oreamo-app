from enum import StrEnum
from typing import Any, Self

from cryptography.exceptions import InvalidTag
from pydantic import Field, SecretStr

from app.common.exception import RestException
from app.common.schema import Schema
from app.common.translation_key import TranslationKey
from app.core.secret_cipher import decrypt
from app.llm.llm_config_model import LLMConfigEntity


class LLMType(StrEnum):
    GENERATION = "GENERATION"
    EMBEDDING = "EMBEDDING"


class LLMProvider(StrEnum):
    NVIDIA = "NVIDIA"


PROVIDERS: dict[LLMProvider, dict[str, Any]] = {
    LLMProvider.NVIDIA: {
        "prefix": "nvidia_nim",
        "params": {
            LLMType.GENERATION: {"chat_template_kwargs": {"enable_thinking": False}},
            LLMType.EMBEDDING: {},
        },
    },
}


class LLMConfig(Schema):
    llm_key: str = Field(description="Key of the model")
    llm_type: LLMType = Field(description="Type of the model")
    llm_provider: LLMProvider = Field(description="Provider of the model")
    llm_model: str = Field(description="Model of the provider")
    llm_api_key: SecretStr = Field(description="API key of the provider")

    @classmethod
    def of(cls, *, llm_config_entity: LLMConfigEntity) -> Self:
        try:
            llm_api_key = decrypt(encrypted=llm_config_entity.llm_api_key)
        except (InvalidTag, ValueError) as error:
            raise RestException(
                TranslationKey.LLM.Message.LLM_API_KEY_UNREADABLE
            ) from error
        return cls(
            llm_key=llm_config_entity.llm_key,
            llm_type=LLMType(llm_config_entity.llm_type),
            llm_provider=LLMProvider(llm_config_entity.llm_provider),
            llm_model=llm_config_entity.llm_model,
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

    def is_embedding(self) -> bool:
        return self.llm_type == LLMType.EMBEDDING
