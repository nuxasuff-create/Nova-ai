import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://api.kie.ai/api/v1/jobs/createTask", {
    method: "POST",
    headers: { 
      "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ 
      model: "sora-2-text-to-video-stable", 
      input: { 
        prompt: "A highly detailed cinematic shot of a futuristic city at night, neon lights reflecting on wet streets, flying cars passing by.",
        aspect_ratio: "landscape",
        n_frames: "10"
      } 
    })
  });
  console.log(res.status, await res.text());
}

test();
