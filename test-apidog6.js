import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/market/sora2/sora-2-text-to-video");
  const text = await res.text();
  const apiMatches = text.match(/https?:\/\/[^\s"'\\]+/g);
  console.log([...new Set(apiMatches)].filter(u => u.includes("api.kie.ai")));
}

test();
