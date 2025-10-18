import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Initialize Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/generate", async (req, res) => {
  // server.js - Inside the app.post("/generate", ...) block

try {
  const { query, intent, tone } = req.body;

  // Use the correct model name
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
    You are a helpful AI prompt generator.
    The user’s goal is: "${query}"
    Intent: ${intent}
    Tone: ${tone}

    Create a perfect prompt the user can use to get great results from an AI assistant.
    Keep it natural and structured.
  `;

  // --- SIMPLIFIED API CALL ---
  // Just pass the prompt string directly
  const result = await model.generateContent(prompt);
  const response = await result.response;
  const generatedPrompt = response.text();
  // --- END OF SIMPLIFICATION ---

  res.json({ prompt: generatedPrompt });
} catch (error) {
  console.error("Error calling Gemini API:", error);
  res.status(500).json({ error: "Error generating prompt." });
}
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ PromptCraft AI backend running on http://localhost:${PORT}`);
});
