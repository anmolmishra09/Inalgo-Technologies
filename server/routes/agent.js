
const express = require("express");
const OpenAI = require("openai");

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Aura Agent API is ready",
  });
});

// AI Chat Endpoint
router.post("/ask", async (req, res) => {
  try {
    const { question, history = [] } = req.body;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    const messages = [
      {
        role: "system",
        content: `You are Aura Agent, the official AI assistant of Inalgo Technologies.

Your responsibilities:
- Help users with technology and software development.
- Explain AI, automation, websites and digital solutions.
- Help with business strategy and productivity.
- Assist with coding and debugging.
- Be professional, friendly and accurate.
- Keep answers clear and structured.
- Never claim to have performed actions you have not performed.`,
      },

      ...history
        .filter(
          (message) =>
            ["user", "assistant"].includes(message.role) &&
            typeof message.content === "string"
        )
        .slice(-20)
        .map((message) => ({
          role: message.role,
          content: message.content.slice(0, 10000),
        })),

      {
        role: "user",
        content: question.trim().slice(0, 10000),
      },
    ];

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      messages,
      temperature: 0.7,
      max_tokens: 1500,
    });

    const answer =
      completion.choices[0]?.message?.content ||
      "Sorry, I couldn't generate a response.";

    return res.json({
      success: true,
      answer,
    });

  } catch (error) {
    console.error("Aura Agent error:", error.message);

    return res.status(500).json({
      success: false,
      message: "AI service temporarily unavailable",
    });
  }
});

module.exports = router;
