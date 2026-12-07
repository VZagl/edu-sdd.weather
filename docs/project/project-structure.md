# Структура проекта

## Каталоги

| Путь       | Назначение                                                  |
| ---------- | ----------------------------------------------------------- |
| `src/`     | Код приложения (React, стили, тесты рядом)                  |
| `e2e/`     | Playwright E2E                                              |
| `docs/`    | Документация (`common/` — общая, `project/` — этот продукт) |
| `scripts/` | Вспомогательные скрипты (`verify:*`, build)                 |

## Импорты

Код в `src/`: **parent-relative** импорты (`../`) **запрещены** — ESLint (`eslint.config.js`).

| Alias | Каталог | Назначение                         |
| ----- | ------- | ---------------------------------- |
| `@/…` | `src/`  | Модули приложения между каталогами |

Импорты в **том же каталоге** (`./Component.scss`, `./assets/…`) допустимы.

Алиас `@/` задаётся **парой**:

- `vite.config.ts` → `resolve.alias`
- `tsconfig.app.json` → `paths` (`@/*` → `src/*`)

При добавлении нового alias обновлять оба файла и эту таблицу.

## Конфигурация

- `vite.config.ts` — Vite, `base: '/'`, Vitest, `define.__APP_VERSION__`
- `playwright.config.ts` — E2E (`pnpm build && pnpm preview`)
- `eslint.config.js` — ESLint (алиасы и named export в `src/`)
- `tsconfig.app.json` — TypeScript для `src/`
