---
name: kirim-ozolab
description: Use when kode atau user perlu mengirim/menerima pesan WhatsApp lewat gateway Kirim by Ozolab (kirim.ozolab.id, api.kirim.ozolab.id, app.kirim.ozolab.id), memakai API key berawalan `kirim_`, memasang webhook `X-Kirim-Signature`, membalas DM Messenger/Instagram/Threads lewat Kirim, atau menangani galat seperti `outside_24h_window`, `template_error`, `invalid_api_key`, `meta_unavailable`.
---

# Kirim by Ozolab — WhatsApp Gateway REST API v1

Kirim adalah gateway WhatsApp Business resmi (Cloud API Meta) buatan Ozolab Indonesia.
Sistem pelanggan (toko online, POS, CRM) mengirim dan menerima pesan WhatsApp lewat
REST API ini. Badan permintaan mengikuti format **WhatsApp Cloud API**, jadi kode Cloud API
yang sudah ada mudah dipindahkan.

| | |
|---|---|
| Alamat dasar | `https://api.kirim.ozolab.id/v1` |
| Dashboard | `https://app.kirim.ozolab.id` (dokumentasi interaktif di `/docs`, ada Playground & Postman Collection) |
| Situs | `https://kirim.ozolab.id` |
| Auth | `Authorization: Bearer kirim_xxxxxxxx` |
| Kontak | hello@ozolab.id |

Detail lengkap tiap endpoint (parameter, badan, contoh jawaban): [references/endpoints.md](references/endpoints.md).

## Persiapan (dilakukan user di dashboard)

1. Sambungkan nomor WhatsApp Business: menu **Saluran → WhatsApp**.
2. Buat API key: **Developer → API**. Key tampil sekali saja.
3. Uji key dengan `GET /me`, lalu kirim pesan pertama dengan `POST /messages`.
4. Pasang webhook: **Developer → Webhook**. Rahasia webhook tampil sekali saja.

## Aturan wajib saat menulis integrasi

- **API key hanya di server.** Baca dari variabel lingkungan (`KIRIM_API_KEY`). Jangan taruh di kode browser, aplikasi HP, atau repo.
- **Jendela 24 jam WhatsApp.** Teks, media, interaktif, dan lokasi hanya bisa dikirim dalam 24 jam sejak pesan terakhir pelanggan. Di luar itu kirim **template** yang berstatus `APPROVED`. Cek dengan `GET /conversations` (`window_open`, `window_expires_at`).
- **Selalu kirim `Idempotency-Key`** (maks 100 karakter, mis. nomor pesanan) di `POST /messages`. Retry dengan kunci sama tidak mengirim dobel. Kunci sama selalu mengembalikan pesan pertama, termasuk yang `failed`; untuk mencoba ulang pesan yang ditolak Meta, pakai kunci baru.
- **Nomor tujuan** format internasional tanpa `+`, spasi, atau tanda hubung: `6281234567890`.
- **Pilih nomor pengirim** dengan `from` = `phone_number_id` dari `GET /me` bila workspace punya lebih dari satu nomor. Kosong = nomor pertama.
- **Status pesan lewat webhook `message.status`**, bukan polling `GET /messages/{id}` berulang.

## Endpoint ringkas

| Metode | Jalur | Fungsi | Cakupan |
|---|---|---|---|
| GET | `/me` | Uji key, daftar nomor (`phones`), `scopes` | send |
| POST | `/messages` | Kirim `text`, `image`/`document`/`audio`/`video`, `template`, `interactive`, `location`; atau balas Messenger/Instagram/Threads (`channel` + `conversation_id`) | send |
| GET | `/messages/{id}` | Status: `accepted` → `sent` → `delivered` → `read`, atau `failed` | send (pesan sendiri) / read |
| GET | `/messages` | Daftar pesan; saring `to`, `conversation_id`; `limit` 1–100; kursor `before_id` | read |
| POST | `/messages/{id}/read` | Tandai pesan masuk dibaca (centang biru) | read |
| GET | `/conversations` | Percakapan semua kanal + status jendela + `unread_count` | read |
| GET | `/conversations/{wa_id}/messages` | Riwayat satu pelanggan WhatsApp | read |
| GET | `/templates` | Template dari Meta + status; kursor `after` | send |
| GET | `/media/{id}` | Unduh media pesan masuk (biner, bukan JSON; Meta simpan ±30 hari) | read |

