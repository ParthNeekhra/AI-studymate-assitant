
import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static("public"));

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// AI chatbot endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { question, mode } = req.body;

    if (
      typeof question !== "string" ||
      !question.trim() ||
      question.length > 5000
    ) {
      return res.status(400).json({
        error: "Please enter a valid question."
      });
    }

    const instructions = {
      explain: "Explain the topic in simple language with examples.",
      notes: "Create clear and concise study notes.",
      quiz: "Generate five multiple-choice questions with four options each. Include the correct answers and short explanations after the questions.",
      summary: "Summarize the given text into important points."
    };

    const selectedMode = instructions[mode] || instructions.explain;

    const prompt = `
      You are StudyMate AI, a helpful educational assistant.

      Follow these instructions:
      ${selectedMode}

      Keep your response easy to understand.
      Use headings and bullet points where useful.

      Student's question:
      ${question}
    `;

    // Send request to Gemini
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt
    });

    // Return Gemini's answer
    res.json({
      answer: response.text
    });

  } catch (error) {
    console.error("Gemini API error:", error.message);

    res.status(500).json({
      error: "Unable to generate an answer. Check your API key, model access and API usage limits."
    });
  }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`StudyMate AI running at http://localhost:${PORT}`);
});
