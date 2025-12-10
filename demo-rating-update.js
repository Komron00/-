// demo-rating-update.js - Демонстрация обновления рейтинга игрока

const axios = require('axios');

// Базовый URL API
const API_BASE_URL = 'http://localhost:3000/api';

async function demoRatingUpdate() {
    try {
        console.log('Демонстрация обновления рейтинга игрока...\n');
        
        // 1. Получить список игроков
        console.log('1. Получение списка игроков...');
        const playersResponse = await axios.get(`${API_BASE_URL}/players`);
        console.log('Успешно получено', playersResponse.data.players.length, 'игроков\n');
        
        // 2. Выберем первого игрока для обновления рейтинга
        const player = playersResponse.data.players[0];
        console.log('2. Обновление рейтинга для игрока:', player.name);
        console.log('Текущие PTS:', player.pts);
        console.log('Текущая лига:', player.league);
        console.log('');
        
        // 3. Обновим рейтинг игрока (например, после победы)
        console.log('3. Отправка запроса на обновление рейтинга...');
        const updateResponse = await axios.put(`${API_BASE_URL}/players/${player.id}/rating`, {
            matchResult: 'win',
            opponentLevel: 'Gold',
            performanceScore: 85
        });
        
        console.log('Рейтинг успешно обновлен!');
        console.log('Изменение PTS:', updateResponse.data.ptsChange);
        console.log('Новые PTS:', updateResponse.data.newPts);
        console.log('Новая лига:', updateResponse.data.league);
        console.log('');
        
        // 4. Получим обновленную информацию об игроке
        console.log('4. Получение обновленной информации об игроке...');
        const updatedPlayerResponse = await axios.get(`${API_BASE_URL}/players/${player.id}`);
        const updatedPlayer = updatedPlayerResponse.data;
        
        console.log('Обновленная информация:');
        console.log('Игрок:', updatedPlayer.name);
        console.log('PTS:', updatedPlayer.pts);
        console.log('Лига:', updatedPlayer.league);
        console.log('KDA:', updatedPlayer.kda);
        console.log('Winrate:', updatedPlayer.winrate + '%');
        console.log('Сыграно матчей:', updatedPlayer.matchesPlayed);
        console.log('');
        
        console.log('Демонстрация завершена успешно!');
        
    } catch (error) {
        console.error('Ошибка при демонстрации обновления рейтинга:', error.message);
        if (error.response) {
            console.error('Статус ошибки:', error.response.status);
            console.error('Данные ошибки:', error.response.data);
        }
    }
}

// Запуск демонстрации
demoRatingUpdate();