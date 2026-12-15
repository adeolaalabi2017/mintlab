import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { soundEngine } from './audio';

export type AgeTrack = 'kids' | 'teens';
export type NavView = 'learn' | 'flashcards' | 'qa' | 'playgrounds';
export type LeitnerBox = 1 | 2 | 3;

export interface MintLabState {
  ageTrack: AgeTrack;
  xp: number;
  streak: {
    count: number;
    lastActiveDate: string;
  };
  muted: boolean;
  completedLessons: string[];
  flashcardBoxes: Record<string, LeitnerBox>;
  answeredQuestions: Record<string, boolean>;
}

const STORAGE_KEY = 'mintlab_state_v1';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDefaultState(): MintLabState {
  return {
    ageTrack: 'kids',
    xp: 0,
    streak: {
      count: 1,
      lastActiveDate: todayIso(),
    },
    muted: false,
    completedLessons: [],
    flashcardBoxes: {},
    answeredQuestions: {},
  };
}

function loadState(): MintLabState {
  if (typeof window === 'undefined') return getDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as unknown;
    const base = getDefaultState();
    const streak = sanitizeStreak(
      (parsed as Partial<MintLabState> | null)?.streak,
      base.streak
    );
    return {
      ageTrack: sanitizeAgeTrack(
        (parsed as Partial<MintLabState> | null)?.ageTrack,
        base.ageTrack
      ),
      xp: sanitizeXp((parsed as Partial<MintLabState> | null)?.xp, base.xp),
      streak,
      muted:
        typeof (parsed as Partial<MintLabState> | null)?.muted === 'boolean'
          ? (parsed as Partial<MintLabState>).muted === true
          : base.muted,
      completedLessons: sanitizeStringArray(
        (parsed as Partial<MintLabState> | null)?.completedLessons,
        base.completedLessons
      ),
      flashcardBoxes: sanitizeLeitnerRecord(
        (parsed as Partial<MintLabState> | null)?.flashcardBoxes,
        base.flashcardBoxes
      ),
      answeredQuestions: sanitizeBooleanRecord(
        (parsed as Partial<MintLabState> | null)?.answeredQuestions,
        base.answeredQuestions
      ),
    };
  } catch {
    return getDefaultState();
  }
}

function sanitizeAgeTrack(value: unknown, fallback: AgeTrack): AgeTrack {
  return value === 'kids' || value === 'teens' ? value : fallback;
}

function sanitizeXp(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return fallback;
  }
  return Math.floor(value);
}

function sanitizeStreak(value: unknown, fallback: MintLabState['streak']) {
  const raw = value as Partial<MintLabState['streak']> | null | undefined;
  const count =
    typeof raw?.count === 'number' && Number.isFinite(raw.count) && raw.count >= 1
      ? Math.floor(raw.count)
      : fallback.count;
  const lastActiveDate =
    typeof raw?.lastActiveDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(raw.lastActiveDate) &&
    !Number.isNaN(new Date(raw.lastActiveDate).getTime())
      ? raw.lastActiveDate
      : fallback.lastActiveDate;
  let streak = { count, lastActiveDate };
  const today = todayIso();
  if (streak.lastActiveDate !== today) {
    const prev = new Date(streak.lastActiveDate);
    const curr = new Date(today);
    const diffDays = Math.round(
      (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
    );
    streak = {
      count: diffDays === 1 ? streak.count + 1 : 1,
      lastActiveDate: today,
    };
  }
  return streak;
}

function sanitizeStringArray(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter((item): item is string => typeof item === 'string');
}

function sanitizeLeitnerRecord(
  value: unknown,
  fallback: MintLabState['flashcardBoxes']
): MintLabState['flashcardBoxes'] {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return fallback;
  }
  const entries = Object.entries(value as Record<string, unknown>);
  return Object.fromEntries(
    entries.filter(([, box]) => box === 1 || box === 2 || box === 3)
  ) as MintLabState['flashcardBoxes'];
}

function sanitizeBooleanRecord(
  value: unknown,
  fallback: MintLabState['answeredQuestions']
): MintLabState['answeredQuestions'] {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return fallback;
  }
  const entries = Object.entries(value as Record<string, unknown>);
  return Object.fromEntries(
    entries.filter(([, solved]) => typeof solved === 'boolean')
  ) as MintLabState['answeredQuestions'];
}

