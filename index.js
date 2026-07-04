import TelegramBot from "node-telegram-bot-api";

const bot = new TelegramBot("8821434965:AAFjqJcEJDAIq5XQ8JwpRszFsz6s9NO3HSk", {
  polling: true,
});
bot.onText(/\/start/, (msg) => {
    const chatId = msg.chat.id;
    const firstName = msg.from.first_name;

    bot.sendMessage(
        chatId,
         'Salom, ${firstName}!nnBotimizga /xush  kelibsiz! '
    );
});

console.log("Bot ishga tushdi...");