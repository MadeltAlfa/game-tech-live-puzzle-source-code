import { ListOrdered, Loader2, RotateCcw, Star, Wifi, WifiOff } from 'lucide-react';

import type { LeaderboardEntry } from '../types';
import { WORD_DATABASE } from '../wordDatabase';

type Props = {
  isVisible: boolean;
  isConnected: boolean;
  lbMode: 'camera' | 'spelling';
  setLbMode: (mode: 'camera' | 'spelling') => void;
  currentLevel: number;
  setCurrentLevel: (level: number) => void;
  lbCategory: string;
  setLbCategory: (category: string) => void;
  filteredLeaderboard: LeaderboardEntry[];
  playerName: string;
  personalBest: number | null;
  formatTime: (time: number) => string;
  onResetGame: () => void;
};

export function LeaderboardOverlay({
  isVisible,
  isConnected,
  lbMode,
  setLbMode,
  currentLevel,
  setCurrentLevel,
  lbCategory,
  setLbCategory,
  filteredLeaderboard,
  playerName,
  personalBest,
  formatTime,
  onResetGame,
}: Props) {
  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300 overflow-y-auto">
      <div className="w-full max-w-md min-w-0 p-3 sm:p-6">
        <div className="flex items-center justify-between mb-3 sm:mb-4 min-w-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <ListOrdered className="w-6 h-6 sm:w-8 sm:h-8 text-[#2FA4D7] shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-widest truncate">Leaderboard</h2>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            {isConnected ? (
              <>
                <Wifi className="w-3 h-3 text-green-400" />
                <span className="text-[10px] text-green-400 font-mono">LIVE</span>
              </>
            ) : (
              <>
                <WifiOff className="w-3 h-3 text-red-400" />
                <span className="text-[10px] text-red-400 font-mono">OFFLINE</span>
              </>
            )}
          </div>
        </div>

        <div className="flex gap-2 mb-3 sm:mb-4">
          <button
            onClick={() => setLbMode('camera')}
            className={`flex-1 min-h-[44px] py-2 rounded-lg text-[11px] font-bold transition-all ${lbMode === 'camera' ? 'bg-[#2FA4D7] text-black shadow-lg shadow-[#2FA4D7]/20' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
          >
            📷 Kamera
          </button>
          <button
            onClick={() => setLbMode('spelling')}
            className={`flex-1 min-h-[44px] py-2 rounded-lg text-[11px] font-bold transition-all ${lbMode === 'spelling' ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
          >
            🔤 Ejaan
          </button>
        </div>

        {lbMode === 'camera' ? (
          <div className="flex justify-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 flex-wrap">
            {[1, 2, 3, 4, 5].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setCurrentLevel(lvl)}
                className={`min-h-[44px] min-w-[44px] px-2.5 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer pointer-events-auto sm:px-3 ${currentLevel === lvl ? 'bg-[#2FA4D7] text-black' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
              >
                LVL {lvl}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex justify-center gap-1 sm:gap-1.5 mb-3 sm:mb-4 flex-wrap">
            {Object.entries(WORD_DATABASE).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => setLbCategory(key)}
                className={`min-h-[36px] px-2 sm:px-3 py-1 rounded-md text-[10px] font-bold transition-all cursor-pointer pointer-events-auto ${lbCategory === key ? 'bg-purple-600 text-white' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>
        )}

        <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden mb-3 sm:mb-4 max-h-[30vh] sm:max-h-[38vh] overflow-y-auto custom-scrollbar">
          {filteredLeaderboard.length === 0 ? (
            <div className="p-8 text-center text-zinc-500">
              {isConnected ? (
                <p>
                  Belum ada catatan.
                  <br />
                  Jadilah yang pertama!
                </p>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-[#2FA4D7]" />
                  <span>Menghubungkan...</span>
                </div>
              )}
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              <div className="flex items-center justify-between p-4 bg-white/5 text-xs text-zinc-400 font-bold uppercase tracking-wider sticky top-0 backdrop-blur-md">
                <span>Rank</span>
                <span>Pemain</span>
                <span>Waktu</span>
              </div>
              {filteredLeaderboard.map((entry, index) => (
                <div
                  key={entry.id || index}
                  className={`flex items-center justify-between p-4 text-sm ${entry.name === playerName ? 'bg-[#2FA4D7]/10' : 'hover:bg-white/5'}`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono font-bold w-6 ${index === 0 ? 'text-[#2FA4D7] text-lg' : 'text-zinc-500'}`}>
                      #{index + 1}
                    </span>
                    <span className={`font-bold ${entry.name === playerName ? 'text-[#2FA4D7]' : 'text-white'}`}>
                      {entry.name}
                    </span>
                  </div>
                  <span className="font-mono text-[#2FA4D7]">{formatTime(entry.time)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {personalBest !== null && lbMode === 'camera' && (
          <div className="bg-[#2FA4D7]/10 rounded-xl p-2.5 sm:p-4 mb-3 sm:mb-4 border border-[#2FA4D7]/20 flex items-center justify-between min-w-0">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#2FA4D7] shrink-0" fill="currentColor" />
              <span className="text-xs sm:text-sm font-bold text-white truncate">Lvl {currentLevel} Best</span>
            </div>
            <span className="font-mono font-bold text-lg sm:text-xl text-[#2FA4D7] shrink-0">{ formatTime(personalBest)}</span>
          </div>
        )}

        <div className="flex justify-center">
          <button
            onClick={onResetGame}
            className="min-h-[44px] bg-[#2FA4D7] hover:bg-[#2689b5] text-black font-bold py-3 px-6 sm:px-8 rounded-full flex items-center gap-2 transition-transform hover:scale-105 pointer-events-auto shadow-lg shadow-[#2FA4D7]/20 cursor-pointer text-sm sm:text-base"
          >
            <RotateCcw size={18} /> Kembali ke Menu
          </button>
        </div>
      </div>
    </div>
  );
}
