import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

async function run() {
  const groqClient = new Groq({ apiKey: process.env.GROQ_API_KEY });
  const models = await groqClient.models.list();
  console.log(models.data.map(m => m.id));
}
run();
