from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    app_name: str = "inicio-do-sonho-api"
    app_env: str = "development"
    api_v1_prefix: str = "/api/v1"


settings = Settings()
