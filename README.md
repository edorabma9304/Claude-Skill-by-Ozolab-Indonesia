# Claude Skill by Ozolab Indonesia

Kumpulan konfigurasi [Claude Code](https://claude.com/claude-code) yang dipakai sehari-hari di Ozolab Indonesia:
**57 skill**, 8 aturan proyek, 7 subagent, 5 slash command, dan 2 hook.

- Daftar lengkap skill, kapan dipakai, dan syaratnya: **[SKILLS.md](SKILLS.md)**
- Lisensi & atribusi pihak ketiga: **[NOTICE.md](NOTICE.md)**

## Cara pasang

Untuk satu proyek, salin ke folder `.claude/` di root proyek:

```bash
git clone https://github.com/edorabma9304/Claude-Skill-by-Ozolab-Indonesia.git
mkdir -p /path/ke/proyek/.claude
cp -r Claude-Skill-by-Ozolab-Indonesia/{skills,rules,agents,commands,hooks} /path/ke/proyek/.claude/
```

Untuk semua proyek, salin ke `~/.claude/`.

Cukup satu skill saja? Salin foldernya:

```bash
cp -r Claude-Skill-by-Ozolab-Indonesia/skills/kirim-ozolab ~/.claude/skills/
```

Superpowers sudah terpasang sebagai plugin? Jangan salin skill superpowers dari repo ini, nanti muncul ganda
(lihat [NOTICE.md](NOTICE.md) bagian 5).

Setiap skill yang terpasang menambah nama dan deskripsinya ke konteks di **setiap** sesi. Pasang yang memang dipakai.

## Isi repo

```
skills/     57 skill — satu folder per skill, berisi SKILL.md (+ references/, scripts/, assets/ bila perlu)
rules/      8 aturan proyek, dibaca Claude Code sebagai instruksi
agents/     7 subagent
commands/   5 slash command
hooks/      2 hook shell
settings.json   izin dasar Claude Code (baca berkas, npm, git)
SKILLS.md   katalog skill
NOTICE.md   lisensi per kelompok skill
```

### Skill

| Kelompok | Skill | Lisensi |
|---|---|---|
| Buatan Ozolab (Bahasa Indonesia) | `kirim-ozolab`, `whatsapp-api`, `cpanel`, `devops`, `finance`, `seo-analytics` | MIT |
| Marketing — Corey Haines | `product-marketing`, `copywriting`, `cro`, `competitors`, `directory-submissions`, `programmatic-seo`, `schema`, `seo-audit`, `site-architecture` | MIT |
| Anthropic | `canvas-design`, `claude-api`, `clone-website`, `frontend-design`, `mcp-builder`, `pdf`, `react-pdf`, `skill-creator`, `webapp-testing`, `xlsx`, `docx`, `pptx`, `algorithmic-art`, `brand-guidelines`, `internal-comms`, `learn`, `slack-gif-creator`, `theme-factory`, `web-artifacts-builder` | Apache 2.0 |
| Superpowers — Jesse Vincent | `using-superpowers`, `brainstorming`, `writing-plans`, `executing-plans`, `subagent-driven-development`, `dispatching-parallel-agents`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `using-git-worktrees`, `finishing-a-development-branch`, `writing-skills`, `diagnosing-superpowers` | MIT |
| Higgsfield (butuh langganan Higgsfield) | `higgsfield-generate`, `higgsfield-brandkit`, `higgsfield-product-photoshoot`, `higgsfield-marketplace-cards`, `higgsfield-soul-id`, `higgsfield-video-explainer`, `higgsfield-websites`, `higgsfield-youtube-thumbnail` | Milik Higgsfield AI |

Penjelasan tiap skill ada di [SKILLS.md](SKILLS.md).

### Sorotan: `kirim-ozolab`

Skill untuk gateway WhatsApp **[Kirim by Ozolab](https://kirim.ozolab.id)**. Isinya semua endpoint REST API v1
(`https://api.kirim.ozolab.id/v1`), aturan jendela 24 jam, `Idempotency-Key`, tabel kode galat beserta tindakannya,
dan verifikasi tanda tangan webhook `X-Kirim-Signature`. Dokumentasi interaktif tersedia di
[app.kirim.ozolab.id/docs](https://app.kirim.ozolab.id/docs).

### Rules, agents, commands, hooks

| Folder | Isi |
|---|---|
| `rules/` | `api`, `auth`, `database`, `frontend`, `git`, `performance`, `security`, `testing` |
| `agents/` | `code-reviewer`, `debugger`, `doc-writer`, `performance-optimizer`, `refactorer`, `security-auditor`, `test-writer` |
| `commands/` | `/deploy`, `/fix-issue`, `/pr-review`, `/scaffold`, `/status` |
| `hooks/` | `pre-commit.sh` (blokir `console.log` tertinggal & berkas sensitif seperti `.env`, `*.key`), `lint-on-save.sh` (ESLint/Prettier saat simpan) |

## Catatan

- `settings.local.json` tidak ikut (ada di `.gitignore`) karena berisi preferensi mesin lokal.
- Isi `rules/` opinionated. Sesuaikan dengan proyekmu.
- Skill pihak ketiga disalin pada tanggal tertentu. Untuk versi terbaru, ambil dari sumber resminya (tautan di [NOTICE.md](NOTICE.md)).
