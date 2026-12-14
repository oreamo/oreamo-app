from datetime import datetime
from typing import Literal

from sqlalchemy import TIMESTAMP, String
from sqlalchemy.orm import Mapped, mapped_column

from app.core.database import Base

LLMType = Literal["GENERATION", "EMBEDDING"]

LLMProvider = Literal["NVIDIA"]


class DataRecordMixin:
    data_status: Mapped[str] = mapped_column("DATA_STATUS", String(10))
    created_by: Mapped[str] = mapped_column("CREATED_BY", String(50))
    created_at: Mapped[datetime] = mapped_column("CREATED_AT", TIMESTAMP)
    updated_by: Mapped[str] = mapped_column("UPDATED_BY", String(50))
    updated_at: Mapped[datetime] = mapped_column("UPDATED_AT", TIMESTAMP)


class LLM(Base):
    __tablename__ = "tb_llm"

    llm_key: Mapped[str] = mapped_column(String(100), primary_key=True)
    llm_type: Mapped[LLMType] = mapped_column(String(50))
    llm_provider: Mapped[LLMProvider] = mapped_column(String(50))
    llm_model: Mapped[str] = mapped_column(String(200))
    llm_api_key: Mapped[str] = mapped_column(String(1000))
    data_status: Mapped[str] = mapped_column(String(10))
