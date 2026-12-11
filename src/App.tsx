import { LocaleProvider } from './i18n/LocaleContext';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { HeroScrollStage } from './components/HeroScrollStage';
import { SolutionsShowcase } from './components/SolutionsShowcase';

export function App() {
  return (
    <LocaleProvider>
      <div className="relative min-h-screen bg-white text-[#0F172A]">
        <CursorGlow />
        <Navbar />
        <main>
          <HeroScrollStage />
          <SolutionsShowcase />
        </main>
      </div>
    </LocaleProvider>
  );
}

export default App;
