import { model } from "./model.js";
import { promptTemplate } from "./prompt.js";

export async function translateText(language, text) {
  const promptValue = await promptTemplate.invoke({ language, text });

  const response = await model.invoke(promptValue);

  return response.content;
}

// Streaming example (optional)
export async function translateStream(language, text) {
  const promptValue = await promptTemplate.invoke({ language, text });

  const stream = await model.stream(promptValue);

  for await (const chunk of stream) {
    process.stdout.write(chunk.content); // prints partial tokens
  }
}
