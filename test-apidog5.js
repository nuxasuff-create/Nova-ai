import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/1973359m0");
  const text = await res.text();
  const idx = text.toLowerCase().indexOf("sora2");
  console.log(text.substring(idx - 100, idx + 1000));
}

test();
