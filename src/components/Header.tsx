import { Flame, Sprout, Volume2, VolumeX } from 'lucide-react';
import { MorphicNavbar } from '@/components/kokonutui/morphic-navbar';
import { useMintLab, type NavView } from '@/lib/state';
import { cn } from '@/lib/utils';

const NAV_ITEMS: Record<string, { name: string }> = {
  '#learn': { name: 'Learn' },
  '#flashcards': { name: 'Flashcards' },
  '#qa': { name: 'Q&A' },
  '#playgrounds': { name: 'Playgrounds' },
};

const HASH_TO_VIEW: Record<string, NavView> = {
  '#learn': 'learn',
  '#flashcards': 'flashcards',
  '#qa': 'qa',
  '#playgrounds': 'playgrounds',
};

export function Header() {
  const { state, activeView, setActiveView, setAgeTrack, toggleMuted } =
    useMintLab();

  const currentHash = `#${activeView}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E0D8] bg-[#FAF8F4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
          onClick={() => setActiveView('learn')}
          type="button"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-[#15803D] text-white">
            <Sprout className="size-5" />
          </span>
          <div>
            <span className="block font-bold text-lg text-[#14181F] leading-none">
              MintLab
            </span>
            <span className="mt-0.5 block text-xs text-[#525866]">
              Money &amp; Investing Studio
            </span>
          </div>
        </button>

        <div className="order-3 w-full max-w-full overflow-x-auto sm:order-2 sm:w-auto sm:overflow-visible">
          <MorphicNavbar
            className="px-0 py-0"
            items={NAV_ITEMS}
            onChange={(path) => {
              const view = HASH_TO_VIEW[path];
              if (view) setActiveView(view);
            }}
            value={currentHash}
          />
        </div>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <div
            aria-label="Age track"
            className="flex rounded-lg border border-[#DCD6CC] bg-white p-0.5"
            role="group"
          >
            <button
              className={cn(
                'rounded-md px-2.5 py-1 font-semibold text-xs transition-colors',
                state.ageTrack === 'kids'
                  ? 'bg-[#15803D] text-white'
                  : 'text-[#525866] hover:text-[#14181F]'
              )}
              onClick={() => setAgeTrack('kids')}
              type="button"
            >
              Kids 8–12
            </button>
            <button
              className={cn(
                'rounded-md px-2.5 py-1 font-semibold text-xs transition-colors',
                state.ageTrack === 'teens'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'text-[#525866] hover:text-[#14181F]'
              )}
              onClick={() => setAgeTrack('teens')}
              type="button"
            >
              Teens 13–18
            </button>
          </div>

          <div
            className="flex items-center gap-2 rounded-lg border border-[#DCD6CC] bg-white px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[#14181F]"
            title="Experience points and daily streak"
          >
            <span>{state.xp} XP</span>
            <span className="text-[#D4CEC4]">|</span>
            <span className="flex items-center gap-1 text-[#B45309]">
              <Flame className="size-3.5" />
              {state.streak.count}d
            </span>
          </div>

          <button
            aria-label={state.muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="flex size-8 items-center justify-center rounded-lg border border-[#DCD6CC] bg-white text-[#525866] transition-colors hover:text-[#14181F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            onClick={toggleMuted}
            title={state.muted ? 'Sound muted' : 'Sound on'}
            type="button"
          >
            {state.muted ? (
              <VolumeX className="size-4" />
            ) : (
              <Volume2 className="size-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
