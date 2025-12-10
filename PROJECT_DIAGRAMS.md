# Диаграммы архитектуры проекта

## 1. Общая архитектура системы

```mermaid
graph TD
    A[Пользователь] --> B[Веб-браузер]
    B --> C[HTML/CSS/JS Frontend]
    C --> D[Node.js/Express Backend]
    D --> E[(База данных)]
    D --> F[OCR Engine]
    D --> G[Файловая система]
    
    H[Администратор] --> I[Панель администратора]
    I --> D
    
    J[API клиенты] --> K[RESTful API]
    K --> D
```

## 2. Структура базы данных

```mermaid
erDiagram
    PLAYERS ||--o{ MATCHES_PLAYED : "участвует"
    PLAYERS ||--o{ PLAYER_STATS : "имеет"
    LEAGUES ||--o{ PLAYERS : "содержит"
    MATCHES ||--o{ MATCHES_PLAYED : "включает"
    TEAMS ||--o{ PLAYERS : "состоит из"
    TEAMS ||--o{ MATCHES : "участвует в"
    
    PLAYERS {
        string id PK
        string name
        int pts
        string league_id FK
        float kda
        float winrate
        int matches_played
        datetime last_updated
    }
    
    LEAGUES {
        string id PK
        string name
        int min_pts
        int max_pts
        int level
    }
    
    MATCHES {
        string id PK
        datetime date
        string team_a_id FK
        string team_b_id FK
        string result
        string status
    }
    
    MATCHES_PLAYED {
        string player_id FK
        string match_id FK
        int kills
        int deaths
        int assists
        int damage
        int gold
        boolean mvp
    }
    
    PLAYER_STATS {
        string player_id FK
        string stat_type
        float value
        datetime recorded_at
    }
    
    TEAMS {
        string id PK
        string name
        string captain_id FK
        datetime created_at
    }
```

## 3. Поток данных при добавлении результата матча

```mermaid
sequenceDiagram
    participant U as Пользователь
    participant F as Frontend
    participant B as Backend/API
    participant O as OCR Engine
    participant D as База данных
    
    U->>F: Загружает скриншот
    F->>B: Отправляет файл и данные
    B->>O: Передает изображение для OCR
    O-->>B: Возвращает распознанные данные
    B->>B: Валидирует данные
    B->>D: Сохраняет результаты матча
    D-->>B: Подтверждает сохранение
    B-->>F: Возвращает статус успеха
    F-->>U: Показывает подтверждение
```

## 4. Алгоритм расчета PTS

```mermaid
graph LR
    A[Результат матча] --> B{Победа?}
    B -->|Да| C[+25 PTS]
    B -->|Нет| D[-20 PTS]
    
    E[Уровень соперника] --> F{>5?}
    F -->|Да| G[±5 PTS]
    F -->|Нет| H[0 PTS]
    
    I[Разрыв PTS] --> J{>100?}
    J -->|Да| K[±10 PTS]
    J -->|Нет| L[0 PTS]
    
    M[Performance Score] --> N{>80?}
    N -->|Да| O[±10 PTS]
    N -->|<30| P[±10 PTS]
    N -->|30-80| Q[0 PTS]
    
    C --> R[Суммирование]
    D --> R
    G --> R
    H --> R
    K --> R
    L --> R
    O --> R
    P --> R
    Q --> R
    
    R --> S[Итоговое изменение PTS]
```

## 5. Структура API

```mermaid
graph LR
    A[API Endpoints] --> B[Players]
    A --> C[Matches]
    A --> D[Leagues]
    A --> E[Teams]
    A --> F[Statistics]
    
    B --> B1[GET /players]
    B --> B2[GET /players/{id}]
    B --> B3[PUT /players/{id}/rating]
    B --> B4[GET /players/{id}/stats]
    
    C --> C1[GET /matches]
    C --> C2[POST /matches]
    C --> C3[GET /matches/{id}]
    C --> C4[PUT /matches/{id}]
    
    D --> D1[GET /leagues]
    D --> D2[GET /leagues/{id}/players]
    
    E --> E1[GET /teams]
    E --> E2[POST /teams]
    E --> E3[GET /teams/{id}]
    
    F --> F1[GET /stats/leaderboard]
    F --> F2[GET /stats/performance]
```

## 6. Компоненты пользовательского интерфейса

```mermaid
graph TD
    A[Главная страница] --> B[Навигация]
    A --> C[Герой-секция]
    A --> D[PTS-система]
    A --> E[Performance Score]
    A --> F[Лиги и уровни]
    A --> G[Система матчей]
    A --> H[Статистика]
    A --> I[Футер]
    
    J[Форма добавления результатов] --> K[Выбор типа матча]
    J --> L[Ввод названия команды]
    J --> M[Результат матча]
    J --> N[Статистика игрока]
    J --> O[Загрузка скриншота]
    J --> P[Отправка формы]
```

## 7. Модули backend

```mermaid
graph TD
    A[Main Server] --> B[API Routes]
    A --> C[Middleware]
    A --> D[Database Layer]
    A --> E[File Processing]
    A --> F[OCR Integration]
    A --> G[Business Logic]
    
    B --> B1[Players Router]
    B --> B2[Matches Router]
    B --> B3[Leagues Router]
    
    C --> C1[Auth Middleware]
    C --> C2[Validation Middleware]
    C --> C3[Error Handling]
    
    D --> D1[Players Model]
    D --> D2[Matches Model]
    D --> D3[Leagues Model]
    
    E --> E1[File Upload]
    E --> E2[File Validation]
    E --> E3[File Storage]
    
    F --> F1[Tesseract OCR]
    F --> F2[Image Preprocessing]
    F --> F3[Text Extraction]
    
    G --> G1[PTS Calculation]
    G --> G2[Performance Score]
    G --> G3[League Assignment]
```

## 8. Деплой и CI/CD

```mermaid
graph LR
    A[Разработка] --> B[Тестирование]
    B --> C{Пройдены тесты?}
    C -->|Да| D[Сборка]
    C -->|Нет| E[Исправление ошибок]
    E --> B
    D --> F[Деплой на staging]
    F --> G[Тестирование на staging]
    G --> H{Пройдены тесты?}
    H -->|Да| I[Деплой на production]
    H -->|Нет| J[Откат и исправление]
    J --> F
    I --> K[Мониторинг]
```