import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai");
  const text = await res.text();
  const idx = text.toLowerCase().indexOf("sora");
  console.log(text.substring(idx - 100, idx + 100));
}

test();
