import { useState } from 'react';

import LivePuzzleGame from './LivePuzzleGame';

export default function LivePuzzleApp() {
  const [error, setError] = useState<Error | null>(null);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-zinc-950 text-white p-4 text-center">
        <h1 className="text-2xl font-bold text-red-500 mb-4">Error</h1>
        <p className="text-zinc-400 mb-6">{error.message}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-[#2FA4D7] text-black px-6 py-2 rounded-full font-bold"
        >
          Reload App
        </button>
      </div>
    );
  }

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-center bg-zinc-950 relative"
      style={{ fontFamily: '"JetBrains Mono", monospace' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.4); }
      `}</style>
      <div className="relative w-[95vw] h-[85vh] bg-zinc-900 rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
        <LivePuzzleGame onError={setError} />
      </div>
    </div>
  );
}
