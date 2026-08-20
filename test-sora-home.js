import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai");
  const text = await res.text();
  console.log(text.match(/sora/i) ? "Sora found" : "Sora not found");
}

test();
