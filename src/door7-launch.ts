import OpenAI from "openai";

const apiKey = process.env.ZG_API_KEY;
if (!apiKey) {
  throw new Error("Missing ZG_API_KEY in environment");
}

const client = new OpenAI({
  baseURL: "https://router-api.0g.ai/v1",
  apiKey,
  defaultHeaders: {
    "X-0G-Source-Id": "advent-of-0g",
  },
});

async function main() {
  const question = process.argv.slice(2).join(" ") || "What was my Christmas wish?";

  const response = await client.chat.completions.create({
    model: "0gm-2.0",
    messages: [{ role: "user", content: question }],
  });

  const answer = response.choices[0]?.message?.content?.trim() ?? "";
  console.log("=== Door VII: The Sleigh Launch ===");
  console.log(`Question : ${question}`);
  console.log(`Date     : ${new Date().toISOString()}`);
  console.log(`Answer   :\n${answer}`);
}

main().catch((err) => {
  console.error("Door VII failed:", err);
  process.exit(1);
});
