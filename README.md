# edu-sdd.weather

SPA **прогноза погоды** (веб, не PWA) на React, TypeScript и Vite. Продуктовый контекст — [docs/project/](docs/project/README.md); процесс разработки — **OpenSpec** и feature-ветки.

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

Версия в UI: **X.Y.Z.B** — `package.json` (`version` + `build`), см. [project-structure.md](docs/project/project-structure.md).

## Процесс разработки с OpenSpec

Планирование и контракт поведения — каталог `openspec/`. Карта шагов: [docs/common/workflow.md](docs/common/workflow.md).

```text
openspec new change "<id>"     # или /openspec-propose в Cursor
  → proposal.md → specs/ → design.md → tasks.md
  → коммит плана (часто с develop)
  → /ops-apply-openspec        # реализация по tasks.md
  → openspec validate <id>
  → openspec archive <id>      # delta → openspec/specs/
  → /ops-close-change          # build, CHANGELOG (только после archive)
  → merge feature → develop (/git-merge-to)
```

| Что нужно        | Где смотреть                                     |
| ---------------- | ------------------------------------------------ |
| Зачем и scope    | `openspec/changes/<id>/proposal.md`              |
| Требования       | delta в change → после archive `openspec/specs/` |
| Как строить      | `design.md`                                      |
| Чеклист кода     | `tasks.md`                                       |
| Активные changes | `openspec list`                                  |

В Cursor: планирование — `/openspec-propose`; реализация — **`/ops-apply-openspec`** (см. ниже про ветку).

Коммиты: **`/git-commit`** только по вашим staged-файлам; ИИ не выполняет `git add` без явной команды ([AGENTS.md](AGENTS.md)).

## Feature-ветка: когда и как

**Одна итерация** = один **OpenSpec change-id** + одна короткоживущая ветка ([git-workflow.md](docs/common/git-workflow.md)).

| Этап                                            | Ветка                                     |
| ----------------------------------------------- | ----------------------------------------- |
| Планирование (`openspec/changes/…`, без `src/`) | обычно `develop`                          |
| Реализация (`src/`, `e2e/`, продуктовые тесты)  | `feat/<change-id>` (или `fix/`, `chore/`) |

**Когда создавать:** в момент **начала реализации** (apply), чтобы весь код change уже попадал в нужную ветку, а не в `develop`.

### Автоматизация (с подтверждением)

В репозитории:

1. Скрипт `scripts/create-feature-branch.mjs`
2. Команда `pnpm branch:feature -- <change-id> [--prefix feat|fix|chore]`
3. В Cursor: **`/git-feature-branch`** — показать план ветки, **дождаться «да»**, затем запустить скрипт
4. **`/ops-apply-openspec`** — перед правками в `src/` обязательно шаг feature-ветки (через `/git-feature-branch`)

Пример после подтверждения:

```powershell
pnpm branch:feature -- replace-vite-template-with-site-scaffold
# создаёт feat/replace-vite-template-with-site-scaffold от origin/develop (или develop/main)
```

Флаги:

- `--prefix fix` — для исправлений (`fix/<change-id>`)
- `--prefix chore` — tooling/docs (`chore/<change-id>`)
- `--no-fetch` — без `git fetch origin` (офлайн или без remote)

Скрипт **не** меняет файлы OpenSpec и **не** делает commit/staging.

### Вручную

```powershell
git fetch origin
git checkout develop
git pull origin develop
git checkout -b feat/<change-id>
```

Если `develop` нет — база `main` (как в [git-workflow.md](docs/common/git-workflow.md)).

## Документация

- [docs/project/](docs/project/README.md) — продукт, стек, i18n, структура кода
- [docs/common/](docs/common/) — Git, workflow, коммиты, markdown
- [AGENTS.md](AGENTS.md) — правила для ИИ в репозитории
