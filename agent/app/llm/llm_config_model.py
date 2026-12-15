from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column

from app.common.model import DataRecordEntity
from app.core.database import Base


class LLMConfigEntity(DataRecordEntity, Base):
    __tablename__ = "tb_llm_config"

    llm_key: Mapped[str] = mapped_column(String(100), primary_key=True)
    llm_type: Mapped[str] = mapped_column(String(50))
    llm_provider: Mapped[str] = mapped_column(String(50))
    llm_model: Mapped[str] = mapped_column(String(200))
    llm_api_key: Mapped[str] = mapped_column(String(1000))
