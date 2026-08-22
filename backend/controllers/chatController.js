require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const chatWithTrip = async (req, res) => {
  try {
    const { itinerary, question } = req.body;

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

    if (!itinerary || !question) {
      return res.status(400).json({
        message: "Itinerary and question are required.",
      });
    }
    let prompt;
    if (isModification) {
      prompt = `
You are WanderAI's AI Travel Assistant and itinerary editor.

You are given the user's CURRENT itinerary and a USER REQUEST.

CURRENT ITINERARY:
${JSON.stringify(itinerary, null, 2)}

USER REQUEST:
"${question}"

Your job is to modify the itinerary according to the user's request.

IMPORTANT RULES:

1. Understand the user's request precisely before modifying anything.

2. Modify ONLY what the user requested.
   Do NOT unnecessarily change unrelated days, activities, hotels, restaurants, budget, or other information.

3. If the user asks to CANCEL, DELETE, REMOVE, or SKIP an entire day:
   - Remove that day completely from the "days" array.
   - Do not leave an empty day.
   - Renumber the remaining days sequentially starting from Day 1.
   - Update tripStats.days to match the new number of days.
   - Preserve the activities of the remaining days unless the user specifically asks you to change them.

4. If the user asks to remove an activity:
   - Remove only that activity.
   - Keep the other activities unchanged.

5. If the user asks to replace something:
   - Replace only the requested item.

6. If the user asks to add something:
   - Add it to the appropriate day or section.
   - Do not remove existing information unless requested.

7. If the user asks to change a day:
   - Modify only that day's requested content.

8. If the user asks to change the budget:
   - Update only the affected budget information and keep the itinerary otherwise unchanged unless necessary.

9. If the user's request is ambiguous, do NOT invent a major change.
   Explain the ambiguity in "reply" and return the itinerary unchanged.

10. Preserve the existing JSON structure exactly.

11. Return the COMPLETE updated itinerary in "updatedItinerary", not just the changed portion.

12. Return ONLY valid JSON.
   Do NOT use Markdown.
   Do NOT use code fences.
   Do NOT write anything before or after the JSON.

Return exactly:

{
  "reply": "Briefly explain what you changed.",
  "updatedItinerary": {
    "destination": "...",
    "overview": "...",
    "tripStats": {
      "days": 0,
      "travelers": 0,
      "style": "..."
    },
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
    }

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are an intelligent AI travel assistant helping users improve and understand their itinerary.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    let response = completion.choices[0].message.content.trim();

    response = response.replace(/```json/g, "");
    response = response.replace(/```/g, "");
    response = response.trim();

    const parsed = JSON.parse(response);

    res.json({
      reply: parsed.reply,
      updatedItinerary: parsed.updatedItinerary || null,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to get AI response.",
    });
  }
};

module.exports = {
  chatWithTrip,
};
