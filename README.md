# Koleksi Claude Code — Skills, Rules, Agents & Commands

Kumpulan konfigurasi [Claude Code](https://claude.com/claude-code) yang saya pakai
sehari-hari: skill, aturan proyek, subagent, slash command, dan hook.

## Cara Pakai

Salin isi repo ini ke folder `.claude/` di root project kamu:

```bash
git clone https://github.com/<user>/<repo>.git
cp -r <repo>/{skills,rules,agents,commands,hooks} /path/ke/project/.claude/
```

Atau kalau mau dipakai di semua project, salin ke `~/.claude/`.

## Isi

### `skills/` — 32 skill

**Buatan sendiri (Bahasa Indonesia):**

| Skill | Fungsi |
|---|---|
| `cpanel` | Deploy & manajemen shared hosting via cPanel/WHM |
| `devops` | Docker, CI/CD, Nginx, deployment VPS |
| `finance` | HPP, COGS, laba/rugi, cash flow, laporan keuangan |
| `seo-analytics` | Meta tags, Open Graph, GA4, Core Web Vitals |
| `whatsapp-api` | Integrasi WhatsApp Business API, chatbot, notifikasi |

**Dari Anthropic** (Apache 2.0 — lihat [NOTICE.md](NOTICE.md)):
`canvas-design`, `claude-api`, `clone-website`, `frontend-design`, `mcp-builder`,
`pdf`, `react-pdf`, `skill-creator`, `webapp-testing`, `xlsx`

**Marketing dari Corey Haines** (MIT — lihat [NOTICE.md](NOTICE.md)):
`product-marketing` (pondasi, dibaca skill lain lebih dulu), `copywriting`, `cro`,
`competitors`, `directory-submissions`, `programmatic-seo`, `schema`, `seo-audit`,
`site-architecture`

**Dari Higgsfield** (lihat [NOTICE.md](NOTICE.md) — butuh langganan Higgsfield):
`higgsfield-brandkit`, `higgsfield-generate`, `higgsfield-marketplace-cards`,
`higgsfield-product-photoshoot`, `higgsfield-soul-id`, `higgsfield-video-explainer`,
`higgsfield-websites`, `higgsfield-youtube-thumbnail`

### `rules/` — 8 aturan project

`api`, `auth`, `database`, `frontend`, `git`, `performance`, `security`, `testing`

Aturan ini otomatis dibaca Claude Code sebagai instruksi project.

### `agents/` — 7 subagent

`code-reviewer`, `debugger`, `doc-writer`, `refactorer`, `security-auditor`,
`test-writer`, `performance-optimizer`

### `commands/` — 5 slash command

`/deploy`, `/fix-issue`, `/pr-review`, `/scaffold`, `/status`

### `hooks/` — 2 hook

- `pre-commit.sh` — blokir `console.log` tertinggal & file sensitif (`.env`, `*.key`)
- `lint-on-save.sh` — ESLint/Prettier otomatis saat simpan

## Catatan

- `settings.local.json` sengaja tidak ikut (`.gitignore`) karena berisi preferensi mesin lokal.
- Sesuaikan `rules/` dengan kebutuhan project kamu — isinya opinionated.
- Untuk lisensi & atribusi pihak ketiga, baca [NOTICE.md](NOTICE.md).
