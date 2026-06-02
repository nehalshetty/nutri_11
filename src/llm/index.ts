import { LLMMessage, LLMProvider } from "./types";
import { GeminiProvider } from "./providers/gemini";
// TODO: import { OpenAIProvider } from "./providers/openai";
// TODO: import { AnthropicProvider } from "./providers/anthropic";

/** Instantiates the provider specified by the LLM_PROVIDER env var (defaults to "gemini"). */
function createProvider(): LLMProvider {
  const provider = process.env.LLM_PROVIDER ?? "gemini";
  // TODO: if (provider === "openai") return new OpenAIProvider();
  // TODO: if (provider === "anthropic") return new AnthropicProvider();
  return new GeminiProvider();
}

const provider = createProvider();

/**
 * Sends messages to the configured LLM provider and returns the text reply.
 * Import this — never import a provider directly.
 */
export async function callLLM(messages: LLMMessage[]): Promise<string> {
  return provider.call(messages);
}
