import Header from "./components/Header";
import Card from "./components/Card";
import VictoryModal from "./components/VictoryModel";
import { CARD_DATA } from "./data/cards";
import useMemoryGame from "./hooks/useMemoryGame";

function App() {
  const {
    cards,
    handleChoice,
    shuffleCards,
    turns,
    bestScore,
    gameWon,
    restartGame,
    choiceOne,
    choiceTwo,
  } = useMemoryGame();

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

      <VictoryModal isOpen={gameWon} turns={turns} onPlayAgain={restartGame} />
      <div className="h-10 w-full"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-500/10 blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none"></div>
    </div>
  );
}

export default App;
