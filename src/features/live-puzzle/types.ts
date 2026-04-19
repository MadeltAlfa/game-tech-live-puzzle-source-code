export type GameMode = 'CAMERA' | 'SPELLING';

export type GameState =
  | 'MODE_SELECT'
  | 'SCANNING'
  | 'CATEGORY_SELECT'
  | 'PLAYING'
  | 'SOLVED'
  | 'LEADERBOARD';

export type WordData = {
  word: string;
  hint: string;
  emoji: string;
};

export type CategoryInfo = {
  label: string;
  emoji: string;
  words: WordData[];
};

export type SpellDrag = {
  isDragging: boolean;
  letter: string | null;
  fromSourceIndex: number | null;
  fromTargetIndex: number | null;
  pickupTime: number;
};

export type LeaderboardEntry = {
  id?: string;
  name: string;
  time: number;
  date: number;
  level: number;
  mode?: 'camera' | 'spelling';
  category?: string;
};
