const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

const bot = new TelegramBot(token, { polling: false });

const sendNotification = async (data) => {
    if (!token || !chatId) {
        console.warn('Telegram credentials missing, skipping notification');
        return;
    }

    const message = `
📩 *Новая заявка с сайта!*

👤 *Имя:* ${data.name}
📞 *Контакт:* ${data.contact}
📝 *Сообщение:* ${data.message || 'Без сообщения'}

🕒 _${new Date().toLocaleString('ru-RU')}_
    `;

    try {
        await bot.sendMessage(chatId, message, { parse_mode: 'Markdown' });
        console.log('Telegram notification sent');
    } catch (err) {
        console.error('Error sending Telegram notification:', err);
    }
};

module.exports = { sendNotification };
