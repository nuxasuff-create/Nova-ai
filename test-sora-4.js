import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai/sora-2");
  const text = await res.text();
  const snippets = text.match(/```[\s\S]*?```/g) || [];
  console.log(snippets);
  
  // Also search for "model"
  const modelMatches = text.match(/"model":\s*"([^"]+)"/g);
  console.log(modelMatches);
}

test();
