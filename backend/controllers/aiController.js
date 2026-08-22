require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const generateTrip = async (req, res) => {
  try {
    const { destination, days, budget, travelers, style } = req.body;

    if (!destination || !days || !budget || !travelers || !style) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }
    const prompt = `
You are WanderAI, a professional AI Travel Planner.

Return ONLY a valid JSON object.

DO NOT use Markdown.

DO NOT wrap the response inside \`\`\`.

DO NOT write explanations before or after JSON.

Destination: ${destination}

Days: ${days}

Budget: ${budget}

Travelers: ${travelers}

Travel Style: ${style}

IMPORTANT INSTRUCTIONS

• Create a realistic travel itinerary.
• Activities must actually exist in the destination.
• Hotels and restaurants should be real or well-known.
• Transportation should be practical.
• Recommend famous local foods.
• Hidden gems should be authentic.
• Shopping recommendations should match the destination.
• Packing checklist should depend on destination weather and trip style.
• Safety tips should be destination specific.

-------------------------
DAY PLAN
-------------------------

For every day provide:

Morning
Afternoon
Evening

Each section should contain 2-4 realistic activities.

Do not repeat activities.

-------------------------
BUDGET RULES
-------------------------

Budget must be in Indian Rupees (₹).

The total budget should be approximately 95% to 100% of the user's entered budget.

Distribute the budget realistically among

Hotel

Food

Transportation

Activities

Shopping

Miscellaneous

Example

Hotel : ₹22,000

Food : ₹8,000

Transportation : ₹5,000

Activities : ₹8,000

Shopping : ₹5,000

Miscellaneous : ₹2,000

Total : ₹50,000

Estimate the minimum realistic budget required for this trip based on:

- destination
- number of days
- number of travelers
- travel style

Return it as:

"minimumRecommendedBudget": "₹75,000"

This should represent the minimum amount required for a comfortable and realistic trip.



-------------------------
HOTELS
-------------------------

Recommend 3 hotels.

For each hotel provide

Name

Approximate price

Reason for recommendation

-------------------------
RESTAURANTS
-------------------------

Recommend 5 restaurants.

Each restaurant should include

Name

Recommended dish

-------------------------
LOCAL FOODS
-------------------------

Recommend 5 must-try foods.

-------------------------
HIDDEN GEMS
-------------------------

Recommend 5 hidden places.

-------------------------
TRANSPORTATION
-------------------------

Recommend practical transportation options.

Examples

Metro

Taxi

Rental Car

Walking

Bus

-------------------------
SHOPPING
-------------------------

Recommend 5 shopping places or famous souvenirs.

-------------------------
PACKING
-------------------------

Recommend 10 packing essentials.

-------------------------
SAFETY
-------------------------

Recommend 8 destination-specific safety tips.

Return EXACTLY this JSON structure.

{
  "destination": "",

  "overview": "",

  "tripStats": {
    "days": 0,
    "travelers": 0,
    "style": ""
  },

  "budgetAlert": "",

  "days": [
    {
      "day": 1,

      "morning": [],

      "afternoon": [],

      "evening": []
    }
  ],

  "hotels": [
    {
      "name": "",

      "price": "",

      "reason": ""
    }
  ],

  "restaurants": [
    {
      "name": "",

      "dish": ""
    }
  ],

  "foods": [],

  "hiddenGems": [],

  "transportation": [],

  "budget": {
    "hotel": "",

    "food": "",

    "transport": "",

    "activities": "",

    "shopping": "",

    "miscellaneous": "",

    "total": ""
  },

  "shopping": [],

  "packing": [],

  "safety": []
}
`;
console.log("Sending itinerary prompt to Groq...");
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      
      messages: [
        {
          role: "system",
          content:
            "You are a professional AI travel planner that ONLY returns valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 6000,
    });

    let response = completion.choices[0].message.content.trim();

    // Remove markdown if AI accidentally adds it
    response = response.replace(/```json/g, "");
    response = response.replace(/```/g, "");
    response = response.trim();

    console.log("========= RAW AI RESPONSE =========");
    console.log(response);
    console.log("==================================");
    let itinerary;

    try {
      itinerary = JSON.parse(response);
    } catch (err) {
      console.error("JSON Parse Error:", err);
      console.log(response);

      return res.status(500).json({
        message: "AI returned invalid JSON.",
      });
    }

    console.log("Parsed Itinerary:");
    console.log(JSON.stringify(itinerary, null, 2));
    res.json(itinerary);
  } catch (error) {
    console.error("GROQ ERROR:", error);

    res.status(500).json({
      message: error.message || "Failed to generate itinerary.",
    });
  }
};

module.exports = { generateTrip };
