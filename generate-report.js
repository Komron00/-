// generate-report.js - Скрипт для генерации PDF-отчета

const fs = require('fs');
const path = require('path');

console.log('=== Генерация PDF-отчета по проекту ===\n');

// Функция для чтения содержимого файла
function readFile(filePath) {
    return fs.readFileSync(path.join(__dirname, filePath), 'utf8');
}

// Функция для создания Markdown-отчета
function generateMarkdownReport() {
    console.log('1. Создание Markdown-отчета...');
    
    const report = `
# Отчет по проекту: Платформа рейтинга игроков Mobile Legends: Bang Bang

## Общая информация
- **Дата создания**: ${new Date().toLocaleDateString('ru-RU')}
- **Версия проекта**: 1.0.0
- **Статус**: Завершен

## Структура проекта
\`\`\`
.
├── index.html              # Главная страница
├── match-results.html      # Форма добавления результатов
├── styles/
│   ├── main.css           # Основные стили
│   └── form.css           # Стили формы
├── scripts/
│   ├── main.js            # Основной JavaScript
│   └── form.js            # Логика формы
├── api/
│   ├── server.js          # API сервер
│   ├── README.md          # Документация API
├── test-api.js            # Скрипт тестирования API
├── demo-rating-update.js  # Демонстрация обновления рейтинга
├── ocr-demo.js            # Демонстрация OCR обработки
├── package.json           # Зависимости и скрипты
├── README.md             # Основная документация
└── PROJECT_SUMMARY.md    # Финальный отчет
\`\`\`

## Основные компоненты

### 1. Главная страница (index.html)
${readFile('README.md').substring(0, 500)}...

### 2. API сервер (api/server.js)
${readFile('api/server.js').substring(0, 500)}...

### 3. Стили (styles/main.css)
${readFile('styles/main.css').substring(0, 500)}...

### 4. JavaScript (scripts/main.js)
${readFile('scripts/main.js').substring(0, 500)}...

## Демонстрационные скрипты

### Тестирование API
${readFile('test-api.js').substring(0, 300)}...

### OCR демонстрация
${readFile('ocr-demo.js').substring(0, 300)}...

## Заключение

Проект успешно реализован и включает в себя все основные компоненты для создания современной платформы рейтинга игроков Mobile Legends: Bang Bang.

Для запуска проекта используйте команду:
\`\`\`bash
npm run launch
\`\`\`

Для остановки проекта используйте команду:
\`\`\`bash
npm run stop
\`\`\`
`;

    // Сохраняем отчет
    fs.writeFileSync(path.join(__dirname, 'PROJECT_REPORT.md'), report);
    console.log('✅ Markdown-отчет успешно создан: PROJECT_REPORT.md');
    
    return report;
}

// Функция для создания HTML-отчета
function generateHtmlReport(markdownReport) {
    console.log('2. Создание HTML-отчета...');
    
    const htmlReport = `
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Отчет по проекту: Платформа рейтинга MLBB</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            max-width: 1000px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .report-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 20px;
            text-align: center;
        }
        .section {
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            margin-bottom: 20px;
        }
        h1, h2, h3 {
            color: #333;
        }
        pre {
            background: #f8f8f8;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
        }
        code {
            font-family: 'Courier New', monospace;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding: 20px;
            color: #666;
            font-size: 0.9em;
        }
    </style>
</head>
<body>
    <div class="report-header">
        <h1>Отчет по проекту</h1>
        <h2>Платформа рейтинга игроков Mobile Legends: Bang Bang</h2>
        <p>Дата создания: ${new Date().toLocaleDateString('ru-RU')}</p>
    </div>
    
    <div class="section">
        <h2>Общая информация</h2>
        <p>Этот документ содержит сводную информацию о проекте платформы рейтинга игроков Mobile Legends: Bang Bang.</p>
    </div>
    
    <div class="section">
        <h2>Структура проекта</h2>
        <pre>${readFile('README.md').split('## Структура проекта')[1].split('##')[0].trim()}</pre>
    </div>
    
    <div class="section">
        <h2>Основные особенности</h2>
        <ul>
            <li>PTS-система рейтинга игроков</li>
            <li>Performance Score (K/D Impact)</li>
            <li>Система лиг и уровней</li>
            <li>Отслеживание матчей вне MLBB</li>
            <li>Подробная статистика игроков</li>
        </ul>
    </div>
    
    <div class="section">
        <h2>Технические характеристики</h2>
        <ul>
            <li><strong>Frontend</strong>: HTML5, CSS3, JavaScript</li>
            <li><strong>Backend</strong>: Node.js, Express.js</li>
            <li><strong>Хранение данных</strong>: В памяти (демо-версия)</li>
            <li><strong>API</strong>: RESTful архитектура</li>
        </ul>
    </div>
    
    <div class="section">
        <h2>Демонстрационные возможности</h2>
        <p>Проект включает в себя несколько скриптов для демонстрации работы системы:</p>
        <ul>
            <li>Тестирование API (<code>test-api.js</code>)</li>
            <li>Демонстрация обновления рейтинга (<code>demo-rating-update.js</code>)</li>
            <li>Демонстрация OCR обработки (<code>ocr-demo.js</code>)</li>
        </ul>
    </div>
    
    <div class="section">
        <h2>Инструкции по запуску</h2>
        <pre>npm install
npm run launch</pre>
        <p>Сервер будет доступен по адресу: <a href="http://localhost:3000">http://localhost:3000</a></p>
    </div>
    
    <div class="footer">
        <p>© ${new Date().getFullYear()} Платформа рейтинга MLBB. Все права защищены.</p>
    </div>
</body>
</html>
`;

    // Сохраняем HTML-отчет
    fs.writeFileSync(path.join(__dirname, 'PROJECT_REPORT.html'), htmlReport);
    console.log('✅ HTML-отчет успешно создан: PROJECT_REPORT.html');
    
    return htmlReport;
}

// Основная функция
function main() {
    try {
        // Создаем Markdown-отчет
        const markdownReport = generateMarkdownReport();
        
        // Создаем HTML-отчет
        generateHtmlReport(markdownReport);
        
        console.log('\n✅ Все отчеты успешно сгенерированы!');
        console.log('📁 Файлы отчетов:');
        console.log('   • PROJECT_REPORT.md  (Markdown)');
        console.log('   • PROJECT_REPORT.html (HTML)');
        console.log('\n📊 Для преобразования в PDF используйте онлайн-конвертеры или браузер:');
        console.log('   1. Откройте PROJECT_REPORT.html в браузере');
        console.log('   2. Нажмите Ctrl+P (Cmd+P на Mac)');
        console.log('   3. Выберите "Сохранить как PDF"');
        
    } catch (error) {
        console.error('❌ Ошибка при генерации отчета:', error.message);
        process.exit(1);
    }
}

// Запуск
main();