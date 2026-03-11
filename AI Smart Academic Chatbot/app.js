import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/api/chat", async (req, res) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash"
    });

    const result = await model.generateContent(req.body.message);

    const response = result.response.text();

    res.json({ reply: response });

  } catch (error) {
    res.status(500).json({ error: "AI Error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});