from typing import Annotated

from fastapi import Depends
from openai import AsyncOpenAI

from app.core.config import settings

llm_client = AsyncOpenAI(
    base_url=settings.llm_base_url,
    api_key=settings.litellm_master_key,
)


async def get_llm_client() -> AsyncOpenAI:
    return llm_client


LLMClient = Annotated[AsyncOpenAI, Depends(get_llm_client)]
