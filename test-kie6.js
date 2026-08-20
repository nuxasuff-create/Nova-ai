import fetch from "node-fetch";

async function test() {
  try {
    const res = await fetch("https://api.kie.ai/v1/images/generations", {
      method: "POST",
      headers: {
        "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "kling-video",
        prompt: "A cat"
      })
    });
    console.log(res.status, await res.text());
  } catch (e) {
    console.error(e);
  }
}

test();
