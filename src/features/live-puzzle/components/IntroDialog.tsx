import { useEffect, useRef, useState, type FormEvent } from 'react';

type IntroDialogProps = {
  defaultName?: string;
  onStart: (name: string) => void;
};

const DIALOGS = [
  'Halo, teman hebat! Selamat datang di Live Puzzle.',
  'Di sini kamu bisa bermain puzzle kamera dan menyusun kata dengan seru.',
  'Sebelum mulai, siapa nama kamu?',
];

function getIntroCharacter(dialogIndex: number, hasWelcomeCard: boolean) {
  if (hasWelcomeCard) {
    return {
      src: '/dialog/karakter_laki_laki_berjalan.png',
      alt: 'Karakter laki-laki siap memulai petualangan',
    };
  }

  if (dialogIndex >= DIALOGS.length - 1) {
    return {
      src: '/dialog/karakter_laki_laki_bersemangat_ayo.png',
      alt: 'Karakter laki-laki mengajak bermain',
    };
  }

  return {
    src: '/dialog/karakter_laki_laki_memberikan_instruksi.png',
    alt: 'Karakter laki-laki sedang memberi instruksi',
  };
}

export function IntroDialog({ defaultName = '', onStart }: IntroDialogProps) {
  const [dialogIndex, setDialogIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [name, setName] = useState(defaultName);
  const [helperText, setHelperText] = useState('Ayo isi namamu dulu ya.');
  const [welcomeName, setWelcomeName] = useState<string | null>(null);
  const typingTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const currentText = DIALOGS[dialogIndex];
    setTypedText('');
    setIsTyping(true);

    let index = 0;
    const tick = () => {
      index += 1;
      setTypedText(currentText.slice(0, index));

      if (index < currentText.length) {
        typingTimeoutRef.current = window.setTimeout(tick, 34);
        return;
      }

      setIsTyping(false);
    };

    typingTimeoutRef.current = window.setTimeout(tick, 180);

    return () => {
      if (typingTimeoutRef.current !== null) {
        window.clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [dialogIndex]);

  const isLastDialog = dialogIndex === DIALOGS.length - 1;
  const canShowNext = !isTyping && !isLastDialog;
  const canShowForm = !isTyping && isLastDialog;
  const introCharacter = getIntroCharacter(dialogIndex, welcomeName !== null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();

    if (!cleanName) {
      setHelperText('Namanya belum diisi. Coba tulis namamu ya.');
      return;
    }

    setHelperText('Siap, petualangan seru kita akan dimulai!');
    setWelcomeName(cleanName);
  };

  return (
    <div className="absolute inset-0 z-50 overflow-hidden rounded-none bg-[linear-gradient(180deg,#b9ecff_0%,#fef6cc_100%)] text-[#5c3b2e] sm:rounded-[2rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_28%),radial-gradient(circle_at_top_right,rgba(255,213,128,0.45),transparent_24%)]" />
      <div className="absolute left-6 top-10 h-9 w-24 rounded-full bg-white/75 sm:left-20 sm:top-16 sm:h-11 sm:w-32" />
      <div className="absolute right-8 top-20 h-7 w-20 rounded-full bg-white/70 sm:right-28 sm:top-28 sm:h-9 sm:w-24" />

      <div className="safe-overlay relative flex h-full flex-col items-center justify-center gap-4 overflow-y-auto rounded-none bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0.18)),linear-gradient(180deg,#dff7ff_0%,#fff8df_100%)] px-4 py-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:rounded-[2rem] sm:px-8 sm:py-8">
        <div className="relative z-10 flex min-h-[100px] w-full max-w-[120px] items-end justify-center self-center sm:min-h-full sm:w-[34%] sm:max-w-none sm:self-stretch">
          <div className="absolute bottom-2 h-5 w-[72%] rounded-[999px] bg-[rgba(101,74,42,0.18)] blur-md sm:bottom-4 sm:h-7" />
          <img
            src={introCharacter.src}
            alt={introCharacter.alt}
            className="relative z-10 w-full max-w-[120px] animate-[bounce_2.6s_ease-in-out_infinite] select-none object-contain sm:max-w-[240px] md:max-w-[280px]"
            draggable={false}
          />
        </div>

        <div className="relative z-10 flex w-full min-w-0 flex-none items-center sm:max-w-none sm:flex-1">
          <div className="relative w-full min-w-0 rounded-[20px] border-[3px] border-[#f4b56a] bg-[#fffaf2] p-5 shadow-[0_8px_0_rgba(244,181,106,0.38)] sm:rounded-[34px] sm:border-4 sm:px-7 sm:pb-6 sm:pt-7 sm:shadow-[0_14px_0_rgba(244,181,106,0.45)]">
            <div className="absolute left-1/2 top-[-14px] h-6 w-6 -translate-x-1/2 rotate-[135deg] rounded-bl-[8px] border-b-[3px] border-l-[3px] border-[#f4b56a] bg-[#fffaf2] sm:-left-4 sm:bottom-[76px] sm:top-auto sm:h-12 sm:w-12 sm:translate-x-0 sm:rotate-[35deg] sm:rounded-bl-[14px] sm:border-b-4 sm:border-l-4" />

            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd8e7] px-2.5 py-1 text-[11px] font-extrabold text-[#5c3b2e] sm:gap-3 sm:px-4 sm:py-2 sm:text-base">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff9f68] shadow-[0_0_0_4px_rgba(255,159,104,0.2)] sm:h-3.5 sm:w-3.5" />
              Teman Baru
            </div>

            <div className="mt-3 min-h-[60px] text-[clamp(0.9rem,4vw,1.1rem)] font-extrabold leading-[1.45] tracking-[0.015em] sm:mt-6 sm:min-h-[152px] sm:text-[clamp(1rem,3.5vw,1.85rem)]">
              {typedText}
              {isTyping && <span className="ml-1 inline-block h-[1em] w-[0.12em] animate-pulse rounded-full bg-[#f07b3f]" aria-hidden="true" />}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
              {canShowNext && (
                <button
                  type="button"
                  onClick={() => setDialogIndex((current) => current + 1)}
                  className="min-h-[44px] min-w-[44px] rounded-[18px] bg-[#ff9f68] px-4 py-2.5 text-sm font-black text-white shadow-[0_8px_0_rgba(240,123,63,0.4)] transition hover:-translate-y-0.5 hover:bg-[#ff8e50] sm:px-6 sm:py-3 sm:text-base"
                >
                  Selanjutnya
                </button>
              )}

              {canShowForm && (
                <form onSubmit={handleSubmit} className="flex w-full flex-col sm:flex-row flex-wrap items-center gap-2.5 sm:gap-3">
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={20}
                    autoComplete="off"
                    placeholder="Tulis namamu di sini"
                    aria-label="Masukkan nama"
                    className="min-h-[46px] w-full min-w-0 flex-[1_1_100%] rounded-[16px] border-[3px] border-[#ffd28a] bg-white px-3 py-2.5 text-sm text-[#5c3b2e] shadow-[inset_0_3px_0_rgba(255,210,138,0.35)] outline-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[rgba(121,201,120,0.35)] sm:flex-[1_1_160px] sm:px-4 sm:py-3 sm:text-base"
                  />
                  <button
                    type="submit"
                    className="min-h-[46px] w-full min-w-[44px] flex-1 rounded-[16px] bg-[#79c978] px-4 py-2.5 text-sm font-black text-white shadow-[0_6px_0_rgba(78,169,88,0.35)] transition hover:-translate-y-0.5 hover:bg-[#69bc68] sm:w-auto sm:flex-none sm:px-6 sm:py-3 sm:text-base sm:shadow-[0_8px_0_rgba(78,169,88,0.35)]"
                  >
                    Lanjut Yuk
                  </button>
                  <p className="w-full text-xs font-bold text-[#8a5b42] sm:text-sm">{helperText}</p>
                </form>
              )}
            </div>

            {welcomeName && (
              <div className="mt-3 animate-[pulse_0.35s_ease] rounded-[22px] border-3 border-dashed border-[#f1b85e] bg-[#fff0c7] p-3 text-sm font-bold sm:mt-4 sm:p-5 sm:text-[1.08rem]">
                <p>Halo, {welcomeName}! Senang bertemu denganmu.</p>
                <p className="mt-1">Yuk mulai bermain dan kumpulkan skor terbaikmu!</p>
                <button
                  type="button"
                  onClick={() => onStart(welcomeName)}
                  className="mt-3 min-h-[46px] w-full min-w-[44px] rounded-[16px] bg-[#79c978] px-4 py-2.5 text-sm font-black text-white shadow-[0_6px_0_rgba(78,169,88,0.35)] transition hover:-translate-y-0.5 hover:bg-[#69bc68] sm:mt-4 sm:w-auto sm:px-6 sm:py-3 sm:text-base sm:shadow-[0_8px_0_rgba(78,169,88,0.35)]"
                >
                  Mulai Bermain
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
