import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://old-docs.kie.ai/");
  const text = await res.text();
  const matches = text.match(/href="([^"]+)"/g) || [];
  console.log([...new Set(matches)].filter(u => u.includes("video") || u.includes("api") || u.includes("sora")));
}

test();
