const TelegramBot = require('node-telegram-bot-api');
const http = require('http');

const TOKEN = '9257358340:AAFgWhEAqxXDTiKLf05LRN0c3o-zF_N742U';
const bot = new TelegramBot(TOKEN, { polling: true });

// Simple HTTP server to satisfy Render port binding requirement
const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Fast Money Mini App Bot is running!\n');
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (text === '/start') {
    bot.sendMessage(chatId, "እንኳን ወደ Fast Money በሰላም መጡ! 🚀\n\nእዚህ ጋር በመጫን ገንዘብ ማግኘት ይጀምሩ።", {
      reply_markup: {
        inline_keyboard: [
          [
            { text: "🚀 Open App / አፕሊኬሽኑን ክፈት", web_app: { url: "https://fast-money-app.onrender.com" } }
          ],
          [
            { text: "📢 Official Channel", url: "https://t.me/fast_moneyearn" },
            { text: "💡 Task Channel", url: "https://t.me/Alphatech_earn" }
          ]
        ]
      }
    });
  }
});
