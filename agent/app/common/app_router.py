from fastapi import APIRouter

from app.llm import llm_router

router = APIRouter()
router.include_router(llm_router.router)
