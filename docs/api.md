# API Sözleşmesi (v0.1)

Backend (Elif) ve frontend (Şevval) bu dosyaya göre paralel çalışır.
Bir alanı değiştirmek gerekirse önce bu dosyayı PR ile güncelleyin, sonra kodu.

- Temel adres (yerel): `http://localhost:8000`
- Giriş gerektiren isteklerde başlık: `Authorization: Bearer <token>`
- Hata cevapları: `{"detail": "Açıklama"}`

---

## Kimlik doğrulama

### POST /api/auth/register
İstek:
```json
{ "email": "ornek@mail.com", "password": "en-az-8-karakter" }
```
Cevap `201`:
```json
{ "id": 1, "email": "ornek@mail.com" }
```
Hata `409`: e-posta zaten kayıtlı.

### POST /api/auth/login
İstek:
```json
{ "email": "ornek@mail.com", "password": "en-az-8-karakter" }
```
Cevap `200`:
```json
{ "access_token": "eyJhbGciOi...", "token_type": "bearer" }
```
Hata `401`: e-posta veya şifre yanlış.

---

## Linkler (giriş gerekli)

### POST /api/links
İstek (`custom_code` isteğe bağlı, Sprint 2):
```json
{ "url": "https://cok-uzun-bir-adres.com/sayfa?x=1", "custom_code": null }
```
Cevap `201`:
```json
{
  "id": 12,
  "short_code": "a7Kx2Qp",
  "short_url": "http://localhost:8000/a7Kx2Qp",
  "original_url": "https://cok-uzun-bir-adres.com/sayfa?x=1",
  "click_count": 0,
  "created_at": "2026-12-04T13:30:00"
}
```
Hata `422`: geçersiz URL. Hata `409`: özel kod dolu.

### GET /api/links
Cevap `200`: yukarıdaki link nesnelerinden oluşan liste, en yeni önce.
```json
[ { "id": 12, "short_code": "a7Kx2Qp", "short_url": "...", "original_url": "...", "click_count": 5, "created_at": "..." } ]
```

### DELETE /api/links/{id}
Cevap `204` (gövde yok). Hata `404`: link yok. Hata `403`: başkasının linki.

---

## Yönlendirme (giriş gerekmez)

### GET /{short_code}
Cevap `302`, `Location: <original_url>` başlığıyla. Hata `404`: kod yok.
Tıklama arka planda kaydedilir.

---

## İstatistikler (giriş gerekli, Sprint 2)

### GET /api/links/{id}/stats?days=7
`days`: 7 veya 30.
```json
{
  "link_id": 12,
  "total_clicks": 42,
  "daily": [ { "date": "2026-12-01", "clicks": 5 }, { "date": "2026-12-02", "clicks": 9 } ],
  "devices": { "mobile": 25, "desktop": 15, "tablet": 2 },
  "browsers": { "Chrome": 30, "Safari": 8, "Firefox": 4 },
  "referrers": { "instagram.com": 20, "direct": 22 }
}
```
`daily` listesinde tıklama olmayan günler de `clicks: 0` ile yer alır.

### GET /api/stats/top
En çok tıklanan 5 link:
```json
[ { "id": 12, "short_code": "a7Kx2Qp", "original_url": "...", "click_count": 42 } ]
```

---

## Sistem

### GET /health
```json
{ "status": "ok" }
```
