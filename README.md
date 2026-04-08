# Rock Paper Scissors Game

A fun and interactive **Rock Paper Scissors** web game built using **React**.  
This project goes beyond the basic version by adding advanced features like streak tracking, best streak, round history, and dynamic UI feedback.

---

## Features

- Play Rock, Paper, Scissors against the computer
- Random computer move generation
- Game logic to determine win / lose / draw
- Live score tracking (User vs Computer)
- Total rounds counter
- Current win streak tracking
- Best streak (highest consecutive wins)
- Result display (Win / Lose / Draw)
- Round history with detailed logs  
  _(e.g., Round 1: 🪨 vs ✂️ → You Won 🎉)_
-  Reset game functionality
-  Clean and responsive UI

---

## Tech Stack

- React (useState)
- CSS

---

## How It Works

1. User selects a move (🪨 / 📜 / ✂️)
2. Computer generates a random move
3. Game compares both moves:
   - 🪨 beats ✂️
   - ✂️ beats 📜
   - 📜 beats 🪨
4. Scores, streaks, and history are updated accordingly

---

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/maharshi-desai/rock-paper-scissors.git

2. Navigate to the project folder:

    cd rock-paper-scissors

3. Install dependencies:

    npm install

4. Run the development server:

    npm run dev
