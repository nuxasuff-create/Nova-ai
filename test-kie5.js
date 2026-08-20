import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://api.kie.ai");
  console.log(res.status, await res.text());
}

test();
