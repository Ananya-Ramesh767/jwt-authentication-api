import express from "express";
import { connectDB } from "./src/client/index.js";
import dotenv from "dotenv";
dotenv.config();

import { health_router, root_router,verify_router } from "./src/routes/index.js";
const app = express();
app.use(express.json());

app.use(health_router);
app.use("/test", verify_router);
app.use("/api/v1", root_router);


const PORT = process.env.PORT;
app.listen(PORT, async () => {
  await connectDB();
  console.log("Server running on ", PORT);
});
