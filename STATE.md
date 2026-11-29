# STATE (2026-11-28)
- V7 closed in the app repo (`main` a141df7): T42 real sheet formats (R45) and T43 sample history (R46), RED b28d40e then GREEN f2268bb; look-alike columns RED 69ca339 then GREEN a141df7. vitest 185/185, tsc clean, eslint 0 errors (6 warnings), build OK; diff-reviewer PASS. Preview: Mycelium zip 9257 B with 12 notes; /historial shows 4 sample reviews.
- Not verified: 375 px and offline/PWA on the build (preview needs Lovable login in the built-in browser; the cloudflare-module build does not run under node, no local wrangler). Check on the published URL after Publicar.
- V6 closed in the app repo (`main` 8f9d589): T40 Mycelium vault export (R43), RED 83e8925 then GREEN. vitest 175/175, tsc clean, eslint 0 errors (6 warnings), build OK; diff-reviewer PASS. Zip checked with Python zipfile, frontmatter with js-yaml. T41 (R44) live run on the preview: gemini-3.8-flash, 5.7 s, 3 items.
- Pending: Publicar (Miguel) so the published URL gets GEMINI_API_KEY; button not yet clicked on the preview; LinkedIn posts in `docs/linkedin-posts.md` for the writer. At closing, after Publicar: make Trysac/bolete-operations-agent public (Miguel approved 2026-11-29).
- V5 closed in the app repo (`main` 6c1549e): T39 guided one-minute demo tour (R42). vitest 167/167, tsc clean, eslint 0 errors (6 warnings), build OK; diff-reviewer PASS; walked on the preview at desktop and 375 px.
- V4 closed in the app repo (`main`, T26-T38 + fix 523a95c). Spec v4 R29-R41, ADR-003.
- Checks: vitest 162/162, tsc clean, eslint 0 errors (6 warnings), build OK. diff-reviewer PASS on 3f81cf8..HEAD; its Medium (late SW registration) fixed in 523a95c.
- Pending: verify V4 on the Lovable preview; deferred manual checks (downloads, alias save, Sheets re-read, mic); real-phone share target (Miguel); hide the Lovable badge (Miguel); publish only with Miguel's go-ahead.
- No live Gemini spend in V4; `eval:record` not run.
