import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://api.apidog.com/api/v1/projects/1973359/api-cases", {
    headers: {
      "X-Project-Id": "1973359"
    }
  });
  console.log(res.status);
}

test();
