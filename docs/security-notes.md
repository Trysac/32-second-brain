# Security notes — 2026-12-16 closure

| Scanner | Result |
|---|---|
| gitleaks (full history, 104 commits) | no leaks |
| osv-scanner `package-lock.json` | 16 findings before (3 critical, 2 high) in vitest 2.1.9, tinypool, vite 5.4.21 and zod 3.25.76. Fixed by moving to vitest 4.1.12, vite 6.4.6 and zod 4.6.6; now "No issues found", `npm audit` 0 vulnerabilities |
| semgrep (p/typescript, p/security-audit, p/react) | no findings |
| trivy | not run: not installed on this PC (Miguel's item) |

Verification after the upgrade: `npm run verify` (typecheck, 40 engine tests, 20 app tests, build) passes.

Employer-term scan: the only word-level hit for `utp` is a third-party thesis cited in `docs/research/01-ops-pain-extraction.md` (a public source, not an employer link). All 104 commits are authored by Miguel (`jmgomezsac@gmail.com`). The full employer list is unavailable to this session.
