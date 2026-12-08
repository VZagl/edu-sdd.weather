# git-feature-branch — Feature-ветка для OpenSpec change

**Назначение:** Перед реализацией в `src/` создать ветку `feat/<change-id>` (или `fix/` / `chore/`) от актуальной `develop`. **Коммит и staging не выполнять.**

**Источники:** `docs/common/git-workflow.md`, `scripts/create-feature-branch.mjs`

---

## Когда вызывать

- Начало **apply** (реализация по `tasks.md`), если текущая ветка — не `feat/<change-id>` (или выбранный префикс).
- Пользователь явно просит создать feature-ветку для change.

Планирование (только `openspec/changes/…`) обычно коммитят с `develop`; ветка нужна **до первой правки прикладного кода**.

---

## Алгоритм

1. Определить **change-id** (аргумент команды, активный change из `openspec list`, или уточнить у пользователя).
2. Определить **prefix**: `feat` (по умолчанию), `fix` или `chore` — по смыслу change или запросу.
3. Выполнить `git branch --show-current` и `git status` (только чтение).
4. Если уже на ветке `{prefix}/{change-id}` — сообщить и **завершить** (не создавать дубликат).
5. Иначе показать план:
   - имя ветки: `{prefix}/{change-id}`;
   - команда: `pnpm branch:feature -- <change-id> [--prefix feat|fix|chore]`;
   - что будет: `fetch` (если есть remote), checkout `develop` (или `main`), pull, `checkout -b`.
6. **Дождаться явного подтверждения** пользователя («да», «создай ветку», …).
7. Только после подтверждения выполнить `pnpm branch:feature -- <change-id>` (и `--prefix`, если не `feat`).
8. Вывести `git branch --show-current` и напомнить: дальше реализация по `tasks.md` (`/ops-apply-openspec`).

## Не делать

- `git add`, `git commit`, изменение файлов OpenSpec без запроса.
- Создавать ветку без подтверждения пользователя.
