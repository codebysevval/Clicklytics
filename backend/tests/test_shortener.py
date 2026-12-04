from app.shortener import ALPHABET, generate_code


def test_code_is_7_characters():
    code = generate_code(exists=lambda c: False)
    assert len(code) == 7


def test_code_uses_only_letters_and_digits():
    code = generate_code(exists=lambda c: False)
    assert all(ch in ALPHABET for ch in code)


def test_alphabet_has_62_characters():
    assert len(ALPHABET) == 62


def test_generates_new_code_if_code_already_exists():
    calls = []

    def exists(code):
        calls.append(code)
        return len(calls) == 1  # ilk kod "dolu", ikincisi bos

    code = generate_code(exists=exists)
    assert len(calls) == 2
    assert code == calls[1]


def test_codes_are_random():
    codes = {generate_code(exists=lambda c: False) for _ in range(100)}
    assert len(codes) == 100