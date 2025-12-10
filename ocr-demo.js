// ocr-demo.js - Демонстрация OCR обработки скриншотов результатов матчей

// Имитация OCR библиотеки
class OCRSimulator {
    // Имитация распознавания текста на изображении
    static async recognize(imageBuffer) {
        // В реальной реализации здесь будет использование Tesseract.js или другого OCR движка
        console.log('Выполняется OCR анализ изображения...');
        
        // Имитация задержки обработки
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Возвращаем имитацию распознанных данных
        return {
            text: `
                Мобильные легенды: Bang Bang
                Турнир: Профессиональная лига
                Дата: 2023-10-15
                Команда А: Alpha Stars
                Команда Б: Beta Warriors
                Результат: Победа
                Счет: 15 - 8
                MVP: ProGamer
                Убийства: 45
                Смерти: 23
                Помощь: 67
                Урон: 85420
                Золото: 125430
            `,
            confidence: 0.95 // Уверенность в распознавании
        };
    }
    
    // Извлечение статистики из распознанного текста
    static extractStats(ocrResult) {
        console.log('Извлечение статистики из OCR результата...');
        
        const text = ocrResult.text;
        const stats = {};
        
        // Извлечение основных метрик с помощью регулярных выражений
        const killsMatch = text.match(/Убийства:\s*(\d+)/);
        const deathsMatch = text.match(/Смерти:\s*(\d+)/);
        const assistsMatch = text.match(/Помощь:\s*(\d+)/);
        const damageMatch = text.match(/Урон:\s*(\d+)/);
        const goldMatch = text.match(/Золото:\s*(\d+)/);
        const resultMatch = text.match(/Результат:\s*(\w+)/);
        const mvpMatch = text.match(/MVP:\s*(\w+)/);
        
        stats.kills = killsMatch ? parseInt(killsMatch[1]) : 0;
        stats.deaths = deathsMatch ? parseInt(deathsMatch[1]) : 0;
        stats.assists = assistsMatch ? parseInt(assistsMatch[1]) : 0;
        stats.damage = damageMatch ? parseInt(damageMatch[1]) : 0;
        stats.gold = goldMatch ? parseInt(goldMatch[1]) : 0;
        stats.result = resultMatch ? resultMatch[1].toLowerCase() : 'unknown';
        stats.mvp = !!mvpMatch;
        
        // Расчет дополнительных метрик
        stats.kda = stats.deaths > 0 ? 
            parseFloat(((stats.kills + stats.assists) / stats.deaths).toFixed(2)) : 
            stats.kills + stats.assists;
            
        stats.kp = parseFloat(((stats.kills + stats.assists) / 70 * 100).toFixed(1)); // Предположим, всего 70 убийств
        
        return stats;
    }
}

// Демонстрация OCR обработки
async function demoOCRProcessing() {
    try {
        console.log('=== Демонстрация OCR обработки скриншотов ===\n');
        
        // 1. Имитация загрузки изображения
        console.log('1. Загрузка скриншота результатов матча...');
        // В реальной реализации здесь будет загрузка файла
        
        // 2. OCR обработка
        console.log('2. Выполнение OCR анализа...');
        const ocrResult = await OCRSimulator.recognize(null); // null вместо реального буфера изображения
        
        console.log('Распознанный текст:');
        console.log(ocrResult.text);
        console.log('Уверенность:', (ocrResult.confidence * 100).toFixed(1) + '%\n');
        
        // 3. Извлечение статистики
        console.log('3. Извлечение статистики...');
        const stats = OCRSimulator.extractStats(ocrResult);
        
        console.log('Извлеченная статистика:');
        console.log('- Результат:', stats.result);
        console.log('- Убийства:', stats.kills);
        console.log('- Смерти:', stats.deaths);
        console.log('- Помощь:', stats.assists);
        console.log('- KDA:', stats.kda);
        console.log('- Урон:', stats.damage);
        console.log('- Золото:', stats.gold);
        console.log('- Участие в убийствах:', stats.kp + '%');
        console.log('- MVP:', stats.mvp ? 'Да' : 'Нет');
        console.log('');
        
        // 4. Подготовка данных для API
        console.log('4. Подготовка данных для отправки в API...');
        const matchData = {
            teamName: "Alpha Stars",
            opponentTeam: "Beta Warriors",
            result: stats.result,
            stats: {
                kills: stats.kills,
                deaths: stats.deaths,
                assists: stats.assists,
                damage: stats.damage,
                kp: stats.kp
            }
        };
        
        console.log('Подготовленные данные:');
        console.log(JSON.stringify(matchData, null, 2));
        console.log('');
        
        // 5. Отправка данных в API (имитация)
        console.log('5. Отправка данных в API (имитация)...');
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('Данные успешно отправлены в систему рейтинга!');
        console.log('');
        
        // 6. Расчет Performance Score
        console.log('6. Расчет Performance Score...');
        const performanceScore = calculatePerformanceScore(stats);
        console.log('Performance Score:', performanceScore.toFixed(1) + '/100');
        console.log('');
        
        // 7. Расчет PTS
        console.log('7. Расчет PTS для игроков...');
        const ptsChange = calculatePTS(stats.result === 'победа' || stats.result === 'win', 5, 150, performanceScore);
        console.log('Изменение PTS:', (stats.result === 'победа' || stats.result === 'win' ? '+' : '') + ptsChange);
        console.log('');
        
        console.log('=== Демонстрация OCR обработки завершена успешно! ===');
        
    } catch (error) {
        console.error('Ошибка при демонстрации OCR обработки:', error.message);
    }
}

// Функция расчета Performance Score
function calculatePerformanceScore(stats) {
    // Нормализация метрик к диапазону 0-100
    const normalizedKDA = Math.min(100, (stats.kda / 5) * 100); // Предполагаем максимальный KDA = 5
    const normalizedKP = Math.min(100, stats.kp); // Участие уже в процентах
    const normalizedDamage = Math.min(100, (stats.damage / 100000) * 100); // Предполагаем максимальный урон = 100000
    
    // Взвешенный расчет Performance Score
    const performanceScore = (
        normalizedKDA * 0.3 +
        normalizedKP * 0.2 +
        normalizedDamage * 0.3 +
        (stats.mvp ? 100 : 50) * 0.2 // MVP дает бонус
    );
    
    return performanceScore;
}

// Функция расчета PTS (упрощенная версия из server.js)
function calculatePTS(win, opponentLevel, scoreDifference, performanceScore) {
    let basePoints = win ? 25 : -20;
    
    // Модификатор уровня соперника
    if (opponentLevel > 5) basePoints += win ? 5 : -5;
    if (opponentLevel > 8) basePoints += win ? 5 : -5;
    
    // Модификатор разницы очков
    if (scoreDifference > 100 && !win) basePoints += 10;
    if (scoreDifference < -100 && win) basePoints += 10;
    
    // Модификатор персональной эффективности
    if (performanceScore > 80) basePoints += win ? 10 : -10;
    if (performanceScore < 30) basePoints += win ? -10 : 10;
    
    return Math.max(basePoints, win ? 20 : -25); // Минимальные значения
}

// Запуск демонстрации
demoOCRProcessing();