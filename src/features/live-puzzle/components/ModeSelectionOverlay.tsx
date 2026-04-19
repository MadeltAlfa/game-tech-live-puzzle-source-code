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
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-zinc-950/95 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(47,164,215,0.09),transparent_45%)]" />
          <div className="z-10 flex flex-col items-center px-6">
            <div className="text-6xl mb-4">🧩</div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-3 text-center">
              Live Puzzle
            </h1>
            <p className="text-zinc-400 text-center max-w-md mb-10">
              Pilih mode permainan dan mainkan puzzle interaktif dengan gesture tangan.
            </p>
            <div className="grid gap-4 md:grid-cols-2 w-full max-w-2xl">
              <button
                onClick={onSelectCameraMode}
                className="group flex flex-col items-center gap-4 p-7 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-[#2FA4D7]/60 hover:bg-zinc-800/80 transition-all duration-300 cursor-pointer shadow-xl"
              >
                <div className="w-14 h-14 rounded-full bg-[#2FA4D7]/10 flex items-center justify-center group-hover:bg-[#2FA4D7]/20 transition-colors duration-300">
                  <Camera className="w-7 h-7 text-[#2FA4D7]" />
                </div>
                <div className="text-center">
                  <h2 className="text-white font-bold text-lg mb-1">📷 Camera Puzzle</h2>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Bingkai adegan dengan tanganmu dann susun puzzle foto!
                  </p>
                </div>
              </button>
              <button
                onClick={onSelectSpellingMode}
                className="group flex flex-col items-center gap-4 p-7 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-purple-500/60 hover:bg-zinc-800/80 transition-all duration-300 cursor-pointer shadow-xl"
              >
                <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center group-hover:bg-purple-500/20 transition-colors duration-300">
                  <BookOpen className="w-7 h-7 text-purple-400" />
                </div>
                <div className="text-center">
                  <h2 className="text-white font-bold text-lg mb-1">🔤 Spell It!</h2>
                  <p className="text-zinc-500 text-xs leading-relaxed">
                    Susun huruf acak menjadi kata yang benar!
                  </p>
                </div>
              </button>
            </div>
            <button
              onClick={onOpenLeaderboard}
              className="mt-8 flex items-center gap-2 text-zinc-600 hover:text-zinc-300 text-sm transition-colors z-10 cursor-pointer"
            >
              <ListOrdered className="w-4 h-4" /> Lihat Leaderboard
            </button>
          </div>
        </div>
      )}

      {isCategoryVisible && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-zinc-950/96 backdrop-blur-sm animate-in fade-in duration-300">
          <button
            onClick={onBackFromCategory}
            className="absolute top-5 left-5 flex items-center gap-1 text-zinc-400 hover:text-white text-sm cursor-pointer transition-colors pointer-events-auto"
          >
            <ChevronLeft className="w-4 h-4" /> Kembali
          </button>
          <div className="text-4xl mb-2">📖</div>
          <h2 className="text-2xl font-bold text-white mb-1">Pilih Kategori</h2>
          <p className="text-zinc-500 text-sm mb-8">Kata-kata dalam Bahasa Indonesia</p>
          <div className="grid grid-cols-2 gap-4 w-full max-w-md px-6">
            {Object.entries(WORD_DATABASE).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => onSelectCategory(key)}
                className="group flex items-center gap-4 p-5 rounded-2xl bg-zinc-800/80 border border-zinc-700 hover:border-purple-500/50 hover:bg-zinc-700/60 transition-all cursor-pointer pointer-events-auto shadow-lg"
              >
                <span className="text-3xl">{cat.emoji}</span>
                <div className="text-left">
                  <p className="text-white font-bold text-sm">{cat.label}</p>
                  <p className="text-zinc-500 text-xs">{cat.words.length} kata</p>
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
