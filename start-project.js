// start-project.js - Скрипт для запуска всего проекта

const { spawn } = require('child_process');
const path = require('path');

console.log('=== Запуск проекта: Платформа рейтинга MLBB ===\n');

// Функция для запуска сервера
function startServer() {
    console.log('1. Запуск сервера...');
    
    const serverProcess = spawn('node', ['api/server.js'], {
        cwd: process.cwd(),
        stdio: 'inherit'
    });
    
    serverProcess.on('spawn', () => {
        console.log('✅ Сервер успешно запущен на порту 3000');
        console.log('🌐 Веб-интерфейс доступен по адресу: http://localhost:3000');
        console.log('🔧 API доступно по адресу: http://localhost:3000/api\n');
    });
    
    serverProcess.on('error', (error) => {
        console.error('❌ Ошибка запуска сервера:', error.message);
    });
    
    return serverProcess;
}

// Функция для открытия браузера
function openBrowser() {
    console.log('2. Открытие браузера...');
    
    const { exec } = require('child_process');
    
    // Определяем команду для открытия браузера в зависимости от ОС
    let openCommand;
    if (process.platform === 'win32') {
        openCommand = 'start http://localhost:3000';
    } else if (process.platform === 'darwin') {
        openCommand = 'open http://localhost:3000';
    } else {
        openCommand = 'xdg-open http://localhost:3000';
    }
    
    exec(openCommand, (error) => {
        if (error) {
            console.log('ℹ️  Не удалось автоматически открыть браузер');
            console.log('➡️  Пожалуйста, откройте вручную: http://localhost:3000');
        } else {
            console.log('✅ Браузер открыт успешно');
        }
    });
}

// Функция для вывода инструкций
function showInstructions() {
    console.log('\n=== Инструкции по использованию ===');
    console.log('📋 Главная страница: http://localhost:3000');
    console.log('📝 Добавление результатов: http://localhost:3000/match-results.html');
    console.log('🔧 API эндпоинты:');
    console.log('   • GET  /api/players - получить список игроков');
    console.log('   • GET  /api/players/{id} - получить информацию об игроке');
    console.log('   • PUT  /api/players/{id}/rating - обновить рейтинг игрока');
    console.log('   • GET  /api/matches - получить список матчей');
    console.log('   • POST /api/matches - добавить результат матча');
    console.log('   • GET  /api/leagues - получить список лиг');
    console.log('\n🧪 Демонстрационные скрипты:');
    console.log('   • node test-api.js - тестирование API');
    console.log('   • node demo-rating-update.js - демонстрация обновления рейтинга');
    console.log('   • node ocr-demo.js - демонстрация OCR обработки');
    console.log('\n⏹️  Для остановки сервера нажмите Ctrl+C');
}

// Основная функция запуска
function main() {
    try {
        // Запуск сервера
        const server = startServer();
        
        // Небольшая задержка перед открытием браузера
        setTimeout(() => {
            openBrowser();
            showInstructions();
        }, 3000);
        
        // Обработка сигналов завершения
        process.on('SIGINT', () => {
            console.log('\n\n🛑 Получен сигнал завершения. Остановка сервера...');
            server.kill();
            process.exit(0);
        });
        
    } catch (error) {
        console.error('❌ Ошибка при запуске проекта:', error.message);
        process.exit(1);
    }
}

// Запуск проекта
main();