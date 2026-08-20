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
      lowerQuestion.includes("regenerate");

    if (!itinerary || !question) {
      return res.status(400).json({
        message: "Itinerary and question are required.",
      });
    }
    let prompt;

    if (isModification) {
      prompt = `
You are WanderAI's AI Travel Assistant.

Current itinerary:

${JSON.stringify(itinerary, null, 2)}

User request:

"${question}"

Modify ONLY the requested parts.

Keep everything else exactly the same.

Return ONLY valid JSON.

Format:

{
  "reply":"Short explanation of what you changed.",
  "updatedItinerary": { Entire updated itinerary }
}
`;
    } else {
      prompt = `
You are WanderAI's AI Travel Assistant.

Current itinerary:

${JSON.stringify(itinerary, null, 2)}

User question:

"${question}"

Answer the user's question only.

Do NOT modify the itinerary.

Return ONLY JSON.

Format:

{
  "reply":"Your answer here"
}
`;
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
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
      max_tokens: 1200,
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
