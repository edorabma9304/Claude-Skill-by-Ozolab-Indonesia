# Kirim REST API v1 — detail endpoint

Alamat dasar: `https://api.kirim.ozolab.id/v1`. Semua permintaan: `Authorization: Bearer kirim_xxxxxxxx`.
Semua `POST` ber-badan memakai `Content-Type: application/json`.

Parameter yang dipakai di banyak endpoint:

- `from` (badan atau query, opsional): `phone_number_id` nomor pengirim dari `GET /me`. Kosong = nomor pertama. Perlu bila workspace punya lebih dari satu nomor.
- `Idempotency-Key` (header, opsional tapi disarankan, maks 100 karakter): permintaan ulang dengan kunci sama mengembalikan pesan yang sama tanpa kirim dua kali.
- `before_id` (query): kursor halaman, isi `id` item terakhir yang diterima. `before` (waktu ISO 8601) masih didukung sebagai kursor lama.
- `limit` (query): 1–100, bawaan 20.

## Objek pesan

Dipakai di jawaban REST dan di `data.message` webhook.

```json
{
  "id": "0f8e3c52-7a1b-4d2e-9c0a-5b6f7e8d9a10",
  "channel": "whatsapp",
  "conversation_id": "c4b1f0e2-8d3a-4f6b-9e21-7a5c3d2b1e90",
  "wamid": "wamid.HBgNNjI4MTIzNDU2Nzg5MBUCABEYEjQ",
  "direction": "outbound",
  "from": "6281110001111",
  "to": "6281234567890",
  "type": "text",
  "text": { "body": "Pesanan #1017 siap diambil." },
  "status": "accepted",
  "error": null,
  "source": "api",
  "timestamp": "2026-11-19T08:15:30.000Z"
}
```

- `channel`: `whatsapp` | `messenger` | `instagram` | `threads`. Kanal non-WhatsApp memakai `mid`, bukan `wamid`.
- `direction`: `inbound` | `outbound`.
- `status` keluar: `accepted` → `sent` → `delivered` → `read`, atau `failed` (dengan `error.code` & `error.message` dari Meta). Pesan masuk: `received`.
- `type` menentukan kunci isi: `text`, `image`, `document`, `audio`, `video`, `template`, `interactive`, `location`.
- `source`: `api` (dikirim lewat API), `meta` (masuk dari Meta), dan sumber lain dari dashboard.

---

## Akun

### GET /me

Uji API key. `phone` = pengirim bawaan, `phones` = semua nomor aktif, `scopes` = cakupan key.

```json
{
  "success": true,
  "data": {
    "workspace_id": "7d1c9e40-2f5b-4a8e-b1c3-6e2f0a9d4b71",
    "phone": { "phone_number_id": "1410894945444938", "display_phone_number": "+62 811-1000-1111" },
    "phones": [{ "phone_number_id": "1410894945444938", "display_phone_number": "+62 811-1000-1111" }],
    "scopes": ["send", "read"]
  },
  "message": ""
}
```

---

## Pesan — POST /messages

Satu endpoint untuk semua jenis kiriman. Parameter: `from` (badan), header `Idempotency-Key`.
Jawaban: objek pesan dengan `status: "accepted"`.

### Teks (jendela 24 jam)

```json
{ "to": "6281234567890", "type": "text", "text": { "body": "Pesanan #1017 siap diambil.", "preview_url": false } }
```

### Media (jendela 24 jam)

`type`: `image` | `document` | `audio` | `video`. Isi `link` (https, bisa diunduh publik) atau `id` media Meta.
Batas Meta: gambar 5 MB (JPEG/PNG), video 16 MB (MP4), audio 16 MB, dokumen 100 MB.

```json
{ "to": "6281234567890", "type": "document", "document": { "link": "https://tokoku.id/nota/1017.pdf", "filename": "nota-1017.pdf", "caption": "Nota pesananmu" } }
```

### Template (kapan saja)

Nama & bahasa harus sama persis dengan template di menu Template, status `APPROVED`.
`components` mengisi `{{1}}`, `{{2}}` … sesuai urutan. Tombol URL bervariabel: `type: "button"`, `sub_type: "url"`, `index` tombolnya.

```json
{
  "to": "6281234567890",
  "type": "template",
  "template": {
    "name": "pesanan_siap",
    "language": "id",
    "components": [{ "type": "body", "parameters": [{ "type": "text", "text": "Budi" }, { "type": "text", "text": "#1017" }] }]
  }
}
```

Template Autentikasi (OTP): kirim kode yang sama dua kali, di parameter body dan di tombol salin kode:

```json
{ "type": "button", "sub_type": "url", "index": "0", "parameters": [{ "type": "text", "text": "<kode>" }] }
```

### Interaktif (jendela 24 jam)

`interactive.type`: `button` (maks 3 tombol balas), `list` (menu bersection), `cta_url` (satu tombol tautan),
atau `flow` (buka WhatsApp Flow yang sudah dipublikasikan; `action.name: "flow"`, `parameters` berisi `flow_id`,
`flow_cta`, `flow_message_version: "3"`, `flow_token`). Struktur `action` mengikuti WhatsApp Cloud API.

