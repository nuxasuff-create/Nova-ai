import fetch from "node-fetch";

async function search() {
  const res = await fetch("https://html.duckduckgo.com/html/?q=site:kie.ai+%22api%22+endpoint+url");
  const text = await res.text();
  console.log(text.substring(0, 2000));
}

search();
