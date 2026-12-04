import secrets
import string

# a-z, A-Z, 0-9: toplam 62 karakter
ALPHABET = string.ascii_letters + string.digits


def generate_code(exists, length: int = 7) -> str:
    """Rastgele kisa kod uretir. exists(code) True donerse yeni kod dener."""
    while True:
        code = "".join(secrets.choice(ALPHABET) for _ in range(length))
        if not exists(code):
            return code