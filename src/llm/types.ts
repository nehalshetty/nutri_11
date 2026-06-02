/** A single message in a conversation turn. */
export interface LLMMessage {
  role: "user" | "assistant";
  content: string;
}

/** Contract all LLM provider implementations must satisfy. */
export interface LLMProvider {
  call(messages: LLMMessage[]): Promise<string>;
}
