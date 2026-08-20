import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/1973359m0");
  const text = await res.text();
  const idx = text.toLowerCase().indexOf("sora");
  if (idx !== -1) {
    console.log(text.substring(idx - 200, idx + 200));
  } else {
    console.log("No sora found");
  }
}

test();
