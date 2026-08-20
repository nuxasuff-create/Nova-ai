import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/market/sora2/sora-2-text-to-video");
  const text = await res.text();
  const jsonMatches = text.match(/\{[\s\S]*?\}/g);
  if (jsonMatches) {
    console.log(jsonMatches.filter(j => j.includes("model") || j.includes("prompt")).map(j => j.substring(0, 200)).join("\n\n"));
  }
}

test();
