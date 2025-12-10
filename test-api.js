// test-api.js - Скрипт для тестирования API

const axios = require('axios');
const fs = require('fs');

// Базовый URL API
const API_BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
    try {
        console.log('Тестирование API платформы рейтинга MLBB...\n');
        
        // 1. Получить список игроков
        console.log('1. Получение списка игроков...');
        const playersResponse = await axios.get(`${API_BASE_URL}/players`);
        console.log('Успешно получено', playersResponse.data.players.length, 'игроков\n');
        
        // 2. Получить информацию об одном игроке
        console.log('2. Получение информации об игроке...');
        const playerId = playersResponse.data.players[0].id;
        const playerResponse = await axios.get(`${API_BASE_URL}/players/${playerId}`);
        console.log('Игрок:', playerResponse.data.name);
        console.log('PTS:', playerResponse.data.pts);
        console.log('Лига:', playerResponse.data.league);
        console.log('KDA:', playerResponse.data.kda);
        console.log('');
        
        // 3. Получить список лиг
        console.log('3. Получение списка лиг...');
        const leaguesResponse = await axios.get(`${API_BASE_URL}/leagues`);
        console.log('Успешно получено', leaguesResponse.data.length, 'лиг\n');
        
        // 4. Получить список матчей
        console.log('4. Получение списка матчей...');
        const matchesResponse = await axios.get(`${API_BASE_URL}/matches`);
        console.log('Успешно получено', matchesResponse.data.length, 'матчей\n');
        
        console.log('Все тесты успешно пройдены!');
        
    } catch (error) {
        console.error('Ошибка при тестировании API:', error.message);
        if (error.response) {
            console.error('Статус ошибки:', error.response.status);
            console.error('Данные ошибки:', error.response.data);
        }
    }
}

// Запуск тестов
testAPI();