Cakupan key: **send** (kirim + cek status pesan yang dikirim key itu) atau **send + read** (juga baca semua pesan, percakapan, media).

## Contoh: kirim template (Node.js)

```js
// Template bisa dikirim kapan saja, termasuk di luar jendela 24 jam.
const res = await fetch('https://api.kirim.ozolab.id/v1/messages', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${process.env.KIRIM_API_KEY}`,
    'Content-Type': 'application/json',
    'Idempotency-Key': `pesanan-1017-siap`, // retry aman, tidak dobel
  },
  body: JSON.stringify({
    to: '6281234567890',
    type: 'template',
    template: {
      name: 'pesanan_siap', // harus sama persis dengan template di menu Template
      language: 'id',
      components: [{ type: 'body', parameters: [{ type: 'text', text: 'Budi' }, { type: 'text', text: '#1017' }] }],
    },
  }),
})
const { success, data, message, error } = await res.json()
if (!success) {
  // error.code stabil untuk program; message aman ditampilkan ke pengguna.
  if (error.code === 'rate_limited') await tunggu(Number(res.headers.get('Retry-After')) * 1000)
  throw new Error(`${error.code}: ${message}`)
}
console.log(data.id, data.status) // simpan data.id untuk mencocokkan webhook message.status
```

Teks bebas cukup: `{ "to": "628…", "type": "text", "text": { "body": "…" } }` (hanya dalam jendela 24 jam).

## Format jawaban

Semua jawaban JSON memakai amplop yang sama:

```json
{ "success": true,  "data": { "id": "0f8e3c52-…", "status": "accepted" }, "message": "" }
{ "success": false, "data": null, "message": "Di luar jendela 24 jam …", "error": { "code": "outside_24h_window" } }
```

Periksa kode HTTP dulu, lalu `error.code`.

## Kode galat

| `error.code` | HTTP | Arti & tindakan |
|---|---|---|
| `validation_error` | 400 | Badan/parameter salah; `message` menyebut kolomnya |
| `invalid_api_key` | 401 | Key salah, dicabut, atau header Authorization tidak ada |
| `subscription_expired` | 402 | Paket habis lewat tenggang 3 hari; perpanjang di menu Langganan (terima pesan tetap jalan) |
| `forbidden` | 403 | Key tidak punya cakupan (mis. key send memanggil endpoint read) |
| `workspace_suspended` | 403 | Workspace ditangguhkan; hubungi hello@ozolab.id |
| `feature_coming_soon` | 403 | Kanal media sosial belum dibuka untuk workspace ini |
| `not_found` | 404 | Pesan/percakapan/media tidak ada |
| `no_active_number` | 409 | Belum ada nomor WhatsApp tersambung |
| `conflict` | 409 | Permintaan lain dengan `Idempotency-Key` sama sedang diproses |
| `channel_disconnected` | 409 | Page/IG/Threads diputus; sambungkan ulang di dashboard |
| `channel_quota_exceeded` | 409 | Slot akun media sosial habis |
| `meta_auth_expired` | 409 | Izin Meta dicabut/kedaluwarsa; sambungkan ulang di Saluran → WhatsApp. **Retry tidak akan berhasil** |
| `payload_too_large` | 413 | Badan terlalu besar |
| `outside_24h_window` | 422 | Di luar jendela 24 jam; kirim template |
| `outside_7d_window` | 422 | Messenger/Instagram lewat 7 hari; bisnis tidak boleh kirim duluan |
| `template_error` | 422 | Template tidak ada, belum disetujui, atau jumlah parameter tidak cocok |
| `recipient_error` | 422 | Nomor tujuan tidak terdaftar WhatsApp / tidak bisa menerima |
| `payment_required` | 422 | Metode pembayaran akun WhatsApp Business di Meta belum siap |
| `meta_rejected` | 422 | Meta menolak (kualitas nomor, kebijakan, izin); detail di `message` |
| `rate_limited` | 429 | Lewat batas; tunggu header `Retry-After` (detik) |
| `server_error` | 500 | Gangguan server Kirim; ulangi nanti |
| `meta_unavailable` | 502 | Meta tak terjangkau. Pesan **mungkin sudah terkirim**: cek status/webhook, atau ulangi dengan `Idempotency-Key` yang sama |
| `not_configured` | 503 | Fitur WhatsApp/media sosial di server sedang nonaktif |

Yang layak di-retry otomatis: `rate_limited`, `server_error`, `meta_unavailable` (dengan `Idempotency-Key` sama), `conflict`. Galat 4xx lainnya butuh perbaikan data atau tindakan user.

## Batas

- 120 permintaan/menit per API key, 600/menit per workspace.
- Media lewat `link` https publik atau `id` media Meta. Batas Meta: gambar 5 MB (JPEG/PNG), video 16 MB (MP4), audio 16 MB, dokumen 100 MB.

## Webhook

Kejadian: `message.received` (pesan masuk), `message.status` (sent/delivered/read/failed), `test` (tombol "Kirim uji").

Muatan `POST` JSON:

```json
{
  "id": "b7a1d0f4-…",
  "event": "message.received",
  "created_at": "2026-11-19T08:10:03.120Z",
  "workspace_id": "7d1c9e40-…",
  "data": { "message": { "id": "…", "channel": "whatsapp", "direction": "inbound", "from": "6281234567890", "type": "text", "text": { "body": "Masih buka, kak?" }, "status": "received", "timestamp": "…" } }
}
```

`data.message` sama persis dengan objek pesan di REST API, untuk kedua event. Untuk Messenger/Instagram/Threads ID pesan ada di `mid` (bukan `wamid`).

Header: `X-Kirim-Timestamp` (detik Unix), `X-Kirim-Signature` (`sha256=<hex>`), `X-Kirim-Event`, `X-Kirim-Delivery` (sama di setiap percobaan ulang), `User-Agent: Kirim-Webhook/1.0`.

**Verifikasi tanda tangan wajib** sebelum memproses:

```python
import hashlib, hmac, os, time
from flask import Flask, request, abort

