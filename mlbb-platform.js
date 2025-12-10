#!/usr/bin/env node

// mlbb-platform.js - Универсальный скрипт для управления платформой рейтинга MLBB

const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');

class MLBBPlatformManager {
    constructor() {
        this.serverProcess = null;
    }

    // Отображение главного меню
    showMenu() {
        console.log(`
╔══════════════════════════════════════════════════════════════════════════════╗
║                                                                              ║
║        🎮 ПЛАТФОРМА РЕЙТИНГА ИГРОКОВ MOBILE LEGENDS: BANG BANG              ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  Выберите действие:                                                          ║
║                                                                              ║
║  1. 🚀 Запустить платформу                                                  ║
║  2. 🛑 Остановить платформу                                                 ║
║  3. 🧪 Протестировать API                                                   ║
║  4. 📊 Демонстрация обновления рейтинга                                     ║
║  5. 🔍 Демонстрация OCR обработки                                           ║
║  6. 📋 Генерация отчетов                                                    ║
║  7. ℹ️  Информация о проекте                                                ║
║  8. 📁 Структура проекта                                                    ║
║  0. ❌ Выход                                                                ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝
`);
    }

    // Запуск платформы
    async launchPlatform() {
        console.log('🚀 Запуск платформы рейтинга MLBB...\n');
        
        // Проверка наличия node_modules
        if (!fs.existsSync(path.join(__dirname, 'node_modules'))) {
            console.log('📦 Установка зависимостей...');
            await this.runCommand('npm install');
        }
        
        // Запуск сервера
        this.serverProcess = spawn('node', ['api/server.js'], {
            cwd: process.cwd(),
            stdio: 'inherit'
        });
        
        this.serverProcess.on('spawn', () => {
            console.log('✅ Сервер успешно запущен на порту 3000');
            console.log('🌐 Веб-интерфейс доступен по адресу: http://localhost:3000');
            console.log('🔧 API доступно по адресу: http://localhost:3000/api\n');
            
            // Открытие браузера
            setTimeout(() => {
                this.openBrowser();
            }, 2000);
        });
        
        this.serverProcess.on('error', (error) => {
            console.error('❌ Ошибка запуска сервера:', error.message);
        });
    }

    // Остановка платформы
    stopPlatform() {
        console.log('🛑 Остановка платформы...\n');
        
        const stopCommand = process.platform === 'win32'
            ? 'taskkill /f /im node.exe'
            : 'pkill -f node';
            
        exec(stopCommand, (error) => {
            if (error) {
                console.log('⚠️  Не удалось автоматически остановить процессы');
                console.log('➡️  Пожалуйста, остановите процессы вручную');
            } else {
                console.log('✅ Все процессы успешно остановлены');
            }
        });
    }

    // Тестирование API
    async testAPI() {
        console.log('🧪 Тестирование API...\n');
        await this.runCommand('node test-api.js');
    }

    // Демонстрация обновления рейтинга
    async demoRatingUpdate() {
        console.log('📊 Демонстрация обновления рейтинга...\n');
        await this.runCommand('node demo-rating-update.js');
    }

    // Демонстрация OCR обработки
    async demoOCR() {
        console.log('🔍 Демонстрация OCR обработки...\n');
        await this.runCommand('node ocr-demo.js');
    }

    // Генерация отчетов
    async generateReports() {
        console.log('📋 Генерация отчетов...\n');
        await this.runCommand('npm run report');
    }

    // Отображение информации о проекте
    showProjectInfo() {
        console.log('ℹ️  Информация о проекте:\n');
        require('./project-info.js');
    }

    // Отображение структуры проекта
    showProjectStructure() {
        console.log('📁 Структура проекта:\n');
        
        const structure = `
Платформа рейтинга MLBB/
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
│   └── README.md          # Документация API
├── test-api.js            # Тестирование API
├── demo-rating-update.js   # Демонстрация обновления рейтинга
├── ocr-demo.js            # Демонстрация OCR обработки
├── generate-report.js      # Генерация отчетов
├── project-info.js         # Информация о проекте
├── package.json           # Зависимости и скрипты
├── README.md             # Основная документация
└── PROJECT_SUMMARY.md    # Финальный отчет
`;
        console.log(structure);
    }

    // Открытие браузера
    openBrowser() {
        const { exec } = require('child_process');
        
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

    // Выполнение команды
    runCommand(command) {
        return new Promise((resolve, reject) => {
            const child = exec(command, { cwd: process.cwd() }, (error, stdout, stderr) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({ stdout, stderr });
                }
            });
            
            child.stdout.pipe(process.stdout);
            child.stderr.pipe(process.stderr);
        });
    }

    // Обработка выбора пользователя
    async handleChoice(choice) {
        switch (choice.trim()) {
            case '1':
                await this.launchPlatform();
                break;
            case '2':
                this.stopPlatform();
                break;
            case '3':
                await this.testAPI();
                break;
            case '4':
                await this.demoRatingUpdate();
                break;
            case '5':
                await this.demoOCR();
                break;
            case '6':
                await this.generateReports();
                break;
            case '7':
                this.showProjectInfo();
                break;
            case '8':
                this.showProjectStructure();
                break;
            case '0':
                console.log('👋 До свидания!');
                process.exit(0);
                break;
            default:
                console.log('❌ Неверный выбор. Пожалуйста, попробуйте снова.');
        }
        
        // Пауза перед показом меню
        setTimeout(() => {
            this.showMenu();
            this.promptUser();
        }, 2000);
    }

    // Приглашение пользователя к вводу
    promptUser() {
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        
        rl.question('Введите номер действия: ', (answer) => {
            rl.close();
            this.handleChoice(answer);
        });
    }

    // Запуск менеджера
    run() {
        console.log('🎮 Добро пожаловать в платформу рейтинга игроков Mobile Legends: Bang Bang!\n');
        this.showMenu();
        this.promptUser();
    }
}

// Запуск приложения
if (require.main === module) {
    const manager = new MLBBPlatformManager();
    manager.run();
}

module.exports = MLBBPlatformManager;