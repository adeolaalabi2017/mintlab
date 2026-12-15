import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import CardFlip from '@/components/kokonutui/card-flip';
import { TOPIC_LABELS, type TopicId } from '@/data/curriculum';
import { FLASHCARDS } from '@/data/flashcards';
import { soundEngine } from '@/lib/audio';
import { useMintLab } from '@/lib/state';
import { cn } from '@/lib/utils';

type FilterTopic = 'all' | TopicId;

export function FlashcardsView() {
  const { state, updateFlashcardBox } = useMintLab();
  const allCards = FLASHCARDS[state.ageTrack];

  const [topicFilter, setTopicFilter] = useState<FilterTopic>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const deck = useMemo(() => {
    const filtered =
      topicFilter === 'all'
        ? allCards
        : allCards.filter((card) => card.topic === topicFilter);
    if (shuffleSeed === 0) return filtered;
    const copy = [...filtered];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + shuffleSeed * 13) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [allCards, topicFilter, shuffleSeed]);

  const safeIndex = deck.length > 0 ? currentIndex % deck.length : 0;
  const currentCard = deck[safeIndex];

  const masteredCount = allCards.filter(
    (card) => (state.flashcardBoxes[card.id] ?? 1) === 3
  ).length;
  const masteryPct = Math.round((masteredCount / allCards.length) * 100);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleRate = useCallback(
    (gotIt: boolean) => {
      if (!currentCard) return;
      updateFlashcardBox(currentCard.id, gotIt);
      if (gotIt) {
        soundEngine.playSuccess();
      } else {
        soundEngine.playError();
      }
      goNext();
    },
    [currentCard, updateFlashcardBox, goNext]
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.code === 'Space') {
        event.preventDefault();
        setIsFlipped((prev) => {
          soundEngine.playFlip();
          return !prev;
        });
      } else if (event.key === '1' && isFlipped) {
        handleRate(false);
      } else if (event.key === '2' && isFlipped) {
        handleRate(true);
      } else if (event.key === 'ArrowRight') {
        goNext();
      } else if (event.key === 'ArrowLeft') {
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFlipped, handleRate, goNext, goPrev]);

  const currentBox = currentCard
    ? (state.flashcardBoxes[currentCard.id] ?? 1)
    : 1;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-extrabold text-2xl text-[#14181F] sm:text-3xl">
            Recall Flashcards
          </h1>
          <p className="mt-1 text-sm text-[#525866]">
            Flip each card to test your memory, then rate how well you knew it.
          </p>
        </div>

        <div className="min-w-[220px] space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#525866]">Deck mastery</span>
            <span className="font-mono font-semibold tabular-nums text-[#15803D]">
              {masteredCount}/{allCards.length} ({masteryPct}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEEAE2]">
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-300"
              style={{ width: `${masteryPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            className={cn(
              'rounded-lg px-3 py-1.5 font-medium text-xs transition-colors',
              topicFilter === 'all'
                ? 'bg-[#14181F] text-white'
                : 'border border-[#DCD6CC] bg-white text-[#525866] hover:text-[#14181F]'
            )}
            onClick={() => {
              setTopicFilter('all');
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            type="button"
          >
            All Topics ({allCards.length})
          </button>
          {(Object.keys(TOPIC_LABELS) as TopicId[]).map((topic) => (
            <button
              className={cn(
                'rounded-lg px-3 py-1.5 font-medium text-xs transition-colors',
                topicFilter === topic
                  ? 'bg-[#14181F] text-white'
                  : 'border border-[#DCD6CC] bg-white text-[#525866] hover:text-[#14181F]'
              )}
              onClick={() => {
                setTopicFilter(topic);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              key={topic}
              type="button"
            >
              {TOPIC_LABELS[topic]}
            </button>
          ))}
        </div>

        <button
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD6CC] bg-white px-3 py-1.5 font-medium text-xs text-[#14181F] transition-colors hover:bg-[#FAF8F4]"
          onClick={() => {
            soundEngine.playTick();
            setShuffleSeed((s) => s + 1);
            setCurrentIndex(0);
            setIsFlipped(false);
          }}
          type="button"
        >
          <Shuffle className="size-3.5" />
          Shuffle
        </button>
      </div>

      {currentCard ? (
        <div className="mx-auto max-w-xl space-y-5">
          <div className="flex items-center justify-between text-xs text-[#525866]">
            <span>
              Card {safeIndex + 1} of {deck.length}
            </span>
            <span className="font-medium text-[#14181F]">
              {currentBox === 3
                ? 'Box 3 — Mastered'
                : currentBox === 2
                  ? 'Box 2 — Practicing'
                  : 'Box 1 — New / Review'}
            </span>
          </div>

          <CardFlip
            back={
              <div className="flex h-full flex-col justify-between p-7 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-[#15803D]">
                    Answer
                  </span>
                  <span className="text-xs text-[#525866]">
                    {TOPIC_LABELS[currentCard.topic]}
                  </span>
                </div>

                <div className="space-y-4">
                  <p className="font-bold text-xl text-[#14181F] leading-snug">
                    {currentCard.back}
                  </p>
                  <div className="rounded-xl bg-[#FAF8F4] p-3.5 text-sm text-[#3F4550]">
                    <span className="font-semibold text-[#14181F]">
                      Example:{' '}
                    </span>
                    {currentCard.example}
                  </div>
                </div>

                <p className="text-xs text-[#525866]">
                  Rate below or press 1 (Review) / 2 (Got It)
                </p>
              </div>
            }
            className="h-[320px] w-full"
            faceClassName="rounded-2xl border border-[#DCD6CC] bg-white shadow-sm"
            flipped={isFlipped}
            front={
              <div className="flex h-full flex-col justify-between p-7 text-left">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-xs text-[#1D4ED8]">
                    {TOPIC_LABELS[currentCard.topic]}
                  </span>
                  <span className="text-xs text-[#525866]">Prompt</span>
                </div>

                <h2 className="font-extrabold text-2xl text-[#14181F] leading-tight sm:text-3xl">
                  {currentCard.front}
                </h2>

                <p className="text-xs text-[#525866]">
                  Click, drag, or press Space to flip
                </p>
              </div>
            }
            label={`Flashcard: ${currentCard.front}`}
            onFlippedChange={(next: boolean) => {
              soundEngine.playFlip();
              setIsFlipped(next);
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                aria-label="Previous card"
                className="flex size-10 items-center justify-center rounded-xl border border-[#DCD6CC] bg-white text-[#14181F] transition-colors hover:bg-[#FAF8F4]"
                onClick={goPrev}
                type="button"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                aria-label="Next card"
                className="flex size-10 items-center justify-center rounded-xl border border-[#DCD6CC] bg-white text-[#14181F] transition-colors hover:bg-[#FAF8F4]"
                onClick={goNext}
                type="button"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#FCA5A5] bg-white px-4 py-2.5 font-semibold text-sm text-[#B91C1C] transition-colors hover:bg-[#FEF2F2]"
                onClick={() => handleRate(false)}
                type="button"
              >
                <RotateCcw className="size-4" />
                Review Again
              </button>
              <button
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-[#166534]"
                onClick={() => handleRate(true)}
                type="button"
              >
                <Check className="size-4" />
                Got It (+5 XP)
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
