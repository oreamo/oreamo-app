from base64 import b64decode

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

from app.core.config import settings

IV_LENGTH = 12

secret_cipher = AESGCM(bytes.fromhex(settings.llm_api_key_secret))


def decrypt(*, encrypted: str) -> str:
    payload = b64decode(encrypted)
    return secret_cipher.decrypt(
        payload[:IV_LENGTH], payload[IV_LENGTH:], None
    ).decode()
