import React from "react";

function Header({ onShuffle, turns, bestScore }) {
  return (
    <header className="relative w-full py-3 flex flex-col items-center bg-slate-900/40 border-b border-fuchsia-500/20 backdrop-blur-md">
      {/* Title Section */}
      <h1 className="text-xl md:text-2xl font-black tracking-tighter text-white uppercase">
        Match <span className="text-fuchsia-500 italic">Madness</span>
      </h1>

      {/* Stats and Action Bar */}
      <div className="mt-3 flex items-center gap-4">
        {/* Turns Counter */}
        <div className="flex flex-col items-center px-4 py-1 bg-indigo-950/40 border border-fuchsia-500/20 rounded-lg">
          <span className="text-[10px] uppercase tracking-tighter text-fuchsia-400 font-bold">
            Moves
          </span>
          <span className="text-white text-sm font-black leading-none">
            {turns}
          </span>
        </div>

        {/* Best Score Counter */}
        <div className="flex flex-col items-center px-4 py-1 bg-indigo-950/40 border border-cyan-500/20 rounded-lg">
          <span className="text-[10px] uppercase tracking-tighter text-cyan-400 font-bold">
            Best
          </span>
          <span className="text-white text-sm font-black leading-none">
            {bestScore || "-"}
          </span>
        </div>

        {/* Reset Button */}
        <button
          onClick={onShuffle}
          className="px-5 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 
                     text-white text-[10px] font-black rounded-lg shadow-[0_3px_0_0_#701a75] 
                     active:shadow-none active:translate-y-[2px] transition-all 
                     uppercase tracking-widest ml-2"
        >
          Reset
        </button>
      </div>
    </header>
  );
}

export default Header;
