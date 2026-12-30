# project-hand-coded-deep-dive

All code in this repository is written by hand, without AI. AI is used to explain concepts and review my answers. This repository exists for a deep dive into my projects, FarmDelve and Trend Portal.

Those projects were large for a single developer, and this repository was made to understand that work completely. I built them with AI output, and I want to fully understand what I did, what architecture they have, and what workflow they run on. That has to start with me understanding my own projects. As AI and technology keep moving forward, I don't want to lose sight of what matters.


## Running it

Needs Node.js 20.6 or later (for `--env-file`) and a local PostgreSQL.

```sh
npm install
createdb farmdelve_deepdive
psql -d farmdelve_deepdive -f player.sql   # drops and recreates the player table
echo "DEEPDIVE_URL=postgresql://localhost:5432/farmdelve_deepdive" > .env
node --env-file=.env app.js
```

Then, in another terminal:

```sh
curl -i -X POST http://localhost:3000/players/1/upgrade
```

An attempt costs 30 gold and 1 material. Success raises the upgrade level by one; failure lowers it by one, never below 0.
