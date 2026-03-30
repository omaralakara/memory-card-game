# 🎴 Memory Card Game

A fun, interactive Memory Matching Game built with **React** and **TailwindCSS**. Flip the cards, find all the matching pairs, and aim for the lowest move count to beat your best score! 🏆

---

## ✨ Features

- **Dynamic Deck:** Cards are randomly shuffled every time a new game starts.
- **Game Logic:** Smooth flipping mechanics with automatic match-checking.
- **Score Tracking:** Tracks your current moves and stores your **Best Score** in `localStorage` so it persists after page reloads.
- **Victory State:** A celebratory modal appears once all pairs are matched, allowing for an instant replay.
- **Responsive Design:** Fully optimized for mobile, tablet, and desktop using TailwindCSS.

---

## 🚀 Technologies Used

- **React** – Functional components and hooks (`useState`, `useEffect`).
- **TailwindCSS** – Modern utility-first styling and responsive layouts.
- **Vite** – Lightning-fast build tool and development server.
- **localStorage** – To keep your high score safe across sessions.

---

## 📸 Demo

![Memory Game Screenshot](https://via.placeholder.com/800x450.png?text=Add+Your+Project+Screenshot+Here)
_Replace the link above with a screenshot or a GIF of your app in action!_

---

## 🛠️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/memory-card-game.git](https://github.com/your-username/memory-card-game.git)
   cd memory-card-game
   npm install
   npm run dev
   Open http://localhost:5173 to start playing!
   ```

🎮 How to Play
Flip: Click any card to reveal the icon/emoji.
Match: Click a second card. If they match, they stay face up!
Remember: If they don't match, they flip back over after a short delay.
Win: Match all pairs to trigger the Victory Modal and see if you set a new record.

src/
├─ components/
│ ├─ Header.jsx # Displays title and score logic
│ ├─ Card.jsx # Individual card component with flip animation
│ └─ VictoryModal.jsx # Game over overlay
├─ hooks/
│ └─ useMemoryGame.js # Custom hook for game state & logic
├─ data/
│ └─ cards.js # Card dataset/emojis
├─ App.jsx # Main application entry
└─ main.jsx # React DOM rendering
