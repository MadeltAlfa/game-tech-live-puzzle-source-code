import { useEffect, useRef, useState } from 'react';

import { IntroDialog } from './components/IntroDialog';
import LivePuzzleGame from './LivePuzzleGame';

const BACKGROUND_AUDIO_PATHS = ['/audio/background_audio1.mp3', '/audio/background_audio2.mp3'] as const;

export default function LivePuzzleApp() {
  const [error, setError] = useState<Error | null>(null);
  const [hasStarted, setHasStarted] = useState(() => localStorage.getItem('live-puzzle-has-started') === 'true');
  const [savedName, setSavedName] = useState(() => localStorage.getItem('live-puzzle-player-name') || '');
  const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);

  const startBackgroundAudio = () => {
    void backgroundAudioRef.current?.play().catch(() => undefined);
  };

  useEffect(() => {
    const backgroundAudio = new Audio(BACKGROUND_AUDIO_PATHS[Math.floor(Math.random() * BACKGROUND_AUDIO_PATHS.length)]);
    backgroundAudio.preload = 'auto';
    backgroundAudio.loop = true;
    backgroundAudio.volume = 0.38;
    backgroundAudioRef.current = backgroundAudio;

    const playFromInteraction = () => {
      void backgroundAudio.play().catch(() => undefined);
    };

    playFromInteraction();
    window.addEventListener('pointerdown', playFromInteraction, { capture: true });
    window.addEventListener('touchstart', playFromInteraction, { capture: true });
    window.addEventListener('keydown', playFromInteraction, { capture: true });

    return () => {
      window.removeEventListener('pointerdown', playFromInteraction, { capture: true });
      window.removeEventListener('touchstart', playFromInteraction, { capture: true });
      window.removeEventListener('keydown', playFromInteraction, { capture: true });
      backgroundAudio.pause();
      backgroundAudioRef.current = null;
    };
  }, []);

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
    startBackgroundAudio();
    setSavedName(cleanName);
    setHasStarted(true);
  };

  if (error) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center overflow-x-hidden bg-[linear-gradient(180deg,#b9ecff_0%,#fef6cc_100%)] p-3 text-center text-[#5c3b2e] sm:p-4">
        <div className="w-full max-w-[min(100%,28rem)] rounded-[28px] border-4 border-[#f4b56a] bg-[#fffaf2] p-4 shadow-[0_18px_0_rgba(244,181,106,0.35)] sm:p-8">
          <h1 className="mb-4 text-xl font-black text-[#e66857] sm:text-3xl">Ups, ada kendala</h1>
          <p className="mb-6 text-sm font-semibold text-[#7a5641] sm:text-base">{error.message}</p>
          <button
            onClick={() => window.location.reload()}
            className="min-h-[44px] min-w-[44px] rounded-[18px] bg-[#79c978] px-6 py-3 font-black text-white shadow-[0_8px_0_rgba(78,169,88,0.35)]"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="app-shell relative flex min-h-dvh w-full flex-col items-center justify-center overflow-x-hidden bg-[linear-gradient(180deg,#b9ecff_0%,#fef6cc_100%)] px-1 py-1 sm:px-2 sm:py-2 md:px-4 md:py-4"
      style={{ fontFamily: '"Baloo 2", "Nunito", "Trebuchet MS", sans-serif' }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700;800&family=Nunito:wght@500;700;800&display=swap');
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.4); }
        @media (max-width: 600px) {
          .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        }
      `}</style>
      <div className="pointer-events-none absolute left-10 top-10 h-24 w-24 rounded-full bg-white/45 blur-2xl" />
      <div className="pointer-events-none absolute bottom-10 right-14 h-28 w-28 rounded-full bg-[#ffd59c]/70 blur-2xl" />
      <div className="game-frame relative h-[calc(100dvh-0.5rem)] w-full max-w-[1600px] min-w-0 overflow-hidden rounded-[1rem] border-4 border-[#f4b56a] bg-[#fff8ea] shadow-[0_24px_60px_rgba(134,90,49,0.22)] sm:h-[calc(100dvh-1rem)] sm:rounded-[1.5rem] md:h-[92vh] md:max-h-[900px] md:w-[96vw] md:rounded-[2rem] lg:h-[88vh] lg:max-h-[1000px]">
        {!hasStarted && <IntroDialog defaultName={savedName} onStart={handleStart} />}
        {hasStarted && <LivePuzzleGame onError={setError} onRestartGame={handleRestartGame} />}
      </div>
    </div>
  );
}
