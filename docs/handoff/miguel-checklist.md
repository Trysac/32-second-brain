# Miguel checklist: 32-second-brain

## Estado: CERRADO EN CÓDIGO (2026-12-16)

## Falta (Miguel)
- [ ] Repo PÚBLICO — no se cambió la visibilidad; decidir si debe seguir público (decisión 2026-12-01: se queda público) y revisar la LICENSE añadida (todos los derechos reservados, igual que Aulora) — `gh repo edit Trysac/32-second-brain --visibility private --accept-visibility-change-consequences` solo si se decide lo contrario — la visibilidad es decisión de Miguel
- [ ] Verificar manualmente lo diferido en la app — descargas, guardado de alias, relectura de Sheets, micrófono y share target en teléfono real — ver STATE.md — pruebas con dispositivos y cuentas de Miguel (la app vive en `Trysac/bolete-operations-agent`, fuera de este alcance)
- [ ] Revisión independiente (diff-reviewer) — la lanza el agente padre y guarda `docs/review/independent-review-2026-12-16.md` — un subagente no puede lanzar otros
- [ ] CI Linux — ejecutar `make ci` en Linux — este PC no tiene WSL con Ubuntu
- [ ] trivy — instalar y ejecutar `trivy fs .` — no está instalado en este PC
- [ ] Lista de términos del empleador en el historial — buscar con la lista del `.env` del portafolio (no se lee) — solo Miguel la tiene (aquí solo se comprobó `utp` y emails distintos de Miguel)
