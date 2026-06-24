# Pragmatic Play Game Catalog

Тестовое задание: SPA-каталог игр с поиском, фильтрацией по типу и ленивой загрузкой.

## Стек

- React 18 + TypeScript (strict)
- Webpack (ручная конфигурация, без CRA/Vite)
- Redux Toolkit + RTK Query
- React Router v7
- CSS Modules (SCSS)
- ESLint + Prettier

## Запуск

```bash
npm install
npm start          # dev-server на http://localhost:3000
npm run build      # production-сборка в /dist
npm run lint       # ESLint (0 warnings, 0 errors)
npm run typecheck  # tsc --noEmit
```

## Архитектура

Проект организован по принципам Feature-Sliced Design:

```
src/
├── app/              # инициализация: store, роутер, провайдеры, глобальные стили
├── entities/game/    # бизнес-сущность «Игра»: типы, GameCard, RTK Query API-слайс, buildGameImageUrl
├── widgets/          # GamesCatalog — крупный самостоятельный блок с фильтрами и сеткой
├── pages/            # GamesPage — composition root страницы
└── shared/           # переиспользуемое без бизнес-логики: UI, хуки, константы
```

### CORS / Proxy

Запросы к `belparyaj.com` в dev-режиме проксируются через Webpack `devServer` (`/api → https://belparyaj.com`), чтобы обойти CORS-ограничения браузера.
