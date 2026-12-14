from fastapi import APIRouter

from app.common.schema import RestResponse
from app.core.database import DbSession
from app.core.llm import LLMClient
from app.llm import llm_service

router = APIRouter(prefix="/llms", tags=["LLM"])


@router.post("/{llm_key}/test", summary="Post LLM Test")
async def post_llm_test(
    *, llm_key: str, llm: LLMClient, db: DbSession
) -> RestResponse[bool]:
    await llm_service.test_llm(llm_key=llm_key, llm=llm, db=db)
    return RestResponse.of_success(True)
