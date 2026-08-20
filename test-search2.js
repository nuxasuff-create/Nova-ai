import fetch from "node-fetch";

async function search() {
  const res = await fetch("https://html.duckduckgo.com/html/?q=site:kie.ai+%22api%22+endpoint+url");
  const text = await res.text();
  const snippets = text.match(/<a class="result__snippet[^>]*>([\s\S]*?)<\/a>/g);
  if (snippets) {
    console.log(snippets.map(s => s.replace(/<[^>]+>/g, '')).join("\n\n"));
  } else {
    console.log("No snippets found");
  }
}

search();
