import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";

dotenv.config();

export const model = new ChatOpenAI({
  model: "gpt-4o-mini", // cheaper/faster, or "gpt-4" if you want
  temperature: 0,
  apiKey: process.env.OPENAI_API_KEY,
});
