from fastapi import APIRouter

from app.common.schema import RestResponse
from app.core.database import DbSession
from app.core.llm_client import LLMClient
from app.llm import llm_config_service

router = APIRouter(prefix="/llm-configs", tags=["LLM Config"])


@router.post("/{llm_key}/test", summary="Post LLM Config Test")
async def post_llm_config_test(
    llm_key: str, llm_client: LLMClient, db: DbSession
) -> RestResponse[bool]:
    await llm_config_service.test_llm_config(
        llm_key=llm_key, llm_client=llm_client, db=db
    )
    return RestResponse.of_success(True)
