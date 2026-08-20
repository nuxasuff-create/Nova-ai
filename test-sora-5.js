import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai/sora-2");
  const text = await res.text();
  const idx = text.indexOf("api.kie.ai");
  console.log(text.substring(idx - 100, idx + 100));
}

test();
