# Hackopoly — Frontend

## Overview

Hackopoly is a cybersecurity-themed multiplayer board game that combines strategy, territory ownership and Capture the Flag (CTF) challenges. Players compete by rolling dice, solving cybersecurity questions, capturing territories and earning coins. The player with the highest final score wins, with Sudden Death available to resolve a remaining tie.

The frontend is built using React and Vite. It communicates with the Express backend through REST APIs and Socket.IO. Users can join live games or visit the Practice Arena to develop their cybersecurity skills independently.

## Live Application

- **Frontend (local):** http://localhost:5173
- **Backend API (local):** http://localhost:3000
- **Frontend repository:** [Hackopoly-Frontend](https://github.com/raf266/Hackopoly-Frontend)
- **Backend repository:** [Hackopoly-Backend](https://github.com/raf266/Hackopoly-Backend)


## Screenshots

### Homepage
![Homepage](./screenshots/Homepage.png)

### Lobby
![Lobby](./screenshots/Lobby.png)

### Create Room
![Create Room](./screenshots/Create-Room.png)

### Room Details
![Room Details](./screenshots/Room.png)

### Multiplayer Game
![Multiplayer Game](./screenshots/Challenge-Arena.png)

### CTF Challenge
![CTF Challenge](./screenshots/Challenge.png)

### Practice Arena
![Practice Arena](./screenshots/Practice-Mode.png)

### Dashboard
![Dashboard](./screenshots/Dashboard.png)

### Leaderboard
![Leaderboard](./screenshots/Leaderboard.png)

### Profile
![Profile](./screenshots/Profile.png)

### Match History
![Match History](./screenshots/Match-History.png)


## Technologies Used

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based interface |
| Vite | Local development and production builds |
| React Router | Client-side routing and protected pages |
| Axios | HTTP API requests |
| Socket.IO Client | Real-time game state and multiplayer events |
| React Context | Shared game state and actions |
| reactjs-popup | Popup interfaces |
| CSS | Responsive layout, custom board styling and animations |
| ESLint | JavaScript and React code quality checks |

## Features

### User accounts and navigation

- Registration, sign-in and sign-out.
- Protected routes for authenticated users and an admin-only dashboard.
- Administrator-only challenge creation through the CreateChallenge page.
- User profiles, avatar selection, profile editing and password changes.
- Player dashboard, XP-based ranks, leaderboard and match history.
- Shared navigation and consistent Hackopoly visual identity.

### Multiplayer lobby and rooms

- Browse and create available game rooms.
- Join rooms using a room code.
- Select a player token and configure room settings.
- View joined players and their online presence.
- Host-controlled game start.

### Interactive game board

- Twelve cybersecurity territories arranged around a 16-square game board.
- Dice rolling, player movement, coin balances and turn indicators.
- Live turn countdown and round display.
- Territory ownership, defense levels and Pay or Hack decisions.
- Security Alert cards and special board squares.
- Reconnect handling and synchronized game state.
- Game-over popup showing winners and final rankings.

### CTF challenge interface

- Challenge modal displaying category, difficulty, instructions, evidence files and countdown.
- Flag submission with correct, incorrect and error feedback from the backend.
- Support for normal territory challenges, hacking challenges and Sudden Death.
- One-try messaging for multiplayer challenges.
- Sudden Death challenge displayed only to eligible tied players.
- Attempt changes, challenge deadlines and game completion handled through server events.

### Practice Arena

- Independent practice questions, separate from multiplayer questions.
- Category and difficulty filtering.
- Challenge selection and flag submission without requiring a room or dice roll.
- Case-insensitive flag acceptance through backend verification.
- Twelve cybersecurity categories:

  - Phishing Analysis
  - Web Security
  - Digital Forensics
  - Cryptography
  - OSINT
  - Networking
  - Cloud Security
  - Log Analysis
  - Mixed
  - Advanced CTF
  - Prompt Injection (AI Core)
  - Secrets Exposure (Git Repository)

The current challenge pool contains 102 questions: 66 multiplayer and 36 practice.

## How to Play

1. Register or sign in.
2. Open the Lobby and create a room or join an existing room using its code.
3. Choose a player token and wait for the host to start the game.
4. Roll the dice when it is your turn.
5. Solve a CTF challenge to capture a free territory. On an owned territory, follow the Pay or Hack decision.
6. Submit flags in the format requested by the challenge. Multiplayer challenges have one submission attempt under the latest game rules.
7. Continue playing until the configured final round.
8. Review the final rankings. A remaining tie may trigger Sudden Death; if the tie-breaker is exhausted without a winner, the game can end in a draw.

Users can also select **Challenges** in the navigation bar to practice without joining a multiplayer match.

## Project Structure

```text
Hackopoly-Frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   ├── AlertCard.jsx
│   │   │   ├── Board.jsx
│   │   │   ├── DecisionCard.jsx
│   │   │   ├── DiceRoller.jsx
│   │   │   ├── GameOverPopup.jsx
│   │   │   ├── PlayerList.jsx
│   │   │   └── TurnTimer.jsx
│   │   ├── hackopoly/
│   │   ├── scrolltype/
│   │   ├── spray/
│   │   ├── Avatar.jsx
│   │   ├── ChallengeModal.jsx
│   │   ├── EditProfile.jsx
│   │   ├── Navbar.jsx
│   │   └── UserMenu.jsx
│   ├── context/
│   │   └── GameContext.jsx
│   ├── pages/
│   │   ├── game/
│   │   │   └── GamePage.jsx
│   │   ├── rooms/
│   │   │   ├── CreateRoom.jsx
│   │   │   ├── Lobby.jsx
│   │   │   └── RoomDetails.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── ChallengeArena.jsx
│   │   ├── CreateChallenge.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Homepage.jsx
│   │   ├── Leaderboard.jsx
│   │   ├── MatchHistory.jsx
│   │   ├── Profile.jsx
│   │   ├── SigninPage.jsx
│   │   └── SignupPage.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── challengeService.js
│   │   ├── profile.js
│   │   └── roomService.js
│   ├── socket/
│   │   └── socket.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

Styles are kept alongside their related pages and components, with shared styles in index.css. The tree highlights the principal source files.

### Folder Responsibilities

| Folder / file | Purpose |
| --- | --- |
| components | Reusable navigation, modals, game widgets and artwork |
| context | Shared multiplayer state and Socket.IO game actions |
| pages | Application screens and page-level layouts |
| services | REST API integration and authentication |
| socket | Socket.IO client connection management |
| public | Static public assets |
| App.jsx | Routing, authentication state and application shell |

## Getting Started

### Prerequisites

- Node.js and npm (Node.js 24 was used during development).
- A running Hackopoly backend with MongoDB and seeded challenge/territory data.

See the [backend repository](https://github.com/raf266/Hackopoly-Backend) for backend installation and configuration.

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/raf266/Hackopoly-Frontend.git
cd Hackopoly-Frontend
```

**2. Install dependencies**

```bash
npm install
```

**3. Create an environment file**

Create a `.env` file in the frontend root:

```dotenv
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

For production, use the deployed backend URL.

**4. Start the development server**

```bash
npm run dev
```

Open http://localhost:5173 in your browser.

### Production Build

```bash
npm run build
npm run preview
```

The production files are generated in the dist directory.

### Linting

```bash
npm run lint
```

## Application Routes

| Route | Page | Access |
| --- | --- | --- |
| / | Home page | Public |
| /sign-up | Registration | Public |
| /sign-in | Sign in | Public |
| /dashboard | Player dashboard | Authenticated |
| /leaderboard | Leaderboard | Authenticated |
| /profile/:id | User profile | Authenticated |
| /match-history | Match history | Authenticated |
| /lobby | Multiplayer lobby | Authenticated |
| /create-room | Lobby with create-room interface | Authenticated |
| /room/:code | Room details | Authenticated |
| /game/:code | Multiplayer game | Authenticated |
| /challenges | Practice Arena | Authenticated |
| /admin | Administrator dashboard | Administrator |
| /admin/challenges/create | Create challenge | Administrator |

Protected pages redirect unauthenticated users to the sign-in page. The backend remains responsible for validating permissions, flags and game actions.

## User Stories

- As a new player, I want to register and sign in so that I can participate in Hackopoly.
- As a host, I want to create a room and configure rounds so that I can play with friends.
- As a player, I want to join a room using its code and select a token.
- As a player, I want to see dice results, player movement and the current turn in real time.
- As a player, I want to solve cybersecurity challenges and receive clear feedback on my flags.
- As a territory owner, I want to improve my defenses and see my owned territories.
- As a visiting player, I want to choose between paying a toll and attempting to hack a territory.
- As a tied player, I want to participate in Sudden Death to decide the match winner.
- As a learner, I want a separate Practice Arena with difficulty and category filters.
- As a returning player, I want to reconnect to my game without losing its state.
- As a competitive player, I want to view my progress, rank, leaderboard position and match history.
- As a user, I want to edit my profile and avatar.
- As an administrator, I want an administrative dashboard to view platform information.
- As an administrator, I want to create new CTF challenges so that the question pool can grow.


## Future Enhancements

- Improve responsive layouts and keyboard accessibility.
- Add more CTF evidence viewers and interactive challenge formats.
- Add practice progress tracking and category-specific learning statistics.
- Expand game animations, sound settings and accessibility preferences.
- Add frontend automated and end-to-end tests.
- Extend the existing administrator challenge creation interface with editing and moderation.
- Improve reconnect feedback and recovery from interrupted network connections.

## Team Members

| Name | GitHub | Frontend responsibilities |
| --- | --- | --- |
| Raghad | [raf266](https://github.com/raf266) | Challenge service, Practice Arena, ChallengeModal, multiplayer challenge integration and flag submission feedback |
| Fatima | [FatimaAlsakin](https://github.com/FatimaAlsakin) | Socket connection, room service, lobby and room screens, GameContext, game page, dice, board and player list; turn timers and reconnection; branding, styling, animations, tokens and avatars; dashboard/profile/leaderboard styling; game-over, Sudden Death and Pay or Hack UI |
| Sarah | [SarahRedha23](https://github.com/SarahRedha23) | Board/gameplay integration collaboration, territory interaction compatibility and Sudden Death submission fixes |
| Rayan | [RayanJB](https://github.com/RayanJB) | Frontend/backend integration, match history page, administrator dashboard and administrator-only CreateChallenge interface |