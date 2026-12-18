from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy import URL


class Settings(BaseSettings):
    db_host: str
    db_port: int = 5432
    db_name: str
    db_username: str
    db_password: str
    db_clean_on_error: bool = False

    redis_host: str
    redis_port: int = 6379
    redis_database: int = 0

    oreamo_server_key: str

    llm_base_url: str
    litellm_master_key: str
    llm_api_key_secret: str

    debug: bool = False

    model_config = SettingsConfigDict(env_file=(".env", ".env.local"))

    @property
    def database_url(self) -> URL:
        return URL.create(
            "postgresql+asyncpg",
            username=self.db_username,
            password=self.db_password,
            host=self.db_host,
            port=self.db_port,
            database=self.db_name,
        )


settings = Settings()
