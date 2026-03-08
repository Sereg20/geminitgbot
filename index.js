import { GoogleGenAI } from "@google/genai";
import TelegramBot from "node-telegram-bot-api";
import 'dotenv/config';

// =============================
// Environment variables
// =============================

const TELEGRAM_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

// =============================
// Initialize AI client
// =============================

const ai = new GoogleGenAI({});

// =============================
// Telegram Bot Setup
// =============================

const bot = new TelegramBot(TELEGRAM_TOKEN, {
  polling: true
});

// =============================
// Helper function: AI response
// =============================

async function askAI(text) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: text
  });

  return response.text;
}

// =============================
// Bot message handler
// =============================

bot.on("message", async (msg) => {
  try {
    const chatId = msg.chat.id;
    const userText = msg.text;

    if (!userText) return;

    // Optional: command handling
    if (userText.startsWith("/start")) {
      await bot.sendMessage(
        chatId,
        "👋 Hi! Send me any question and I will answer using AI."
      );
      return;
    }

    // Show typing indicator
    bot.sendChatAction(chatId, "typing");

    const answer = await askAI(userText);

    await bot.sendMessage(chatId, answer);

  } catch (err) {
    console.error(err);
    bot.sendMessage(msg.chat.id, "❌ Error generating response.");
  }
});

// =============================
// Start bot
// =============================

console.log("🤖 Telegram AI bot is running...");