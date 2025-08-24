import { ChatPromptTemplate } from "@langchain/core/prompts";

const systemTemplate = "You are a helpful AI assistant. Answer questions clearly and concisely.";

export const promptTemplate = ChatPromptTemplate.fromMessages([
  ["system", systemTemplate],
  ["user", "{text}"],
]);
