import { useEffect, useRef, useState, useCallback, useMemo, type FC } from 'react';
import { FilesetResolver, HandLandmarker, FaceLandmarker, DrawingUtils } from '@mediapipe/tasks-vision';
import {
  Loader2, RotateCcw, Trophy, Hand, Timer, ListOrdered, ArrowRight,
  User, Star, Wifi, WifiOff, ChevronLeft, ChevronRight, Camera, BookOpen,
  Smile,
} from 'lucide-react';

// ─── GLOBAL CONFIG ────────────────────────────────────────────────────────────
const PINCH_THRESHOLD = 0.05;
const FRAME_THRESHOLD = 0.1;
const RESET_DWELL_MS = 1500;
const PALM_CURSOR_POINTS = [0, 5, 9, 13, 17];
const AUDIO_PATHS = {
  correct: '/audio/benar.mp3',
  wrong: '/audio/salah.mp3',
} as const;
const LEADERBOARD_STORAGE_KEY = 'live-puzzle-lb-all';
const SMILE_CHALLENGES: SmileChallenge[] = [
  { expression: 'senyum', label: 'Senyum', imageSrc: '/senyum-mu/senyum.png', instruction: 'Tiru wajah senyum seperti gambar.' },
  { expression: 'marah', label: 'Marah', imageSrc: '/senyum-mu/marah.png', instruction: 'Tiru wajah marah seperti gambar.' },
  { expression: 'menangis', label: 'Menangis', imageSrc: '/senyum-mu/menangis.png', instruction: 'Tiru wajah menangis seperti gambar.' },
  { expression: 'tertawa', label: 'Tertawa', imageSrc: '/senyum-mu/tertawa.png', instruction: 'Tiru wajah tertawa seperti gambar.' },
];

// ─── TYPES ────────────────────────────────────────────────────────────────────
type GameMode = 'CAMERA' | 'SPELLING' | 'SENYUMMU';
type GameState = 'MODE_SELECT' | 'SCANNING' | 'CATEGORY_SELECT' | 'PLAYING' | 'SOLVED' | 'LEADERBOARD';
type SmileExpression = 'senyum' | 'marah' | 'menangis' | 'tertawa';
type SmileChallenge = {
  expression: SmileExpression;
  label: string;
  imageSrc: string;
  instruction: string;
};
type WordData = {
  word: string;
  hint: string;
  emoji?: string;
  imageSrc?: string;
  imageAlt?: string;
};
type CategoryInfo = {
  label: string;
  emoji?: string;
  iconSrc?: string;
  iconAlt?: string;
  words: WordData[];
};
type SpellDrag = {
  isDragging: boolean; letter: string | null;
  fromSourceIndex: number | null; fromTargetIndex: number | null;
  pickupTime: number;
};
type LeaderboardEntry = {
  id?: string; name: string; time: number; date: number; level: number;
  mode?: 'camera' | 'spelling' | 'smile'; category?: string;
};

// ─── WORD DATABASE ────────────────────────────────────────────────────────────
const WORD_DATABASE: Record<string, CategoryInfo> = {
  animals: {
    label: 'Hewan', emoji: '🐾', iconSrc: '/category-icons/animals.svg', iconAlt: 'Ikon hewan',
    words: [
      { word: 'KUCING', hint: 'Hewan peliharaan yang suka mengeong', emoji: '🐱', imageSrc: '/word-images/animals/kucing.svg', imageAlt: 'Gambar kucing' },
      { word: 'ANJING', hint: 'Sahabat setia manusia yang suka menggonggong', emoji: '🐶', imageSrc: '/word-images/animals/anjing.svg', imageAlt: 'Gambar anjing' },
      { word: 'GAJAH', hint: 'Hewan darat terbesar dengan belalai panjang', emoji: '🐘', imageSrc: '/word-images/animals/gajah.svg', imageAlt: 'Gambar gajah' },
      { word: 'HARIMAU', hint: 'Kucing besar bergaris oranye dan hitam', emoji: '🐯', imageSrc: '/word-images/animals/harimau.svg', imageAlt: 'Gambar harimau' },
      { word: 'KELINCI', hint: 'Hewan berbulu dengan telinga sangat panjang', emoji: '🐰', imageSrc: '/word-images/animals/kelinci.svg', imageAlt: 'Gambar kelinci' },
      { word: 'BURUNG', hint: 'Hewan bersayap yang bisa terbang di langit', emoji: '🐦', imageSrc: '/word-images/animals/burung.svg', imageAlt: 'Gambar burung' },
      { word: 'KUDA', hint: 'Hewan yang digunakan untuk menunggang', emoji: '🐴', imageSrc: '/word-images/animals/kuda.svg', imageAlt: 'Gambar kuda' },
      { word: 'SAPI', hint: 'Hewan sumber susu yang sering kita minum', emoji: '🐄', imageSrc: '/word-images/animals/sapi.svg', imageAlt: 'Gambar sapi' },
      { word: 'KAMBING', hint: 'Hewan ternak yang suka memakan dedaunan', emoji: '🐐', imageSrc: '/word-images/animals/kambing.svg', imageAlt: 'Gambar kambing' },
      { word: 'BEBEK', hint: 'Unggas yang bisa berenang dan berbunyi kwek-kwek', emoji: '🦆', imageSrc: '/word-images/animals/bebek.svg', imageAlt: 'Gambar bebek' },
      { word: 'ULAR', hint: 'Reptil yang tidak berkaki dan melata di tanah', emoji: '🐍', imageSrc: '/word-images/animals/ular.svg', imageAlt: 'Gambar ular' },
      { word: 'KATAK', hint: 'Amfibi yang suka melompat dan hidup di dua alam', emoji: '🐸', imageSrc: '/word-images/animals/katak.svg', imageAlt: 'Gambar katak' },
      { word: 'KANGURU', hint: 'Hewan berkantong dari Australia yang melompat jauh', emoji: '🦘', imageSrc: '/word-images/animals/kanguru.svg', imageAlt: 'Gambar kanguru' },
    ],
  },
  fruits: {
    label: 'Buah-buahan', emoji: '🍎', iconSrc: '/category-icons/fruits.svg', iconAlt: 'Ikon buah-buahan',
    words: [
      { word: 'APEL', hint: 'Buah berwarna merah atau hijau yang renyah', emoji: '🍎', imageSrc: '/word-images/fruits/apel.svg', imageAlt: 'Gambar apel' },
      { word: 'MANGGA', hint: 'Buah tropis berwarna kuning dengan rasa manis', emoji: '🥭', imageSrc: '/word-images/fruits/mangga.svg', imageAlt: 'Gambar mangga' },
      { word: 'PISANG', hint: 'Buah berwarna kuning yang disukai monyet', emoji: '🍌', imageSrc: '/word-images/fruits/pisang.svg', imageAlt: 'Gambar pisang' },
      { word: 'JERUK', hint: 'Buah oranye yang kaya vitamin C', emoji: '🍊', imageSrc: '/word-images/fruits/jeruk.svg', imageAlt: 'Gambar jeruk' },
      { word: 'ANGGUR', hint: 'Buah kecil yang tumbuh bergerombol dalam satu tangkai', emoji: '🍇', imageSrc: '/word-images/fruits/anggur.svg', imageAlt: 'Gambar anggur' },
      { word: 'SEMANGKA', hint: 'Buah besar berisi merah dengan kulit hijau', emoji: '🍉', imageSrc: '/word-images/fruits/semangka.svg', imageAlt: 'Gambar semangka' },
      { word: 'NANAS', hint: 'Buah berduri di luar dan sangat manis di dalam', emoji: '🍍', imageSrc: '/word-images/fruits/nanas.svg', imageAlt: 'Gambar nanas' },
      { word: 'MELON', hint: 'Buah besar berwarna hijau dengan daging kuning', emoji: '🍈', imageSrc: '/word-images/fruits/melon.svg', imageAlt: 'Gambar melon' },
      { word: 'PEPAYA', hint: 'Buah tropis berwarna oranye yang kaya vitamin', emoji: '🫐', imageSrc: '/word-images/fruits/pepaya.svg', imageAlt: 'Gambar pepaya' },
      { word: 'ALPUKAT', hint: 'Buah hijau dengan daging lembut untuk jus', emoji: '🥑', imageSrc: '/word-images/fruits/alpukat.svg', imageAlt: 'Gambar alpukat' },
      { word: 'DURIAN', hint: 'Raja buah berduri dengan aroma kuat khas Indonesia', emoji: '🌵', imageSrc: '/word-images/fruits/durian.svg', imageAlt: 'Gambar durian' },
      { word: 'STROBERI', hint: 'Buah merah kecil berbentuk hati dengan rasa segar', emoji: '🍓', imageSrc: '/word-images/fruits/stroberi.svg', imageAlt: 'Gambar stroberi' },
    ],
  },
  colors: {
    label: 'Warna', emoji: '🎨', iconSrc: '/category-icons/colors.svg', iconAlt: 'Ikon warna',
    words: [
      { word: 'MERAH', hint: 'Warna seperti darah dan tomat yang matang', emoji: '🔴', imageSrc: '/word-images/colors/merah.svg', imageAlt: 'Warna merah' },
      { word: 'BIRU', hint: 'Warna seperti langit siang hari dan lautan dalam', emoji: '🔵', imageSrc: '/word-images/colors/biru.svg', imageAlt: 'Warna biru' },
      { word: 'HIJAU', hint: 'Warna seperti daun segar dan rumput di taman', emoji: '🟢', imageSrc: '/word-images/colors/hijau.svg', imageAlt: 'Warna hijau' },
      { word: 'KUNING', hint: 'Warna seperti matahari dan pisang yang matang', emoji: '🟡', imageSrc: '/word-images/colors/kuning.svg', imageAlt: 'Warna kuning' },
      { word: 'UNGU', hint: 'Campuran warna merah dan biru yang cantik', emoji: '🟣', imageSrc: '/word-images/colors/ungu.svg', imageAlt: 'Warna ungu' },
      { word: 'ORANYE', hint: 'Warna seperti jeruk dan matahari terbenam', emoji: '🟠', imageSrc: '/word-images/colors/oranye.svg', imageAlt: 'Warna oranye' },
      { word: 'HITAM', hint: 'Warna yang menyerap semua cahaya', emoji: '⚫', imageSrc: '/word-images/colors/hitam.svg', imageAlt: 'Warna hitam' },
      { word: 'PUTIH', hint: 'Warna yang memantulkan semua cahaya', emoji: '⚪', imageSrc: '/word-images/colors/putih.svg', imageAlt: 'Warna putih' },
      { word: 'COKLAT', hint: 'Warna seperti tanah dan batang kayu yang hangat', emoji: '🟤', imageSrc: '/word-images/colors/coklat.svg', imageAlt: 'Warna coklat' },
      { word: 'PERAK', hint: 'Warna mengkilap seperti logam mulia berwarna abu', emoji: '🩶', imageSrc: '/word-images/colors/perak.svg', imageAlt: 'Warna perak' },
      { word: 'KREM', hint: 'Warna putih kekuningan seperti kopi susu lembut', emoji: '🌾', imageSrc: '/word-images/colors/krem.svg', imageAlt: 'Warna krem' },
    ],
  },
  school: {
    label: 'Sekolah', emoji: '📚', iconSrc: '/category-icons/school.svg', iconAlt: 'Ikon sekolah',
    words: [
      { word: 'BUKU', hint: 'Tempat menyimpan ilmu pengetahuan dalam tulisan', emoji: '📚', imageSrc: '/word-images/school/buku.svg', imageAlt: 'Gambar buku' },
      { word: 'PENSIL', hint: 'Alat tulis dari kayu yang bisa dihapus', emoji: '✏️', imageSrc: '/word-images/school/pensil.svg', imageAlt: 'Gambar pensil' },
      { word: 'PENGGARIS', hint: 'Alat untuk mengukur panjang dan membuat garis lurus', emoji: '📏', imageSrc: '/word-images/school/penggaris.svg', imageAlt: 'Gambar penggaris' },
      { word: 'KAPUR', hint: 'Alat tulis untuk papan tulis berwarna putih', emoji: '🖊️', imageSrc: '/word-images/school/kapur.svg', imageAlt: 'Gambar kapur' },
      { word: 'KELAS', hint: 'Ruangan tempat murid belajar bersama guru', emoji: '🏫', imageSrc: '/word-images/school/kelas.svg', imageAlt: 'Gambar kelas' },
      { word: 'UJIAN', hint: 'Tes untuk mengukur kemampuan siswa', emoji: '📝', imageSrc: '/word-images/school/ujian.svg', imageAlt: 'Gambar ujian' },
      { word: 'GURU', hint: 'Orang yang mengajar dan mendidik murid', emoji: '👩‍🏫', imageSrc: '/word-images/school/guru.svg', imageAlt: 'Gambar guru' },
      { word: 'MURID', hint: 'Orang yang belajar di sekolah setiap hari', emoji: '🧑‍🎓', imageSrc: '/word-images/school/murid.svg', imageAlt: 'Gambar murid' },
      { word: 'NILAI', hint: 'Angka yang menunjukkan hasil belajar kita', emoji: '⭐', imageSrc: '/word-images/school/nilai.svg', imageAlt: 'Gambar nilai' },
      { word: 'SOAL', hint: 'Pertanyaan yang harus dijawab dalam ujian', emoji: '❓', imageSrc: '/word-images/school/soal.svg', imageAlt: 'Gambar soal' },
      { word: 'RAPOR', hint: 'Buku hasil belajar siswa tiap semester', emoji: '📋', imageSrc: '/word-images/school/rapor.svg', imageAlt: 'Gambar rapor' },
      { word: 'SEKOLAH', hint: 'Tempat siswa belajar dan menuntut ilmu', emoji: '🏛️', imageSrc: '/word-images/school/sekolah.svg', imageAlt: 'Gambar sekolah' },
    ],
  },
};

// ─── UTILS ────────────────────────────────────────────────────────────────────
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function wrapCanvasText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(' ');
  let line = '';
  let ly = y;
  for (const word of words) {
    const test = line + word + ' ';
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line.trim(), x, ly);
      line = word + ' ';
      ly += lineHeight;
    } else { line = test; }
  }
  if (line.trim()) ctx.fillText(line.trim(), x, ly);
}

