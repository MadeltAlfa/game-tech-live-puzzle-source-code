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
    <div className="absolute inset-0 z-50 overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#b9ecff_0%,#fef6cc_100%)] text-[#5c3b2e]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.9),transparent_28%),radial-gradient(circle_at_top_right,rgba(255,213,128,0.45),transparent_24%)]" />
      <div className="absolute left-20 top-16 h-11 w-32 rounded-full bg-white/75" />
      <div className="absolute right-28 top-28 h-9 w-24 rounded-full bg-white/70" />

      <div className="relative flex h-full items-end justify-between gap-6 overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0.18)),linear-gradient(180deg,#dff7ff_0%,#fff8df_100%)] px-8 py-8 max-md:flex-col max-md:items-center max-md:justify-center max-md:px-5">
        <div className="relative z-10 flex min-h-full w-[34%] items-end justify-center self-stretch max-md:w-[70%] max-md:min-h-0">
          <div className="absolute bottom-4 h-7 w-[72%] rounded-[999px] bg-[rgba(101,74,42,0.18)] blur-md" />
          <img
            src={introCharacter.src}
            alt={introCharacter.alt}
            className="relative z-10 w-full max-w-[280px] animate-[bounce_2.6s_ease-in-out_infinite] select-none object-contain"
            draggable={false}
          />
        </div>

        <div className="relative z-10 flex min-h-full flex-1 items-center max-md:w-full">
          <div className="relative w-full rounded-[34px] border-4 border-[#f4b56a] bg-[#fffaf2] px-7 pb-6 pt-7 shadow-[0_14px_0_rgba(244,181,106,0.45)] max-md:min-h-[420px] max-md:px-5">
            <div className="absolute -left-4 bottom-[76px] h-12 w-12 rotate-[35deg] rounded-bl-[14px] border-b-4 border-l-4 border-[#f4b56a] bg-[#fffaf2] max-md:left-1/2 max-md:top-[-18px] max-md:bottom-auto max-md:-translate-x-1/2 max-md:rotate-[135deg]" />

            <div className="inline-flex items-center gap-3 rounded-full bg-[#ffd8e7] px-4 py-2 text-base font-extrabold text-[#5c3b2e]">
              <span className="h-3.5 w-3.5 rounded-full bg-[#ff9f68] shadow-[0_0_0_5px_rgba(255,159,104,0.2)]" />
              Teman Baru
            </div>

            <div className="mt-6 min-h-[152px] text-[clamp(1.25rem,2vw,1.85rem)] font-extrabold leading-[1.6] tracking-[0.015em]">
              {typedText}
              {isTyping && <span className="ml-1 inline-block h-[1em] w-[0.12em] animate-pulse rounded-full bg-[#f07b3f]" aria-hidden="true" />}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              {canShowNext && (
                <button
                  type="button"
                  onClick={() => setDialogIndex((current) => current + 1)}
                  className="rounded-[18px] bg-[#ff9f68] px-6 py-3 text-base font-black text-white shadow-[0_8px_0_rgba(240,123,63,0.4)] transition hover:-translate-y-0.5 hover:bg-[#ff8e50]"
                >
                  Selanjutnya
                </button>
              )}

              {canShowForm && (
                <form onSubmit={handleSubmit} className="flex w-full flex-wrap items-center gap-3">
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={20}
                    autoComplete="off"
                    placeholder="Tulis namamu di sini"
                    aria-label="Masukkan nama"
                    className="min-w-0 flex-[1_1_220px] rounded-[18px] border-3 border-[#ffd28a] bg-white px-4 py-3 text-base text-[#5c3b2e] shadow-[inset_0_3px_0_rgba(255,210,138,0.35)] outline-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[rgba(121,201,120,0.35)]"
                  />
                  <button
                    type="submit"
                    className="rounded-[18px] bg-[#79c978] px-6 py-3 text-base font-black text-white shadow-[0_8px_0_rgba(78,169,88,0.35)] transition hover:-translate-y-0.5 hover:bg-[#69bc68]"
                  >
                    Lanjut Yuk
                  </button>
                  <p className="w-full text-[0.98rem] font-bold text-[#8a5b42]">{helperText}</p>
                </form>
              )}
            </div>

            {welcomeName && (
              <div className="mt-4 animate-[pulse_0.35s_ease] rounded-[22px] border-3 border-dashed border-[#f1b85e] bg-[#fff0c7] p-5 text-[1.08rem] font-bold">
                <p>Halo, {welcomeName}! Senang bertemu denganmu.</p>
                <p className="mt-1">Yuk mulai bermain dan kumpulkan skor terbaikmu!</p>
                <button
                  type="button"
                  onClick={() => onStart(welcomeName)}
                  className="mt-4 rounded-[18px] bg-[#79c978] px-6 py-3 text-base font-black text-white shadow-[0_8px_0_rgba(78,169,88,0.35)] transition hover:-translate-y-0.5 hover:bg-[#69bc68]"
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
