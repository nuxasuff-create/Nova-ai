import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://queue.fal.run/fal-ai/hunyuan-video", {
    method: "POST",
    headers: {
      "Authorization": "Key c147558d-011c-4413-87fd-631f4c891bd5:659aa24aa3f6b3a726516069444c10d2",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ prompt: "A cat" })
  });
  
  console.log(res.status, await res.text());
}

test();
