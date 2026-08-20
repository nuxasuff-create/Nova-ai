import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://old-docs.kie.ai/common-api/quickstart");
  const text = await res.text();
  const matches = text.match(/https?:\/\/[^\s"'\\]+/g) || [];
  console.log([...new Set(matches)].filter(u => u.includes("api")));
}

test();
