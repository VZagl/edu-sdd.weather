# Proposal

## Why

В репозиторий попали slash-команды и правила коммитов из шаблона другого проекта (`/close-task` и т.п.). Планирование переведено на OpenSpec; лишние команды и дублирующие планы убраны.

## What Changes

- Удалена команда `/close-task`; завершение итерации — `openspec archive` + релизная гигиена из `workflow.md`
- Переписаны `/git-commit`, `git-commit-description.md`, `git-workflow.md`, merge-команды
- Добавлены `docs/common/workflow.md`, `docs/project/product-vision.md` (черновик SPA погоды)
- Обновлены `AGENTS.md`, `openspec/config.yaml`, `project-structure.md` (версия продукта)
- `skip_specs: true` — поведение продукта не меняется

## Capabilities

### New Capabilities

- (нет — tooling/docs)

### Modified Capabilities

- (нет)

## Impact

- Только `docs/`, `.cursor/commands/`, `openspec/config.yaml`, артефакты этого change
- `src/` без изменений
