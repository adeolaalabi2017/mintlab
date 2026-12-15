import {
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MessageSquareText,
  Search,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import ParticleButton from '@/components/kokonutui/particle-button';
import SmoothTab, { type SwipeTabItem } from '@/components/kokonutui/smooth-tab';
import { TOPIC_LABELS } from '@/data/curriculum';
import { QA_EXPLORER, QUIZ_QUESTIONS } from '@/data/qa';
import { soundEngine } from '@/lib/audio';
import { useMintLab } from '@/lib/state';
import { cn } from '@/lib/utils';

export function QAView() {
  const { state, recordQuestionAnswer } = useMintLab();
  const questions = QUIZ_QUESTIONS[state.ageTrack];
  const explorerItems = QA_EXPLORER[state.ageTrack];

  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [openQaIds, setOpenQaIds] = useState<Record<string, boolean>>({});

  const safeQIndex = questions.length > 0 ? qIndex % questions.length : 0;
  const activeQuestion = questions[safeQIndex];

  const solvedCount = questions.filter(
    (q) => state.answeredQuestions[q.id] === true
  ).length;

  const filteredExplorer = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return explorerItems;
    return explorerItems.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        TOPIC_LABELS[item.topic].toLowerCase().includes(q)
    );
  }, [explorerItems, searchQuery]);

  const handleSelectOption = (optionIdx: number) => {
    if (!activeQuestion || selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === activeQuestion.correctIndex;
    if (isCorrect) {
      soundEngine.playSuccess();
      recordQuestionAnswer(activeQuestion.id, true);
    } else {
      soundEngine.playError();
      recordQuestionAnswer(activeQuestion.id, false);
    }
  };

  const quizContent = activeQuestion ? (
    <div className="space-y-6 rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#525866]">
        <span className="font-semibold text-[#1D4ED8]">
          {TOPIC_LABELS[activeQuestion.topic]}
        </span>
        <span className="font-mono tabular-nums">
          Scenario {safeQIndex + 1} of {questions.length} · {solvedCount} solved
        </span>
      </div>

      <h2 className="font-bold text-xl text-[#14181F] leading-snug sm:text-2xl">
        {activeQuestion.prompt}
      </h2>

      <div className="space-y-3">
        {activeQuestion.options.map((option, idx) => {
          const isPicked = selectedOption === idx;
          const isCorrect = idx === activeQuestion.correctIndex;
          const revealed = selectedOption !== null;

          return (
            <button
              className={cn(
                'flex w-full items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors',
                !revealed &&
                  'border-[#DCD6CC] bg-[#FAF8F4] text-[#14181F] hover:bg-[#F1EDE4]',
                revealed &&
                  isCorrect &&
                  'border-[#15803D] bg-[#ECFDF5] text-[#14532D]',
                revealed &&
                  isPicked &&
                  !isCorrect &&
                  'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]',
                revealed &&
                  !isPicked &&
                  !isCorrect &&
                  'border-[#E5E0D8] bg-white text-[#6B7280]'
              )}
              disabled={revealed}
              key={option}
              onClick={() => handleSelectOption(idx)}
              type="button"
            >
              <span>{option}</span>
              {revealed && isCorrect ? (
                <CheckCircle2 className="size-5 shrink-0 text-[#15803D]" />
              ) : null}
              {revealed && isPicked && !isCorrect ? (
                <XCircle className="size-5 shrink-0 text-[#DC2626]" />
              ) : null}
            </button>
          );
        })}
      </div>

      {selectedOption !== null ? (
        <div className="space-y-4 rounded-xl border border-[#E5E0D8] bg-[#FAF8F4] p-4">
          <p className="text-sm text-[#14181F] leading-relaxed">
            <span className="font-bold">
              {selectedOption === activeQuestion.correctIndex
                ? 'Nice call! '
                : 'Not quite — '}
            </span>
            {activeQuestion.explanation}
          </p>
          <div className="flex justify-end">
            <ParticleButton
              className="rounded-xl bg-[#14181F] px-4 py-2 font-semibold text-sm text-white hover:bg-[#272D38]"
              onClick={() => {
                soundEngine.playTick();
                setSelectedOption(null);
                setQIndex((prev) => (prev + 1) % questions.length);
              }}
              type="button"
            >
              Next Scenario
            </ParticleButton>
          </div>
        </div>
      ) : null}
    </div>
  ) : null;

  const explorerContent = (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#525866]" />
        <input
          aria-label="Search Q&A questions"
          className="w-full rounded-xl border border-[#DCD6CC] bg-white py-2.5 pr-4 pl-10 text-sm text-[#14181F] placeholder:text-[#6B7280] focus:border-[#15803D] focus:outline-none"
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search money questions (e.g., stocks, inflation, allowance)..."
          type="search"
          value={searchQuery}
        />
      </div>

      <div className="space-y-3">
        {filteredExplorer.map((item) => {
          const isOpen = Boolean(openQaIds[item.id]);
          return (
            <div
              className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white"
              key={item.id}
            >
              <button
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[#FAF8F4]"
                onClick={() => {
                  soundEngine.playTick();
                  setOpenQaIds((prev) => ({
                    ...prev,
                    [item.id]: !prev[item.id],
                  }));
                }}
                type="button"
              >
                <div className="space-y-1">
                  <span className="block font-semibold text-xs text-[#15803D]">
                    {TOPIC_LABELS[item.topic]}
                  </span>
                  <span className="block font-bold text-base text-[#14181F]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={cn(
                    'size-5 shrink-0 text-[#525866] transition-transform duration-200',
                    isOpen && 'rotate-180'
                  )}
                />
              </button>
              {isOpen ? (
                <div className="border-t border-[#EEEAE2] bg-[#FAF8F4] px-5 py-4 text-sm text-[#3F4550] leading-relaxed">
                  {item.answer}
                </div>
              ) : null}
            </div>
          );
        })}

        {filteredExplorer.length === 0 ? (
          <p className="rounded-xl border border-[#E5E0D8] bg-white p-6 text-center text-sm text-[#525866]">
            No questions match &ldquo;{searchQuery}&rdquo;. Try another keyword.
          </p>
        ) : null}
      </div>
    </div>
  );

  const tabItems: SwipeTabItem[] = [
    {
      id: 'quiz',
      title: 'Scenario Quiz',
      icon: HelpCircle,
      content: quizContent,
    },
    {
      id: 'explorer',
      title: 'Q&A Explorer',
      icon: MessageSquareText,
      content: explorerContent,
    },
  ];

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6">
        <h1 className="font-extrabold text-2xl text-[#14181F] sm:text-3xl">
          Interactive Q&amp;A
        </h1>
        <p className="mt-1 text-sm text-[#525866]">
          Test your judgment on real-life money choices or search answers to
          common questions.
        </p>
      </div>

      <SmoothTab
        activeColor="bg-[#14181F]"
        activeTextColor="text-white"
        defaultTabId="quiz"
        items={tabItems}
        label="Q&A Modes"
      />
    </section>
  );
}
