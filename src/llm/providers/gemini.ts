import { GoogleGenerativeAI } from "@google/generative-ai";
import { LLMMessage, LLMProvider } from "../types";

/** LLM provider backed by Google Gemini (gemini-1.5-flash). */
export class GeminiProvider implements LLMProvider {
  private model = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY!,
  ).getGenerativeModel({ model: "gemini-3.1-flash-lite" });

  /**
   * Sends a conversation to Gemini and returns the model's text reply.
   * All messages except the last are passed as history; the last is the active turn.
   */
  async call(messages: LLMMessage[]): Promise<string> {
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));
    const chat = this.model.startChat({ history });
    const result = await chat.sendMessage(
      messages[messages.length - 1].content,
    );
    return result.response.text();
  }
}
