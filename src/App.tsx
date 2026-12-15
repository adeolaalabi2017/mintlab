import { Header } from '@/components/Header';
import { MintLabProvider, useMintLab } from '@/lib/state';
import { FlashcardsView } from '@/views/FlashcardsView';
import { LearnView } from '@/views/LearnView';
import { PlaygroundsView } from '@/views/PlaygroundsView';
import { QAView } from '@/views/QAView';

function MintLabShell() {
  const { activeView } = useMintLab();

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#14181F]">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {activeView === 'learn' && <LearnView />}
        {activeView === 'flashcards' && <FlashcardsView />}
        {activeView === 'qa' && <QAView />}
        {activeView === 'playgrounds' && <PlaygroundsView />}
      </main>
      <footer className="border-t border-[#E5E0D8] py-6 text-center text-xs text-[#525866]">
        MintLab — Interactive Personal Finance &amp; Investing Studio for Kids
        and Teens
      </footer>
    </div>
  );
}

export function App() {
  return (
    <MintLabProvider>
      <MintLabShell />
    </MintLabProvider>
  );
}

export default App;
