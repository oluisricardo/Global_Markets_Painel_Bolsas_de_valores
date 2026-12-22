# Project memory

## Product intent & audience

- Global markets dashboard (Vite + React): real-time overview of all world stock exchanges' opening/closing/operating hours, plus a financial volume indicator tab per asset (stocks, commodities, forex, indices, crypto).
- Features: filters (status, country, asset type), search, expandable details, favorites (per exchange and asset) with a dedicated favorites tab and per-list "favorites only" filter.
- Audience: traders/investors tracking global markets; PT-BR UI copy.

## Brand personality & voice

- Professional financial product; PT-BR language; concise, data-dense labels with live-updating status language ("aberto", "fechado", "pré-mercado", "pós-mercado", "feriado", "fim de semana").

## Visual design & UX direction

- Multi-tab layout: "Bolsas do Mundo", "Volume por Ativo", "Favoritos", with a live clock.
- Exchange cards: local time, real-time status badge, countdown to open/close, expandable details, official holiday info.
- Volume tab: sortable table (by volume, change, name) with dollar daily volume and visual bar; asset classes: stocks, commodities, forex, indices, crypto.
- Favorites via star icon on both exchanges and assets.
- Live updates: prices/changes refresh every ~2s; a live header clock.

## Decisions, constraints & rationale

- Exchange schedules use real official data (incl. lunch breaks for Tokyo/Shanghai, Sun–Thu week for Saudi Arabia, pre/post-market for NYSE/Nasdaq, B3 10:00–17:55, etc.) — correctness of hours/timezones/holidays is a hard requirement.
- Prices and volumes are simulated/indicative real-time demo data (no live market API wired); schedules/holidays are authoritative.
- Favorites persisted in Supabase (DB-backed, per-device sync). Keep auth/storage references; no credentials in code or memory.
- Uses `lucide-react` icons, Tailwind, `@/` path alias.

## Open questions & assumptions

- Live market data provider not yet integrated — volumes/prices are simulated; a real API choice remains open.
- Holiday calendars hardcoded; may need yearly updates.
- Whether favorites need user authentication or remain device-scoped in Supabase is unresolved.