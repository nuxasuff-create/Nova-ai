import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://api.kie.ai/api/v1/jobs/recordInfo?taskId=f1b901772a8b25d732dfda7b8f37a8ee", {
    method: "GET",
    headers: { 
      "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056"
    }
  });
  console.log(res.status, await res.text());
}

test();