app = Flask(__name__)

@app.post("/webhook/kirim")
def webhook_kirim():
    mentah = request.get_data()  # badan MENTAH, sebelum di-parse
    stempel = request.headers.get("X-Kirim-Timestamp", "")
    if not stempel.isdigit() or abs(time.time() - int(stempel)) > 300:
        abort(401)  # tolak kiriman lama yang diputar ulang (> 5 menit)
    harapan = "sha256=" + hmac.new(
        os.environ["KIRIM_WEBHOOK_SECRET"].encode(), stempel.encode() + b"." + mentah, hashlib.sha256
    ).hexdigest()
    if not hmac.compare_digest(request.headers.get("X-Kirim-Signature", ""), harapan):
        abort(401)
    kejadian = request.get_json()
    # Buang duplikat dengan X-Kirim-Delivery; proses berat di antrean sendiri.
    return "", 200
```

Di Express pakai `express.raw({ type: 'application/json' })` dan `crypto.timingSafeEqual`; HMAC dihitung dari `` `${stempel}.${badanMentah}` ``.

Pengiriman ulang: sukses bila server menjawab `2xx` **dalam 10 detik** (`3xx` tidak diikuti). Gagal → ulang maks 6 kali: 1 menit, 5 menit, 30 menit, 2 jam, 6 jam, 24 jam. Urutan tidak dijamin: bandingkan `timestamp`, buang duplikat via `X-Kirim-Delivery`.

## Kesalahan umum

| Gejala | Penyebab | Perbaikan |
|---|---|---|
| `outside_24h_window` saat kirim teks | Pelanggan belum chat dalam 24 jam | Kirim template, tunggu balasan |
| `template_error` | Nama/bahasa beda, belum `APPROVED`, jumlah `{{n}}` tidak cocok | Cek `GET /templates`, samakan persis |
| Signature webhook selalu tidak cocok | HMAC dihitung dari JSON hasil parse, bukan badan mentah; lupa prefix `<timestamp>.` | Pakai badan mentah, format `"<ts>.<body>"`, bandingkan dengan `sha256=` |
| Pesan dobel saat retry | Tidak ada `Idempotency-Key` | Tambah header dengan ID unik dari sistemmu |
| `forbidden` di `GET /conversations` | Key hanya cakupan send | Buat key send + read |
| Kirim ke `+62 812-…` gagal validasi | Format nomor | `6281234567890` |
| OTP template gagal | Kode hanya di body | Kirim kode di body **dan** tombol salin kode (`button`, `sub_type: url`, `index: "0"`) |
