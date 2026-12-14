from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.common.enums import DataStatus
from app.common.exception import RestException
from app.common.model import LLM
from app.common.schema import LLMConfig
from app.common.translation_key import TranslationKey


async def get_llm_config(*, llm_key: str, db: AsyncSession) -> LLMConfig:
    llm = await db.scalar(
        select(LLM).where(
            LLM.llm_key == llm_key,
            LLM.data_status == DataStatus.ENABLED.value,
        )
    )
    if llm is None:
        raise RestException(
            TranslationKey.Common.Message.NOT_FOUND_FAILURE,
            TranslationKey.LLM.Label.LLM_MODEL,
        )
    return LLMConfig.of(llm=llm)
