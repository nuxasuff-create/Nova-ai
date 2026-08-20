import fetch from "node-fetch";

async function test() {
  try {
    const res = await fetch("https://api.kie.ai/v1/models", {
      headers: {
        "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056"
      }
    });
    const data = await res.json();
    console.log("Status:", res.status);
    if (data.data) {
      console.log("Models:", data.data.map(m => m.id).filter(id => id.toLowerCase().includes("video") || id.toLowerCase().includes("kling") || id.toLowerCase().includes("luma") || id.toLowerCase().includes("runway") || id.toLowerCase().includes("sora") || id.toLowerCase().includes("hunyuan")));
    } else {
      console.log("Response:", data);
    }
  } catch (e) {
    console.error(e);
  }
}

test();
