# WanderAI

WanderAI is an AI-powered travel planner built with the MERN Stack. It helps users discover destinations, create personalized travel itineraries, manage trips, and interact with an AI travel assistant to modify their plans.



## Features

* User Authentication — Signup and Login
* AI-Powered Trip Itinerary Generator
* AI Travel Assistant
* Modify itineraries using natural-language requests
* Cancel or remove entire trip days
* Add activities to an itinerary
* Replace or update itinerary activities
* Personalized travel plans based on destination, budget, travelers, and travel style
* Hotel recommendations
* Restaurant and local food recommendations
* Detailed trip budget breakdown
* Shopping recommendations
* Destination-specific packing suggestions
* Destination-specific safety tips
* Popular destination exploration
* Create, edit, and delete trips
* Fully responsive design
* JWT Authentication
* MongoDB database



## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* React Router
* React Markdown
* html2canvas
* jsPDF

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Bcrypt

### AI

* Groq API
* OpenAI GPT-OSS 20B model



## Project Structure

```text
WanderAI/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```



## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/siddhig25/WanderAI.git
cd WanderAI
```

### 2. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will normally run on:

```text
http://localhost:5173
```

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
node server.js
```

The backend runs on:

```text
https://wanderai-backend-zzil.onrender.com
```



## Environment Variables

Create a `.env` file inside the `backend` folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GROQ_API_KEY=your_groq_api_key
```

Never commit your `.env` file or expose your API keys publicly.



## AI Travel Assistant

WanderAI includes an AI travel assistant that understands the user's existing itinerary.

Users can ask travel-related questions such as:

```text
What are my activities on day 2?
```

They can also modify their itinerary using natural language:

```text
Cancel day 2.
```

```text
Remove the evening activities from day 1.
```

```text
Replace the restaurant on day 2.
```

```text
Add a shopping activity to day 3.
```

The assistant modifies only the requested parts while preserving the rest of the itinerary.



## Personalized Itineraries

Users provide:

* Destination
* Number of days
* Budget
* Number of travelers
* Travel style

WanderAI generates a personalized itinerary containing:

* Daily activities
* Hotels
* Restaurants
* Local foods
* Hidden gems
* Transportation
* Shopping recommendations
* Packing checklist
* Safety tips
* Budget breakdown



## Screenshots

Screenshots will be added after deployment.



## Author

**Siddhi Ghodke**

Built as a full-stack web development project using the MERN stack and AI integration.



## Future Improvements

* Live weather integration
* Interactive maps
* Flight and hotel booking integration
* Multi-language support
* Travel expense tracking
* Real-time location-based recommendations


