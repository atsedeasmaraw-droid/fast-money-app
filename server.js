const TelegramBot = require('node-telegram-bot-api');

const TOKEN = '9257358340:AAFgWHeAQxXDtiKLfF05LRNrONN6ioH5cjs';
const bot = new TelegramBot(TOKEN, { polling: true });

const WEB_APP_URL = 'https://fast-money-app.onrender.com'; 

bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const userName = msg.chat.first_name || 'ወዳጅ';

    const welcomeMessage = `ሰላም ሰላም ${userName} 👋!\n\nወደ **Fast Money** ቴሌግራም ሚኒ አፕ በደህና መጡ። ከታች ባለው ቁልፍ በመጫን ገንዘብ ማግኘት ይጀምሩ!`;

    const opts = {
        reply_markup: {
            inline_keyboard: [
                [{ text: '🚀 Fast Money ဖွင့်ရန် (Open App)', web_app: { url: WEB_APP_URL } }],
                [{ text: '📢 Official Channel', url: 'https://t.me/fast_moneyearn' }]
            ]
        }
    };

    bot.sendMessage(chatId, welcomeMessage, opts);
});

console.log('Fast Money Bot is running successfully...');
