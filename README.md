# KumbhSarthi

A MERN visitor companion for the Nashik–Trimbakeshwar Simhastha 2027.

**Live demo:** https://kumbhsarthi-1.onrender.com/
(Free hosting: the first visit can take a minute.)

## Why I built this
The Simhastha is coming to Nashik in 2027, and a visitor has a lot to figure out: when the snan dates are, where to go, what to eat and where to stay. I wanted to put these basics on one page, with a simple way to report a problem.

## What you can do
- Check the snan dates and read about the Kumbh
- Browse places to visit and open them in Google Maps
- See some local food picks (photos come from Wikipedia)
- View listed stays, each marked verified or not verified
- Report a problem, which gets saved in the database
- Call 112 in an emergency

## Tech stack
React, Vite, Node.js, Express, MongoDB (Mongoose), Render, MongoDB Atlas

## Architecture
I kept deployment simple: a single Express server serves both the React build and the API.

    React (client/) -> Express routes -> controllers -> Mongoose models -> MongoDB

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Server check |
| GET | /api/hotels?area=&type= | List stays |
| POST | /api/hotels | Add a stay |
| POST | /api/issues | Report a problem |

## Run locally
You'll need Node.js (LTS) and MongoDB, either local or Atlas. Use two terminals.

Terminal 1:

    cd server
    npm install
    cp .env.example .env
    npm run dev

Terminal 2:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Screenshots
![Home page](screenshots/home.png)
![Snan dates](screenshots/dates.png)
![Places to visit](screenshots/places.png)
![Food section](screenshots/food.png)

## Testing
_Write what you actually tested and the results._

## AI development experience: Code0
_Fill in only tasks you really did with Code0 (3–5)._

| Task | What I asked | What Code0 did | What I verified or fixed | Outcome |
|---|---|---|---|---|
|  |  |  |  |  |

_Other AI tools used:_

## What's still missing
- Adding a stay (POST /api/hotels) has no login yet, so anyone can do it.
- There's no rate limit on the API.
- I haven't added automated tests.
- Problem reports are only stored. No authority monitors them.
