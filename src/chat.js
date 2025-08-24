import { model } from "./model.js";
import { promptTemplate } from "./prompt.js";

export async function askQuestion(text) {
  const promptValue = await promptTemplate.invoke({ text });

  const response = await model.invoke(promptValue);

  return response.content;
}

// Streaming Q&A (optional)
export async function askStream(text) {
  const promptValue = await promptTemplate.invoke({ text });

  const stream = await model.stream(promptValue);

  for await (const chunk of stream) {
    process.stdout.write(chunk.content);
  }

  console.log("\n");
}
