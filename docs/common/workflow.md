> **Правила для ИИ:** единая карта workflow репозитория (планирование, код, релизная гигиена)

# Workflow разработки

Планирование и контракт поведения — **OpenSpec** (схема `spec-driven`: proposal → specs → design → tasks → archive).

Схема и шаблоны артефактов — CLI `openspec instructions …`, [openspec/config.yaml](../../openspec/config.yaml). Git — [git-workflow.md](./git-workflow.md#feature-branch-workflow); OpenSpec и feature-ветки — [там же](./git-workflow.md#openspec-feature-branches). Коммиты — [git-commit-description.md](./git-commit-description.md#commit-format).

Контекст продукта — [product-vision.md](../project/product-vision.md#product-vision).

## Цикл изменения (OpenSpec)

<a id="openspec-change-cycle"></a>

```text
/openspec-propose (Cursor) или openspec new change "<id>"
    → proposal.md → specs (delta) → design.md → tasks.md
    → /git-feature-branch          # ветка {prefix}/<change-id> до первого коммита change
    → /git-commit — коммит плана (только openspec/changes/<id>/…; на feature-ветке)
    → /ops-apply-openspec          # реализация по tasks.md (та же ветка)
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

<a id="git-branches-for-change"></a>

Задача = **один OpenSpec change** + одна feature-ветка на весь цикл (план в `openspec/changes/…`, затем `src/`). Детали merge и автоматизация — [git-workflow.md](./git-workflow.md#openspec-feature-branches).

**Как определить ветку:**

1. **`change-id`** — имя каталога `openspec/changes/<change-id>/`, аргумент propose/apply, активный change (`openspec list`) или уточнение в чате.
2. **`prefix`** — `feat` по умолчанию; `fix` или `chore` по смыслу change (таблица в [git-workflow.md](./git-workflow.md#openspec-feature-branches)).
3. **Ожидаемое имя** — `{prefix}/{change-id}`; проверка: `git branch --show-current`.
4. **Когда создавать** — **до первого коммита** артефактов этого change и **до любых правок** в `src/` (`/git-feature-branch`, с подтверждением). Незакоммиченные файлы под `openspec/changes/<id>/` остаются в рабочем каталоге при `checkout -b` и коммитятся уже на feature-ветке.

## Коммиты

<a id="commits"></a>

Канон: [git-commit-description.md](./git-commit-description.md#commit-format). В Cursor: [`/git-commit`](../../.cursor/commands/git-commit.md#git-commit).

## Релизная гигиена после product-change

<a id="release-hygiene"></a>

Выполнять после завершения реализации и **`openspec archive`** (или в том же PR перед merge — по договорённости в ветке):

1. **`package.json` → `build`:** увеличить на 1 (`pnpm version:increment-build`). Semver `version` — только при релизе, не при каждой задаче. См. [project-structure.md → версия продукта](../project/project-structure.md#product-version).
2. **`CHANGELOG.md` → `[Unreleased]`** — **после** п. 1; только если одновременно:
   - были изменения в каталогах продукта (`src/`, пользовательски заметные `docs/project/`, не только OpenSpec/tooling);
   - эффект заметен пользователю (аналог `feat` / `fix` / `perf`);
   - есть формулировка для пользователя (proposal, tasks или итог ветки).
   - **Не** добавлять пункт только о смене номера сборки.
   - Префикс каждого пункта **`[build B] `** и порядок правок — команда [`/ops-close-change`](../../.cursor/commands/ops-close-change.md#ops-close-change) (раздел «Формат CHANGELOG» в том файле).

Чисто tooling/docs OpenSpec без product-эффекта: обычно только commit, без пункта в CHANGELOG; инкремент `build` — по желанию команды (для этого change — по согласованию с пользователем).

## Slash-команды

<a id="slash-commands"></a>

| Команда                                                                                  | Назначение                                                   |
| ---------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `/openspec-propose`                                                                      | Новый change и артефакты планирования (skill, не slash-файл) |
| [`/git-commit`](../../.cursor/commands/git-commit.md#git-commit)                         | Сообщение коммита по staged                                  |
| [`/git-feature-branch`](../../.cursor/commands/git-feature-branch.md#git-feature-branch) | Feature-ветка для change (с подтверждением)                  |
| [`/ops-apply-openspec`](../../.cursor/commands/ops-apply-openspec.md#ops-apply-openspec) | Реализация change + ветка перед `src/`                       |
| [`/ops-close-change`](../../.cursor/commands/ops-close-change.md#ops-close-change)       | Релизная гигиена после `openspec archive`                    |
| [`/git-merge-to`](../../.cursor/commands/git-merge-to.md#git-merge-to)                   | feature → develop или develop → main                         |
| [`/git-merge-to-build`](../../.cursor/commands/git-merge-to-build.md#git-merge-to-build) | ветка → `build` (стенд)                                      |

Прочий OpenSpec CLI (`openspec status`, `openspec validate`, `openspec archive`, …) и skills apply/archive/sync — по необходимости; отдельные slash-файлы не дублировать без нужды.
