import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/1973359m0");
  const text = await res.text();
  const matches = text.match(/"\/api\/v1\/[^"]*record-info[^"]*"/g) || [];
  console.log([...new Set(matches)]);
}

test();
