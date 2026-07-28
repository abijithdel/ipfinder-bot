const { Telegraf } = require("telegraf");
const { getData } = require("./src/api");
require("dotenv").config();
const validator = require("validator");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply("👋 Welcome");
});

bot.help((ctx) => {
  ctx.reply("Send /start and enter an IP address (e.g., 8.8.8.8).");
});

bot.on("text", async (ctx) => {
  const msg = ctx.message.text.trim();
  if (validator.isIP(msg, 4)) {
    const ms = await getData(msg);
    ctx.reply(ms);
  }
});

(async () => {
  await bot.telegram.setMyCommands([
    { command: "start", description: "Start the bot" },
    { command: "help", description: "Help" },
  ]);
  bot.launch();
  console.log("Bot started");
  console.log(await bot.telegram.getMyCommands());
  console.log("Bot started!");
})();

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
