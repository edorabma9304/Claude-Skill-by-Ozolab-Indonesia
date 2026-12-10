# Katalog Skill

Daftar lengkap skill di repo ini, dalam format yang mudah dibaca manusia maupun AI agent.

**Untuk AI agent:** setiap skill ada di `skills/<nama>/SKILL.md`. Baca frontmatter `description` untuk tahu kapan
skill dipakai, lalu baca seluruh `SKILL.md` sebelum mengerjakan tugasnya. Berkas di `references/`, `scripts/`, dan
`assets/` hanya dibuka bila `SKILL.md` menyuruh. Kolom **Butuh** menyebut syarat di luar repo; tanpa syarat itu skill
tidak bisa dipakai penuh.

Jumlah: **57 skill**. Lisensi tiap kelompok: lihat [NOTICE.md](NOTICE.md).

## Buatan Ozolab Indonesia (MIT, Bahasa Indonesia)

| Skill | Kapan dipakai | Butuh |
|---|---|---|
| [`kirim-ozolab`](skills/kirim-ozolab/SKILL.md) | Kirim/terima WhatsApp lewat gateway Kirim by Ozolab (`api.kirim.ozolab.id`): kirim teks, media, template, interaktif, lokasi; balas Messenger/Instagram/Threads; webhook `X-Kirim-Signature`; tangani kode galat | Akun Kirim, nomor WA Business tersambung, API key `kirim_…` |
| [`whatsapp-api`](skills/whatsapp-api/SKILL.md) | Integrasi WhatsApp umum: link `wa.me`, WhatsApp Cloud API langsung, Fonnte, Wablas, chatbot, notifikasi order/tagihan | Tergantung penyedia |
| [`cpanel`](skills/cpanel/SKILL.md) | Deploy & kelola shared hosting via cPanel/WHM: domain, SSL, email, MySQL, cron, file manager | Akses cPanel |
| [`devops`](skills/devops/SKILL.md) | Docker, docker-compose, CI/CD (GitHub Actions/GitLab CI), Nginx, deploy ke Vercel/Netlify/VPS | — |
| [`finance`](skills/finance/SKILL.md) | Hitung HPP/COGS, laba rugi, margin, cash flow, pajak, break-even, laporan keuangan usaha | — |
| [`seo-analytics`](skills/seo-analytics/SKILL.md) | Meta tags, Open Graph, structured data, GA4, Core Web Vitals, Lighthouse untuk situs Indonesia | — |

## Marketing — Corey Haines (MIT, Bahasa Inggris)

`product-marketing` adalah pondasi: delapan skill lain membaca berkas `.agents/product-marketing.md` yang ia tulis.
Jalankan `product-marketing` dulu di proyek baru.

| Skill | Kapan dipakai | Butuh |
|---|---|---|
| [`product-marketing`](skills/product-marketing/SKILL.md) | Membuat/memperbarui konteks produk: positioning, audiens, ICP | — |
| [`copywriting`](skills/copywriting/SKILL.md) | Menulis atau memperbaiki copy halaman: homepage, landing, pricing, fitur | — |
| [`cro`](skills/cro/SKILL.md) | Menaikkan konversi halaman marketing atau formulir | — |
| [`competitors`](skills/competitors/SKILL.md) | Halaman perbandingan & "alternatif X" untuk SEO dan sales | — |
| [`directory-submissions`](skills/directory-submissions/SKILL.md) | Mendaftarkan produk ke direktori startup/SaaS/AI untuk backlink | — |
| [`programmatic-seo`](skills/programmatic-seo/SKILL.md) | Halaman SEO massal dari template + data (lokasi, kategori, "X vs Y") | — |
| [`schema`](skills/schema/SKILL.md) | Schema markup / JSON-LD / rich snippets | — |
| [`seo-audit`](skills/seo-audit/SKILL.md) | Audit SEO teknis & on-page, diagnosa kenapa tidak ranking | — |
| [`site-architecture`](skills/site-architecture/SKILL.md) | Hierarki halaman, navigasi, struktur URL, internal linking, sitemap | — |

Beririsan dengan `seo-analytics`: untuk situs dan konteks Indonesia, `seo-analytics` didahulukan.

## Anthropic (Apache 2.0)

