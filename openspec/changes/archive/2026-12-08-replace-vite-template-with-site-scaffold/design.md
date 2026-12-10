# Design

## Context

См. [proposal.md](./proposal.md). `src/` — демо Vite; инфраструктура репозитория уже под продукт. Политика локали — [i18n.md](../../docs/project/i18n.md#locale-runtime). Ограничения: [tech-stack-frontend.md](../../docs/project/tech-stack-frontend.md#i18n), [project-structure.md](../../docs/project/project-structure.md#imports).

## Goals / Non-Goals

**Goals:**

- Заготовка SPA: bootstrap, router, layout, home-заглушка.
- i18n: `ru`, `en`, `uk`; resolver storage → navigator → `en`; `LanguageSwitcher` + persist.
- Версия в правой части `header`.
- Пустой `RootStore` / провайдер MobX.
- `pnpm verify:fast` зелёный.

**Non-Goals:**

- Weather API, домен погоды в MobX, PWA, полная дизайн-система.

## Decisions

### 1. Дерево компонентов

```text
main.tsx → StrictMode → App (src/app/App.tsx)
  StoresProvider
  RouterProvider (src/routes/router.tsx)
    AppLayout (src/layouts/AppLayout/AppLayout.tsx)
      AppHeader (src/layouts/AppLayout/AppHeader/AppHeader.tsx)
        AppBrand — t('app.title'), слева
        AppHeaderActions — справа (flex, gap)
          LanguageSwitcher (src/components/LanguageSwitcher/)
          ProductVersion (src/components/ProductVersion/) — APP_VERSION + t('header.version', { version })
      <main><Outlet /></main> → HomePage (/)
```

Footer для версии не используем.

### 2. Каталоги `src/`

| Путь                                                  | Назначение                                                                     |
| ----------------------------------------------------- | ------------------------------------------------------------------------------ |
| `src/app/`                                            | `App`, композиция провайдеров                                                  |
| `src/layouts/AppLayout/`                              | Layout + `AppHeader`                                                           |
| `src/pages/HomePage/`                                 | Заглушка                                                                       |
| `src/components/LanguageSwitcher/`, `ProductVersion/` | Header chrome                                                                  |
| `src/i18n/`                                           | `initI18n`, `resolveInitialLocale`, `persistLocale`, `locales/{ru,en,uk}.json` |
| `src/routes/`                                         | `createBrowserRouter`, `/` + `*` → redirect `/`                                |
| `src/stores/`                                         | `RootStore`, `StoresProvider`                                                  |

### 3. i18n

- `i18next` + `react-i18next`, namespace `translation`.
- Коды локалей: **`ru`, `en`, `uk`** (ISO 639-1 для украинского — `uk`, не `ua`).
- `supportedLngs: ['ru', 'en', 'uk']`, `fallbackLng: 'en'`.
- **Resolver** (`resolveInitialLocale`): `localStorage` (ключ, например `edu-sdd.weather.locale`) → нормализация `navigator.language` / `navigator.languages` (префикс `uk`, `ru`, `en`) → `en`.
- После `init`: `changeLanguage(resolved)`, обновить `document.documentElement.lang`.
- Ключи: `app.title`, `home.heading`, `home.placeholder`, `header.version`, `languageSwitcher.label`, `languageSwitcher.option.ru|en|uk`, при необходимости `notFound.message`.

**Язык разработчика** (русский в AGENTS): prose и `describe`/`it` — по правилам репозитория; это не подменяет пользовательский resolver.

### 4. LanguageSwitcher

- Рекомендация: **кнопка** с текущим языком (автоним или код) + **меню** (`<select>` или button + `listbox`) с пунктами «Русский», «English», «Українська».
- `aria-label` из i18n; по выбору — `changeLanguage`, `persistLocale`, `html[lang]`.

### 5. Маршрутизация

- `react-router` v8, `createBrowserRouter` + `RouterProvider`.
- `*` → `Navigate` to `/`.

### 6. Версия

- `APP_VERSION` из `src/appVersion.ts`.
- `ProductVersion`: шаблон в словаре, не склейка в JSX.

### 7. Стили

- Удалить демо CSS; глобальный `index.css` — reset, шрифты.
- Co-located `*.scss` у layout/pages/components.

### 8. Тесты

- Unit: `resolveInitialLocale` (storage / navigator / fallback `en`); рендер header с версией; switcher меняет язык и storage.
- E2E smoke: пресет «русский браузер, пустой storage» или `storageState` — видимый заголовок на `ru`, нет демо Vite; опционально сценарий смены языка.
- UI-тесты: видимый текст на языке **активной** локали сценария; подписи `describe`/`it` — на русском.

## Risks / Trade-offs

- **[Риск]** Разные developer vs CI locale для E2E → **Mitigation:** явный `test.use({ locale: 'ru-RU' })` или storage в fixtures.
- **[Риск]** Редирект `*` скрывает опечатки URL → **Mitigation:** позже `NotFoundPage`.

## Migration Plan

1. Ветка `feat/replace-vite-template-with-site-scaffold` при apply.
2. Реализация, `pnpm verify:fast`.
3. Откат: revert.

## Open Questions

- Отдельная `NotFoundPage` вместо редиректа — по желанию без смены specs.
