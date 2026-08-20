import { fal } from "@fal-ai/client";

process.env.FAL_KEY = "c147558d-011c-4413-87fd-631f4c891bd5:659aa24aa3f6b3a726516069444c10d2";

async function test() {
  try {
    const result = await fal.subscribe("fal-ai/hunyuan-video", {
      input: {
        prompt: "A cat",
      }
    });
    console.log("hunyuan-video success:", result);
  } catch (e) {
    console.error("hunyuan-video error:", e.message);
  }

  try {
    const result = await fal.subscribe("fal-ai/luma-dream-machine", {
      input: {
        prompt: "A cat",
      }
    });
    console.log("luma-dream-machine success:", result);
  } catch (e) {
    console.error("luma-dream-machine error:", e.message);
  }
  
  try {
    const result = await fal.subscribe("fal-ai/kling-video/v1/standard/text-to-video", {
      input: {
        prompt: "A cat",
      }
    });
    console.log("kling-video success:", result);
  } catch (e) {
    console.error("kling-video error:", e.message);
  }
}

test();