function getCategoryVisual(category: CategoryInfo) {
  return {
    iconSrc: category.iconSrc ?? null,
    iconAlt: category.iconAlt ?? category.label,
    fallbackText: category.emoji ?? category.label.slice(0, 1).toUpperCase(),
  };
}

function getWordVisual(word: WordData) {
  return {
    imageSrc: word.imageSrc ?? null,
    imageAlt: word.imageAlt ?? word.word,
    fallbackText: word.emoji ?? word.word.slice(0, 1).toUpperCase(),
  };
}

function getLeaderboardCharacter(isChampion: boolean) {
  if (isChampion) {
    return {
      src: '/dialog/karakter_perempuan_membawa_piala.png',
      alt: 'Karakter membawa piala karena jadi juara',
      title: 'Hebat! Kamu sedang di puncak papan bintang!',
      subtitle: 'Pialanya dibawa khusus untuk juara nomor satu.',
      accentClassName: 'border-[#ffd27a] bg-[linear-gradient(180deg,#fff8d7,#ffeeb0)] text-[#9a6a18]',
    };
  }

  return {
    src: '/dialog/karakter_laki_laki_bersemangat_ayo.png',
    alt: 'Karakter menyemangati untuk mencoba lagi',
    title: 'Ayo lanjut bermain, bintang hebat!',
    subtitle: 'Skormu sudah tercatat. Yuk coba lagi untuk naik ke urutan teratas.',
    accentClassName: 'border-[#ffd8a8] bg-[linear-gradient(180deg,#fff9ef,#fff0d7)] text-[#8a5b42]',
  };
}

function getSpellingLayout(width: number, height: number, lettersCount: number) {
  const gap = 10;
  const tileSize = Math.min(72, (width * 0.88 - (lettersCount - 1) * gap) / lettersCount);
  const totalWidth = lettersCount * tileSize + (lettersCount - 1) * gap;
  const startX = (width - totalWidth) / 2;

  return {
    gap,
    tileSize,
    startX,
    targetY: height * 0.41,
    sourceY: height * 0.67,
    hintBox: {
      x: width * 0.07,
      y: height * 0.075,
      w: width * 0.86,
      h: height * 0.24,
    },
  };
}

function countExtendedFingers(hand: any) {
  const tips = [8, 12, 16, 20];
  const pips = [6, 10, 14, 18];

  return tips.filter((tip, i) => {
    const pip = pips[i];
    const tipDistance = Math.hypot(hand[tip].x - hand[0].x, hand[tip].y - hand[0].y);
    const pipDistance = Math.hypot(hand[pip].x - hand[0].x, hand[pip].y - hand[0].y);
    return tipDistance > pipDistance;
  }).length;
}

function isClosedFist(hand: any) {
  return countExtendedFingers(hand) <= 1;
}

function getBlendshapeScore(faceResults: any, categoryName: string) {
  const categories = faceResults?.faceBlendshapes?.[0]?.categories ?? [];
  return categories.find((category: any) => category.categoryName === categoryName)?.score ?? 0;
}

function getSmileExpressionScores(faceResults: any) {
  const smile = (getBlendshapeScore(faceResults, 'mouthSmileLeft') + getBlendshapeScore(faceResults, 'mouthSmileRight')) / 2;
  const browDown = (getBlendshapeScore(faceResults, 'browDownLeft') + getBlendshapeScore(faceResults, 'browDownRight')) / 2;
  const browInnerUp = getBlendshapeScore(faceResults, 'browInnerUp');
  const jawOpen = getBlendshapeScore(faceResults, 'jawOpen');
  const eyeWide = (getBlendshapeScore(faceResults, 'eyeWideLeft') + getBlendshapeScore(faceResults, 'eyeWideRight')) / 2;
  const mouthFrown = (getBlendshapeScore(faceResults, 'mouthFrownLeft') + getBlendshapeScore(faceResults, 'mouthFrownRight')) / 2;

  return { smile, browDown, browInnerUp, jawOpen, eyeWide, mouthFrown };
}

function isSmileExpressionMatch(faceResults: any, expression: SmileExpression) {
  if (!faceResults?.faceLandmarks?.length) return false;

  const { smile, browDown, browInnerUp, jawOpen, mouthFrown } = getSmileExpressionScores(faceResults);
  switch (expression) {
    case 'senyum':
      return smile > 0.48 && jawOpen < 0.28 && browDown < 0.22 && mouthFrown < 0.18;
    case 'tertawa':
      return smile > 0.5 && jawOpen > 0.26 && browDown < 0.26;
    case 'marah':
      return browDown > 0.36 && smile < 0.2 && jawOpen < 0.3;
    case 'menangis':
      return (mouthFrown > 0.24 || browInnerUp > 0.46) && smile < 0.2 && browDown < 0.34;
    default:
      return false;
  }
}

function detectSmileExpression(faceResults: any): SmileExpression | null {
  if (!faceResults?.faceLandmarks?.length) return null;

  if (isSmileExpressionMatch(faceResults, 'tertawa')) return 'tertawa';
  if (isSmileExpressionMatch(faceResults, 'marah')) return 'marah';
  if (isSmileExpressionMatch(faceResults, 'menangis')) return 'menangis';
  if (isSmileExpressionMatch(faceResults, 'senyum')) return 'senyum';
  return null;
}


// ─── CANVAS DRAWING HELPERS ───────────────────────────────────────────────────
function drawRoundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImageInRoundRect(
  ctx: CanvasRenderingContext2D,
  img: CanvasImageSource,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const imgWidth = 'width' in img ? Number(img.width) : w;
  const imgHeight = 'height' in img ? Number(img.height) : h;
  const scale = Math.max(w / imgWidth, h / imgHeight);
  const drawWidth = imgWidth * scale;
  const drawHeight = imgHeight * scale;
  const drawX = x + (w - drawWidth) / 2;
  const drawY = y + (h - drawHeight) / 2;

  ctx.save();
  drawRoundRect(ctx, x, y, w, h, r);
  ctx.clip();
  ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  ctx.restore();
}

