# Beautiful Mermaid Toolkit

**Инструмент для генерации красивых Mermaid-диаграмм с поддержкой тем и кросс-платформенного использования.**

Этот репозиторий упрощает работу с библиотекой [`beautiful-mermaid`](https://github.com/lukilabs/beautiful-mermaid), предоставляя готовую структуру проекта, скрипты для рендеринга и поддержку различных тем.

> **Важно:** Этот репозиторий **не является** самой библиотекой рендеринга. Он лишь **упрощает использование** `beautiful-mermaid` за счет готовых скриптов, тем и команд.

## 🚀 Зачем нужен этот тулкит

Библиотека `beautiful-mermaid` позволяет рендерить Mermaid-диаграммы в красивые SVG и ASCII-форматы. Она позиционируется как быстрый, настраиваемый рендерер без DOM-зависимостей.

Этот тулкит добавляет:
- Готовую структуру проекта
- Поддержку множественных тем
- Пакетный рендеринг всех диаграмм
- Удобные команды через `npm` и `make`
- Кросс-платформенную совместимость

## ✨ Возможности

- **Генерация SVG** из Mermaid-кода
- **Поддержка тем**: светлые, темные и кастомные
- **Пакетный рендеринг**: всех диаграмм и тем за раз
- **Кросс-платформенность**: работает на macOS, Linux и Windows
- **Удобный CLI**: через `make` или `npm`

## 📁 Что в проекте

- `diagrams/` — исходные файлы диаграмм (.mmd)
  - `order-flow.mmd` — flowchart заказа
  - `payment-sequence.mmd` — sequence diagram платежей
  - `flowchart.mmd` — простой flowchart
  - `gantt.mmd` — диаграмма Ганта проекта
  - `er-diagram.mmd` — ER-диаграмма
  - `state-diagram.mmd` — диаграмма состояний
- `output/<theme>/` — сгенерированные SVG-файлы
- `scripts/` — скрипты для рендеринга и управления темами
- Поддержка встроенных и пользовательских тем

## 📋 Требования

- **Node.js** (версия 14 или выше)
- **npm** (поставляется с Node.js)
- **GNU Make** (опционально, для команд `make`; доступен по умолчанию на macOS/Linux, на Windows требуется установка)

## 🛠 Установка и использование

### Быстрый старт

1. **Клонируйте репозиторий:**
   ```bash
   git clone <repository-url>
   cd beautiful-mermaid-toolkit
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Сгенерируйте диаграммы:**
   ```bash
   npm run render
   ```

Готово! Диаграммы появятся в папке `output/`.

### Подробная установка по ОС

#### macOS

1. **Установите Node.js:**
   ```bash
   brew install node
   ```

2. **Клонируйте и установите:**
   ```bash
   git clone <repository-url>
   cd beautiful-mermaid-toolkit
   npm install
   ```

#### Linux (Ubuntu/Debian)

1. **Установите Node.js:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Установите Make (если нужно):**
   ```bash
   sudo apt-get install make
   ```

3. **Клонируйте и установите:**
   ```bash
   git clone <repository-url>
   cd beautiful-mermaid-toolkit
   npm install
   ```

#### Windows

1. **Установите Node.js:**
   - Скачайте с [nodejs.org](https://nodejs.org/) и установите
   - Или через Chocolatey: `choco install nodejs`
   - Или через winget: `winget install OpenJS.NodeJS`

2. **Установите Make:**
   - Через Chocolatey: `choco install make`
   - Или установите [MSYS2](https://www.msys2.org/) и добавьте в PATH

3. **Клонируйте и установите:**
   ```bash
   git clone <repository-url>
   cd beautiful-mermaid-toolkit
   npm install
   ```

## 📖 Использование

### Основные команды

#### Через npm (рекомендуется для кросс-платформенности)

- `npm run render` — сгенерировать все диаграммы во всех темах
- `npm run themes` — показать список доступных тем
- `npm run render:light` — рендеринг в теме github-light
- `npm run render:dark` — рендеринг в теме github-dark
- `npm run render:tokyo` — рендеринг в теме tokyo-night
- `npm run render:dracula` — рендеринг в теме dracula
- `npm run render:spring` — рендеринг в теме spring-dark
- `npm run render:order-flow` — сгенерировать только order-flow
- `npm run render:payment-sequence` — сгенерировать только payment-sequence
- `npm run render:flowchart` — сгенерировать только flowchart
- `npm run render:gantt` — сгенерировать только gantt
- `npm run render:er-diagram` — сгенерировать только er-diagram
- `npm run render:state-diagram` — сгенерировать только state-diagram

#### Через make (для macOS/Linux)

- `make install` — установить зависимости
- `make themes` — показать темы
- `make render [THEME=...]` — рендеринг (по умолчанию github-light)
- `make render-all-themes` — рендеринг всех тем
- `make render-open [THEME=...]` — рендеринг и открытие файлов

### Примеры

**Рендеринг одной темы:**
```bash
npm run render:dark
```

**Рендеринг конкретной диаграммы:**
```bash
npm run render:flowchart
```

**Рендеринг диаграммы в конкретной теме:**
```bash
node scripts/render-all.mjs --diagram flowchart --theme github-dark
```

### Доступные диаграммы

- **order-flow**: Flowchart потока заказов
- **payment-sequence**: Sequence diagram процесса платежей
- **flowchart**: Простой flowchart с условиями
- **gantt**: Диаграмма Ганта проекта
- **er-diagram**: ER-диаграмма с сущностями
- **state-diagram**: Диаграмма состояний

**Рендеринг с make:**
```bash
make render THEME=tokyo-night
```

**Просмотр тем:**
```bash
npm run themes
```


## 📄 Лицензия

Этот проект использует `beautiful-mermaid`, лицензированную под MIT License.

Copyright (c) 2026 Craft Docs