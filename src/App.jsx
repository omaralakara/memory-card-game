import Header from "./components/Header";
import Card from "./components/Card";
import { useState, useEffect } from "react"; // Added useEffect

const CARD_DATA = [
  { emoji: "🍎", matched: false },
  { emoji: "👻", matched: false },
  { emoji: "🚀", matched: false },
  { emoji: "💎", matched: false },
  { emoji: "🍀", matched: false },
  { emoji: "🔥", matched: false },
];

function App() {
  // 1. We create a small "helper" function inside App to generate the deck
  const createDeck = () => {
    return [...CARD_DATA, ...CARD_DATA]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));
  };
  // 2. Initialize state directly with the deck
  // This runs only once when the component is first created!
  const [cards, setCards] = useState(() => createDeck());

  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [turns, setTurns] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    // Only check if we actually have cards in the deck
    if (cards.length > 0 && cards.every((card) => card.matched)) {
      setGameWon(true);

      // Update Best Score if this run was better (or if it's the first win)
      if (bestScore === 0 || turns < bestScore) {
        setBestScore(turns);
      }
    }
  }, [cards]); // Runs every time the cards array updates// 1. SHUFFLE FUNCTION
  // 3. Keep your shuffle function for the "New Game" button
  const shuffleCards = () => {
    setCards(createDeck());
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(0);
  };

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
    setTurns((prevTurns) => prevTurns + 1); // Add 1 to the score
  };
  const handleChoice = (card) => {
    if (disabled) return;
    if (choiceOne && card.id === choiceOne.id) return;

    if (choiceOne) {
      setChoiceTwo(card);
      setTurns((prev) => prev + 1); // Increment turns HERE instead of resetTurn
      setDisabled(true);
    } else {
      setChoiceOne(card);
    }
  };

  // 4. COMPARE TWO SELECTED CARDS
  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);

      if (choiceOne.emoji === choiceTwo.emoji) {
        // Use the functional update (prev) to avoid render conflicts
        setCards((prev) =>
          prev.map((card) => {
            return card.emoji === choiceOne.emoji
              ? { ...card, matched: true }
              : card;
          }),
        );

        // Delay the turn reset just a tiny bit
        const timer = setTimeout(() => resetTurn(), 400);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => resetTurn(), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [choiceOne, choiceTwo]);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[radial-gradient(circle_at_50%_50%,_rgba(76,29,149,1)_0%,_rgba(15,23,42,1)_100%)]">
      <Header onShuffle={shuffleCards} turns={turns} bestScore={bestScore} />
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="grid grid-cols-4 gap-4 max-w-md w-full">
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              handleChoice={handleChoice}
              // CRITICAL: We check the ID to ensure ONLY the clicked card flips
              flipped={
                card.id === choiceOne?.id ||
                card.id === choiceTwo?.id ||
                card.matched
              }
            />
          ))}
        </div>
      </main>

      {gameWon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
          <div className="bg-indigo-900 border-2 border-fuchsia-500 p-8 rounded-3xl shadow-[0_0_50px_rgba(232,121,249,0.4)] text-center max-w-sm mx-4 transform animate-in zoom-in duration-300">
            <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">
              Victory!
            </h2>
            <p className="text-fuchsia-400 font-bold mb-6 uppercase tracking-widest text-sm">
              You cleared it in {turns} moves
            </p>

            <button
              onClick={() => {
                setGameWon(false);
                shuffleCards();
              }}
              className="w-full py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-black rounded-xl shadow-[0_5px_0_0_#701a75] active:shadow-none active:translate-y-[5px] transition-all uppercase tracking-widest"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
      <div className="h-10 w-full"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-500/10 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none"></div>
    </div>
  );
}

export default App;
