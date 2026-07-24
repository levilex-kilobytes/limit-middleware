import "dotenv/config";

import app from "./app";
import { connectRedis } from "./config/redis";

const PORT = process.env.PORT || 3000;

async function startServer() {
  if (process.env.STORE === "redis") {
    await connectRedis();
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
