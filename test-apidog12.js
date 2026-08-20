import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/market/sora2/sora-2-text-to-video");
  const text = await res.text();
  const idx = text.indexOf("record-info");
  if (idx !== -1) {
    console.log(text.substring(idx - 100, idx + 100));
  } else {
    const idx2 = text.indexOf("taskId");
    console.log(text.substring(idx2 - 100, idx2 + 100));
  }
}

test();
