import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://kie.ai/sora-2");
  const text = await res.text();
  console.log(text.substring(0, 500));
  
  const apiMatches = text.match(/api\.kie\.ai[^\s"'\\]+/g);
  console.log("API endpoints:", apiMatches ? [...new Set(apiMatches)] : "None");
}

test();