| Skill | Kapan dipakai | Butuh |
|---|---|---|
| [`canvas-design`](skills/canvas-design/SKILL.md) | Poster, karya visual statis, desain `.png`/`.pdf` | — |
| [`claude-api`](skills/claude-api/SKILL.md) | Membangun aplikasi dengan Claude API / Anthropic SDK / Agent SDK | API key Anthropic |
| [`clone-website`](skills/clone-website/SKILL.md) | Merekonstruksi situs dari URL: aset, CSS, konten per bagian | — |
| [`frontend-design`](skills/frontend-design/SKILL.md) | Antarmuka web berkualitas produksi: komponen, halaman, dashboard | — |
| [`mcp-builder`](skills/mcp-builder/SKILL.md) | Membuat server MCP (Python FastMCP / Node SDK) | — |
| [`pdf`](skills/pdf/SKILL.md) | Baca, gabung, pisah, isi form, watermark, OCR berkas PDF | Python + pustaka PDF |
| [`react-pdf`](skills/react-pdf/SKILL.md) | Membuat PDF (invoice, laporan) dengan `@react-pdf/renderer` | Node.js |
| [`skill-creator`](skills/skill-creator/SKILL.md) | Membuat, menguji, dan memperbaiki skill | Python |
| [`webapp-testing`](skills/webapp-testing/SKILL.md) | Menguji web app lokal dengan Playwright: screenshot, log browser | Playwright |
| [`xlsx`](skills/xlsx/SKILL.md) | Membuat atau mengedit spreadsheet `.xlsx`/`.csv` | Python + openpyxl |
| [`algorithmic-art`](skills/algorithmic-art/SKILL.md) | Seni generatif dengan p5.js: flow field, sistem partikel, seeded randomness | — |
| [`brand-guidelines`](skills/brand-guidelines/SKILL.md) | Menerapkan warna & tipografi resmi **Anthropic** ke artefak (bukan untuk brand lain) | — |
| [`docx`](skills/docx/SKILL.md) | Membuat, membaca, mengedit dokumen Word `.docx`/`.dotx` | Python, LibreOffice (beberapa fitur) |
| [`pptx`](skills/pptx/SKILL.md) | Membuat, membaca, mengedit presentasi `.pptx`/`.potx` | Python / Node.js, LibreOffice (beberapa fitur) |
| [`internal-comms`](skills/internal-comms/SKILL.md) | Komunikasi internal: laporan status, update pimpinan, newsletter, FAQ insiden | — |
| [`learn`](skills/learn/SKILL.md) | User ingin *memahami* cara/kenapa sesuatu bekerja (ajari, jelaskan), bukan menyelesaikan tugas | — |
| [`slack-gif-creator`](skills/slack-gif-creator/SKILL.md) | GIF animasi yang dioptimalkan untuk Slack | Python + Pillow |
| [`theme-factory`](skills/theme-factory/SKILL.md) | Menerapkan salah satu dari 10 tema warna/font ke slide, dokumen, atau halaman HTML | — |
| [`web-artifacts-builder`](skills/web-artifacts-builder/SKILL.md) | Artefak HTML kompleks multi-komponen dengan React, Tailwind, shadcn/ui | Node.js |

## Superpowers — Jesse Vincent (MIT, Bahasa Inggris)

Alur kerja pengembangan perangkat lunak yang disiplin: rancang dulu, rencanakan, TDD, debug sistematis, verifikasi
sebelum klaim selesai. Skill-skill ini saling memanggil dengan nama biasa (mis. `writing-plans` menyuruh memakai
`executing-plans`). `using-superpowers` adalah pintu masuknya. Jangan dipasang bersamaan dengan plugin `superpowers`
resmi (lihat [NOTICE.md](NOTICE.md)).

