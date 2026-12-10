# edu-sdd.weather

SPA **прогноза погоды** (веб, не PWA) на React, TypeScript и Vite. Продуктовый контекст — [docs/project/](docs/project/README.md#project-docs); процесс — [OpenSpec / workflow](docs/common/workflow.md#openspec-change-cycle).

## Требования

- **Node.js** — версия по политике проекта (см. CI или `.nvmrc`, если добавлен)
- **pnpm** — менеджер пакетов (`packageManager` в `package.json`; установка зависимостей только через pnpm)

## Подготовка к разработке

```powershell
# клонирование и каталог проекта — по вашему remote
pnpm install
pnpm test:e2e:install
```

- E2E нужен Chromium: один раз `pnpm test:e2e:install`.

### Git-хуки (Husky)

После установки зависимостей Git должен использовать хуки из [`.husky/`](.husky/). Скрипт **`prepare`** в [`package.json`](package.json) вызывает **Husky** и настраивает `core.hooksPath` на `.husky/_`. Обычно это происходит **автоматически** вместе с `pnpm install`. Если при коммите проверки не запускаются (например, ставили зависимости с `--ignore-scripts` или клонировали репозиторий до появления `prepare`), выполните вручную:

```powershell
pnpm prepare
```

Что делают хуки:

- **pre-commit** ([`.husky/pre-commit`](.husky/pre-commit)) — `lint-staged`: ESLint с `--fix` для `*.{ts,tsx,js,jsx,mjs,cjs}`, Prettier для всех staged-файлов (см. [`.prettierrc.cjs`](.prettierrc.cjs), [`.prettierignore`](.prettierignore)). На ветках **`develop`** и **`main`** дополнительно выполняется `pnpm verify:fast` (lint, проверка CSS-единиц, typecheck, unit-тесты, сборка).
- **pre-push** ([`.husky/pre-push`](.husky/pre-push)) — без дополнительных проверок; полный `verify:fast` на коммите только для `develop`/`main` (см. pre-commit).

Проверка окружения вручную перед merge:

```powershell
pnpm verify:fast
```

Полный прогон с E2E:

```powershell
pnpm verify
```

## Запуск для разработки и проверки

| Команда          | Назначение                                                                |
| ---------------- | ------------------------------------------------------------------------- |
| `pnpm dev`       | Dev-сервер Vite (HMR)                                                     |
| `pnpm preview`   | Просмотр production-сборки локально                                       |
| `pnpm build`     | Сборка в `dist/`                                                          |
| `pnpm test`      | Unit-тесты (Vitest)                                                       |
| `pnpm test:e2e`  | Playwright (сначала нужен `build` + preview — см. `playwright.config.ts`) |
| `pnpm lint`      | ESLint                                                                    |
| `pnpm typecheck` | TypeScript                                                                |

Версия в UI: **X.Y.Z.B** — `package.json` (`version` + `build`), см. [project-structure.md → версия](docs/project/project-structure.md#product-version).

## Процесс разработки

Планирование и контракт поведения — каталог `openspec/`. Подробности:

- Цикл OpenSpec, slash-команды, релизная гигиена — [workflow.md](docs/common/workflow.md#openspec-change-cycle)
- Ветки и feature-ветка для change — [git-workflow.md](docs/common/git-workflow.md#openspec-feature-branches) и [workflow.md → Git и ветки](docs/common/workflow.md#git-branches-for-change)
- Формат коммитов — [git-commit-description.md](docs/common/git-commit-description.md#commit-format); в Cursor — [`/git-commit`](.cursor/commands/git-commit.md#git-commit)
- Поведение ИИ при Git (индекс, коммиты) — [AGENTS.md → Staging](AGENTS.md#staging-index) (ИИ **не** выполняет `git add` / `git commit` без вашей явной команды)

## Документация

- [docs/project/](docs/project/README.md#project-docs) — продукт, стек, i18n, структура кода
- [docs/common/](docs/common/README.md#common-docs) — Git, workflow, коммиты, markdown
- [AGENTS.md](AGENTS.md#communication-language) — правила для ИИ в репозитории
