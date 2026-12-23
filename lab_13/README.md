# Лабораторна робота №13 — Angular-додаток з серверною частиною

**Проєкт «Акустична варта» · Веб-програмування**

Full-stack вебзастосунок для моніторингу та керування акустичними сенсорами: Angular 21.2 (standalone, signals, HttpClient, FormsModule, Router), Express 5, Mongoose 9.13.2, MongoDB Atlas[cite: 9].

## 1. Структура

```text
lab_13/
├── frontend/
│   ├── angular.json
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── app/
│       │   ├── app.component.ts
│       │   ├── app.config.ts
│       │   ├── app.routes.ts
│       │   ├── models/sensor.ts
│       │   ├── services/sensor-api.service.ts
│       │   └── sensors/ (TS, HTML, CSS)
│       ├── environments/
│       ├── main.ts
│       └── styles.css
├── backend/
│   ├── src/ (Express, Mongoose, маршрути)
│   ├── data/sensors.json
│   ├── scripts/seed.js
│   ├── test/
│   ├── requests.http
│   ├── .env.example
│   └── package.json
├── screenshots/
├── report.md
└── README.md

```

## 2. Підготовка та конфігурація

1. Відкрито папку `lab_13` у VS Code (`backend` і `frontend` мають власні залежності та `package-lock.json`).


2. Використано сумісну версію Node.js (22.x / 24.x).


3. У MongoDB Atlas використано наявний кластер, користувача з правами `readWrite` та налаштований доступ за IP.



## 3. Запуск backend локально

У першому терміналі (`lab_13/backend`):

```sh
npm install
npm test
Copy-Item .env.example .env

```

У файлі `backend/.env` задано змінні середовища (сам файл у Git не додається):

```dotenv
PORT=3000
MONGODB_URI=mongodb+srv://<USER>:<PASSWORD>@<HOST>/acoustic_guard?retryWrites=true&w=majority
MONGODB_DB=acoustic_guard
SEED_ON_START=true
CORS_ORIGIN=http://localhost:4200

```

Запуск:

```sh
npm start

```

Фактичний вивід при запуску: підключення до MongoDB (`acoustic_guard`), пропуск повторного seed (колекція `sensors` уже містить записи) та `HTTP port 3000`.

## 4. Запуск Angular локально

У другому терміналі (`lab_13/frontend`):

```sh
npm install
npm start

```

Застосунок доступний за адресою http://localhost:4200/sensors з `apiUrl: 'http://localhost:3000/api/sensors'` у `src/environments/environment.development.ts`.

## 5. Перевірка роботи та вирішені проблеми

* **CORS:** перевірено налаштування `CORS_ORIGIN=http://localhost:4200` у `backend/.env` та middleware `cors` у `backend/src/app.js`.


* **Конфлікт порту 3000:** під час діагностики виявлено сторонній процес попередньої лабораторної, який займав порт `3000` і повертав `400`/`404`; після його зупинки та перезапуску `lab_13/backend` запити запрацювали.


* **Фактичні дані на `/sensors`:** завантажено 30 сенсорів (`Sensor-001` … `Sensor-030`), зведена статистика: 30 всього, 15 активних, 10 неактивних, 5 із зарядом < 20%, середній заряд 56.5%, середній шум 62 дБ, максимальний шум 94 дБ.
* **CRUD і фільтри:** перевірено пошук, фільтрацію за статусом, сортування, створення/редагування/видалення тестового запису та поведінку при зупинці backend.

## 6. GitHub та розгортання (Render)

* Папка `lab_13` додається в репозиторій поруч із `lab_12` без `backend/.env`, `node_modules`, `dist` та `.angular`.


* Для розгортання backend (Web Service) та frontend (Static Site) на Render використовуються `Root Directory` `lab_13/backend` і `lab_13/frontend`, правило rewrite `/* -> /index.html` та оновлений `CORS_ORIGIN`.



## 7. Звіт та скріншоти

* Деталі посилань і результатів перевірок зафіксовано у `report.md`.


* Скріншоти інтерфейсу, запитів у DevTools та стану колекції в Atlas збережено в `screenshots/` (без URI, паролів і токенів).
![alt text](<screenshots/Знімок екрана 2026-12-23 231255.png>)
![alt text](<screenshots/Знімок екрана 2026-12-23 231340.png>)
![alt text](<screenshots/Знімок екрана 2026-12-23 231357.png>)