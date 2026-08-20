import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/market/sora2/sora-2-text-to-video");
  const text = await res.text();
  const idx = text.indexOf("model");
  console.log(text.substring(idx - 100, idx + 1000));
}

test();
