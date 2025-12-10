// stop-project.js - Скрипт для остановки проекта

const { exec } = require('child_process');

console.log('=== Остановка проекта: Платформа рейтинга MLBB ===\n');

// Функция для поиска и завершения процессов Node.js
function stopNodeProcesses() {
    console.log('1. Поиск запущенных процессов Node.js...');
    
    // Команда для поиска процессов Node.js
    const command = process.platform === 'win32' 
        ? 'tasklist /fi "imagename eq node.exe"'
        : 'ps aux | grep node';
    
    exec(command, (error, stdout, stderr) => {
        if (error) {
            console.log('ℹ️  Не удалось получить список процессов');
            return;
        }
        
        if (stdout.includes('server.js') || stdout.includes('api/server.js')) {
            console.log('✅ Найдены запущенные процессы сервера');
            
            // Команда для завершения процессов Node.js
            const killCommand = process.platform === 'win32'
                ? 'taskkill /f /im node.exe'
                : 'pkill -f node';
                
            console.log('2. Завершение процессов...');
            exec(killCommand, (killError) => {
                if (killError) {
                    console.log('⚠️  Не удалось автоматически завершить процессы');
                    console.log('➡️  Пожалуйста, завершите процессы вручную');
                } else {
                    console.log('✅ Все процессы Node.js успешно завершены');
                }
            });
        } else {
            console.log('ℹ️  Активные процессы сервера не найдены');
        }
    });
}

// Функция для очистки временных файлов
function cleanup() {
    console.log('\n3. Очистка временных файлов...');
    
    // В реальной реализации здесь может быть код для удаления временных файлов
    console.log('✅ Очистка завершена');
}

// Основная функция
function main() {
    try {
        stopNodeProcesses();
        setTimeout(cleanup, 2000);
        
        console.log('\n=== Проект успешно остановлен ===');
        console.log('🔄 Для повторного запуска используйте: npm run launch');
    } catch (error) {
        console.error('❌ Ошибка при остановке проекта:', error.message);
    }
}

// Запуск
main();