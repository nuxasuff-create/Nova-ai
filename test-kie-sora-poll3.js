import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://api.kie.ai/api/v1/jobs/recordInfo?taskId=17ee089d9b8960c4e146901323b51110", {
    method: "GET",
    headers: { 
      "Authorization": "Bearer 3c0d6d9f0fe1e63ac983f62daa9af056"
    }
  });
  console.log(res.status, await res.text());
}

test();
