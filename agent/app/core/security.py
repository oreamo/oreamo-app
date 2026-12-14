from base64 import b64decode

from cryptography.hazmat.primitives.ciphers.aead import AESGCM

from app.core.config import settings

IV_LENGTH = 12

cipher = AESGCM(bytes.fromhex(settings.llm_secret_key))


def decrypt(*, encrypted: str) -> str:
    payload = b64decode(encrypted)
    return cipher.decrypt(payload[:IV_LENGTH], payload[IV_LENGTH:], None).decode()
