import { BookOpen, Camera, ChevronLeft, ListOrdered } from 'lucide-react';

import { WORD_DATABASE } from '../wordDatabase';

type Props = {
  isVisible: boolean;
  onSelectCameraMode: () => void;
  onSelectSpellingMode: () => void;
  onOpenLeaderboard: () => void;
  isCategoryVisible: boolean;
  onBackFromCategory: () => void;
  onBackToModeSelect: () => void;
  onSelectCategory: (category: string) => void;
};

export function ModeSelectionOverlay({
  isVisible,
  onSelectCameraMode,
  onSelectSpellingMode,
  onOpenLeaderboard,
  isCategoryVisible,
  onBackFromCategory,
  onBackToModeSelect,
  onSelectCategory,
}: Props) {
  return (
    <>
      {isVisible && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-zinc-950/95 backdrop-blur-sm animate-in fade-in duration-300 overflow-y-auto">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(47,164,215,0.09),transparent_45%)]" />
          <div className="z-10 flex flex-col items-center px-3 sm:px-6 w-full max-w-2xl">
            <div className="text-4xl sm:text-6xl mb-3 sm:mb-4">🧩</div>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-2 sm:mb-3 text-center">
              Live Puzzle
            </h1>
            <p className="text-zinc-400 text-center text-sm sm:text-base max-w-md mb-6 sm:mb-10">
              Pilih mode permainan dan mainkan puzzle interaktif dengan gesture tangan.
            </p>
            <div className="grid gap-3 sm:gap-4 grid-cols-1 min-[480px]:grid-cols-2 w-full">
              <button
                onClick={onSelectCameraMode}
                className="group flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-7 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-[#2FA4D7]/60 hover:bg-zinc-800/80 transition-all duration-300 cursor-pointer shadow-xl min-h-[44px]"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#2FA4D7]/10 flex items-center justify-center group-hover:bg-[#2FA4D7]/20 transition-colors duration-300">
                  <Camera className="w-6 h-6 sm:w-7 sm:h-7 text-[#2FA4D7]" />
                </div>
                <div className="text-center">
                  <h2 className="text-white font-bold text-base sm:text-lg mb-1">📷 Camera Puzzle</h2>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Bingkai adegan dengan tanganmu dann susun puzzle foto!
                  </p>
                </div>
              </button>
              <button
                onClick={onSelectSpellingMode}
                className="group flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-7 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-purple-500/60 hover:bg-zinc-800/80 transition-all duration-300 cursor-pointer shadow-xl min-h-[44px]"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                  <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-purple-400" />
                </div>
                <div className="text-center">
                  <h2 className="text-white font-bold text-base sm:text-lg mb-1">🔤 Spell It!</h2>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Susun huruf acak menjadi kata yang benar!
                  </p>
                </div>
              </button>
            </div>
            <button
              onClick={onOpenLeaderboard}
              className="mt-6 sm:mt-8 min-h-[44px] flex items-center gap-2 text-zinc-600 hover:text-zinc-300 text-sm transition-colors z-10 cursor-pointer px-3 py-2"
            >
              <ListOrdered className="w-4 h-4" /> Lihat Leaderboard
            </button>
          </div>
        </div>
      )}

      {isCategoryVisible && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-zinc-950/96 backdrop-blur-sm animate-in fade-in duration-300 overflow-y-auto">
          <button
            onClick={onBackFromCategory}
            className="absolute top-3 left-3 sm:top-5 sm:left-5 flex items-center gap-1 text-zinc-400 hover:text-white text-sm cursor-pointer transition-colors pointer-events-auto min-h-[44px] min-w-[44px] px-2"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </button>
          <div className="text-3xl sm:text-4xl mb-2">📖</div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">Pilih Kategori</h2>
          <p className="text-zinc-500 text-xs sm:text-sm mb-5 sm:mb-8">Kata-kata dalam Bahasa Indonesia</p>
          <div className="grid grid-cols-2 gap-2 sm:gap-4 w-full max-w-md px-3 sm:px-6">
            {Object.entries(WORD_DATABASE).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => onSelectCategory(key)}
                className="group flex items-center gap-2 sm:gap-4 p-3 sm:p-5 rounded-2xl bg-zinc-800/80 border border-zinc-700 hover:border-purple-500/50 hover:bg-zinc-700/60 transition-all cursor-pointer pointer-events-auto shadow-lg min-h-[44px]"
              >
                <span className="text-2xl sm:text-3xl shrink-0">{cat.emoji}</span>
                <div className="text-left min-w-0">
                  <p className="text-white font-bold text-xs sm:text-sm truncate">{cat.label}</p>
                  <p className="text-zinc-500 text-[10px] sm:text-xs">{cat.words.length} kata</p>
                </div>
              </button>
            ))}
          </div>
          <button onClick={onBackToModeSelect} className="hidden" />
        </div>
      )}
    </>
  );
}
