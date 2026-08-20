import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai");
  const text = await res.text();
  const matches = text.match(/https?:\/\/[^\s"']+/g) || [];
  console.log([...new Set(matches)]);
}

test();
