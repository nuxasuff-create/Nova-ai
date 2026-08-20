import fetch from "node-fetch";

async function test() {
  const urls = [
    "https://api.kie.ai/v1/chat/completions",
    "https://api.kie.ai/api/v1/chat/completions",
    "https://api.kie.ai/v1/models",
    "https://api.kie.ai/api/v1/models"
  ];
  
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        method: url.includes("chat") ? "POST" : "GET",
        headers: { 
          "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056",
          "Content-Type": "application/json"
        },
        body: url.includes("chat") ? JSON.stringify({
          model: "sora",
          messages: [{role: "user", content: "A cat"}]
        }) : undefined
      });
      console.log(url, res.status, await res.text());
    } catch (e) {
      console.log(url, "error");
    }
  }
}

test();
