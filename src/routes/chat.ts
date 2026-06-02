import { FastifyInstance } from "fastify";
import { z } from "zod";
import { callLLM } from "../llm";

const ChatBody = z.object({
  message: z.string(),
  sessionId: z.string(),
});

/** Registers the /chat route on the Fastify instance. */
export async function chatRoutes(app: FastifyInstance) {
  app.post("/chat", async (request) => {
    const { message, ...rest } = ChatBody.parse(request.body);
    console.log("Received message:", { message, ...rest });
    const reply = await callLLM([{ role: "user", content: message }]);
    console.log("Sent reply:", { reply });
    return { reply };
  });
}
