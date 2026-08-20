import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://old-docs.kie.ai/");
  const text = await res.text();
  console.log(text.substring(0, 1000));
}

test();
