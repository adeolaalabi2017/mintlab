import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import ParticleButton from '@/components/kokonutui/particle-button';
import { CURRICULUM, TOPIC_LABELS } from '@/data/curriculum';
import { soundEngine } from '@/lib/audio';
import { useMintLab } from '@/lib/state';
import { cn } from '@/lib/utils';

export function LearnView() {
  const { state, completeLesson, setActiveView } = useMintLab();
  const lessons = CURRICULUM[state.ageTrack];
  const completedCount = lessons.filter((l) =>
    state.completedLessons.includes(l.id)
  ).length;

  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <h1 className="font-extrabold text-3xl text-[#14181F] sm:text-4xl">
              {state.ageTrack === 'kids'
                ? 'Build smart money habits early'
                : 'Master personal finance and investing'}
            </h1>
            <p className="text-base text-[#525866] leading-relaxed">
              {state.ageTrack === 'kids'
                ? 'Explore bite-sized lessons on earning, saving, and growing your money snowball. Then test your memory with 3D flashcards and interactive playgrounds.'
                : 'Learn how take-home pay, high-yield savings, compound returns, and low-cost index funds work—then experiment with real numbers.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                className="inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 font-semibold text-sm text-white transition-colors hover:bg-[#166534]"
                onClick={() => setActiveView('flashcards')}
                type="button"
              >
                Practice Flashcards
                <ArrowRight className="size-4" />
              </button>
              <button
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCD6CC] bg-[#FAF8F4] px-4 py-2.5 font-semibold text-sm text-[#14181F] transition-colors hover:bg-[#F1EDE4]"
                onClick={() => setActiveView('playgrounds')}
                type="button"
              >
                Open Playgrounds
              </button>
            </div>
          </div>

          <div className="flex shrink-0 justify-center">
            <img
              alt={
                state.ageTrack === 'kids'
                  ? 'MintLab Kids explorer holding a glowing sprout coin jar'
                  : 'MintLab Teens investor checking a rising growth chart'
              }
              className="h-48 w-auto object-contain sm:h-56"
              src={
                state.ageTrack === 'kids'
                  ? '/images/kids-mascot.png'
                  : '/images/teens-mascot.png'
              }
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#EEEAE2] pt-4">
          <span className="font-medium text-sm text-[#525866]">
            Track progress ({state.ageTrack === 'kids' ? 'Kids 8–12' : 'Teens 13–18'})
          </span>
          <span className="font-mono font-semibold text-sm tabular-nums text-[#14181F]">
            {completedCount} / {lessons.length} lessons completed
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EEEAE2]">
          <div
            className="h-full rounded-full bg-[#15803D] transition-all duration-300"
            style={{
              width: `${Math.round((completedCount / lessons.length) * 100)}%`,
            }}
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {lessons.map((lesson) => {
          const isDone = state.completedLessons.includes(lesson.id);
          return (
            <article
              className={cn(
                'flex flex-col justify-between rounded-2xl border bg-white p-6 transition-colors',
                isDone ? 'border-[#86EFAC]' : 'border-[#E5E0D8]'
              )}
              key={lesson.id}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-xs text-[#15803D]">
                    {TOPIC_LABELS[lesson.topic]}
                  </span>
                  <span className="font-mono text-xs text-[#525866]">
                    {lesson.readMinutes} min read
                  </span>
                </div>

                <h2 className="font-bold text-xl text-[#14181F]">
                  {lesson.title}
                </h2>
                <p className="text-sm text-[#3F4550] leading-relaxed">
                  {lesson.summary}
                </p>

                <div className="space-y-2.5 rounded-xl bg-[#FAF8F4] p-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-[#1D4ED8]" />
                    <p className="text-[#14181F]">
                      <span className="font-semibold">Key idea: </span>
                      {lesson.keyIdea}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BookOpen className="mt-0.5 size-4 shrink-0 text-[#15803D]" />
                    <p className="text-[#3F4550]">
                      <span className="font-semibold text-[#14181F]">
                        Example:{' '}
                      </span>
                      {lesson.example}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Lightbulb className="mt-0.5 size-4 shrink-0 text-[#B45309]" />
                    <p className="text-[#3F4550]">
                      <span className="font-semibold text-[#14181F]">
                        Try this:{' '}
                      </span>
                      {lesson.actionTip}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#EEEAE2] pt-4">
                {isDone ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-sm text-[#15803D]">
                    <CheckCircle2 className="size-4" />
                    Completed (+25 XP)
                  </span>
                ) : (
                  <span className="text-xs text-[#525866]">
                    Earn +25 XP on completion
                  </span>
                )}

                <ParticleButton
                  className={cn(
                    'rounded-xl px-4 py-2 font-semibold text-sm',
                    isDone
                      ? 'bg-[#EEEAE2] text-[#525866] hover:bg-[#E5E0D8]'
                      : 'bg-[#14181F] text-white hover:bg-[#272D38]'
                  )}
                  disabled={isDone}
                  onClick={() => {
                    const earned = completeLesson(lesson.id);
                    if (earned) soundEngine.playSuccess();
                  }}
                  type="button"
                >
                  {isDone ? 'Done' : 'Mark Complete'}
                </ParticleButton>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
