# Структура проекта

<a id="project-structure"></a>

## Каталоги

| Путь       | Назначение                                                  |
| ---------- | ----------------------------------------------------------- |
| `src/`     | Код приложения (React, стили, тесты рядом)                  |
| `e2e/`     | Playwright E2E                                              |
| `docs/`    | Документация (`common/` — общая, `project/` — этот продукт) |
| `scripts/` | Вспомогательные скрипты (`verify:*`, build)                 |

## Импорты

<a id="imports"></a>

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
- `openspec/` — OpenSpec: changes, specs, `config.yaml`

## Версия продукта

<a id="product-version"></a>

Отображаемая версия **X.Y.Z.B**:

| Часть | Где хранится               | Смысл                                   |
| ----- | -------------------------- | --------------------------------------- |
| X.Y.Z | `package.json` → `version` | semver релиза                           |
| B     | `package.json` → `build`   | номер сборки между релизами (целое ≥ 0) |

Строка **X.Y.Z.B** собирается только через `formatProductVersion` (`src/lib/productVersion.ts`), цепочка: `package.json` → `vite.config.ts` (`define.__APP_VERSION__`) → `APP_VERSION` в коде.

После завершённой **product**-итерации (см. [workflow.md → релизная гигиена](../common/workflow.md#release-hygiene)): релизная гигиена через [`/ops-close-change`](../../.cursor/commands/ops-close-change.md#ops-close-change) (`pnpm version:increment-build`, пункт в публичный [CHANGELOG.md](../../CHANGELOG.md) при необходимости). Пункт только о смене **B** не добавлять.
