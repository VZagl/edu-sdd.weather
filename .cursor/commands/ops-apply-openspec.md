# ops-apply-openspec — Реализация OpenSpec change

**Назначение:** Выполнить задачи из `tasks.md` активного change. Перед правками в `src/`, `e2e/` и продуктовом коде — **feature-ветка с подтверждением** (см. ниже).

**Skill:** `openspec-apply-change` (`.agents/skills` или bundled). **Дополнительно:** `.cursor/commands/git-feature-branch.md`.

**Источники:** `docs/common/workflow.md`, `openspec/config.yaml`

---

## Алгоритм

### 0. Feature-ветка (до прикладного кода)

1. Определить change-id (аргумент или контекст чата).
2. Ожидаемое имя ветки: `feat/<change-id>` (или `fix/` / `chore/` по [git-workflow.md](../../docs/common/git-workflow.md)).
3. Если `git branch --show-current` **не** совпадает с ожидаемой веткой — выполнить алгоритм **`/git-feature-branch`** для этого change-id (**с подтверждением** создания ветки).
4. **Не** редактировать `src/`, `e2e/` и т.п., пока пользователь не подтвердил ветку и ветка не создана (или уже находится на ней).

### 1–N. Apply

Далее следовать skill **openspec-apply-change**: `openspec status`, `openspec instructions apply`, задачи из `tasks.md`, `pnpm verify:fast` по мере необходимости.

## Не делать

- `git add` / `git commit` без явного запроса пользователя.
- Пропускать шаг 0 при реализации product-change.
