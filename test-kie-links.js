import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai");
  const text = await res.text();
  const matches = text.match(/href="([^"]+)"/g) || [];
  console.log([...new Set(matches)]);
}

test();
