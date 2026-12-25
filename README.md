# KumbhSarthi

A MERN visitor companion for the Nashik–Trimbakeshwar Simhastha 2027.

**Live Demo:** https://kumbhsarthi-1.onrender.com/

*Free hosting: the first visit can take a minute while the server starts.*

## Why I built this

The Simhastha is coming to Nashik in 2027, and a visitor has a lot to figure out: when the Snan dates are, where to go, what to eat and where to stay. I wanted to put these basics on one page, with a simple way to report a problem.

## What you can do

- Check the Snan dates and read about the Kumbh.
- Browse Well Known places to visit and open them in Google Maps.
- See Famous local food of Nashik, suggestions (photos sourced from Wikipedia).
- View listed stays, each marked verified or not verified.
- Report a problem, which gets saved in the database.
- Call 112 in an emergency.

## Tech stack

React, Vite, Node.js, Express.js, MongoDB, Mongoose, MongoDB Atlas and Render.

## Architecture

A single Express server serves the built React application and the API.

```text
React (client/)
      |
      v
Express server
      |
      v
Routes
      |
      v
Controllers
      |
      v
Mongoose models
      |
      v
MongoDB
```

### API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Server health check |
| GET | `/api/hotels?area=&type=` | List stays |
| POST | `/api/hotels` | Add a stay |
| POST | `/api/issues` | Report a problem |

## Run locally

You'll need Node.js (LTS) and MongoDB, either local or Atlas. Use two terminals.

**Terminal 1 – Backend**

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Add your MongoDB connection string to `.env` using the variable expected by the database configuration.

**Terminal 2 – Frontend**

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173

## Screenshots

### Home page
![Home page](screenshots/home.png)

### Snan dates
![Snan dates](screenshots/dates.png)

### Places to visit
![Places to visit](screenshots/places.png)

### Food section
![Food section](screenshots/food.png)

### Report section
![Report section](screenshots/report.png)

## Testing

Manual checks performed during development should be recorded here. The following are areas to verify before submission:

- Application loads using the deployed URL.
- Snan dates, places and food sections display correctly.
- Stay listings load from the backend.
- Problem report submission is saved in MongoDB.
- Emergency call option opens the phone dialler where supported.

Automated tests have not been implemented.

*Only describe a check as completed if you actually performed it.*

## AI development experience: Code0

## AI Development Experience: Code0

As part of this assessment, I studied the Code0 VS Code extension to understand its features and how it can assist developers during software development.

I explored its intended use cases, including understanding code, developing React components, creating APIs, database integration, debugging and refactoring.

I also attempted to set up the extension, but faced sign-in and access issues that prevented me from completing the intended workflow.

This helped me understand the role of AI-powered development tools and how they can support a developer's workflow.

**Other AI tools used:** Claude was used as an additional development assistant for code understanding, debugging guidance and deployment-related assistance.

## What's still missing

- Adding a stay (`POST /api/hotels`) does not require login yet, so anyone can submit a stay.
- API rate limiting has not been implemented.
- Automated tests have not been added.
- Problem reports are stored in the database, but no authority monitors them.
- Stay verification labels are informational and do not imply official government verification.

## Disclaimer

KumbhSarthi is an independent student project for informational purposes. It is not an official government application or affiliated with the Kumbh Mela administration.

## Developer

**Vishal Vinodkumar Jangid**
vishaljangid1712@gmail.com
+91 9950915179

B.E. Computer Engineering  
Savitribai Phule Pune University


**GitHub:** https://github.com/vishaljangid17/kumbhsarthi

**Live Demo:** https://kumbhsarthi-1.onrender.com/
