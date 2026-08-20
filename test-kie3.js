import fetch from "node-fetch";

async function test() {
  const urls = [
    "https://api.kie.ai/",
    "https://api.kie.ai/v1/",
    "https://kie.ai/api/",
    "https://kie.ai/api/v1/models",
    "https://api.kie.ai/models"
  ];
  
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056" }
      });
      console.log(url, res.status);
    } catch (e) {
      console.log(url, "error");
    }
  }
}

test();
