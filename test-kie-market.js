import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai/market");
  const text = await res.text();
  const matches = text.match(/sora/i) ? "Found Sora" : "No Sora";
  console.log(matches);
  
  // Also extract some model names
  const models = text.match(/"name":"([^"]+)"/g);
  if (models) {
    console.log(models.slice(0, 20));
  }
}

test();
