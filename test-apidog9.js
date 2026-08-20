import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/market/sora2/sora-2-text-to-video");
  const text = await res.text();
  const curlMatches = text.match(/curl[\s\S]*?(?=<)/g);
  if (curlMatches) {
    console.log(curlMatches[0].substring(0, 1000));
  }
}

test();
