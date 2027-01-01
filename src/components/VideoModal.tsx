import { useEffect, useState } from 'react';
import { ArrowRight, Pause, Play, X } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/menu';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderNow: () => void;
}

export function VideoModal({ isOpen, onClose, onOrderNow }: VideoModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setChapterIndex(0);
    setPlaying(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    const chapter = STORY_CHAPTERS[chapterIndex];
    const timer = window.setTimeout(() => {
      setChapterIndex((prev) => (prev + 1) % STORY_CHAPTERS.length);
    }, chapter.durationMs);
    return () => window.clearTimeout(timer);
  }, [isOpen, playing, chapterIndex]);

  if (!isOpen) return null;

  const active = STORY_CHAPTERS[chapterIndex];
  const isFoodPlate = chapterIndex > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="CHOPSTIX Kitchen Story"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[920px] rounded-3xl overflow-hidden bg-[#111111] shadow-[0_28px_80px_rgba(0,0,0,0.45)]">
        {/* Progress Bars */}
        <div className="absolute top-4 left-5 right-16 z-20 flex gap-2">
          {STORY_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterIndex(idx)}
              aria-label={`Jump to ${ch.title}`}
              className="flex-1 h-1 rounded-full bg-white/25 overflow-hidden"
            >
              <span
                className={`block h-full bg-[#EF1717] transition-all duration-300 ${
                  idx < chapterIndex
                    ? 'w-full'
                    : idx === chapterIndex
                    ? 'w-full'
                    : 'w-0'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close kitchen story"
          className="absolute top-3.5 right-4 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-[#EF1717] text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Visual Reel Stage */}
        <div className="relative aspect-[16/9] w-full overflow-hidden flex items-center justify-center">
          <div
            key={active.id}
            className={`w-full h-full flex items-center justify-center ${
              isFoodPlate ? 'bg-white' : 'bg-[#111111]'
            }`}
          >
            <img
              src={active.image}
              alt={active.title}
              referrerPolicy="no-referrer"
              className={`animate-ken-burns ${
                isFoodPlate
                  ? 'w-[75%] h-[75%] object-contain food-cutout'
                  : 'w-full h-full object-cover object-[20%_55%]'
              }`}
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/30 pointer-events-none"
          />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="text-white max-w-lg">
              <p className="text-[12px] font-semibold text-[#EF1717] uppercase tracking-wider mb-1.5">
                Chapter {chapterIndex + 1} of {STORY_CHAPTERS.length}
              </p>
              <h3 className="font-display font-bold text-[24px] sm:text-[28px] leading-tight">
                {active.title}
              </h3>
              <p className="text-[14px] text-white/80 mt-1.5 leading-relaxed">
                {active.caption}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause story reel' : 'Play story reel'}
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-sm transition-colors"
              >
                {playing ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOrderNow();
                }}
                className="inline-flex items-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
              >
                Order Menu
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
