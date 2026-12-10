# Lisensi & Atribusi

Repo ini berisi materi dari **lima sumber berbeda dengan lisensi berbeda**.
Baca bagian yang sesuai sebelum memakai ulang atau menyebarkan.

---

## 1. Karya sendiri — MIT (lihat `LICENSE`)

Copyright (c) 2026 Ozolab Indonesia

File `LICENSE` di root **hanya berlaku untuk bagian ini**:

- `skills/cpanel/`
- `skills/kirim-ozolab/`
- `skills/devops/`
- `skills/finance/`
- `skills/seo-analytics/`
- `skills/whatsapp-api/`
- `rules/`, `agents/`, `commands/`, `hooks/`
- `README.md`, `SKILLS.md`, `NOTICE.md`, `.gitignore`, `settings.json`

Bebas dipakai, dimodifikasi, dan disebarkan.

---

## 2. Skill Anthropic — Apache License 2.0

Skill berikut berasal dari [github.com/anthropics/skills](https://github.com/anthropics/skills)
dan skill bawaan Claude Code, dilisensikan **Apache 2.0**:

`canvas-design`, `claude-api`, `clone-website`, `frontend-design`, `mcp-builder`,
`pdf`, `react-pdf`, `skill-creator`, `webapp-testing`, `xlsx`

Pada 10 Des 2026, `canvas-design`, `claude-api`, `frontend-design`, `mcp-builder`, `pdf`,
`skill-creator`, `webapp-testing`, dan `xlsx` diperbarui ke versi
[github.com/anthropics/skills](https://github.com/anthropics/skills) commit `c82f95b`
(4 Des 2026), lengkap dengan `LICENSE.txt`, `scripts/`, dan berkas rujukannya.
`clone-website` dan `react-pdf` tidak ada di repo itu, jadi tidak ikut diperbarui.

Ditambahkan 10 Des 2026, dari [github.com/anthropics/skills](https://github.com/anthropics/skills)
commit `c82f95b` (4 Des 2026):

`algorithmic-art`, `brand-guidelines`, `docx`, `pptx`, `internal-comms`,
`slack-gif-creator`, `theme-factory`, `web-artifacts-builder`

Serta `learn`, dari salinan skill claude.ai (tidak ada di repo publik Anthropic);
berkas `skills/learn/LICENSE.txt` menyatakan Apache 2.0.

Setiap folder skill di atas membawa `LICENSE.txt` sendiri. Catatan atribusi pihak ketiga
dari repo Anthropic (FFmpeg, imageio, font SIL OFL, dll.) disalin ke
`licenses/anthropic-skills-THIRD_PARTY_NOTICES.md`.

Teks lisensi lengkap ada di `skills/skill-creator/LICENSE.txt`.
Hak cipta tetap pada Anthropic PBC. Disertakan di sini untuk kemudahan pemakaian —
untuk versi terbaru, ambil langsung dari repo resminya.

---

## 3. Skill Higgsfield — milik pihak ketiga, BUKAN milik repo ini

Skill berikut adalah dokumentasi produk **Higgsfield AI**, ikut terpasang bersama
konektor Higgsfield di Claude Code:

`higgsfield-brandkit`, `higgsfield-generate`, `higgsfield-marketplace-cards`,
`higgsfield-product-photoshoot`, `higgsfield-soul-id`, `higgsfield-video-explainer`,
`higgsfield-websites`, `higgsfield-youtube-thumbnail`

**Perlu diperhatikan:**

- Hak cipta sepenuhnya milik Higgsfield AI. Tidak ada lisensi yang diberikan
  oleh repo ini atas materi tersebut.
- Skill ini **tidak berfungsi tanpa akun & langganan Higgsfield** yang aktif —
  isinya hanya instruksi pemakaian CLI `higgsfield`.
- Disertakan sebagai arsip pribadi. Jika kamu pemegang hak dan keberatan,
  hubungi pemilik repo dan bagian ini akan dihapus.

Kalau kamu mau memakai skill Higgsfield, ambil dari sumber resminya lewat
konektor Higgsfield, bukan dari repo ini.

---

## 4. Skill Marketing (Corey Haines) — MIT

Sembilan skill berikut diambil dari
[github.com/coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)
(MIT, commit `5b2c000`, 4 Sep 2026), disalin 10 Sep 2026:

`product-marketing`, `programmatic-seo`, `site-architecture`, `schema`,
`seo-audit`, `competitors`, `directory-submissions`, `copywriting`, `cro`

Hak cipta © Corey Haines. MIT — bebas dipakai dan dimodifikasi dengan atribusi.
Teks lisensi lengkap ada di `licenses/marketingskills-MIT.txt`.

**Yang perlu diperhatikan:**

- **Sembilan dari lima puluh, disengaja.** Repo aslinya berisi 50 skill dan
  memasang semuanya berarti 50 nama + deskripsi panjang ikut masuk konteks di
  SETIAP sesi — ongkos yang dibayar terus-menerus, plus 50 peluang salah picu.
  Yang tidak diambil (`pricing`, `paywalls`, `churn-prevention`, `aso`, `sms`,
  `cold-email`, `revops`, `sales-enablement`, `referrals`, dst.) berkerangka SaaS
  Amerika dan tidak menyentuh pekerjaan di sini.

- **`product-marketing` adalah pondasinya.** Delapan skill lain membacanya lebih
  dulu untuk tahu produk, audiens, dan posisinya. Ia menulis
  `.agents/product-marketing.md` di folder proyek — kalau berkas itu salah,
  kedelapannya ikut salah.

- **Repo asalnya punya registri partner berbayar** (`partners.json`: Converly,
  Ploy). Sudah diperiksa: kesembilan skill ini **nol menyebut partner**. Yang
  menautkannya cuma `analytics` dan `attribution`, dan keduanya tidak diambil.

- Diperiksa sebelum dipasang: tidak ada perintah shell yang dijalankan sendiri,
  tidak ada kunci API, tidak ada penulisan di luar folder proyek. Tiga sebutan
  `curl` yang ada semuanya contoh dokumentasi (memeriksa backlink dofollow).

- **Beririsan dengan `seo-analytics`** (karya sendiri, Bahasa Indonesia).
  `seo-audit` dan `schema` menggarap wilayah yang sama dengan kerangka Inggris.
  Kalau keduanya terpicu bersamaan, `seo-analytics` yang menang untuk pekerjaan
  lokal — ia yang tahu konteks Indonesia.

---

## 5. Superpowers (Jesse Vincent) — MIT

Lima belas skill berikut diambil dari
[github.com/obra/superpowers](https://github.com/obra/superpowers)
(MIT, rilis `v7.0.2`, commit `22f0b46`), disalin 10 Des 2026:

`brainstorming`, `diagnosing-superpowers`, `dispatching-parallel-agents`,
`executing-plans`, `finishing-a-development-branch`, `receiving-code-review`,
`requesting-code-review`, `subagent-driven-development`, `systematic-debugging`,
`test-driven-development`, `using-git-worktrees`, `using-superpowers`,
`verification-before-completion`, `writing-plans`, `writing-skills`

Hak cipta © Jesse Vincent. Teks lisensi lengkap ada di `licenses/superpowers-MIT.txt`.

**Yang perlu diperhatikan:**

- **Satu perubahan dari aslinya:** rujukan antar-skill berawalan plugin
  (`superpowers:brainstorming`) diganti nama biasa (`brainstorming`), karena di
  folder `skills/` biasa skill dipanggil tanpa awalan. Selain itu isinya sama
  persis dengan rilis `v7.0.2`.
- **Hook `SessionStart` tidak ikut.** Di plugin aslinya, hook itu menyuntikkan
  `using-superpowers` di awal setiap sesi supaya skill lain terpicu otomatis.
  Tanpa hook, skill tetap bisa dipanggil, tapi pemicunya lebih lemah.
- **Pilih salah satu: salinan ini atau plugin resminya**, jangan dua-duanya —
  nanti setiap skill muncul dua kali. Plugin resmi mendapat update otomatis dan
  membawa hook-nya:

  ```
  /plugin install superpowers@claude-plugins-official
  ```

- **Beririsan dengan isi repo:** `writing-skills` ↔ `skill-creator`,
  `systematic-debugging` ↔ agent `debugger`, `requesting-code-review` ↔ agent
  `code-reviewer`. Lihat tabel "Memilih skill" di `SKILLS.md`.

