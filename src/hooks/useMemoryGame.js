import { useState, useEffect } from "react";
import { CARD_DATA } from "../data/cards";
function createDeck() {
  return [...CARD_DATA, ...CARD_DATA]
    .sort(() => Math.random() - 0.5)
    .map((card) => ({ ...card, id: Math.random() }));
}

function useMemoryGame() {
  const [cards, setCards] = useState(() => createDeck());
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [turns, setTurns] = useState(0);
  // On initialization, read bestScore from localStorage
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem("bestScore");
    return saved ? Number(saved) : 0;
  });
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    localStorage.setItem("bestScore", bestScore);
  }, [bestScore]);

  useEffect(() => {
    const allMatched = cards.length > 0 && cards.every((card) => card.matched);

    if (allMatched && !gameWon) {
      // only change if gameWon is false
      setGameWon(true);

      setBestScore((prevBest) => {
        if (prevBest === 0 || turns < prevBest) return turns;
        return prevBest;
      });
    }
  }, [cards, turns, gameWon]);

  const shuffleCards = () => {
    setCards(createDeck());
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns(0);
    setGameWon(false);
  };

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  const handleChoice = (card) => {
    if (disabled) return;
    if (choiceOne && card.id === choiceOne.id) return;

    if (choiceOne) {
      setChoiceTwo(card);
      setTurns((prev) => prev + 1);
      setDisabled(true);
    } else {
      setChoiceOne(card);
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);

      let timer;

      if (choiceOne.emoji === choiceTwo.emoji) {
        setCards((prev) =>
          prev.map((card) =>
            card.emoji === choiceOne.emoji ? { ...card, matched: true } : card,
          ),
        );

        timer = setTimeout(resetTurn, 400);
      } else {
        timer = setTimeout(resetTurn, 1000);
      }

      return () => clearTimeout(timer);
    }
  }, [choiceOne, choiceTwo]);

  const restartGame = () => {
    setGameWon(false);
    shuffleCards();
  };
  return {
    cards,
    handleChoice,
    shuffleCards,
    turns,
    bestScore,
    gameWon,
    restartGame,
    choiceOne,
    choiceTwo,
  };
}
export default useMemoryGame;
