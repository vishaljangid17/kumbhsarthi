# KumbhSatrhi

Needs a current Node.js LTS and MongoDB (local or Atlas).

Terminal 1:

    cd server
    npm install
    cp .env.example .env      # Windows: copy .env.example .env
    npm run dev

Terminal 2:

    cd client
    npm install
    npm run dev

Open http://localhost:5173

Add a stay (use real details only):

    curl -X POST http://localhost:5001/api/hotels -H "Content-Type: application/json" -d '{"name":"NAME","address":"ADDRESS","area":"Panchavati"}'

Before putting this online, protect POST /api/hotels with a login and add rate limiting.
