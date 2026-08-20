import { GoogleGenAI } from "@google/genai";
async function run() {
  try {
    delete process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({});
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: "Hello!" }] }]
    });
    console.log("RESPONSE:", response.text);
  } catch (err) {
    console.error("ERROR:", err);
  }
}
run();
