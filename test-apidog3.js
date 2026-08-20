import fetch from "node-fetch";

async function test() {
  const res = await fetch("https://docs.kie.ai/1973359m0");
  const text = await res.text();
  const apiData = text.match(/window\.__INITIAL_STATE__\s*=\s*({.*?});/);
  if (apiData) {
    console.log(apiData[1].substring(0, 1000));
  } else {
    console.log("No initial state found");
  }
}

test();
