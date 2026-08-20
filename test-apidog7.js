import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/market/sora2/sora-2-text-to-video");
  const text = await res.text();
  const idx = text.indexOf("createTask");
  console.log(text.substring(idx - 200, idx + 1000));
}

test();
