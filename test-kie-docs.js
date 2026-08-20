import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai");
  const text = await res.text();
  console.log(res.status);
  console.log(text.substring(0, 1000));
}

test();
