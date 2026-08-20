import { GoogleGenAI } from "@google/genai";
async function run() {
  try {
    const ai = new GoogleGenAI({ apiKey: "MY_GEMINI_API_KEY" });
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
