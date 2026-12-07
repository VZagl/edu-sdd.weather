# Tasks

## 1. Удаление демо Vite

- [ ] 1.1 Удалить демо-ассеты, неиспользуемый `public/icons.svg`, `App.css` и демо-стили из `index.css`; проверить `pnpm build`
- [ ] 1.2 Убрать демо-разметку; проверить `rg "Get started|Count is" src` — пусто

## 2. Документация и i18n

- [ ] 2.1 Убедиться, что [docs/project/i18n.md](../../docs/project/i18n.md) и ссылка в [README.md](../../docs/project/README.md) отражают политику resolver; проверить чтение файла вручную
- [ ] 2.2 Реализовать `src/i18n/` (словари `ru`/`en`/`uk`, `resolveInitialLocale`, `persistLocale`, `initI18n`, sync `html[lang]`); unit-тесты resolver: storage приоритетнее navigator; неподдерживаемый язык → `en`
- [ ] 2.3 Подключить i18n до рендера в `main.tsx`; проверить `pnpm dev` — при `ru-RU` и пустом storage UI на русском

## 3. Header, switcher, каркас

- [ ] 3.1 Реализовать `LanguageSwitcher` (кнопка + выпадающий список), `ProductVersion`, `AppHeader`/`AppLayout`, `HomePage`, `src/routes/`; unit-тест: версия в `header` справа, switcher меняет язык и `localStorage`
- [ ] 3.2 Собрать `App` с провайдерами, пустой `RootStore`; проверить `pnpm dev` — структура `header` + `main`, нет footer-версии
- [ ] 3.3 Стили SCSS для header (flex, бренд слева, actions справа); визуально версия и switcher в одной правой группе

## 4. E2E и verify

- [ ] 4.1 Обновить `e2e/smoke.spec.ts` (locale `ru-RU`, без демо Vite, заглушка на русском); проверить `pnpm test:e2e`
- [ ] 4.2 `pnpm verify:fast` — зелёный

## Workflow follow-up

- `openspec validate replace-vite-template-with-site-scaffold`, затем archive по [workflow.md](../../docs/common/workflow.md).
- Ветка при apply: `feat/replace-vite-template-with-site-scaffold` (по запросу пользователя или явной команде).