function drawLetterTile(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, letter: string,
  { isHovered = false, isDragging = false }: { isHovered?: boolean; isDragging?: boolean } = {}) {
  ctx.save();
  if (isDragging) { ctx.shadowColor = 'rgba(255,159,104,0.45)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8; }
  const g = ctx.createLinearGradient(x, y, x, y + size);
  if (isDragging) { g.addColorStop(0, '#ffd1a6'); g.addColorStop(1, '#ff9f68'); }
  else if (isHovered) { g.addColorStop(0, '#ffe5bf'); g.addColorStop(1, '#ffd08f'); }
  else { g.addColorStop(0, '#fffaf0'); g.addColorStop(1, '#ffe8c8'); }
  ctx.fillStyle = g;
  drawRoundRect(ctx, x, y, size, size, 14);
  ctx.fill();
  ctx.setLineDash([]);
  ctx.strokeStyle = isDragging ? '#ff9f68' : isHovered ? '#f3b566' : 'rgba(199,151,108,0.5)';
  ctx.lineWidth = isDragging ? 3 : 2;
  ctx.stroke();
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0;
  ctx.fillStyle = '#7b553f';
  ctx.font = `bold ${Math.floor(size * 0.46)}px "JetBrains Mono",monospace`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(letter, x + size / 2, y + size / 2);
  ctx.restore();
}

function drawTargetSlot(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, idx: number, letter: string | null,
  { isHovered = false, isCorrect = false, isWrong = false }: { isHovered?: boolean; isCorrect?: boolean; isWrong?: boolean } = {}) {
  ctx.save();
  if (letter) {
    if (isWrong) ctx.fillStyle = 'rgba(255,212,212,0.9)';
    else if (isHovered) ctx.fillStyle = 'rgba(255,236,199,0.96)';
    else if (isCorrect) ctx.fillStyle = 'rgba(220,255,220,0.94)';
    else ctx.fillStyle = 'rgba(255,249,239,0.9)';
  } else {
    ctx.fillStyle = isHovered ? 'rgba(255,239,214,0.92)' : 'rgba(255,249,239,0.4)';
  }
  drawRoundRect(ctx, x, y, size, size, 14);
  ctx.fill();
  ctx.setLineDash(letter ? [] : [5, 5]);
  if (isWrong) ctx.strokeStyle = '#ef7b7b';
  else if (isCorrect) ctx.strokeStyle = '#79c978';
  else if (isHovered) ctx.strokeStyle = '#ffb46e';
  else if (letter) ctx.strokeStyle = 'rgba(199,151,108,0.5)';
  else ctx.strokeStyle = 'rgba(205,176,145,0.7)';
  ctx.lineWidth = isWrong || isHovered ? 3 : 2;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(145,108,74,0.65)';
  ctx.font = `9px "JetBrains Mono",monospace`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillText((idx + 1).toString(), x + size / 2, y + size + 4);
  if (letter) {
    ctx.fillStyle = isWrong ? '#c86060' : isCorrect ? '#4f9d58' : '#7b553f';
    ctx.font = `bold ${Math.floor(size * 0.46)}px "JetBrains Mono",monospace`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(letter, x + size / 2, y + size / 2);
  }
  ctx.restore();
}


// ─── CAMERA-MODE HELPERS (unchanged) ─────────────────────────────────────────
function captureFrame(video: HTMLVideoElement, width: number, height: number): ImageData {
  const c = document.createElement('canvas');
  c.width = width; c.height = height;
  const ctx = c.getContext('2d')!;
  ctx.translate(width, 0); ctx.scale(-1, 1);
  ctx.drawImage(video, 0, 0, width, height);
  return ctx.getImageData(0, 0, width, height);
}

function generatePuzzleState(cols: number, rows: number) {
  const tiles = [];
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++)
      tiles.push({ currentX: x, currentY: y, origX: x, origY: y, id: y * cols + x });
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

function checkWinCondition(tiles: any[]) {
  return tiles.every((t, i) => t.id === i);
}

function renderPuzzleGame(ctx: CanvasRenderingContext2D, img: ImageBitmap | HTMLCanvasElement,
  tiles: any[], cols: number, rows: number, dW: number, dH: number,
  dragInfo: { index: number; x: number; y: number } | null, hoverIndex: number | null) {
  const dTW = dW / cols, dTH = dH / rows;
  const sTW = img.width / cols, sTH = img.height / rows;
  ctx.fillStyle = '#111'; ctx.fillRect(0, 0, dW, dH);
  const draw = (tile: any, dx: number, dy: number, w: number, h: number, drag = false) => {
    ctx.save();
    if (drag) { ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 15; ctx.shadowOffsetY = 10; ctx.strokeStyle = '#2FA4D7'; ctx.lineWidth = 2; }
    else { ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; }
    ctx.drawImage(img, tile.origX * sTW, tile.origY * sTH, sTW, sTH, dx, dy, w, h);
    ctx.strokeRect(dx, dy, w, h);
    ctx.restore();
  };
  tiles.forEach((tile, ci) => {
    const dx = (ci % cols) * dTW, dy = Math.floor(ci / cols) * dTH;
    if (dragInfo && dragInfo.index === ci) {
      ctx.fillStyle = '#222'; ctx.fillRect(dx, dy, dTW, dTH);
      ctx.strokeStyle = '#333'; ctx.strokeRect(dx, dy, dTW, dTH);
    } else if (dragInfo && hoverIndex === ci) {
      ctx.save(); ctx.globalAlpha = 0.5; draw(tile, dx, dy, dTW, dTH);
      ctx.fillStyle = 'rgba(47,164,215,0.2)'; ctx.strokeStyle = '#2FA4D7'; ctx.lineWidth = 2;
      ctx.fillRect(dx, dy, dTW, dTH); ctx.strokeRect(dx, dy, dTW, dTH); ctx.restore();
    } else { draw(tile, dx, dy, dTW, dTH); }
  });
  if (dragInfo) {
    const t = tiles[dragInfo.index];
    const dw = dTW * 1.1, dh = dTH * 1.1;
    draw(t, dragInfo.x - dw / 2, dragInfo.y - dh / 2, dw, dh, true);
  }
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────
interface GestureCameraProps {
  onError: (e: Error) => void;
  onRestartGame: () => void;
}

const GestureCamera: FC<GestureCameraProps> = ({ onError, onRestartGame }) => {
  const [modelLoaded, setModelLoaded] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [gameState, setGameState] = useState<GameState>('MODE_SELECT');
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const gridRows = currentLevel + 2;
  const gridCols = currentLevel + 2;

  // Spelling UI state
  const [currentCategory, setCurrentCategory] = useState('');
  const [currentWordForDisplay, setCurrentWordForDisplay] = useState<WordData | null>(null);

  // Leaderboard state
  const [allLeaderboard, setAllLeaderboard] = useState<LeaderboardEntry[]>(() => {
    try { const c = localStorage.getItem(LEADERBOARD_STORAGE_KEY); return c ? JSON.parse(c) : []; } catch { return []; }
  });
  const [lbMode, setLbMode] = useState<'camera' | 'spelling'>('camera');
  const [lbCategory, setLbCategory] = useState('animals');
  const [playerName, setPlayerName] = useState('');
  const [personalBest, setPersonalBest] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [wrongAnswer, setWrongAnswer] = useState(false);
  const [smileChallenge, setSmileChallenge] = useState<SmileChallenge>(SMILE_CHALLENGES[0]);
  const [smileMatched, setSmileMatched] = useState(false);
  const [smileFeedback, setSmileFeedback] = useState<string | null>(null);
  const [smilePhase, setSmilePhase] = useState<'playing' | 'loading' | 'result'>('playing');
  const [smileCorrect, setSmileCorrect] = useState(false);
  const wrongAnswerRef = useRef(false);

  // DOM refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handLandmarkerRef = useRef<HandLandmarker | null>(null);
  const faceLandmarkerRef = useRef<FaceLandmarker | null>(null);
  const requestRef = useRef<number>(null);

  // Camera-mode refs
  const puzzleTilesRef = useRef<any[]>([]);
  const puzzleImageRef = useRef<HTMLCanvasElement | null>(null);
  const boardCoordsRef = useRef<{ minX: number; maxX: number; minY: number; maxY: number } | null>(null);
  const smoothCursorRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef<{ isDragging: boolean; tileIndex: number | null }>({ isDragging: false, tileIndex: null });
  const lastPinchTimeRef = useRef(0);
  const lastFrameCoordsRef = useRef<any>(null);
  const fistHoldStartRef = useRef<number | null>(null);

  // Spelling-mode refs
  const spellSourceRef = useRef<(string | null)[]>([]);
  const spellTargetRef = useRef<(string | null)[]>([]);
  const spellDragRef = useRef<SpellDrag>({ isDragging: false, letter: null, fromSourceIndex: null, fromTargetIndex: null, pickupTime: 0 });
  const spellDropTimeRef = useRef(0);
  const currentWordRef = useRef<WordData | null>(null);
  const currentCategoryRef = useRef('');
  const wordsUsedRef = useRef<string[]>([]);
  const wordImageCacheRef = useRef<Record<string, HTMLImageElement>>({});
  const wordImageLoadingRef = useRef<Record<string, boolean>>({});
  const solvedSubmissionRef = useRef(false);
  const correctAudioRef = useRef<HTMLAudioElement | null>(null);
  const wrongAudioRef = useRef<HTMLAudioElement | null>(null);
  const solvedSoundPlayedRef = useRef(false);
  const scoreSubmissionTokenRef = useRef(0);
  const detectedSmileExpressionRef = useRef<SmileExpression | null>(null);
  const smileMatchedRef = useRef(false);
  const smileCaptureRef = useRef<string | null>(null);
  const lastSmileCaptureTimeRef = useRef(0);
  const lastSmileFrameCoordsRef = useRef<{ minX: number; maxX: number; minY: number; maxY: number } | null>(null);
  const lastGoodFaceResultsRef = useRef<any>(null);
  const smileFrozenFrameRef = useRef<HTMLCanvasElement | null>(null);

  // ─── Filtered leaderboard ───────────────────────────────────────────────────
  const filteredLeaderboard = useMemo(() => {
    if (lbMode === 'camera') {
      return allLeaderboard
        .filter(e => (e.mode === 'camera' || !e.mode) && e.level === currentLevel)
        .sort((a, b) => a.time - b.time).slice(0, 50);
    }
    return allLeaderboard
      .filter(e => e.mode === 'spelling' && e.category === lbCategory)
      .sort((a, b) => a.time - b.time).slice(0, 50);
  }, [allLeaderboard, lbMode, lbCategory, currentLevel]);
  const currentPlayerIsTopRank = useMemo(() => {
    const topEntry = filteredLeaderboard[0];
    if (!topEntry || !playerName.trim()) return false;
    return topEntry.name.trim().toUpperCase() === playerName.trim().toUpperCase();
  }, [filteredLeaderboard, playerName]);
  const leaderboardCharacter = getLeaderboardCharacter(currentPlayerIsTopRank);

  const saveLocalLeaderboardEntry = useCallback((entry: LeaderboardEntry) => {
    setAllLeaderboard((current) => {
      const exists = entry.id ? current.some((item) => item.id === entry.id) : false;
      const next = exists ? current : [...current, entry];
      localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  // ─── Local prefs ───────────────────────────────────────────────────────────
  useEffect(() => {
    const n = localStorage.getItem('live-puzzle-player-name');
    if (n) setPlayerName(n);
    const b = localStorage.getItem(`live-puzzle-best-lvl-${currentLevel}`);
    if (b) setPersonalBest(parseInt(b));
  }, []);

  useEffect(() => {
    const correctAudio = new Audio(AUDIO_PATHS.correct);
    const wrongAudio = new Audio(AUDIO_PATHS.wrong);

    correctAudio.preload = 'auto';
    wrongAudio.preload = 'auto';
    correctAudio.volume = 0.9;
    wrongAudio.volume = 0.85;

    correctAudioRef.current = correctAudio;
    wrongAudioRef.current = wrongAudio;

    return () => {
      correctAudio.pause();
      wrongAudio.pause();
    };
  }, []);

  useEffect(() => {
    const b = localStorage.getItem(`live-puzzle-best-lvl-${currentLevel}`);
    setPersonalBest(b ? parseInt(b) : null);
  }, [currentLevel]);

  // ─── Leaderboard polling ────────────────────────────────────────────────────
  useEffect(() => {
    const fetch_ = async () => {
      try {
        const r = await fetch('/api/leaderboard');
        if (r.ok) {
          const d: LeaderboardEntry[] = await r.json();
          setIsConnected(true);
          setAllLeaderboard(d);
          localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(d));
        } else setIsConnected(false);
      } catch { setIsConnected(false); }
    };
    fetch_();
    const iv = setInterval(fetch_, 10000);
    return () => clearInterval(iv);
  }, []);

  // ─── MediaPipe init ─────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
        );
        handLandmarkerRef.current = await HandLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task', delegate: 'GPU' },
          runningMode: 'VIDEO', numHands: 2,
        });
        faceLandmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/latest/face_landmarker.task', delegate: 'GPU' },
          runningMode: 'VIDEO',
          numFaces: 1,
          outputFaceBlendshapes: true,
        });
        setModelLoaded(true);
      } catch (err) {
        console.error('Failed to initialize hand landmarker:', err);
        setLocalError('Asisten kamera belum berhasil dimuat. Biasanya ini karena koneksi ke model AI terganggu. Coba refresh atau buka ulang permainan ya.');
      }
    })();
  }, []);

  // ─── Camera init ───────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      if (!videoRef.current) return;
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } });
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => videoRef.current?.play().then(() => setCameraReady(true));
      } catch (err) {
        console.error('Failed to access camera:', err);
        setLocalError('Kamera belum bisa digunakan. Pastikan izin kamera sudah diberikan ya.');
      }
    })();
  }, []);

  // ─── Timer ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    let iv: number;
    if (gameState === 'PLAYING') {
      const start = Date.now();
      iv = window.setInterval(() => setTimeElapsed(Date.now() - start), 100);
    }
    return () => clearInterval(iv);
  }, [gameState]);

  const playSound = useCallback((audio: HTMLAudioElement | null) => {
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => undefined);
  }, []);

  useEffect(() => {
    if (gameState === 'SOLVED') {
      if (!solvedSoundPlayedRef.current && gameMode !== 'SENYUMMU') {
        solvedSoundPlayedRef.current = true;
        playSound(correctAudioRef.current);
      }
      return;
    }
    solvedSoundPlayedRef.current = false;
  }, [gameState, gameMode, playSound]);

  // ─── Game functions ─────────────────────────────────────────────────────────
  const ensureWordImageLoaded = useCallback((wordData: WordData) => {
    if (!wordData.imageSrc) return;
    if (wordImageCacheRef.current[wordData.imageSrc] || wordImageLoadingRef.current[wordData.imageSrc]) return;

    wordImageLoadingRef.current[wordData.imageSrc] = true;
    const img = new Image();
    img.onload = () => {
      wordImageCacheRef.current[wordData.imageSrc!] = img;
      delete wordImageLoadingRef.current[wordData.imageSrc!];
    };
    img.onerror = () => {
      delete wordImageLoadingRef.current[wordData.imageSrc!];
    };
    img.src = wordData.imageSrc;
  }, []);

  const initSpellingGame = (wordData: WordData) => {
    ensureWordImageLoaded(wordData);
    const shuffled = shuffleArray(wordData.word.split(''));
    spellSourceRef.current = shuffled;
    spellTargetRef.current = new Array(wordData.word.length).fill(null);
    spellDragRef.current = { isDragging: false, letter: null, fromSourceIndex: null, fromTargetIndex: null, pickupTime: 0 };
    spellDropTimeRef.current = 0;
    currentWordRef.current = wordData;
    setCurrentWordForDisplay(wordData);
  };

  const selectCategoryAndStart = (category: string) => {
    currentCategoryRef.current = category;
    setCurrentCategory(category);
    wordsUsedRef.current = [];
    const words = WORD_DATABASE[category].words;
    const word = words[Math.floor(Math.random() * words.length)];
    wordsUsedRef.current = [word.word];
    initSpellingGame(word);
    setTimeElapsed(0);
    setGameState('PLAYING');
  };

  const startSmileChallenge = () => {
    const challenge = SMILE_CHALLENGES[Math.floor(Math.random() * SMILE_CHALLENGES.length)];
    setSmileChallenge(challenge);
    setSmileMatched(false);
    setSmileFeedback(null);
    setSmilePhase('playing');
    setSmileCorrect(false);
    detectedSmileExpressionRef.current = null;
    smileMatchedRef.current = false;
    smileCaptureRef.current = null;
    lastSmileCaptureTimeRef.current = 0;
    lastSmileFrameCoordsRef.current = null;
    lastGoodFaceResultsRef.current = null;
    smileFrozenFrameRef.current = null;
    setTimeElapsed(0);
    setGameMode('SENYUMMU');
    setGameState('PLAYING');
  };

  const captureSmileChallenge = () => {
    const video = videoRef.current;
    if (!video || video.readyState < 2) return;

    // Capture screenshot
    const capture = document.createElement('canvas');
    capture.width = video.videoWidth;
    capture.height = video.videoHeight;
    const captureCtx = capture.getContext('2d');
    if (captureCtx) {
      captureCtx.translate(capture.width, 0);
      captureCtx.scale(-1, 1);
      captureCtx.drawImage(video, 0, 0, capture.width, capture.height);
      smileCaptureRef.current = capture.toDataURL('image/jpeg', 0.84);
    }

    // Freeze camera frame
    const frozen = document.createElement('canvas');
    frozen.width = video.videoWidth;
    frozen.height = video.videoHeight;
    const frozenCtx = frozen.getContext('2d');
    if (frozenCtx) {
      frozenCtx.translate(frozen.width, 0);
      frozenCtx.scale(-1, 1);
      frozenCtx.drawImage(video, 0, 0, frozen.width, frozen.height);
    }
    smileFrozenFrameRef.current = frozen;

    // Show loading phase
    setSmilePhase('loading');

    // Evaluate after delay using lastGoodFaceResults
    const faceResultsForCapture = lastGoodFaceResultsRef.current;
    window.setTimeout(() => {
      const capturedExpression = detectSmileExpression(faceResultsForCapture);
      detectedSmileExpressionRef.current = capturedExpression;
      const isCorrectExpression = isSmileExpressionMatch(faceResultsForCapture, smileChallenge.expression);
      smileMatchedRef.current = isCorrectExpression;
      setSmileMatched(isCorrectExpression);
      setSmileCorrect(isCorrectExpression);

      if (isCorrectExpression) {
        playSound(correctAudioRef.current);
      } else {
        playSound(wrongAudioRef.current);
      }

      setSmilePhase('result');
      setGameState('SOLVED');
    }, 800);
  };

  const nextSpellingWord = () => {
    scoreSubmissionTokenRef.current += 1;
    const words = WORD_DATABASE[currentCategoryRef.current]?.words || [];
    const used = wordsUsedRef.current;
    let pool = words.filter(w => !used.includes(w.word));
    if (!pool.length) { wordsUsedRef.current = []; pool = words; }
    const word = pool[Math.floor(Math.random() * pool.length)];
    wordsUsedRef.current = [...wordsUsedRef.current, word.word];
    initSpellingGame(word);
    setTimeElapsed(0);
    setIsSubmitting(false);
    solvedSubmissionRef.current = false;
    solvedSoundPlayedRef.current = false;
    setGameState('PLAYING');
  };

  const resetSpellingWord = () => {
    if (currentWordRef.current) {
      const shuffled = shuffleArray(currentWordRef.current.word.split(''));
      spellSourceRef.current = shuffled;
      spellTargetRef.current = new Array(currentWordRef.current.word.length).fill(null);
      spellDragRef.current = { isDragging: false, letter: null, fromSourceIndex: null, fromTargetIndex: null, pickupTime: 0 };
    }
  };

  const resetGame = () => {
    setGameState('MODE_SELECT');
    setGameMode(null);
    puzzleTilesRef.current = [];
    dragRef.current = { isDragging: false, tileIndex: null };
    boardCoordsRef.current = null;
    fistHoldStartRef.current = null;
    setTimeElapsed(0);
    setIsSubmitting(false);
    spellSourceRef.current = [];
    spellTargetRef.current = [];
    spellDragRef.current = { isDragging: false, letter: null, fromSourceIndex: null, fromTargetIndex: null, pickupTime: 0 };
    currentWordRef.current = null;
    wordsUsedRef.current = [];
    setSmileFeedback(null);
    setSmileMatched(false);
    setSmilePhase('playing');
    setSmileCorrect(false);
    detectedSmileExpressionRef.current = null;
    smileMatchedRef.current = false;
    smileCaptureRef.current = null;
    lastSmileCaptureTimeRef.current = 0;
    lastSmileFrameCoordsRef.current = null;
    lastGoodFaceResultsRef.current = null;
    smileFrozenFrameRef.current = null;
    scoreSubmissionTokenRef.current += 1;
    solvedSubmissionRef.current = false;
    solvedSoundPlayedRef.current = false;
    setCurrentWordForDisplay(null);
  };

  const submitScore = useCallback(async () => {
    if (!playerName.trim() || isSubmitting) return;
    const submissionToken = scoreSubmissionTokenRef.current + 1;
    scoreSubmissionTokenRef.current = submissionToken;
    setIsSubmitting(true);
    const cleanName = playerName.trim().toUpperCase();
    localStorage.setItem('live-puzzle-player-name', cleanName);
    if (gameMode === 'CAMERA' && (personalBest === null || timeElapsed < personalBest)) {
      setPersonalBest(timeElapsed);
      localStorage.setItem(`live-puzzle-best-lvl-${currentLevel}`, timeElapsed.toString());
    }
    const body: LeaderboardEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: cleanName,
      time: timeElapsed,
      level: gameMode === 'CAMERA' ? currentLevel : 0,
      mode: gameMode === 'CAMERA' ? 'camera' : gameMode === 'SENYUMMU' ? 'smile' : 'spelling',
      date: Date.now(),
    };
    if (gameMode === 'SPELLING') body.category = currentCategoryRef.current;
    if (gameMode === 'SENYUMMU') body.category = smileChallenge.expression;
    saveLocalLeaderboardEntry(body);

    try {
      const r = await fetch('/api/leaderboard', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (r.ok) {
        if (scoreSubmissionTokenRef.current !== submissionToken) return;
        setLbMode(gameMode === 'SPELLING' ? 'spelling' : 'camera');
        if (gameMode === 'SPELLING') setLbCategory(currentCategoryRef.current);
        if (gameMode === 'SENYUMMU') setLbCategory(smileChallenge.expression);
        if (gameMode === 'CAMERA') setGameState('LEADERBOARD');
      } else throw new Error();
    } catch {
      if (scoreSubmissionTokenRef.current !== submissionToken) return;
      setIsConnected(false);
      setLbMode(gameMode === 'SPELLING' ? 'spelling' : 'camera');
      if (gameMode === 'SPELLING') setLbCategory(currentCategoryRef.current);
      if (gameMode === 'SENYUMMU') setLbCategory(smileChallenge.expression);
      if (gameMode === 'CAMERA') setGameState('LEADERBOARD');
    }
    finally {
      if (scoreSubmissionTokenRef.current === submissionToken) setIsSubmitting(false);
    }
  }, [playerName, isSubmitting, gameMode, personalBest, timeElapsed, currentLevel, currentCategoryRef, smileChallenge, setLbMode, setLbCategory, saveLocalLeaderboardEntry]);

  useEffect(() => {
    if (gameState !== 'SOLVED') {
      solvedSubmissionRef.current = false;
      return;
    }
    if (solvedSubmissionRef.current) return;
    if (!playerName.trim()) return;

    solvedSubmissionRef.current = true;
    void submitScore();
  }, [gameState, playerName, submitScore]);

  const formatTime = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  };

  const changeLevel = (dir: number) => {
    const next = currentLevel + dir;
    if (next >= 1 && next <= 5) setCurrentLevel(next);
  };

  // ─── RENDER LOOP ────────────────────────────────────────────────────────────
  const renderLoop = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const landmarker = handLandmarkerRef.current;
    const faceLandmarker = faceLandmarkerRef.current;
    if (!video || !canvas || !cameraReady) { requestRef.current = requestAnimationFrame(renderLoop); return; }
    if (video.readyState < 2) { requestRef.current = requestAnimationFrame(renderLoop); return; }

    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
      canvas.width = video.videoWidth; canvas.height = video.videoHeight;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    let results: any = null;
    let faceResults: any = null;
    if (landmarker && modelLoaded) results = landmarker.detectForVideo(video, performance.now());
    if (faceLandmarker && modelLoaded) faceResults = faceLandmarker.detectForVideo(video, performance.now());

    // ── Helper: draw mirrored camera ─────────────────────────────────────────
    const drawCamera = (alpha = 1) => {
      ctx.save(); ctx.globalAlpha = alpha;
      ctx.translate(W, 0); ctx.scale(-1, 1);
      ctx.drawImage(video, 0, 0, W, H);
      ctx.restore();
    };

    // ── Helper: update cursor ─────────────────────────────────────────────────
    let isGrabbing = false;
    if (results?.landmarks?.length > 0) {
      const hand = results.landmarks[0];
      const palmCenter = PALM_CURSOR_POINTS.reduce(
        (acc, point) => ({ x: acc.x + hand[point].x, y: acc.y + hand[point].y }),
        { x: 0, y: 0 },
      );
      const rawX = (1 - palmCenter.x / PALM_CURSOR_POINTS.length) * W;
      const rawY = (palmCenter.y / PALM_CURSOR_POINTS.length) * H;
      const dist = Math.hypot(rawX - smoothCursorRef.current.x, rawY - smoothCursorRef.current.y);
      const alpha = dist > 100 ? 1 : 0.4;
      smoothCursorRef.current.x = smoothCursorRef.current.x * (1 - alpha) + rawX * alpha;
      smoothCursorRef.current.y = smoothCursorRef.current.y * (1 - alpha) + rawY * alpha;
      isGrabbing = isClosedFist(hand);
    }
    const curX = smoothCursorRef.current.x, curY = smoothCursorRef.current.y;

    // ════════════════════════════════════════════════════════════════════════
    // MODE SELECT / CATEGORY SELECT: just show subtle camera fade
    // ════════════════════════════════════════════════════════════════════════
    if (gameState === 'MODE_SELECT' || gameState === 'CATEGORY_SELECT') {
      drawCamera(0.25);
      ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H);
      requestRef.current = requestAnimationFrame(renderLoop);
      return;
    }

    if (gameMode === 'SENYUMMU' && (gameState === 'PLAYING' || gameState === 'SOLVED')) {
      // When loading or result phase, draw frozen frame instead of live camera
      if (smileFrozenFrameRef.current && (smilePhase === 'loading' || smilePhase === 'result')) {
        ctx.drawImage(smileFrozenFrameRef.current, 0, 0, W, H);
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(0, 0, W, H);
      } else {
        drawCamera(1);
      }

      // Update lastGoodFaceResultsRef when face is detected
      if (faceResults?.faceLandmarks?.length > 0) {
        lastGoodFaceResultsRef.current = faceResults;
      }

      let validSmileFrame = false;
      if (results?.landmarks?.length === 2 && gameState === 'PLAYING' && smilePhase === 'playing') {
        const [handA, handB] = results.landmarks;
        const dA = Math.hypot(handA[8].x - handA[4].x, handA[8].y - handA[4].y);
        const dB = Math.hypot(handB[8].x - handB[4].x, handB[8].y - handB[4].y);

        if (dA > FRAME_THRESHOLD && dB > FRAME_THRESHOLD) {
          const allX = [handA[8].x, handA[4].x, handB[8].x, handB[4].x];
          const allY = [handA[8].y, handA[4].y, handB[8].y, handB[4].y];
          lastSmileFrameCoordsRef.current = { minX: Math.min(...allX), maxX: Math.max(...allX), minY: Math.min(...allY), maxY: Math.max(...allY) };
          validSmileFrame = true;
        }

        const now = Date.now();
        if (dA < PINCH_THRESHOLD && dB < PINCH_THRESHOLD && lastSmileFrameCoordsRef.current && now - lastSmileCaptureTimeRef.current > 1000) {
          lastSmileCaptureTimeRef.current = now;
          captureSmileChallenge();
        }
      }

      // Draw persistent frame
      const smileFrameCoords = lastSmileFrameCoordsRef.current;
      if (smileFrameCoords && smilePhase === 'playing') {
        const sx = (1 - smileFrameCoords.maxX) * W;
        const ex = (1 - smileFrameCoords.minX) * W;
        const sy = smileFrameCoords.minY * H;
        const ey = smileFrameCoords.maxY * H;
        ctx.save();
        ctx.strokeStyle = '#2FA4D7';
        ctx.lineWidth = 4;
        ctx.strokeRect(sx, sy, ex - sx, ey - sy);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 14px monospace';
        ctx.fillText('CUBIT UNTUK SCREENSHOT', sx, sy - 8);
        ctx.restore();
      }

      // Draw hand skeleton (only during playing phase)
      if (results?.landmarks?.length && smilePhase === 'playing') {
        const du = new DrawingUtils(ctx);
        for (const lm of results.landmarks) {
          ctx.save();
          ctx.translate(W, 0);
          ctx.scale(-1, 1);
          du.drawConnectors(lm, HandLandmarker.HAND_CONNECTIONS, { color: '#fff', lineWidth: 3 });
          du.drawLandmarks(lm, { color: '#fff', radius: 3, lineWidth: 1 });
          ctx.restore();
        }
      }

      // Gesture status indicator (only during playing phase)
      if (smilePhase === 'playing') {
        const handsDetected = results?.landmarks?.length ?? 0;
        const isTwoHandPinch = handsDetected === 2
          && results.landmarks.every((hand: any) => Math.hypot(hand[8].x - hand[4].x, hand[8].y - hand[4].y) < PINCH_THRESHOLD);

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(0,0,0,0.58)';
        drawRoundRect(ctx, W / 2 - 145, H - 92, 290, 42, 21);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${Math.max(11, Math.floor(H * 0.018))}px "JetBrains Mono",monospace`;
        ctx.fillText('Buat bingkai, lalu cubit 2 tangan', W / 2, H - 71);
        ctx.restore();

        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const statusText = isTwoHandPinch ? 'CUBIT TERBACA' : validSmileFrame ? 'BINGKAI SIAP' : `${Math.min(handsDetected, 2)}/2 TANGAN`;
        const statusColor = isTwoHandPinch ? '#79c978' : validSmileFrame ? '#8ed7ff' : handsDetected >= 2 ? '#ffd8a8' : '#fff';
        ctx.fillStyle = 'rgba(0,0,0,0.52)';
        drawRoundRect(ctx, W / 2 - 70, H - 140, 140, 30, 15);
        ctx.fill();
        ctx.fillStyle = statusColor;
        ctx.font = `bold ${Math.max(10, Math.floor(H * 0.015))}px "JetBrains Mono",monospace`;
        ctx.fillText(statusText, W / 2, H - 125);
        ctx.restore();
      }

      requestRef.current = requestAnimationFrame(renderLoop);
      return;
    }

    // ════════════════════════════════════════════════════════════════════════
    // SPELLING - PLAYING or SOLVED
    // ════════════════════════════════════════════════════════════════════════
    if (gameMode === 'SPELLING' && (gameState === 'PLAYING' || gameState === 'SOLVED') && currentWordRef.current) {
      drawCamera(1);
      ctx.fillStyle = 'rgba(102,70,48,0.24)'; ctx.fillRect(0, 0, W, H);
      const isCompact = H < 500;

      const wd = currentWordRef.current;
      const wordVisual = getWordVisual(wd);
      const wordImage = wordVisual.imageSrc ? wordImageCacheRef.current[wordVisual.imageSrc] ?? null : null;
      const N = wd.word.length;
      const { gap, tileSize, startX: sX, targetY, sourceY, hintBox: hBox } = getSpellingLayout(W, H, N);

      // ── Hint box ─────────────────────────────────────────────────────────
      ctx.fillStyle = 'rgba(255,249,239,0.94)';
      drawRoundRect(ctx, hBox.x, hBox.y, hBox.w, hBox.h, 24);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,216,168,0.95)'; ctx.lineWidth = 4; ctx.setLineDash([]); ctx.stroke();

      // Category label
      const catLabel = WORD_DATABASE[currentCategoryRef.current]?.label || '';
      ctx.fillStyle = '#f07b3f';
      ctx.font = `bold ${Math.max(10, Math.floor(H * (isCompact ? 0.015 : 0.018)))}px "JetBrains Mono",monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(catLabel.toUpperCase(), W / 2, hBox.y + (isCompact ? 8 : 10));

      // Visual hint
      const visualSize = Math.min(hBox.h * (isCompact ? 0.36 : 0.44), W * (isCompact ? 0.16 : 0.2));
      const visualX = hBox.x + hBox.w * (isCompact ? 0.07 : 0.08);
      const visualY = hBox.y + hBox.h * (isCompact ? 0.31 : 0.28);
      ctx.fillStyle = 'rgba(255,243,222,0.95)';
      drawRoundRect(ctx, visualX, visualY, visualSize, visualSize, 20);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,216,168,0.95)';
      ctx.lineWidth = 3;
      ctx.stroke();
      if (wordImage) {
        drawCoverImageInRoundRect(ctx, wordImage, visualX, visualY, visualSize, visualSize, 20);
      } else {
        ctx.font = `${Math.floor(H * (isCompact ? 0.045 : 0.062))}px serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#7b553f';
        ctx.fillText(wordVisual.fallbackText, visualX + visualSize / 2, visualY + visualSize / 2);
      }

      // Hint text
      ctx.fillStyle = '#7b553f';
      ctx.font = `${Math.max(12, Math.floor(H * (isCompact ? 0.019 : 0.026)))}px "JetBrains Mono",monospace`;
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      wrapCanvasText(
        ctx,
        wd.hint,
        hBox.x + hBox.w * (isCompact ? 0.28 : 0.32),
        hBox.y + hBox.h * (isCompact ? 0.54 : 0.52),
        hBox.w * (isCompact ? 0.66 : 0.6),
        Math.max(14, Math.floor(H * (isCompact ? 0.024 : 0.034))),
      );

      // ── Target slots ──────────────────────────────────────────────────────
      ctx.fillStyle = '#8a5b42';
      ctx.font = `bold ${Math.max(10, Math.floor(H * (isCompact ? 0.015 : 0.02)))}px "JetBrains Mono",monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('Susun kata di sini', W / 2, targetY - (isCompact ? 8 : 10));

      let hovTgt = -1, hovSrc = -1;
      const overTile = (cx: number, cy: number, i: number, ty: number) => {
        const tx = sX + i * (tileSize + gap);
        return cx >= tx - 4 && cx <= tx + tileSize + 4 && cy >= ty - 4 && cy <= ty + tileSize + 4;
      };

      if (!spellDragRef.current.isDragging) {
        for (let i = 0; i < N; i++) if (overTile(curX, curY, i, targetY)) { hovTgt = i; break; }
        for (let i = 0; i < N; i++) if (spellSourceRef.current[i] !== null && overTile(curX, curY, i, sourceY)) { hovSrc = i; break; }
      } else {
        for (let i = 0; i < N; i++) if (overTile(curX, curY, i, targetY)) { hovTgt = i; break; }
        for (let i = 0; i < N; i++) if (overTile(curX, curY, i, sourceY)) { hovSrc = i; break; }
      }

      const allFilledWrong = wrongAnswerRef.current;
      for (let i = 0; i < N; i++) {
        const tx = sX + i * (tileSize + gap);
        const letter = spellTargetRef.current[i];
        const isCorrectLetter = letter !== null && letter === wd.word[i];
        const isWrongLetter = allFilledWrong && letter !== null && !isCorrectLetter;
        drawTargetSlot(ctx, tx, targetY, tileSize, i, letter, {
          isHovered: hovTgt === i && spellDragRef.current.isDragging,
          isCorrect: isCorrectLetter && !allFilledWrong,
          isWrong: isWrongLetter,
        });
      }

      // ── Source tiles ──────────────────────────────────────────────────────
      ctx.fillStyle = '#a57a60';
      ctx.font = `${Math.max(10, Math.floor(H * (isCompact ? 0.014 : 0.017)))}px "JetBrains Mono",monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText('Pilih hurufnya', W / 2, sourceY - (isCompact ? 8 : 10));

      for (let i = 0; i < N; i++) {
        const tx = sX + i * (tileSize + gap);
        const letter = spellSourceRef.current[i];
        if (letter !== null) {
          drawLetterTile(ctx, tx, sourceY, tileSize, letter, { isHovered: hovSrc === i });
        } else {
          ctx.save();
          drawRoundRect(ctx, tx, sourceY, tileSize, tileSize, 14);
          ctx.fillStyle = 'rgba(255,249,239,0.24)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(205,176,145,0.45)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke();
          ctx.restore();
        }
      }

      // ── Interaction ───────────────────────────────────────────────────────
      if (gameState === 'PLAYING') {
        const now = Date.now();
        const sd = spellDragRef.current;
        if (isGrabbing && !sd.isDragging && now - spellDropTimeRef.current > 300) {
          if (hovSrc >= 0 && spellSourceRef.current[hovSrc] !== null) {
            const letter = spellSourceRef.current[hovSrc]!;
            spellSourceRef.current[hovSrc] = null;
            spellDragRef.current = { isDragging: true, letter, fromSourceIndex: hovSrc, fromTargetIndex: null, pickupTime: now };
          } else if (hovTgt >= 0 && spellTargetRef.current[hovTgt] !== null) {
            const letter = spellTargetRef.current[hovTgt]!;
            spellTargetRef.current[hovTgt] = null;
            spellDragRef.current = { isDragging: true, letter, fromSourceIndex: null, fromTargetIndex: hovTgt, pickupTime: now };
          }
        } else if (!isGrabbing && sd.isDragging && now - sd.pickupTime > 200) {
          let dropped = false;

          if (hovTgt >= 0) {
            if (spellTargetRef.current[hovTgt] === null) {
              spellTargetRef.current[hovTgt] = sd.letter;
              dropped = true;
            } else if (sd.fromTargetIndex !== null && hovTgt !== sd.fromTargetIndex) {
              const swappedLetter = spellTargetRef.current[hovTgt];
              spellTargetRef.current[hovTgt] = sd.letter;
              spellTargetRef.current[sd.fromTargetIndex] = swappedLetter;
              dropped = true;
            } else if (sd.fromSourceIndex !== null && hovTgt !== sd.fromSourceIndex) {
              const swappedLetter = spellTargetRef.current[hovTgt];
              spellTargetRef.current[hovTgt] = sd.letter;
              spellSourceRef.current[sd.fromSourceIndex] = swappedLetter;
              dropped = true;
            }
          }

          if (!dropped && hovSrc >= 0 && spellSourceRef.current[hovSrc] === null) {
            spellSourceRef.current[hovSrc] = sd.letter;
            dropped = true;
          }

          if (!dropped) {
            if (sd.fromSourceIndex !== null) spellSourceRef.current[sd.fromSourceIndex] = sd.letter;
            else if (sd.fromTargetIndex !== null) spellTargetRef.current[sd.fromTargetIndex] = sd.letter;
          }
          spellDragRef.current = { isDragging: false, letter: null, fromSourceIndex: null, fromTargetIndex: null, pickupTime: 0 };
          spellDropTimeRef.current = now;
          if (dropped && spellTargetRef.current.every(l => l !== null)) {
            if (spellTargetRef.current.join('') === wd.word) {
              setGameState('SOLVED');
            } else if (!wrongAnswerRef.current) {
              // All slots filled but wrong word — show feedback
              wrongAnswerRef.current = true;
              playSound(wrongAudioRef.current);
              setWrongAnswer(true);
              setTimeout(() => {
                wrongAnswerRef.current = false;
                setWrongAnswer(false);
              }, 1800);
            }
          }
        }
      }

      // ── Dragging tile ─────────────────────────────────────────────────────
      if (spellDragRef.current.isDragging && spellDragRef.current.letter) {
        const ds = tileSize * 1.08;
        drawLetterTile(ctx, curX - ds / 2, curY - ds / 2, ds, spellDragRef.current.letter, { isDragging: true });
      }

      // ── Cursor ────────────────────────────────────────────────────────────
      if (results?.landmarks?.length > 0) {
        ctx.beginPath(); ctx.arc(curX, curY, 11, 0, Math.PI * 2);
        if (spellDragRef.current.isDragging) { ctx.fillStyle = '#2FA4D7'; ctx.fill(); }
        else { ctx.strokeStyle = '#2FA4D7'; ctx.lineWidth = 2.5; ctx.stroke(); }
      }

      // ── Hand skeleton ─────────────────────────────────────────────────────
      if (results?.landmarks) {
        const du = new DrawingUtils(ctx);
        for (const lm of results.landmarks) {
          ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1);
          du.drawConnectors(lm, HandLandmarker.HAND_CONNECTIONS, { color: 'rgba(255,255,255,0.3)', lineWidth: 2 });
          du.drawLandmarks(lm, { color: 'rgba(255,255,255,0.5)', radius: 2, lineWidth: 1 });
          ctx.restore();
        }
      }

      // ── Palm reset gesture (reshuffles word) ──────────────────────────────
      let isReset = false;
      if (results?.landmarks?.length === 2 && gameState === 'PLAYING') {
        const handsOpen = results.landmarks.map((hand: any) => {
          return countExtendedFingers(hand) === 4;
        });
        isReset = handsOpen[0] && handsOpen[1];
      }
      if (isReset && gameState === 'PLAYING') {
        if (!fistHoldStartRef.current) fistHoldStartRef.current = performance.now();
        const elapsed = performance.now() - fistHoldStartRef.current;
        const prog = Math.min(elapsed / RESET_DWELL_MS, 1);
        const cx = W / 2, cy = H / 2;
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, 52, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fill();
        ctx.beginPath(); ctx.arc(cx, cy, 52, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.strokeStyle = '#a78bfa'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = `bold 13px "JetBrains Mono",monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('ACAK ULANG', cx, cy - 6);
        ctx.font = `10px "JetBrains Mono",monospace`; ctx.fillText('Angkat 2 tangan', cx, cy + 10);
        ctx.restore();
        if (elapsed > RESET_DWELL_MS) { resetSpellingWord(); fistHoldStartRef.current = null; }
      } else { fistHoldStartRef.current = null; }

      requestRef.current = requestAnimationFrame(renderLoop);
      return;
    }

    // ════════════════════════════════════════════════════════════════════════
    // CAMERA MODE (original logic)
    // ════════════════════════════════════════════════════════════════════════
    if (gameState === 'SCANNING' || gameState === 'LEADERBOARD') {
      drawCamera(1);
      let validFrame = false;
      if (gameState === 'SCANNING' && results?.landmarks?.length === 2) {
        const h1 = results.landmarks[0], h2 = results.landmarks[1];
        const d1 = Math.hypot(h1[8].x - h1[4].x, h1[8].y - h1[4].y);
        const d2 = Math.hypot(h2[8].x - h2[4].x, h2[8].y - h2[4].y);
        if (d1 > FRAME_THRESHOLD && d2 > FRAME_THRESHOLD) {
          const allX = [h1[8].x, h1[4].x, h2[8].x, h2[4].x];
          const allY = [h1[8].y, h1[4].y, h2[8].y, h2[4].y];
          lastFrameCoordsRef.current = { minX: Math.min(...allX), maxX: Math.max(...allX), minY: Math.min(...allY), maxY: Math.max(...allY) };
          validFrame = true;
        }
        if (d1 < PINCH_THRESHOLD && d2 < PINCH_THRESHOLD && lastFrameCoordsRef.current) {
          const now = Date.now();
          if (now - lastPinchTimeRef.current > 1000) {
            lastPinchTimeRef.current = now;
            const frame = captureFrame(video, W, H);
            const c = lastFrameCoordsRef.current;
            const sx = (1 - c.maxX) * W, sy = c.minY * H;
            const sw = ((1 - c.minX) * W) - sx, sh = (c.maxY * H) - sy;
            if (sw > 0 && sh > 0) {
              const crop = document.createElement('canvas');
              crop.width = sw * 2; crop.height = sh * 2;
              const cCtx = crop.getContext('2d')!;
              const tmp = document.createElement('canvas');
              tmp.width = W; tmp.height = H;
              tmp.getContext('2d')!.putImageData(frame, 0, 0);
              cCtx.drawImage(tmp, sx, sy, sw, sh, 0, 0, crop.width, crop.height);
              puzzleImageRef.current = crop;
              puzzleTilesRef.current = generatePuzzleState(gridCols, gridRows);
              boardCoordsRef.current = { ...c };
              setGameState('PLAYING');
            }
          }
        }
      }
      if (lastFrameCoordsRef.current && validFrame && gameState === 'SCANNING') {
        const c = lastFrameCoordsRef.current;
        const sx = (1 - c.maxX) * W, ex = (1 - c.minX) * W, sy = c.minY * H, ey = c.maxY * H;
        ctx.strokeStyle = '#2FA4D7'; ctx.lineWidth = 4; ctx.strokeRect(sx, sy, ex - sx, ey - sy);
        ctx.fillStyle = 'white'; ctx.font = 'bold 14px monospace'; ctx.fillText('PINCH TO CAPTURE', sx, sy - 8);
      }
    } else if ((gameState === 'PLAYING' || gameState === 'SOLVED') && puzzleImageRef.current && boardCoordsRef.current) {
      drawCamera(1);
      const c = boardCoordsRef.current;
      const bSX = (1 - c.maxX) * W, bSY = c.minY * H;
      const bW = ((1 - c.minX) * W) - bSX, bH = (c.maxY * H) - bSY;
      let hoverIndex: number | null = null;
      const relX = curX - bSX, relY = curY - bSY;
      if (relX >= 0 && relX <= bW && relY >= 0 && relY <= bH) {
        const col = Math.floor(relX / (bW / gridCols)), row = Math.floor(relY / (bH / gridRows));
        if (col >= 0 && col < gridCols && row >= 0 && row < gridRows) hoverIndex = row * gridCols + col;
      }
      if (gameState === 'PLAYING') {
        if (isGrabbing) {
          if (!dragRef.current.isDragging && hoverIndex !== null) dragRef.current = { isDragging: true, tileIndex: hoverIndex };
        } else {
          if (dragRef.current.isDragging) {
            const si = dragRef.current.tileIndex, ei = hoverIndex;
            if (si !== null && ei !== null && si !== ei) {
              const nt = [...puzzleTilesRef.current];
              [nt[si], nt[ei]] = [nt[ei], nt[si]];
              puzzleTilesRef.current = nt;
              if (checkWinCondition(nt)) setGameState('SOLVED');
            }
            dragRef.current = { isDragging: false, tileIndex: null };
          }
        }
      }
      ctx.save(); ctx.translate(bSX, bSY);
      renderPuzzleGame(ctx, puzzleImageRef.current, puzzleTilesRef.current, gridCols, gridRows, bW, bH,
        dragRef.current.isDragging && dragRef.current.tileIndex !== null ? { index: dragRef.current.tileIndex, x: relX, y: relY } : null, hoverIndex);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(0, 0, bW, bH);
      ctx.restore();

      // Cursor
      if (results?.landmarks?.length > 0) {
        ctx.beginPath(); ctx.arc(curX, curY, 10, 0, Math.PI * 2);
        if (dragRef.current.isDragging) { ctx.fillStyle = '#2FA4D7'; ctx.fill(); }
        else { ctx.strokeStyle = '#2FA4D7'; ctx.lineWidth = 2; ctx.stroke(); }
      }

      // Reset gesture
      let isReset2 = false;
      if (results?.landmarks?.length === 2 && gameState === 'PLAYING') {
        const handsOpen = results.landmarks.map((hand: any) => {
          return countExtendedFingers(hand) === 4;
        });
        isReset2 = handsOpen[0] && handsOpen[1];
      }
      if (isReset2 && gameState === 'PLAYING') {
        if (!fistHoldStartRef.current) fistHoldStartRef.current = performance.now();
        const elapsed = performance.now() - fistHoldStartRef.current;
        const prog = Math.min(elapsed / RESET_DWELL_MS, 1);
        const cx = W / 2, cy = H / 2;
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, 50, 0, Math.PI * 2); ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fill();
        ctx.beginPath(); ctx.arc(cx, cy, 50, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * prog);
        ctx.strokeStyle = '#2FA4D7'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke();
        ctx.fillStyle = '#fff'; ctx.font = 'bold 14px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('RESET', cx, cy - 5); ctx.font = '10px monospace'; ctx.fillText('Angkat 2 tangan', cx, cy + 10);
        ctx.restore();
        if (elapsed > RESET_DWELL_MS) { setGameState('SCANNING'); puzzleTilesRef.current = []; dragRef.current = { isDragging: false, tileIndex: null }; boardCoordsRef.current = null; fistHoldStartRef.current = null; setTimeElapsed(0); }
      } else fistHoldStartRef.current = null;
    }

    // Hand skeleton (camera mode)
    if (results?.landmarks && gameState !== 'LEADERBOARD') {
      const du = new DrawingUtils(ctx);
      for (const lm of results.landmarks) {
        ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1);
        du.drawConnectors(lm, HandLandmarker.HAND_CONNECTIONS, { color: '#fff', lineWidth: 3 });
        du.drawLandmarks(lm, { color: '#fff', radius: 3, lineWidth: 1 });
        ctx.restore();
      }
    }

    requestRef.current = requestAnimationFrame(renderLoop);
  }, [cameraReady, modelLoaded, gameState, gameMode, currentLevel, gridCols, gridRows, smileChallenge, smileMatched, smilePhase, onError, playSound]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(renderLoop);
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, [renderLoop]);

  // ─── JSX ───────────────────────────────────────────────────────────────────
  return (
    <div className="game-root relative w-full h-full bg-black overflow-hidden rounded-xl">
      <video ref={videoRef} className="hidden" playsInline muted autoPlay />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

      {/* ── MODE SELECT ─────────────────────────────────────────────────────── */}
      {gameState === 'MODE_SELECT' && (
        <div className="safe-overlay mobile-scroll-panel absolute inset-0 z-40 flex flex-col items-center justify-center overflow-y-auto bg-[radial-gradient(circle_at_top,#fff8d5_0%,#ffe9c2_42%,rgba(255,240,213,0.82)_100%)] px-3 py-4 text-[#6f4a34] sm:px-6 sm:py-8">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute left-[12%] top-[10%] h-24 w-24 rounded-full bg-white/50 blur-2xl" />
            <div className="absolute right-[14%] top-[16%] h-16 w-28 rounded-full bg-white/65" />
            <div className="absolute left-[8%] bottom-[14%] h-20 w-32 rounded-full bg-[#ffd7b3]/55 blur-xl" />
          </div>
          <button
            onClick={onRestartGame}
            className="safe-top-right absolute right-2 top-2 z-20 min-h-[44px] min-w-[44px] rounded-full border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-2.5 py-2 text-[10px] font-black text-[#8a5b42] shadow-[0_10px_0_rgba(255,216,168,0.45)] transition-colors hover:bg-white cursor-pointer pointer-events-auto sm:right-5 sm:top-5 sm:px-4 sm:text-xs"
          >
            Restart Game
          </button>
          <div className="relative z-10 w-full max-w-3xl text-center">
            <div className="mx-auto mb-2 inline-flex rounded-full bg-white/70 px-3 py-1.5 text-xs font-extrabold text-[#f07b3f] shadow-[0_8px_20px_rgba(240,123,63,0.18)] sm:mb-4 sm:px-5 sm:py-2 sm:text-sm">
              Pilih permainan favoritmu
            </div>
            <h1 className="mb-1.5 text-2xl font-black tracking-tight text-[#ff8b52] drop-shadow-[0_4px_0_rgba(255,255,255,0.7)] sm:mb-2 sm:text-4xl md:text-5xl">Live Puzzle</h1>
            <p className="mx-auto mb-4 max-w-xl px-2 text-xs font-bold text-[#8a5b42] sm:mb-8 sm:text-sm md:mb-10 md:text-base">
              Yuk belajar sambil bermain. Pilih mode yang paling kamu suka lalu mulai petualangan serumu!
            </p>
          </div>
          <div className="relative z-10 grid w-full max-w-5xl gap-3 grid-cols-1 md:grid-cols-3 sm:gap-4 md:gap-5">
            <button
              onClick={() => { setGameMode('CAMERA'); setGameState('SCANNING'); }}
              className="group rounded-[1.4rem] border-4 border-[#8ed7ff] bg-[#fefcff] p-4 text-left shadow-[0_16px_0_rgba(142,215,255,0.45)] transition duration-300 hover:-translate-y-1 hover:bg-[#f5fcff] cursor-pointer sm:rounded-[2rem] sm:p-7"
            >
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#dff5ff] sm:mb-4 sm:h-16 sm:w-16">
                <Camera className="h-6 w-6 text-[#2FA4D7] sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="mb-1.5 text-xl font-black text-[#2c7ea5] sm:text-2xl">📸 Puzzle Kamera</h2>
                <p className="text-xs font-bold leading-relaxed text-[#5f6f77] sm:text-sm">Buat foto seru dengan tanganmu, lalu susun potongan puzzlenya sampai kembali utuh.</p>
              </div>
            </button>
            <button
              onClick={() => { setGameMode('SPELLING'); setGameState('CATEGORY_SELECT'); }}
              className="group rounded-[1.4rem] border-4 border-[#d7befd] bg-[#fffaff] p-4 text-left shadow-[0_16px_0_rgba(215,190,253,0.45)] transition duration-300 hover:-translate-y-1 hover:bg-[#fff6ff] cursor-pointer sm:rounded-[2rem] sm:p-7"
            >
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#f2e6ff] sm:mb-4 sm:h-16 sm:w-16">
                <BookOpen className="h-6 w-6 text-[#9a65e5] sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="mb-1.5 text-xl font-black text-[#8754cf] sm:text-2xl">🔤 Tebak Ejaan</h2>
                <p className="text-xs font-bold leading-relaxed text-[#6c5e7b] sm:text-sm">Susun huruf-huruf acak menjadi kata yang benar dan kumpulkan jawaban hebatmu.</p>
              </div>
            </button>
            <button
              onClick={startSmileChallenge}
              className="group rounded-[1.4rem] border-4 border-[#ffcf9f] bg-[#fffaf4] p-4 text-left shadow-[0_16px_0_rgba(255,207,159,0.45)] transition duration-300 hover:-translate-y-1 hover:bg-white cursor-pointer sm:rounded-[2rem] sm:p-7"
            >
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#fff0d7] sm:mb-4 sm:h-16 sm:w-16">
                <Smile className="h-6 w-6 text-[#f07b3f] sm:h-8 sm:w-8" />
              </div>
              <div>
                <h2 className="mb-1.5 text-xl font-black text-[#d9682d] sm:text-2xl">Senyummu</h2>
                <p className="text-xs font-bold leading-relaxed text-[#7b654f] sm:text-sm">Tiru gambar ekspresi wajah, lalu screenshot dengan gesture tangan untuk dicek kamera.</p>
              </div>
            </button>
          </div>
          <button
            onClick={() => { setLbMode('camera'); setGameState('LEADERBOARD'); }}
            className="relative z-10 mt-4 flex min-h-[44px] items-center gap-2 rounded-full bg-white/70 px-3 py-2.5 text-xs font-extrabold text-[#8a5b42] shadow-[0_10px_25px_rgba(134,90,49,0.12)] transition hover:-translate-y-0.5 hover:bg-white cursor-pointer sm:mt-8 sm:px-5 sm:text-sm"
          >
            <ListOrdered className="h-4 w-4 text-[#ff9f68]" /> Lihat Papan Bintang
          </button>
        </div>
      )}

      {/* ── CATEGORY SELECT ──────────────────────────────────────────────────── */}
      {gameState === 'CATEGORY_SELECT' && (
        <div className="safe-overlay mobile-scroll-panel absolute inset-0 z-40 flex flex-col items-center justify-center overflow-y-auto bg-[linear-gradient(180deg,rgba(255,249,223,0.96),rgba(255,235,214,0.98))] backdrop-blur-sm animate-in fade-in duration-300 px-3 py-5 text-[#6f4a34] sm:px-6">
          <button onClick={() => { setGameMode(null); setGameState('MODE_SELECT'); }} className="safe-top-left absolute left-2 top-2 min-h-[44px] min-w-[44px] flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-2 text-xs font-extrabold text-[#8a5b42] shadow-[0_10px_20px_rgba(134,90,49,0.12)] transition hover:bg-white cursor-pointer pointer-events-auto sm:left-5 sm:top-5 sm:px-4 sm:text-sm">
            <ChevronLeft className="w-4 h-4" /> Kembali
          </button>
          <div className="text-3xl mb-1.5 sm:text-4xl sm:mb-2">📖</div>
          <h2 className="mb-1 text-xl font-black text-[#ff8b52] sm:text-2xl md:text-3xl">Pilih Kategori</h2>
          <p className="mb-4 text-center text-xs font-bold text-[#8a5b42] sm:mb-6 sm:text-sm md:mb-8">Yuk pilih tema kata yang ingin kamu mainkan.</p>
          <div className="grid w-full max-w-2xl gap-2.5 grid-cols-1 min-[480px]:grid-cols-2 sm:gap-3 md:gap-4">
            {Object.entries(WORD_DATABASE).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => selectCategoryAndStart(key)}
                className="group flex items-center gap-2.5 rounded-[1.2rem] border-4 border-[#ffd8a8] bg-white/90 p-3.5 text-left shadow-[0_14px_0_rgba(255,216,168,0.5)] transition hover:-translate-y-1 hover:bg-white cursor-pointer pointer-events-auto min-h-[64px] sm:gap-4 sm:rounded-[1.75rem] sm:p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#fff3de] text-xl shadow-inner sm:h-14 sm:w-14 sm:text-3xl">
                  {getCategoryVisual(cat).iconSrc ? (
                    <img src={getCategoryVisual(cat).iconSrc!} alt={getCategoryVisual(cat).iconAlt} className="h-full w-full object-cover" />
                  ) : (
                    getCategoryVisual(cat).fallbackText
                  )}
                </span>
                <div className="text-left min-w-0">
                  <p className="text-sm font-black text-[#7b553f] sm:text-base md:text-lg">{cat.label}</p>
                  <p className="text-xs font-bold text-[#a57a60]">{cat.words.length} kata seru</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── CAMERA: Timer ───────────────────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'CAMERA' && (
        <div className="absolute top-2 left-1/2 z-20 flex w-[min(92vw,320px)] -translate-x-1/2 items-center justify-center gap-2 rounded-full border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-2.5 py-1.5 text-[#7b553f] shadow-[0_12px_0_rgba(255,216,168,0.55)] backdrop-blur sm:top-5 sm:w-auto sm:gap-3 sm:px-5 sm:py-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#dff5ff] sm:h-9 sm:w-9">
            <Timer className="h-3.5 w-3.5 text-[#2FA4D7] sm:h-4 sm:w-4" />
          </div>
          <span className="font-mono text-sm font-black tracking-wider sm:text-lg">{formatTime(timeElapsed)}</span>
          <div className="rounded-full bg-[#fff0c7] px-2 py-0.5 text-[9px] font-black text-[#f07b3f] sm:px-3 sm:py-1 sm:text-[10px]">LEVEL {currentLevel}</div>
        </div>
      )}

      {/* ── CAMERA: Level selector (scanning) ─────────────────────────────── */}
      {gameState === 'SCANNING' && gameMode === 'CAMERA' && (
        <div className="absolute top-2 left-1/2 z-30 flex w-[min(92vw,360px)] -translate-x-1/2 items-center justify-between gap-2 rounded-[999px] border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-2.5 py-1.5 text-[#7b553f] shadow-[0_14px_0_rgba(255,216,168,0.55)] backdrop-blur-md pointer-events-auto sm:top-5 sm:w-auto sm:gap-4 sm:px-6 sm:py-3">
          <button onClick={() => changeLevel(-1)} disabled={currentLevel <= 1} className="min-h-[44px] min-w-[44px] rounded-full bg-white/80 p-1 transition-colors hover:bg-white disabled:opacity-30 cursor-pointer sm:p-1.5"><ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" /></button>
          <div className="flex min-w-[80px] flex-col items-center sm:min-w-[100px]">
            <span className="text-[9px] font-black uppercase tracking-widest text-[#f07b3f] sm:text-[10px]">Tingkat Tantangan</span>
            <span className="text-base font-black font-mono sm:text-xl">LEVEL {currentLevel}</span>
            <span className="text-[9px] font-bold text-[#a57a60] sm:text-[10px]">{gridCols}x{gridRows} kotak</span>
          </div>
          <button onClick={() => changeLevel(1)} disabled={currentLevel >= 5} className="min-h-[44px] min-w-[44px] rounded-full bg-white/80 p-1 transition-colors hover:bg-white disabled:opacity-30 cursor-pointer sm:p-1.5"><ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" /></button>
        </div>
      )}

      {/* ── CAMERA: leaderboard button (scanning) ─────────────────────────── */}
      {gameState === 'SCANNING' && gameMode === 'CAMERA' && (
        <button onClick={() => { setLbMode('camera'); setGameState('LEADERBOARD'); }} className="absolute left-2 top-14 z-30 flex min-h-[44px] items-center gap-1.5 rounded-full border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-2.5 py-2 text-[#8a5b42] shadow-[0_10px_0_rgba(255,216,168,0.55)] transition-colors hover:bg-white cursor-pointer pointer-events-auto sm:left-6 sm:top-6 sm:gap-2 sm:px-4">
          <ListOrdered className="h-4 w-4 text-[#ff9f68]" />
          <span className="text-[10px] font-black uppercase sm:text-xs">Papan Bintang</span>
        </button>
      )}

      {/* ── SPELLING: timer ──────────────────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'SPELLING' && (
        <div className="safe-top-right absolute right-2 top-2 z-20 flex items-center justify-center gap-1.5 rounded-full border-4 border-[#d7befd] bg-[#fff8ff]/95 px-2.5 py-1.5 text-[#6c5e7b] shadow-[0_12px_0_rgba(215,190,253,0.55)] backdrop-blur pointer-events-none sm:top-4 sm:left-1/2 sm:right-auto sm:w-auto sm:-translate-x-1/2 sm:gap-3 sm:px-5 sm:py-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f2e6ff] sm:h-9 sm:w-9">
            <Timer className="h-3.5 w-3.5 text-[#9a65e5] sm:h-4 sm:w-4" />
          </div>
          <span className="font-mono text-sm font-black tracking-wider sm:text-lg">{formatTime(timeElapsed)}</span>
        </div>
      )}

      {/* ── SENYUMMU: Playing phase overlays ─────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'SENYUMMU' && smilePhase === 'playing' && (
        <>
          <div className="absolute top-2 left-1/2 z-20 flex w-[min(92vw,320px)] -translate-x-1/2 items-center justify-center gap-2 rounded-full border-4 border-[#ffcf9f] bg-[#fffaf4]/95 px-2.5 py-1.5 text-[#7b553f] shadow-[0_12px_0_rgba(255,207,159,0.55)] backdrop-blur sm:top-5 sm:w-auto sm:gap-3 sm:px-5 sm:py-2.5">
            <Timer className="h-4 w-4 text-[#f07b3f]" />
            <span className="font-mono text-sm font-black tracking-wider sm:text-lg">{formatTime(timeElapsed)}</span>
          </div>
          <div className="absolute left-3 top-20 z-20 w-[min(34vw,180px)] rounded-[1.25rem] border-4 border-[#ffcf9f] bg-[#fffaf4]/95 p-2 shadow-[0_12px_0_rgba(255,207,159,0.45)] backdrop-blur sm:left-6 sm:top-24 sm:w-[190px] sm:p-3">
            <div className="mb-1 text-center text-[9px] font-black uppercase tracking-wider text-[#d9682d] sm:text-[10px]">Tiru gambar</div>
            <img
              src={smileChallenge.imageSrc}
              alt={`Contoh ekspresi ${smileChallenge.label}`}
              className="aspect-square w-full rounded-[0.9rem] object-cover"
              draggable={false}
            />
          </div>
        </>
      )}

      {/* ── SENYUMMU: Loading overlay ─────────────────────────────────────────── */}
      {gameMode === 'SENYUMMU' && smilePhase === 'loading' && (
        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-4 rounded-[2rem] border-4 border-[#ffcf9f] bg-[#fffaf4]/95 px-8 py-6 shadow-[0_16px_0_rgba(255,207,159,0.45)] backdrop-blur-md">
            <Loader2 className="h-10 w-10 animate-spin text-[#f07b3f]" />
            <p className="text-base font-black text-[#7b553f]">Mencocokkan ekspresi...</p>
            <div className="h-2 w-48 overflow-hidden rounded-full bg-[#ffe8c8]">
              <div className="h-full rounded-full bg-gradient-to-r from-[#f07b3f] to-[#ff9f68] animate-[progress_0.8s_ease-in-out_forwards]" style={{ animation: 'progress 0.8s ease-in-out forwards' }} />
            </div>
          </div>
        </div>
      )}

      <div
        className={`pointer-events-none absolute z-20 android-instructions ${gameState === 'PLAYING' && gameMode === 'SPELLING'
            ? 'android-spelling-playing right-2 top-1/2 w-[130px] -translate-y-1/2 sm:bottom-auto sm:left-auto sm:right-4 sm:top-4 sm:w-auto sm:translate-y-0'
            : 'bottom-14 left-1/2 w-[min(88vw,240px)] -translate-x-1/2 sm:bottom-auto sm:left-auto sm:right-4 sm:top-4 sm:w-auto sm:translate-x-0'
          }`}
      >
        <div className="max-w-[200px] rounded-[1rem] border-4 border-[#ffd8a8] bg-[#fff9ef]/92 p-2.5 text-left text-[9px] text-[#7b553f] shadow-[0_14px_0_rgba(255,216,168,0.5)] backdrop-blur sm:max-w-[220px] sm:rounded-[1.25rem] sm:p-4 sm:text-[11px]">
          {gameState === 'SCANNING' && gameMode === 'CAMERA' && (<>
            <p className="mb-1 font-black text-[#f07b3f]">Ambil Gambar</p>
            <p>1. Pilih level dulu</p>
            <p>2. Buat bingkai dengan 2 tangan</p>
            <p>3. Cubit kedua tangan untuk foto</p>
          </>)}
          {gameState === 'PLAYING' && gameMode === 'CAMERA' && (<>
            <p className="mb-1 font-black text-[#2FA4D7]">Susun Puzzle</p>
            <p>1. Buka telapak untuk arahkan</p>
            <p>2. Genggam untuk ambil potongan</p>
            <p>3. Buka telapak untuk lepas</p>
            <p className="mt-2 font-bold text-[#f07b3f]">Angkat 2 tangan untuk ulang</p>
          </>)}
          {gameState === 'PLAYING' && gameMode === 'SPELLING' && (<>
            <p className="mb-1 font-black text-[#9a65e5]">Susun Huruf</p>
            <p>1. Buka telapak untuk arahkan</p>
            <p>2. Genggam huruf di bawah</p>
            <p>3. Buka telapak untuk lepas</p>
            <p className="mt-2 font-bold text-[#f07b3f]">Angkat 2 tangan untuk acak ulang</p>
          </>)}
          {gameState === 'PLAYING' && gameMode === 'SENYUMMU' && (<>
            <p className="mb-1 font-black text-[#f07b3f]">Senyummu</p>
            <p>1. Lihat gambar contoh</p>
            <p>2. Tunjukkan wajah yang diminta</p>
            <p>3. Cubit 2 tangan untuk screenshot</p>
          </>)}
          {gameState === 'SOLVED' && gameMode === 'CAMERA' && <p className="font-black text-[#2FA4D7]">Puzzle selesai!</p>}
          {gameState === 'SOLVED' && gameMode === 'SPELLING' && <p className="font-black text-[#79c978]">Kata berhasil!</p>}
          {gameState === 'SOLVED' && gameMode === 'SENYUMMU' && <p className="font-black text-[#79c978]">Ekspresi cocok!</p>}
          {gameState === 'LEADERBOARD' && <p className="font-black text-[#ff9f68]">Papan bintang</p>}
        </div>
      </div>

      {/* ── CAMERA: SOLVED overlay ───────────────────────────────────────────── */}
      {gameState === 'SOLVED' && gameMode === 'CAMERA' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-y-auto bg-[linear-gradient(180deg,rgba(255,248,213,0.92),rgba(255,236,210,0.95))] px-3 py-5 text-[#7b553f] backdrop-blur-md animate-in fade-in duration-500 sm:px-6">
          <Trophy className="mb-2 h-14 w-14 text-[#ff9f68] drop-shadow-lg sm:mb-4 sm:h-20 sm:w-20" />
          <h2 className="mb-1.5 text-center text-xl font-black text-[#ff8b52] sm:text-2xl md:text-3xl">Hebat, {playerName || 'Pemain'}!</h2>
          <p className="mb-2 text-xs font-bold text-[#8a5b42] sm:text-sm">Level {currentLevel} berhasil diselesaikan.</p>
          <div className="flex items-center gap-2 mb-5">
            <Timer className="h-4 w-4 text-[#2FA4D7] sm:h-5 sm:w-5" />
            <span className="text-lg font-mono font-black text-[#2c7ea5] sm:text-xl md:text-2xl">{formatTime(timeElapsed)}</span>
          </div>
          <div className="flex flex-col items-center gap-3 w-full max-w-xs">
            <div className="flex items-center gap-2 rounded-full border-4 border-[#d7befd] bg-white/85 px-3 py-2 text-center text-xs font-black text-[#8754cf] shadow-[0_10px_0_rgba(215,190,253,0.35)] sm:px-4 sm:text-sm">
              <Loader2 size={16} className={`text-[#9a65e5] ${isSubmitting ? 'animate-spin' : ''}`} />
              <span>{isSubmitting ? 'Menyimpan ke papan bintang...' : 'Skor tersimpan, membuka papan bintang...'}</span>
            </div>
            <button onClick={resetGame} className="min-h-[44px] min-w-[44px] rounded-full bg-[#ff9f68] px-5 py-3 text-sm font-black text-white shadow-[0_10px_0_rgba(240,123,63,0.35)] transition-transform hover:scale-[1.02] hover:bg-[#ff8e50] pointer-events-auto cursor-pointer sm:px-6">
              Kembali ke Menu
            </button>
          </div>
        </div>
      )}

      {/* ── SPELLING: SOLVED overlay ─────────────────────────────────────────── */}
      {gameState === 'SOLVED' && gameMode === 'SPELLING' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-y-auto bg-[linear-gradient(180deg,rgba(245,238,255,0.94),rgba(255,244,255,0.96))] px-3 py-5 text-[#6c5e7b] backdrop-blur-md animate-in fade-in duration-500 sm:px-6">
          <div className="mb-2 flex h-20 w-20 items-center justify-center overflow-hidden rounded-[1.25rem] border-4 border-[#ffd8a8] bg-white/85 shadow-[0_12px_0_rgba(255,216,168,0.38)] sm:mb-3 sm:h-24 sm:w-24 sm:rounded-[1.5rem] md:h-28 md:w-28 md:rounded-[1.75rem]">
            {currentWordForDisplay && getWordVisual(currentWordForDisplay).imageSrc ? (
              <img
                src={getWordVisual(currentWordForDisplay).imageSrc!}
                alt={getWordVisual(currentWordForDisplay).imageAlt}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="text-5xl sm:text-6xl md:text-7xl">{currentWordForDisplay ? getWordVisual(currentWordForDisplay).fallbackText : null}</div>
            )}
          </div>
          <div className="mb-1 text-sm font-black uppercase tracking-wide text-[#79c978] sm:text-base md:text-lg">Benar sekali!</div>
          <div className="mb-2 rounded-[1.1rem] border-4 border-[#d7befd] bg-white/75 px-2.5 py-1.5 text-2xl font-black tracking-widest text-[#8754cf] sm:rounded-[1.25rem] sm:px-4 sm:py-2 sm:text-3xl md:text-4xl">
            {currentWordForDisplay?.word}
          </div>
          <p className="mb-1.5 text-xs font-bold text-[#8a79a0] sm:text-sm">Hebat, {playerName || 'Pemain'}!</p>
          <div className="flex items-center gap-2 text-[#9a65e5] mb-3">
            <Timer className="w-4 h-4" />
            <span className="font-mono text-base font-black sm:text-lg md:text-xl">{formatTime(timeElapsed)}</span>
          </div>
          <p className="mb-4 max-w-[260px] text-center text-xs font-bold italic text-[#8a79a0] sm:mb-5 sm:max-w-[280px] sm:text-sm">"{currentWordForDisplay?.hint}"</p>
          <div className="flex flex-col gap-3 w-full max-w-xs px-4">
            <button onClick={nextSpellingWord} className="bg-[#79c978] hover:bg-[#68ba67] text-white font-black py-3 rounded-[1.25rem] transition-all hover:scale-[1.02] pointer-events-auto cursor-pointer shadow-[0_10px_0_rgba(78,169,88,0.35)]">
              Puzzle Selanjutnya
            </button>
            <div className="flex items-center justify-center gap-2 rounded-full border-4 border-[#d7befd] bg-white/85 px-4 py-2 text-sm font-black text-[#8754cf] shadow-[0_10px_0_rgba(215,190,253,0.35)]">
              <Loader2 size={18} className={`text-[#9a65e5] ${isSubmitting ? 'animate-spin' : ''}`} />
              <span>{isSubmitting ? 'Menyimpan ke papan bintang...' : 'Skor tersimpan.'}</span>
            </div>
            <button onClick={resetGame} className="bg-[#ff9f68] hover:bg-[#ff8e50] text-white font-black py-3 rounded-[1.25rem] transition-all hover:scale-[1.02] pointer-events-auto cursor-pointer shadow-[0_10px_0_rgba(240,123,63,0.35)]">
              Kembali ke Menu
            </button>
          </div>
        </div>
      )}

      {/* ── SENYUMMU: Result page ────────────────────────────────────────────── */}
      {gameState === 'SOLVED' && gameMode === 'SENYUMMU' && smilePhase === 'result' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-y-auto bg-[linear-gradient(180deg,rgba(255,250,244,0.96),rgba(255,235,214,0.98))] px-3 py-5 text-[#7b553f] backdrop-blur-md animate-in fade-in duration-500 sm:px-6">
          {/* Status badge */}
          <div className={`mb-3 flex items-center gap-2 rounded-full border-4 px-5 py-2 text-sm font-black uppercase tracking-wider shadow-[0_10px_0] sm:text-base ${smileCorrect
            ? 'border-[#a8e6a3] bg-[#eefff0]/95 text-[#4f9d58] shadow-[#a8e6a3]/40'
            : 'border-[#ffb4b4] bg-[#fff5f5]/95 text-[#d65f5f] shadow-[#ffb4b4]/40'
          }`}>
            {smileCorrect ? <Trophy className="h-5 w-5" /> : <RotateCcw className="h-5 w-5" />}
            {smileCorrect ? 'Benar!' : 'Salah'}
          </div>

          <h2 className="mb-1 text-center text-xl font-black text-[#d9682d] sm:text-2xl">
            {smileChallenge.label}
          </h2>
          <p className="mb-4 text-center text-xs font-bold text-[#8a5b42] sm:text-sm">
            {smileCorrect
              ? `Hebat, ${playerName || 'Pemain'}! Ekspresimu cocok dengan gambar.`
              : `Belum cocok, ${playerName || 'Pemain'}. Yuk coba lagi!`
            }
          </p>

          {/* Side-by-side comparison */}
          <div className="mb-4 flex items-center gap-3 sm:gap-5">
            {/* Target expression */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="text-[9px] font-black uppercase tracking-wider text-[#a57a60] sm:text-[10px]">Instruksi</div>
              <div className="h-28 w-28 overflow-hidden rounded-[1.25rem] border-4 border-[#ffcf9f] bg-white/85 shadow-[0_10px_0_rgba(255,207,159,0.35)] sm:h-36 sm:w-36 sm:rounded-[1.5rem]">
                <img
                  src={smileChallenge.imageSrc}
                  alt={`Contoh ekspresi ${smileChallenge.label}`}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            </div>
            {/* User screenshot */}
            <div className="flex flex-col items-center gap-1.5">
              <div className="text-[9px] font-black uppercase tracking-wider text-[#a57a60] sm:text-[10px]">Fotomu</div>
              <div className={`h-28 w-28 overflow-hidden rounded-[1.25rem] border-4 bg-white/85 shadow-[0_10px_0] sm:h-36 sm:w-36 sm:rounded-[1.5rem] ${smileCorrect
                ? 'border-[#a8e6a3] shadow-[#a8e6a3]/35'
                : 'border-[#ffb4b4] shadow-[#ffb4b4]/35'
              }`}>
                {smileCaptureRef.current ? (
                  <img
                    src={smileCaptureRef.current}
                    alt={`Foto ekspresi ${smileChallenge.label}`}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <User className="h-10 w-10 text-[#ccc]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#f07b3f] mb-4">
            <Timer className="w-4 h-4" />
            <span className="font-mono text-base font-black sm:text-lg md:text-xl">{formatTime(timeElapsed)}</span>
          </div>

          <div className="flex flex-col gap-3 w-full max-w-xs px-4">
            <button onClick={startSmileChallenge} className="flex items-center justify-center gap-2 bg-[#79c978] hover:bg-[#68ba67] text-white font-black py-3 rounded-[1.25rem] transition-all hover:scale-[1.02] pointer-events-auto cursor-pointer shadow-[0_10px_0_rgba(78,169,88,0.35)]">
              <ArrowRight className="h-4 w-4" />
              {smileCorrect ? 'Tantangan Berikutnya' : 'Coba Lagi'}
            </button>
            <button onClick={resetGame} className="flex items-center justify-center gap-2 bg-[#ff9f68] hover:bg-[#ff8e50] text-white font-black py-3 rounded-[1.25rem] transition-all hover:scale-[1.02] pointer-events-auto cursor-pointer shadow-[0_10px_0_rgba(240,123,63,0.35)]">
              <ChevronLeft className="h-4 w-4" />
              Kembali ke Menu
            </button>
          </div>
        </div>
      )}

      {gameState === 'LEADERBOARD' && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-y-auto bg-[linear-gradient(180deg,rgba(255,248,213,0.92),rgba(245,237,255,0.95))] px-2 py-3 text-[#7b553f] backdrop-blur-xl animate-in fade-in duration-300 sm:px-4 sm:py-6">
          <div className="w-full max-w-md min-w-0 p-1 sm:p-2 md:p-6">
            <div className={`mb-3 flex items-center gap-2 rounded-[1.25rem] border-4 p-2.5 shadow-[0_12px_0_rgba(255,216,168,0.35)] sm:gap-4 sm:mb-4 sm:rounded-[1.75rem] sm:p-4 ${leaderboardCharacter.accentClassName}`}>
              <div className="flex h-16 w-16 shrink-0 items-end justify-center overflow-hidden rounded-[1rem] bg-white/70 p-1.5 shadow-[0_8px_20px_rgba(134,90,49,0.12)] sm:h-20 sm:w-20 sm:rounded-[1.25rem] sm:p-2 md:h-24 md:w-24 md:rounded-[1.5rem]">
                <img
                  src={leaderboardCharacter.src}
                  alt={leaderboardCharacter.alt}
                  className="h-full w-full object-contain"
                  draggable={false}
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-black sm:text-sm md:text-base">{leaderboardCharacter.title}</p>
                <p className="mt-1 text-[10px] font-bold opacity-80 sm:text-[11px] md:text-xs">{leaderboardCharacter.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/80 shadow-[0_8px_20px_rgba(255,159,104,0.2)]">
                  <ListOrdered className="w-6 h-6 text-[#ff9f68]" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-[#ff8b52]">Papan Bintang</h2>
                  <p className="text-xs font-bold text-[#a57a60]">Lihat catatan waktu terbaikmu</p>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-full border-4 border-white/70 bg-white/80 px-3 py-1 text-[#8a5b42] shadow-[0_8px_20px_rgba(134,90,49,0.1)]">
                {isConnected ? (<><Wifi className="w-3 h-3 text-[#79c978]" /><span className="text-[10px] font-black uppercase tracking-wide text-[#5fa45e]">Tersambung</span></>) : (<><WifiOff className="w-3 h-3 text-[#e07b7b]" /><span className="text-[10px] font-black uppercase tracking-wide text-[#c56565]">Offline</span></>)}
              </div>
            </div>

            {/* Mode tabs */}
            <div className="flex gap-2 mb-4">
              <button onClick={() => setLbMode('camera')} className={`flex-1 rounded-[1rem] border-4 py-2 text-[11px] font-black transition-all cursor-pointer ${lbMode === 'camera' ? 'border-[#8ed7ff] bg-[#dff5ff] text-[#2c7ea5] shadow-[0_10px_0_rgba(142,215,255,0.45)]' : 'border-white/70 bg-white/75 text-[#8a7c90] hover:bg-white'}`}>
                Kamera
              </button>
              <button onClick={() => setLbMode('spelling')} className={`flex-1 rounded-[1rem] border-4 py-2 text-[11px] font-black transition-all cursor-pointer ${lbMode === 'spelling' ? 'border-[#d7befd] bg-[#f2e6ff] text-[#8754cf] shadow-[0_10px_0_rgba(215,190,253,0.45)]' : 'border-white/70 bg-white/75 text-[#8a7c90] hover:bg-white'}`}>
                Ejaan
              </button>
            </div>

            {/* Filter row */}
            {lbMode === 'camera' ? (
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map(lvl => (
                  <button key={lvl} onClick={() => setCurrentLevel(lvl)} className={`rounded-full border-4 px-3 py-1 text-[10px] font-black transition-all cursor-pointer pointer-events-auto ${currentLevel === lvl ? 'border-[#8ed7ff] bg-[#dff5ff] text-[#2c7ea5]' : 'border-white/70 bg-white/80 text-[#8a7c90] hover:bg-white'}`}>LVL {lvl}</button>
                ))}
              </div>
            ) : (
              <div className="flex justify-center gap-1.5 mb-4 flex-wrap">
                {Object.entries(WORD_DATABASE).map(([key, cat]) => (
                  <button key={key} onClick={() => setLbCategory(key)} className={`rounded-full border-4 px-3 py-1 text-[10px] font-black transition-all cursor-pointer pointer-events-auto ${lbCategory === key ? 'border-[#d7befd] bg-[#f2e6ff] text-[#8754cf]' : 'border-white/70 bg-white/80 text-[#8a7c90] hover:bg-white'}`}>{getCategoryVisual(cat).fallbackText} {cat.label}</button>
                ))}
              </div>
            )}

            <div
              className="mb-4 max-h-[28vh] overflow-x-hidden overflow-y-auto rounded-[1.5rem] border-4 border-[#ffe0b8] bg-white/85 shadow-[0_14px_0_rgba(255,216,168,0.45)] custom-scrollbar pointer-events-auto sm:max-h-[38vh]"
              style={{ touchAction: 'pan-y', WebkitOverflowScrolling: 'touch' }}
            >
              {filteredLeaderboard.length === 0 ? (
                <div className="p-8 text-center text-[#a57a60]">
                  <p className="font-bold">Belum ada catatan waktu.<br />Ayo jadi bintang pertama!</p>
                </div>
              ) : (
                <div className="divide-y divide-[#ffe8c9]">
                  <div className="sticky top-0 flex items-center justify-between bg-[#fff5e5]/95 p-4 text-xs font-black uppercase tracking-wider text-[#b48461] backdrop-blur-md">
                    <span>Rank</span><span>Pemain</span><span>Waktu</span>
                  </div>
                  {filteredLeaderboard.map((entry, i) => (
                    <div key={entry.id || i} className={`flex items-center justify-between p-4 text-sm transition-colors ${entry.name === playerName ? 'bg-[#dff5ff]/75' : 'hover:bg-[#fff9ef]'}`}>
                      <div className="flex items-center gap-4">
                        <span className={`w-6 font-mono font-black ${i === 0 ? 'text-lg text-[#ff9f68]' : 'text-[#b48461]'}`}>#{i + 1}</span>
                        <span className={`font-black ${entry.name === playerName ? 'text-[#2c7ea5]' : 'text-[#7b553f]'}`}>{entry.name}</span>
                      </div>
                      <span className="font-mono font-black text-[#2FA4D7]">{formatTime(entry.time)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {personalBest !== null && lbMode === 'camera' && (
              <div className="mb-4 flex items-center justify-between rounded-[1.25rem] border-4 border-[#8ed7ff] bg-[#eef9ff] p-4 shadow-[0_10px_0_rgba(142,215,255,0.35)]">
                <div className="flex items-center gap-3"><Star className="w-5 h-5 text-[#ff9f68]" fill="currentColor" /><span className="text-sm font-black text-[#2c7ea5]">Rekor Level {currentLevel}</span></div>
                <span className="font-mono font-bold text-xl text-[#2FA4D7]">{formatTime(personalBest)}</span>
              </div>
            )}

            <div className="flex justify-center">
              <button onClick={resetGame} className="flex min-h-[44px] items-center gap-2 rounded-full bg-[#ff9f68] px-5 py-3 text-xs font-black text-white shadow-[0_10px_0_rgba(240,123,63,0.35)] transition-transform hover:scale-105 hover:bg-[#ff8e50] pointer-events-auto cursor-pointer sm:px-6 sm:text-sm md:px-8 md:text-base">
                <RotateCcw size={18} /> Kembali ke Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── CAMERA: Reset button ─────────────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'CAMERA' && (
        <button onClick={() => { setGameState('SCANNING'); puzzleTilesRef.current = []; dragRef.current = { isDragging: false, tileIndex: null }; boardCoordsRef.current = null; setTimeElapsed(0); }} className="absolute bottom-16 left-2 z-20 min-h-[44px] min-w-[44px] rounded-full border border-white/10 bg-zinc-800/80 p-2.5 text-white transition-colors hover:bg-zinc-700 pointer-events-auto cursor-pointer sm:bottom-6 sm:left-6" title="Reset">
          <RotateCcw size={18} />
        </button>
      )}

      {/* ── SPELLING: Back button ─────────────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'SPELLING' && (
        <button
          onClick={() => setGameState('CATEGORY_SELECT')}
          className="safe-top-left absolute top-4 left-4 z-30 flex items-center gap-1.5 rounded-full border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-3 py-2 text-[11px] font-black text-[#8a5b42] shadow-[0_10px_0_rgba(255,216,168,0.5)] transition-colors hover:bg-white pointer-events-auto cursor-pointer backdrop-blur sm:px-4 sm:text-xs"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Pilih Kategori
        </button>
      )}

      {/* ── SPELLING: Reset word button ──────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'SPELLING' && (
        <button onClick={resetSpellingWord} className="safe-bottom-left absolute bottom-6 left-6 z-20 rounded-full border-4 border-[#d7befd] bg-[#fff8ff]/95 px-3 py-2 text-[11px] font-black text-[#8754cf] shadow-[0_10px_0_rgba(215,190,253,0.45)] transition-colors hover:bg-white pointer-events-auto cursor-pointer sm:px-4 sm:text-xs">
          Acak Ulang
        </button>
      )}

      {/* ── SENYUMMU: Back button ──────────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode === 'SENYUMMU' && smilePhase === 'playing' && (
        <button
          onClick={resetGame}
          className="safe-top-left absolute top-4 left-4 z-30 flex items-center gap-1.5 rounded-full border-4 border-[#ffd8a8] bg-[#fff9ef]/95 px-3 py-2 text-[11px] font-black text-[#8a5b42] shadow-[0_10px_0_rgba(255,216,168,0.5)] transition-colors hover:bg-white pointer-events-auto cursor-pointer backdrop-blur sm:px-4 sm:text-xs"
        >
          <ChevronLeft className="w-3.5 h-3.5" /> Menu
        </button>
      )}

      {wrongAnswer && gameMode === 'SPELLING' && (
        <div className="absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-in fade-in zoom-in-95 duration-200">
          <div className="rounded-[1.75rem] border-4 border-[#ffb4b4] bg-[#fff5f5]/95 px-8 py-5 text-center shadow-[0_14px_0_rgba(255,180,180,0.45)] backdrop-blur">
            <div className="mb-2 text-sm font-black uppercase tracking-[0.3em] text-[#d65f5f]">Oops</div>
            <p className="text-lg font-black tracking-wide text-[#d65f5f]">Masih belum pas</p>
            <p className="mt-1 text-xs font-bold text-[#b97a7a]">Huruf yang benar akan terlihat hijau ya.</p>
          </div>
        </div>
      )}

      {/* ── Hand hint ────────────────────────────────────────────────────────── */}
      {gameState === 'PLAYING' && gameMode !== 'SENYUMMU' && (
        <div className="safe-bottom-right absolute bottom-2 right-2 z-10 flex items-center gap-1.5 rounded-full bg-white/75 px-2.5 py-1.5 text-[10px] font-bold text-[#8a5b42] shadow-[0_8px_20px_rgba(134,90,49,0.12)] pointer-events-none sm:bottom-6 sm:right-6 sm:gap-2 sm:px-3 sm:py-2 sm:text-xs">
          <Hand className="h-4 w-4 text-[#ff9f68]" />
          <span>Buka telapak, genggam untuk ambil</span>
        </div>
      )}

      {/* ── Loaders ──────────────────────────────────────────────────────────── */}
      {!cameraReady && !localError && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_top,#fff8d5_0%,#ffe9c2_42%,rgba(255,240,213,0.98)_100%)] px-6 text-center text-[#7b553f]">
          <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#ffd8a8] bg-white/80 shadow-[0_14px_0_rgba(255,216,168,0.45)]">
            <Loader2 className="h-10 w-10 animate-spin text-[#2FA4D7]" />
          </div>
          <p className="mb-2 text-2xl font-black text-[#ff8b52]">Kamera sedang disiapkan</p>
          <p className="max-w-xs text-sm font-bold text-[#8a5b42]">Tunggu sebentar ya, kami sedang menyalakan kamera untuk bermain.</p>
        </div>
      )}
      {cameraReady && !modelLoaded && !localError && (
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border-4 border-[#8ed7ff] bg-[#eef9ff]/95 px-4 py-2 text-[#2c7ea5] shadow-[0_10px_0_rgba(142,215,255,0.4)] backdrop-blur">
          <Loader2 className="h-4 w-4 animate-spin text-[#2FA4D7]" />
          <span className="text-[11px] font-black">Asisten tangan sedang siap</span>
        </div>
      )}
      {localError && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[linear-gradient(180deg,rgba(255,245,245,0.96),rgba(255,234,234,0.98))] p-4 text-center text-[#b15f5f]">
          <div className="mb-3 rounded-full border-4 border-[#ffb4b4] bg-white/80 px-4 py-1 text-xs font-black uppercase tracking-[0.25em] text-[#d65f5f]">Oops</div>
          <p className="mb-2 text-2xl font-black text-[#d65f5f]">Ada kendala</p>
          <p className="max-w-sm text-sm font-bold">{localError}</p>
        </div>
      )}
    </div>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default GestureCamera;
