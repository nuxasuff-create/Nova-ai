import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://api.kie.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { 
      "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ model: "gpt-4o", messages: [{role: "user", content: "A cat"}] })
  });
  console.log(res.status, await res.text());
}

test();
