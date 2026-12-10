# Proposal

## Why

По [видению продукта](../../docs/project/product-vision.md#product-vision) репозиторий — SPA прогноза погоды, но в `src/` остаётся демо-шаблон Vite (счётчик, логотипы, англоязычные заголовки без i18n). Это мешает итерациям по продукту: E2E и unit-тесты проверяют демо, а не каркас будущего приложения; зависимости стека из `package.json` (роутинг, MobX, i18n) не задействованы.

## What Changes

- Удалить демо UI Vite/React (счётчик, промо-секции, ассеты шаблона, стили демо).
- Ввести **заготовку сайта**: точка входа с провайдерами, каркас layout, маршрутизация, заглушка главной страницы под прогноз погоды (без полноценного weather API в этой итерации).
- Подключить **i18n** для **`ru`, `en`, `uk`**: все видимые строки в словарях; выбор языка пользователем (localStorage → язык браузера/системы → fallback `en`); переключатель в header; политика в [i18n.md](../../docs/project/i18n.md#locale-runtime).
- Показать **версию X.Y.Z.B** справа в **header** (`formatProductVersion`, `__APP_VERSION__`).
- Обновить **smoke E2E** и unit-тесты под заготовку SPA и политику локали.
- Привести стили к соглашениям проекта: named export, импорты `@/…`, SCSS рядом с компонентами.

**BREAKING:** smoke E2E и проверки, завязанные на демо Vite, изменят ожидаемое поведение.

## Capabilities

### New Capabilities

- `app-shell`: каркас SPA — bootstrap, провайдеры (роутер, MobX root), layout с header (`main`), маршруты, главная заглушка, версия в header, отсутствие демо Vite.
- `internationalization`: i18next, словари `ru`/`en`/`uk`, resolver языка, localStorage, `LanguageSwitcher`, синхронизация `html[lang]`.

### Modified Capabilities

- _(нет — каталог `openspec/specs/` пока пуст)_

## Impact

- **Код:** `src/` (app, layouts, pages, components, i18n, routes, stores); удаление демо-ассетов; `index.html` согласован с i18n после старта.
- **Тесты:** `e2e/smoke.spec.ts`, unit-тесты resolver/switcher/header; хелперы тестов с явной установкой locale при необходимости.
- **Документация:** [docs/project/i18n.md](../../docs/project/i18n.md#locale-runtime), ссылка из [README.md](../../docs/project/README.md#project-docs).
- **Конфиг:** без новых зависимостей.
- **Вне scope:** weather API, домен MobX погоды, PWA — согласно product-vision.
