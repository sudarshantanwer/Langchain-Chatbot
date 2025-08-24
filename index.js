import { translateText, translateStream } from "./src/chat.js";

// Simple one-shot call
const result = await translateText("italian", "hi, how are you?");
console.log("\nFinal:", result);

// Streaming version
console.log("\nStreaming:");
await translateStream("spanish", "good morning, my friend!");
