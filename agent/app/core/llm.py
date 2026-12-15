from typing import Annotated

from fastapi import Depends
from openai import AsyncOpenAI

from app.core.config import settings

llm = AsyncOpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.litellm_master_key,
)


async def get_llm() -> AsyncOpenAI:
    return llm


LLMClient = Annotated[AsyncOpenAI, Depends(get_llm)]
