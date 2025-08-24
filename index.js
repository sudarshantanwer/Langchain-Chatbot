import readline from "readline";
import { askQuestion } from "./src/chat.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "You > ",
});

console.log("🤖 LangChain Q&A Chatbot");
console.log("Type 'exit' to quit.\n");

rl.prompt();

rl.on("line", async (line) => {
  const input = line.trim();

  if (input.toLowerCase() === "exit") {
    console.log("👋 Goodbye!");
    rl.close();
    return;
  }

  try {
    const response = await askQuestion(input);
    console.log(`Bot > ${response}`);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }

  rl.prompt();
});