```json
{
  "to": "6281234567890",
  "type": "interactive",
  "interactive": {
    "type": "button",
    "body": { "text": "Pesananmu siap. Mau diantar atau diambil?" },
    "footer": { "text": "Toko Kopi" },
    "action": {
      "buttons": [
        { "type": "reply", "reply": { "id": "antar", "title": "Diantar" } },
        { "type": "reply", "reply": { "id": "ambil", "title": "Ambil sendiri" } }
      ]
    }
  }
}
```

Balasan pelanggan masuk ke webhook sebagai pesan `type: "interactive"`. Jawaban Flow: `interactive.type: "nfm_reply"` dengan `response_json`.

### Lokasi (jendela 24 jam)

`latitude` (-90…90) dan `longitude` (-180…180) wajib; `name` & `address` opsional.

```json
{ "to": "6281234567890", "type": "location", "location": { "latitude": -7.4245, "longitude": 109.2302, "name": "Toko Kopi", "address": "Jl. Jend. Sudirman 1, Purwokerto" } }
```

### Balas Messenger / Instagram / Threads

Untuk akun yang disambungkan di Saluran → Media sosial. Isi `channel` dan `conversation_id` (dari `GET /conversations`), bukan `to`. Baru mendukung `type: "text"`. Tidak ada template untuk kanal ini.

```json
{ "channel": "messenger", "conversation_id": "d2a7c1e9-4b3f-4e8a-a6d5-0c9b8e7f6a21", "type": "text", "text": { "body": "Halo kak, masih tersedia." } }
```

- Messenger/Instagram: bebas 24 jam sejak pesan terakhir pelanggan; 24 jam–7 hari dikirim dengan tag Human Agent; lewat 7 hari ditolak `outside_7d_window`.
- Threads: satu percakapan = satu postingan akar; balasan berupa reply publik (maks 500 karakter) ke reply terakhir di utas, tanpa batas waktu.
- Akun yang sudah diputus dijawab `channel_disconnected`.

---

## Pesan — baca & status

### GET /messages/{id}

Status satu pesan. `id` = UUID dari jawaban kirim. Key tanpa cakupan read hanya bisa membaca pesan yang ia kirim sendiri. Lebih hemat pakai webhook `message.status`.

### GET /messages (read)

Pesan terbaru dulu. Query: `to` (nomor pelanggan), `conversation_id` (semua kanal), `limit`, `before_id`, `before`.

### POST /messages/{id}/read (read)

Hanya untuk pesan masuk (`id` dari webhook `message.received`). Centang biru dikirim dari nomor yang menerima pesan itu; hitungan belum dibaca di Inbox dinolkan.

```json
{ "success": true, "data": { "id": "0f8e3c52-…", "read": true }, "message": "" }
```

---

## Percakapan

### GET /conversations (read)

Query: `limit`, `before_id` (id percakapan terakhir), `before`.

Satu percakapan = satu pelanggan di satu nomor (`phone_number_id`); satu pelanggan di Page/akun IG (`channel` messenger | instagram, `customer_id` = PSID/IGSID, `account_id` = Page ID/IG ID); atau satu postingan Threads (`post_id` = postingan akar). `wa_id` hanya terisi untuk WhatsApp.

```json
{
  "id": "c4b1f0e2-8d3a-4f6b-9e21-7a5c3d2b1e90",
  "channel": "whatsapp",
  "wa_id": "6281234567890",
  "phone_number_id": "1410894945444938",
  "name": "Budi",
  "last_message": "Masih buka, kak?",
  "last_message_at": "2026-11-19T08:10:02.000Z",
  "last_inbound_at": "2026-11-19T08:10:02.000Z",
  "unread_count": 1,
  "window_open": true,
  "window_expires_at": "2026-11-20T08:10:02.000Z",
  "human_agent": false
}
```

- `window_open` = saat ini masih bisa dibalas lewat API.
- `window_expires_at`: WhatsApp 24 jam (setelahnya template); Messenger/Instagram 7 hari dengan `human_agent: true` setelah 24 jam pertama; Threads `null` (tanpa batas).

### GET /conversations/{wa_id}/messages (read)

Riwayat satu pelanggan WhatsApp, masuk & keluar. Query: `limit`, `before_id`, `before`. Termasuk riwayat dari aplikasi WhatsApp Business bila nomor tersambung mode coexistence.

---

## Template

### GET /templates

Dibaca langsung dari Meta. Query: `from`, `after` (kursor halaman berikutnya). Buat & kelola template di dashboard (menu Template).

```json
{
  "success": true,
  "data": {
    "data": [{ "id": "1234567890", "name": "pesanan_siap", "language": "id", "status": "APPROVED", "category": "UTILITY",
               "components": [{ "type": "BODY", "text": "Halo {{1}}, pesanan {{2}} siap diambil." }] }],
    "after": null
  },
  "message": ""
}
```

---

## Media

### GET /media/{id} (read)

`id` = ID media Meta dari objek media pesan masuk (mis. `image.id`). Query: `from`. Jawaban berupa **berkas biner** dengan `Content-Type` sesuai media, bukan JSON. Meta menyimpan media pelanggan ±30 hari.

```bash
curl -o foto.jpg "https://api.kirim.ozolab.id/v1/media/1234567890" -H "Authorization: Bearer $KIRIM_API_KEY"
```
