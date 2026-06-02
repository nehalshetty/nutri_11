import "dotenv/config";
import fastify from "fastify";
import { chatRoutes } from "./routes/chat";

const server = fastify();

server.get("/", async () => {
  return { hello: "worl" };
});

server.register(chatRoutes);

server.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server is running at ${address}`);
});
