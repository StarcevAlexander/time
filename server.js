const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Для обслуживания статических файлов

// API endpoint для получения времени
app.get('/api/time', (req, res) => {
    const now = new Date();

    const timeData = {
        timestamp: now.toISOString(),
        time: now.toLocaleTimeString('ru-RU'),
        date: now.toLocaleDateString('ru-RU'),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        unix: now.getTime()
    };

    console.log('🕐 Запрос времени:', timeData.time);
    res.json(timeData);
});

// Обслуживаем главную страницу
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check для Render
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🕐 Сервер времени запущен!`);
    console.log(`📍 Локально: http://localhost:${PORT}`);
    console.log(`⏰ Эндпоинт времени: http://localhost:${PORT}/api/time`);
});