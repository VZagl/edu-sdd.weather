> **Правила для ИИ:** стек и технологические ограничения frontend (React/Vite)

# Технологии: Frontend

<a id="tech-stack"></a>

## Область применения

Правила для изменений во frontend-коде (`src/`): зависимости, UI, состояние, стили, импорты.

## Ключевые правила

<a id="i18n"></a>

- Перед решениями по зависимостям проверять `package.json`.
- Пользовательские строки UI — только через i18n; не хардкодить видимый текст в JSX.
- **Экспорт модулей в `src/`:** только **named export** (`export function App`, `export { App }`). **`export default` не использовать.** Импорт: `import { App } from '@/App'` или `from './App'` в том же каталоге.
- **Импорты между каталогами в `src/`:** через alias `@/…`, не через `../`. См. [project-structure.md → импорты](./project-structure.md#imports).

## Стек (ориентир)

- **React** + **TypeScript** + **Vite**
- **MobX** (`mobx`, `mobx-react-lite`) — глобальное состояние
- **i18next** + **react-i18next**
- **react-router**, **react-hook-form**, **zod**, **luxon**, **lucide-react**
- Тесты: **Vitest** + Testing Library; E2E — **Playwright**

Детали версий — только из `package.json`.
