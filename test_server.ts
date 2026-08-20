import express from "express";
import dotenv from "dotenv";
import apiApp from "./api/index.js";

dotenv.config();

const app = express();
app.use(express.json({ limit: '50mb' }));
app.use(apiApp);

app.listen(3001, () => {
  console.log("Test server running on 3001");
  console.log("GEMINI_API_KEY in test server:", process.env.GEMINI_API_KEY);
});
