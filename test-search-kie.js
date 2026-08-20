import fetch from "node-fetch";

async function search() {
  const res = await fetch("https://html.duckduckgo.com/html/?q=site:kie.ai+%22base+url%22+OR+%22endpoint%22+OR+%22v1%22");
  const text = await res.text();
  const snippets = text.match(/<a class="result__snippet[^>]*>([\s\S]*?)<\/a>/g);
  if (snippets) {
    console.log(snippets.map(s => s.replace(/<[^>]+>/g, '')).join("\n\n"));
  } else {
    console.log("No snippets found");
  }
}

search();
