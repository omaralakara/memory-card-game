import React from "react";

function VictoryModal({ isOpen, turns, onPlayAgain }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md">
      <div className="bg-indigo-900 border-2 border-fuchsia-500 p-8 rounded-3xl shadow-[0_0_50px_rgba(232,121,249,0.4)] text-center max-w-sm mx-4 transform animate-in zoom-in duration-300">
        <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">
          Victory!
        </h2>

        <p className="text-fuchsia-400 font-bold mb-6 uppercase tracking-widest text-sm">
          You cleared it in {turns} moves
        </p>

        <button
          onClick={onPlayAgain}
          className="w-full py-4 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-black rounded-xl shadow-[0_5px_0_0_#701a75] active:shadow-none active:translate-y-[5px] transition-all uppercase tracking-widest"
        >
          Play Again
        </button>
      </div>
    </div>
  );
}

export default VictoryModal;
