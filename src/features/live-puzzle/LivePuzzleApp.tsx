import { useState } from 'react';

import { IntroDialog } from './components/IntroDialog';
import LivePuzzleGame from './LivePuzzleGame';

export default function LivePuzzleApp() {
  const [error, setError] = useState<Error | null>(null);
  const [hasStarted, setHasStarted] = useState(() => localStorage.getItem('live-puzzle-has-started') === 'true');
  const [savedName, setSavedName] = useState(() => localStorage.getItem('live-puzzle-player-name') || '');

  const handleRestartGame = () => {
    localStorage.removeItem('live-puzzle-has-started');
    localStorage.removeItem('live-puzzle-player-name');
    setSavedName('');
    setHasStarted(false);
    setError(null);
  };

  const handleStart = (name: string) => {
    const cleanName = name.trim().toUpperCase();
    localStorage.setItem('live-puzzle-player-name', cleanName);
    localStorage.setItem('live-puzzle-has-started', 'true');
    setSavedName(cleanName);
    setHasStarted(true);
  };

  if (error) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[linear-gradient(180deg,#b9ecff_0%,#fef6cc_100%)] p-4 text-center text-[#5c3b2e]">
        <div className="w-full max-w-md rounded-[28px] border-4 border-[#f4b56a] bg-[#fffaf2] p-8 shadow-[0_18px_0_rgba(244,181,106,0.35)]">
          <h1 className="mb-4 text-3xl font-black text-[#e66857]">Ups, ada kendala</h1>
          <p className="mb-6 text-base font-semibold text-[#7a5641]">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-[18px] bg-[#79c978] px-6 py-3 font-black text-white shadow-[0_8px_0_rgba(78,169,88,0.35)]"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#b9ecff_0%,#fef6cc_100%)] px-4 py-6"
      style={{ fontFamily: '"Baloo 2", "Nunito", "Trebuchet MS", sans-serif' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&family=Nunito:wght@500;700;800&display=swap');
        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.4); }
      `}</style>
      <div className="pointer-events-none absolute left-10 top-10 h-24 w-24 rounded-full bg-white/45 blur-2xl" />
      <div className="pointer-events-none absolute bottom-10 right-14 h-28 w-28 rounded-full bg-[#ffd59c]/70 blur-2xl" />
      <div className="relative h-[88vh] w-[96vw] overflow-hidden rounded-[2rem] border-4 border-[#f4b56a] bg-[#fff8ea] shadow-[0_24px_60px_rgba(134,90,49,0.22)]">
        {hasStarted && (
          <button
            onClick={handleRestartGame}
            className="absolute right-4 top-4 z-50 rounded-full border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-4 py-2 text-xs font-black text-[#8a5b42] shadow-[0_10px_0_rgba(255,216,168,0.45)] transition-colors hover:bg-white"
          >
            Restart Game
          </button>
        )}
        {!hasStarted && <IntroDialog defaultName={savedName} onStart={handleStart} />}
        {hasStarted && <LivePuzzleGame onError={setError} />}
      </div>
    </div>
  );
}
