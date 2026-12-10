> **Правила для ИИ:** единая карта workflow репозитория (планирование, код, релизная гигиена)

# Workflow разработки

Планирование и контракт поведения — **OpenSpec** (схема `spec-driven`: proposal → specs → design → tasks → archive).

Схема и шаблоны артефактов — CLI `openspec instructions …`, [openspec/config.yaml](../../openspec/config.yaml). Карта Git и коммитов — ниже в этом файле.

## Продукт

**edu-sdd.weather** — SPA прогноза погоды (обычное веб-приложение, не PWA). Детальное видение заказчика — в [product-vision.md](../project/product-vision.md) (по мере согласования).

## Цикл изменения (OpenSpec)

```text
openspec new change "<id>"
    → proposal.md → specs (delta) → design.md → tasks.md
    → /ops-apply-openspec        # реализация по tasks.md (ветка feat/<id> перед src/)
    → openspec validate --change "<id>"
    → /git-commit (продукт и/или docs)
    → openspec archive "<id>"   # merge delta → openspec/specs/
    → /ops-close-change         # релизная гигиена (только после archive)
    → /git-merge-to (feature → develop) при необходимости
```

| Шаг               | Источник правды                                      |
| ----------------- | ---------------------------------------------------- |
| Зачем и scope     | `openspec/changes/<id>/proposal.md`                  |
| Требования        | delta `specs/**` → после archive `openspec/specs/`   |
| Как строить       | `design.md`                                          |
| Реализация        | `tasks.md` + `/ops-apply-openspec`                   |
| Что делать сейчас | `tasks.md` (`openspec list` — прогресс задач)        |
| Активные changes  | `openspec list`                                      |
| История change    | `openspec/changes/archive/` после `openspec archive` |

## Git и ветки

См. [git-workflow.md](./git-workflow.md). Задача = **один OpenSpec change** + feature-ветка `feat/<change-id>` (или `fix/`, `chore/` по смыслу).

## Коммиты

Канон: [git-commit-description.md](./git-commit-description.md). Команда: `/git-commit` (`.cursor/commands/git-commit.md`).

- Прикладной код → `feat` / `fix` / `refactor` / `test` и т.д.
- Только артефакты планирования в `openspec/changes/<id>/` без `src/` → `docs(openspec): …`
- Merge → `/git-merge-to`, `/git-merge-to-build`; в теле merge — итог для **продукта**, не перечень файлов OpenSpec.

## Релизная гигиена после product-change

Выполнять после завершения реализации и **`openspec archive`** (или в том же PR перед merge — по договорённости в ветке):

1. **`package.json` → `build`:** увеличить на 1 (`pnpm version:increment-build`). Semver `version` — только при релизе, не при каждой задаче. См. [project-structure.md](../project/project-structure.md) → «Версия продукта».
2. **`CHANGELOG.md` → `[Unreleased]`** — **после** п. 1; только если одновременно:
   - были изменения в каталогах продукта (`src/`, пользовательски заметные `docs/project/`, не только OpenSpec/tooling);
   - эффект заметен пользователю (аналог `feat` / `fix` / `perf`);
   - есть формулировка для пользователя (proposal, tasks или итог ветки).
   - **Не** добавлять пункт только о смене номера сборки.
   - Префикс каждого пункта **`[build B] `** и порядок правок — команда **`/ops-close-change`** (раздел «Формат CHANGELOG»).

Чисто tooling/docs OpenSpec без product-эффекта: обычно только commit, без пункта в CHANGELOG; инкремент `build` — по желанию команды (для этого change — по согласованию с пользователем).

## Slash-команды

| Команда               | Назначение                                  |
| --------------------- | ------------------------------------------- |
| `/git-commit`         | Сообщение коммита по staged                 |
| `/git-feature-branch` | Feature-ветка для change (с подтверждением) |
| `/ops-apply-openspec` | Реализация change + ветка перед `src/`      |
| `/ops-close-change`   | Релизная гигиена после `openspec archive`   |
| `/git-merge-to`       | feature → develop или develop → main        |
| `/git-merge-to-build` | ветка → `build` (стенд)                     |

OpenSpec: `openspec new change`, `openspec status`, `openspec archive` — через CLI или skills, не дублировать отдельными slash-файлами без необходимости.