interface MintLabContextValue {
  state: MintLabState;
  activeView: NavView;
  setActiveView: (view: NavView) => void;
  setAgeTrack: (track: AgeTrack) => void;
  toggleMuted: () => void;
  addXp: (amount: number) => void;
  completeLesson: (lessonId: string) => boolean;
  updateFlashcardBox: (cardId: string, gotIt: boolean) => LeitnerBox;
  recordQuestionAnswer: (questionId: string, correct: boolean) => boolean;
  resetProgress: () => void;
}

const MintLabContext = createContext<MintLabContextValue | null>(null);

export function MintLabProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MintLabState>(loadState);
  const [activeView, setActiveView] = useState<NavView>('learn');

  useEffect(() => {
    soundEngine.setMuted(state.muted);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setAgeTrack = useCallback((ageTrack: AgeTrack) => {
    soundEngine.playTick();
    setState((prev) => ({ ...prev, ageTrack }));
  }, []);

  const toggleMuted = useCallback(() => {
    setState((prev) => {
      const nextMuted = !prev.muted;
      soundEngine.setMuted(nextMuted);
      if (!nextMuted) soundEngine.playTick();
      return { ...prev, muted: nextMuted };
    });
  }, []);

  const addXp = useCallback((amount: number) => {
    if (amount <= 0) return;
    setState((prev) => ({ ...prev, xp: prev.xp + amount }));
  }, []);

  const completeLesson = useCallback((lessonId: string): boolean => {
    let newlyCompleted = false;
    setState((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      newlyCompleted = true;
      return {
        ...prev,
        xp: prev.xp + 25,
        completedLessons: [...prev.completedLessons, lessonId],
      };
    });
    return newlyCompleted;
  }, []);

  const updateFlashcardBox = useCallback(
    (cardId: string, gotIt: boolean): LeitnerBox => {
      let nextBox: LeitnerBox = 1;
      setState((prev) => {
        const current = prev.flashcardBoxes[cardId] ?? 1;
        nextBox = gotIt ? (Math.min(3, current + 1) as LeitnerBox) : 1;
        const reachedMastery = gotIt && current < 3 && nextBox === 3;
        return {
          ...prev,
          xp: prev.xp + (reachedMastery ? 15 : gotIt ? 5 : 0),
          flashcardBoxes: {
            ...prev.flashcardBoxes,
            [cardId]: nextBox,
          },
        };
      });
      return nextBox;
    },
    []
  );

  const recordQuestionAnswer = useCallback(
    (questionId: string, correct: boolean): boolean => {
      let firstCorrect = false;
      setState((prev) => {
        const alreadySolved = prev.answeredQuestions[questionId] === true;
        if (correct && !alreadySolved) {
          firstCorrect = true;
        }
        return {
          ...prev,
          xp: prev.xp + (firstCorrect ? 20 : 0),
          answeredQuestions: {
            ...prev.answeredQuestions,
            [questionId]: alreadySolved || correct,
          },
        };
      });
      return firstCorrect;
    },
    []
  );

  const resetProgress = useCallback(() => {
    const fresh = getDefaultState();
    setState(fresh);
  }, []);

  const value = useMemo<MintLabContextValue>(
    () => ({
      state,
      activeView,
      setActiveView,
      setAgeTrack,
      toggleMuted,
      addXp,
      completeLesson,
      updateFlashcardBox,
      recordQuestionAnswer,
      resetProgress,
    }),
    [
      state,
      activeView,
      setAgeTrack,
      toggleMuted,
      addXp,
      completeLesson,
      updateFlashcardBox,
      recordQuestionAnswer,
      resetProgress,
    ]
  );

  return (
    <MintLabContext.Provider value={value}>{children}</MintLabContext.Provider>
  );
}

export function useMintLab(): MintLabContextValue {
  const ctx = useContext(MintLabContext);
  if (!ctx) {
    throw new Error('useMintLab must be used inside MintLabProvider');
  }
  return ctx;
}
