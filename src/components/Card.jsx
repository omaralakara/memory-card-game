import React from "react";

function Card({ card, handleChoice, flipped }) {
  const handleClick = () => {
    // We only want to click if the card isn't already flipped
    handleChoice(card);
  };

  return (
    <div className="group relative w-16 h-16 sm:w-20 sm:h-20 cursor-pointer transition-all duration-300">
      <div
        onClick={handleClick}
        className={`w-full h-full rounded-xl flex items-center justify-center text-2xl 
                   border-2 transition-all duration-500 shadow-[0_4px_0_0_#4338ca] 
                   ${
                     flipped
                       ? "bg-indigo-800 border-fuchsia-400 rotate-y-0"
                       : "bg-indigo-950 border-indigo-500/40 hover:-translate-y-1 hover:border-fuchsia-400"
                   }`}
      >
        {/* If flipped, show emoji. If not, show a mystery symbol */}
        {flipped ? (
          <span className="drop-shadow-md select-none">{card.emoji}</span>
        ) : (
          <span className="text-fuchsia-500 font-black opacity-50">?</span>
        )}

        <div className="absolute top-0 left-0 w-full h-full rounded-xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
      </div>
    </div>
  );
}
export default Card;
