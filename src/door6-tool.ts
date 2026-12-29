import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://router-api.0g.ai/v1",
  apiKey: process.env.ZG_API_KEY,
  defaultHeaders: { "X-0G-Source-Id": "advent-of-0g" },
});

const res = await client.chat.completions.create({
  model: "0gm-2.0",
  messages: [
    {
      role: "user",
      content: "Add a scarf for my sister to the gift list, and set a reminder to buy it on Dec 30.",
    },
  ],
  tools: [
    {
      type: "function",
      function: {
        name: "add_to_gift_list",
        description: "Add a gift idea for a person",
        parameters: {
          type: "object",
          properties: {
            person: { type: "string" },
            gift: { type: "string" },
          },
          required: ["person", "gift"],
        },
      },
    },
    {
      type: "function",
      function: {
        name: "set_reminder",
        description: "Set a reminder with a date and note",
        parameters: {
          type: "object",
          properties: {
            date: { type: "string" },
            note: { type: "string" },
          },
          required: ["date", "note"],
        },
      },
    },
  ],
});

console.log(JSON.stringify(res.choices[0].message.tool_calls, null, 2));
