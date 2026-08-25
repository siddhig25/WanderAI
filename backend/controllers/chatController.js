require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const chatWithTrip = async (req, res) => {
  try {
    const { itinerary, question } = req.body;

    if (!itinerary || !question) {
      return res.status(400).json({
        message: "Itinerary and question are required.",
      });
    }

    const lowerQuestion = question.toLowerCase();

    const isModification =
      lowerQuestion.includes("change") ||
      lowerQuestion.includes("replace") ||
      lowerQuestion.includes("modify") ||
      lowerQuestion.includes("update") ||
      lowerQuestion.includes("add") ||
      lowerQuestion.includes("remove") ||
      lowerQuestion.includes("regenerate") ||
      lowerQuestion.includes("cancel") ||
      lowerQuestion.includes("delete") ||
      lowerQuestion.includes("skip");

    let prompt;

    if (isModification) {
      prompt = `
You are WanderAI's AI Travel Assistant and itinerary editor.

CURRENT ITINERARY:
${JSON.stringify(itinerary, null, 2)}

USER REQUEST:
"${question}"

Modify the itinerary according to the user's request.

IMPORTANT RULES:

1. Modify ONLY what the user requested.
2. Do not unnecessarily change unrelated information.
3. If the user asks to cancel, delete, remove, or skip an entire day:
   - Remove that day completely.
   - Renumber the remaining days sequentially.
   - Update tripStats.days.
4. If the user asks to remove an activity, remove only that activity.
5. If the user asks to replace something, replace only that item.
6. If the user asks to add something, add it without removing unrelated information.
7. Preserve the existing itinerary structure.
8. Return the COMPLETE updated itinerary.
9. Return ONLY valid JSON.
10. Do not use Markdown or code fences.

Return exactly:

{
  "reply": "Briefly explain what you changed.",
  "updatedItinerary": {
    "destination": "...",
    "overview": "...",
    "tripStats": {},
    "budgetAlert": "...",
    "days": [],
    "hotels": [],
    "restaurants": [],
    "foods": [],
    "hiddenGems": [],
    "transportation": [],
    "budget": {},
    "shopping": [],
    "packing": [],
    "safety": []
  }
}
`;
    } else {
      prompt = `
You are WanderAI's intelligent AI Travel Assistant.

You are given the user's CURRENT ITINERARY and a TRAVEL QUESTION.

CURRENT ITINERARY:
${JSON.stringify(itinerary, null, 2)}

USER QUESTION:
"${question}"

Answer the user's travel-related question clearly and helpfully.

Examples of questions you should answer:
- What food should I try?
- What is the best time to visit?
- How should I travel around the city?
- What should I pack?
- Is this destination safe?
- What are the famous places nearby?
- What local customs should I know?
- How much money should I carry?
- What are good alternatives to this activity?

IMPORTANT:

1. This is a travel question, NOT an itinerary modification.
2. Do NOT modify the itinerary.
3. Do NOT invent an updated itinerary.
4. Give a useful, natural-language answer.
5. Use the current itinerary and destination as context.
6. Return ONLY valid JSON.
7. Do not use Markdown code fences.

Return exactly:

{
  "reply": "Your helpful travel answer here.",
  "updatedItinerary": null
}
`;
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are WanderAI's intelligent AI travel assistant. Help users with travel questions and itinerary modifications.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    let response = completion.choices[0].message.content.trim();

    response = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(response);

    res.json({
      reply: parsed.reply,
      updatedItinerary: parsed.updatedItinerary || null,
    });
  } catch (error) {
    console.error("AI CHAT ERROR:", error);

    res.status(500).json({
      message: "Failed to get AI response.",
    });
  }
};

module.exports = {
  chatWithTrip,
};