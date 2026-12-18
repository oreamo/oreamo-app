from fastapi import APIRouter

from app.llm import llm_config_router

router = APIRouter()
router.include_router(llm_config_router.router)
