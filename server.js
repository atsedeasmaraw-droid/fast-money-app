const TelegramBot = require('node-telegram-bot-api');
const http = require('http');

const TOKEN = '9257358340:AAGTvpMq4m4JNtsHOOYjMcCH-RQxprOL8sM';
const bot = new TelegramBot(TOKEN, { polling: true });

const PORT = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Fast Money Mini App Bot is running!\n');
});

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  
  // ፎቶው ከ GitHub እንዲነሳ የተደረገ ትክክለኛ ሊንክ
  const photoUrl = 'https://raw.githubusercontent.com/atsedeasmaraw-droid/fast-money-app/main/logo.jpg';
  
  const caption = `🔥 *Welcome to Fast Money Mini App!* 🚀\n\n` +
                  `እንኳን ደህና መጡ! 💵 ቪዲዮዎችን በመመልከት እስከ 50,000 ETB ያግኙ!\n` +
                  `Earn up to 50,000 ETB by watching and completing tasks!\n\n` +
                  `ጓደኞችዎን ይጋብዙ እና ተጨማሪ ቦነስ ያግኙ።\n` +
                  `Invite friends and earn extra bonuses.\n\n` +
                  `የዛሬ ቪዲዮዎችን ይክፈቱ፣ ቻናላችንን ይከተሉ!\n` +
                  `Unlock today's videos and follow our channel!\n\n` +
                  `ከታች ያለውን ቁልፍ በመንካት Mini App ይግቡ።\n` +
                  `Tap the button below to open the Mini App.`;

  // ፎቶውን ከመላኩ በፊት ሎግ እንዲያደርግ እና ከዛም sendPhoto እንዲጠቀም
  bot.sendPhoto(chatId, photoUrl, {
    caption: caption,
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [
          { text: "🚀 Open Fast Money App", web_app: { url: "https://fast-money-app.onrender.com" } }
        ]
      ]
    }
  }).catch((error) => {
    console.log("Photo send error: ", error.response?.body || error.message);
    // ፎቶው ካልተጫነ የትኛው ስህተት እንደፈጠረ አሳይቶ በጽሑፍ አማራጭ ይሰጣል
    bot.sendMessage(chatId, caption, {
      parse_mode: 'Markdown',
      reply_markup: {
        inline_keyboard: [
          [
            { text: "🚀 Open Fast Money App", web_app: { url: "https://fast-money-app.onrender.com" } }
          ]
        ]
      }
    });
  });
});