| Skill | Kapan dipakai | Butuh |
|---|---|---|
| [`using-superpowers`](skills/using-superpowers/SKILL.md) | Awal setiap percakapan: cara menemukan dan memakai skill | — |
| [`brainstorming`](skills/brainstorming/SKILL.md) | Sebelum pekerjaan kreatif apa pun: fitur baru, komponen, perubahan perilaku | Node.js (companion visual, opsional) |
| [`writing-plans`](skills/writing-plans/SKILL.md) | Sudah ada spesifikasi untuk tugas multi-langkah, sebelum menyentuh kode | — |
| [`executing-plans`](skills/executing-plans/SKILL.md) | Menjalankan rencana implementasi sendiri, tanpa subagent | — |
| [`subagent-driven-development`](skills/subagent-driven-development/SKILL.md) | Menjalankan rencana dengan tugas-tugas independen lewat subagent | Tool subagent |
| [`dispatching-parallel-agents`](skills/dispatching-parallel-agents/SKILL.md) | Ada 2+ tugas independen yang bisa dikerjakan paralel | Tool subagent |
| [`test-driven-development`](skills/test-driven-development/SKILL.md) | Mengimplementasi fitur atau bugfix, sebelum menulis kode implementasi | — |
| [`systematic-debugging`](skills/systematic-debugging/SKILL.md) | Ada bug, tes gagal, atau perilaku aneh, sebelum mengusulkan perbaikan | — |
| [`verification-before-completion`](skills/verification-before-completion/SKILL.md) | Sebelum mengklaim selesai/lulus, commit, atau membuat PR | — |
| [`requesting-code-review`](skills/requesting-code-review/SKILL.md) | Selesai mengerjakan tugas/fitur besar, sebelum merge | — |
| [`receiving-code-review`](skills/receiving-code-review/SKILL.md) | Menerima masukan review, sebelum menerapkan saran | — |
| [`using-git-worktrees`](skills/using-git-worktrees/SKILL.md) | Pekerjaan fitur yang perlu terisolasi dari workspace saat ini | git |
| [`finishing-a-development-branch`](skills/finishing-a-development-branch/SKILL.md) | Implementasi selesai dan tes lulus, perlu memutuskan cara integrasi | git |
| [`writing-skills`](skills/writing-skills/SKILL.md) | Membuat atau mengedit skill dengan pendekatan TDD | — |
| [`diagnosing-superpowers`](skills/diagnosing-superpowers/SKILL.md) | Sesi superpowers berjalan buruk dan user ingin tahu sebabnya | — |

## Higgsfield (milik Higgsfield AI, bukan lisensi repo ini)

Semua skill di bawah butuh **akun & langganan Higgsfield** serta CLI `higgsfield`.

| Skill | Kapan dipakai |
|---|---|
| [`higgsfield-generate`](skills/higgsfield-generate/SKILL.md) | Generate gambar, video, audio, 3D |
| [`higgsfield-brandkit`](skills/higgsfield-brandkit/SKILL.md) | Sistem brand lengkap: palet, logo, tipografi, mockup, brandbook |
| [`higgsfield-product-photoshoot`](skills/higgsfield-product-photoshoot/SKILL.md) | Foto produk studio/lifestyle |
| [`higgsfield-marketplace-cards`](skills/higgsfield-marketplace-cards/SKILL.md) | Gambar listing marketplace & konten A+ |
| [`higgsfield-soul-id`](skills/higgsfield-soul-id/SKILL.md) | Melatih model wajah (Soul Character) |
| [`higgsfield-video-explainer`](skills/higgsfield-video-explainer/SKILL.md) | Video explainer bernarasi dari blok 10 detik |
| [`higgsfield-websites`](skills/higgsfield-websites/SKILL.md) | Membangun & deploy situs, app, game via `higgsfield website` |
| [`higgsfield-youtube-thumbnail`](skills/higgsfield-youtube-thumbnail/SKILL.md) | Thumbnail YouTube & cover video vertikal |

## Memilih skill bila tumpang tindih

| Tugas | Pakai |
|---|---|
| WhatsApp lewat Kirim by Ozolab | `kirim-ozolab` |
| WhatsApp lewat penyedia lain / Cloud API langsung | `whatsapp-api` |
| SEO situs Indonesia | `seo-analytics`, lalu `seo-audit`/`schema` untuk detail |
| PDF dari kode React | `react-pdf`; olah berkas PDF yang sudah ada: `pdf` |
| Desain halaman web | `frontend-design`; visual statis: `canvas-design`; seni generatif: `algorithmic-art` |
| Artefak HTML | Satu halaman: `frontend-design`; multi-komponen React + shadcn: `web-artifacts-builder`; beri tema: `theme-factory` |
| Membuat skill baru | `skill-creator` (eval & benchmark) atau `writing-skills` (uji tekanan ala TDD) |
| Debugging | `systematic-debugging` di sesi utama; agent `debugger` untuk didelegasikan |
| Review kode | `requesting-code-review` / `receiving-code-review`; agent `code-reviewer` untuk didelegasikan |
