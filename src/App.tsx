import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Terminal from './components/Terminal';
import SelectionScreen from './components/SelectionScreen';
import WebsiteView from './components/WebsiteView';

type Mode = 'selection' | 'terminal' | 'website';

const STORAGE_KEY = 'portfolio_mode';

function getInitialMode(): Mode {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'terminal' || saved === 'website' || saved === 'selection') return saved;
  return 'selection';
}

export default function App() {
  const [mode, setMode] = useState<Mode>(getInitialMode);

  const changeMode = (next: Mode) => {
    localStorage.setItem(STORAGE_KEY, next);
    setMode(next);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        {mode === 'selection' && (
          <SelectionScreen key="selection" onSelect={changeMode} />
        )}
        {mode === 'terminal' && (
          <Terminal key="terminal" onBack={() => changeMode('website')} />
        )}
        {mode === 'website' && (
          <WebsiteView key="website" onBack={() => changeMode('terminal')} />
        )}
      </AnimatePresence>
    </div>
  );
}
