# ANNETTE — сайт-витрина fashion-бренда

Сайт-витрина бренда женской одежды [ANNETTE](https://proannette.ru/) (дизайнер — Анна Прокопович). Учебный проект по разделу «Основы прототипирования»: Wireframe, Wireflow, статичный дизайн-макет и UI Kit.

**Live:** https://nice-jepsen-1d263d.vercel.app

---

## Содержание

| Артефакт | Файл | Live URL |
| --- | --- | --- |
| Wireframe | [wireframe.html](wireframe.html) | [/](https://nice-jepsen-1d263d.vercel.app/) |
| Wireflow | [wireflow.html](wireflow.html) | [/wireflow](https://nice-jepsen-1d263d.vercel.app/wireflow) |
| UI Kit | [ui-kit.html](ui-kit.html) | [/ui-kit](https://nice-jepsen-1d263d.vercel.app/ui-kit) |
| Главная | [index.html](index.html) | [/index](https://nice-jepsen-1d263d.vercel.app/index) |
| Каталог | [catalog.html](catalog.html) | [/catalog](https://nice-jepsen-1d263d.vercel.app/catalog) |
| О бренде | [about.html](about.html) | [/about](https://nice-jepsen-1d263d.vercel.app/about) |

---

## Соответствие ТЗ

### Задание 5 — Wireframe и Wireflow

**Wireframe** ([wireframe.html](wireframe.html)):
- Черно-белая палитра
- Верстка по сетке 12 колонок (gutter 20, поле 64)
- 3 уникальные страницы: Главная, Каталог, О бренде
- Размер каждого экрана — 1920 × 1080
- Основные контентные зоны (графика, текст-рыба) обозначены плейсхолдерами
- Основные интерактивные элементы (кнопки, формы, поля ввода) — простые формы (прямоугольник, круг, линия)
- Каждый экран подписан (`01 / Главная`, `02 / Каталог`, `03 / О бренде`)
- Внизу страницы — легенда плейсхолдеров

**Wireflow** ([wireflow.html](wireflow.html)):
- Мини-версии трёх экранов
- Карта переходов с подписанными триггерами (кнопками и ссылками)
- SVG-граф со стрелками между страницами
- Все страницы подписаны

### Задание 7 — Статичный макет

Разработаны на основе wireframe, контент размещен по сетке:
- [Главная](index.html) — hero, бестселлеры, сплит-блок, цитата, ньюслеттер
- [Каталог](catalog.html) — фильтр-чипы, сетка карточек товара 4×3, кнопка «Показать ещё»
- [О бренде](about.html) — три сплит-блока (история, философия, для кого), цитата, контакты

Реальные изображения и текст. Связи между страницами настроены через шапку и кнопки переходов.

### Задание 8 — UI Kit и анимация

**UI Kit** ([ui-kit.html](ui-kit.html)) — все повторяющиеся элементы оформлены как компоненты с префиксом `.c-*` в [css/components.css](css/components.css):

| Компонент | Класс | Описание |
| --- | --- | --- |
| Шапка | `.c-header` | Логотип, навигация, поиск, корзина |
| Подвал | `.c-footer` | Контакты, навигация, соцсети |
| Карточка товара | `.c-product-card` | Фото 3:4, название, цена, hover-overlay |
| Кнопка | `.c-button` | Варианты: primary, ghost, text |
| Поле ввода | `.c-input`, `.c-input-group` | Текст и поиск |
| Иконка | `.c-icon` | SVG 24×24, наследует цвет |
| Hero-блок | `.c-hero` | Заголовок + изображение + CTA |
| Сплит-блок | `.c-split` | Текст + изображение |
| Цитата | `.c-quote` | Display-баннер |
| Ньюслеттер | `.c-newsletter` | Email-подписка |
| Фильтр-чип | `.c-chip` | Категория с активным состоянием |
| Заголовок секции | `.c-section-heading` | С разделителем |
| Заголовок страницы | `.c-page-header` | Большой блок-полоса |
| Хлебные крошки | `.c-breadcrumbs` | Навигационный путь |

**Анимация интерактивных элементов** ([js/main.js](js/main.js) + CSS-переходы):
- Sticky header меняет фон при скролле
- Иконка поиска раскрывает inline-инпут
- IntersectionObserver — плавное появление секций при скролле (fade-up)
- Hover на карточке товара: zoom 1.04 + overlay с кнопкой «В корзину»
- Hover на навигации: анимированное подчёркивание
- Активное состояние фильтр-чипов
- Submit ньюслеттера с подтверждением

---

## Дизайн-токены

Источник истины — [css/tokens.css](css/tokens.css).

**Палитра:**
- `#F5F1EA` — ivory (фон)
- `#FFFFFF` — surface
- `#1A1A1A` — ink (основной текст)
- `#6B6B6B` — muted (вторичный текст)
- `#E5DFD3` — line (границы, разделители)
- `#8B2C2C` — accent (бордо, акценты)

**Типографика:**
- Display — `Cormorant Garamond` (заголовки)
- Body — `Inter` (текст)

**Сетка:**
- 12 колонок
- Gutter 24 px
- Поле 64 px
- Max-width 1440 px

---

## Стек

Чистый HTML + CSS + минимальный vanilla JS. Без сборщика. Это сделано намеренно — для последующего переноса вёрстки в Figma через плагин `html.to.design`.

```
.
├── index.html, catalog.html, about.html   статичные страницы
├── wireframe.html, wireflow.html          артефакты Задания 5
├── ui-kit.html                            витрина UI Kit (Задание 8)
├── css/
│   ├── tokens.css        дизайн-токены (CSS-переменные)
│   ├── base.css          reset, типографика, сетка-контейнер
│   ├── components.css    UI Kit (.c-*)
│   ├── pages.css         макетные стили под index/about/catalog
│   └── wireframe.css     ч/б оверрайды для wireframe.html и wireflow.html
├── js/main.js            интерактивность
├── vercel.json           конфиг деплоя
└── README.md
```

---

## Локальный запуск

```bash
python3 -m http.server 8000
```

Затем открыть http://localhost:8000/wireframe.html

---

## Перенос в Figma

Сайт спроектирован под перенос плагином `html.to.design`. Порядок импорта в Figma:

1. UI Kit — `https://nice-jepsen-1d263d.vercel.app/ui-kit`
2. Wireframe — `https://nice-jepsen-1d263d.vercel.app/wireframe`
3. Wireflow — `https://nice-jepsen-1d263d.vercel.app/wireflow`
4. Главная — `https://nice-jepsen-1d263d.vercel.app/index`
5. Каталог — `https://nice-jepsen-1d263d.vercel.app/catalog`
6. О бренде — `https://nice-jepsen-1d263d.vercel.app/about`

Готовая Figma-версия: https://www.figma.com/design/sW6jwRTvrXJPQbTKlZwCoX/Untitled?node-id=0-1&t=CIodr29UU5KMw57F-1
