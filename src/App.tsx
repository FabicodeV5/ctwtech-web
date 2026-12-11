import { LocaleProvider } from './i18n/LocaleContext';
import { Navbar } from './components/Navbar';
import { HeroScrollStage } from './components/HeroScrollStage';

export function App() {
  return (
    <LocaleProvider>
      <div className="min-h-screen bg-white text-[#0F172A]">
        <Navbar />
        <main>
          <HeroScrollStage />
        </main>
      </div>
    </LocaleProvider>
  );
}

export default App;
