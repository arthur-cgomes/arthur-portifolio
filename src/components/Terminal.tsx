import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Laptop } from 'lucide-react';
import TerminalWindow, { WIN_W, WIN_H } from './TerminalWindow';
import MainTerminalContent from './MainTerminalContent';
import Dock, { WindowState } from './Dock';
import Markdown from 'react-markdown';
import { aboutContent, techContent, projectsContent, contactContent, experienceContent, certificationsContent } from '../data/content';

const STAGGER = 30;

const EASTER_EGG_PHRASES = [
  '$ git commit -m "🙏🏻"',
  "It's not a bug, it's a feature!",
  'rm -rf node_modules && npm install',
  '$ sudo make me a sandwich',
  'Works on my machine ¯\\_(ツ)_/¯',
  '99 little bugs in the code...',
  'Have you tried turning it off and on again?',
  'Stack Overflow: a hidden dependency',
  '// TODO: fix this later (3 years ago)',
  'Deploy on Friday 😈',
  "Estimated: 2h | Actual: 2 weeks",
  "console.log('chegou aqui?')",
  'undefined is not a function',
  "Why is it working? I didn't change anything.",
  'CSS: 2 bugs fixed, 5 new ones created',
  'git blame → git shame',
  '$ git stash && git stash drop && git cry',
  'It works in dev. Ship it.',
  "Senior dev: it's a skill issue",
  '{ } !== []',
];

interface TerminalProps {
  onBack: () => void;
}

const Terminal: React.FC<TerminalProps> = ({ onBack }) => {
  const [windows, setWindows] = useState<WindowState[]>([
    { id: 'main', title: 'arthur-gomes', isOpen: true, isMinimized: false, isMaximized: false, type: 'main' },
    { id: 'sobre', title: 'sobre-mim — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: aboutContent },
    { id: 'tecnologias', title: 'tecnologias — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: techContent },
    { id: 'projetos', title: 'projetos — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: projectsContent },
    { id: 'contato', title: 'contato — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: contactContent },
    { id: 'experiencia', title: 'experiencia — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: experienceContent },
    { id: 'cursos', title: 'cursos — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: certificationsContent },
  ]);

  const [activeWindowId, setActiveWindowId] = useState<string>('main');

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % EASTER_EGG_PHRASES.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const areAllWindowsClosed = windows.every(w => !w.isOpen || w.isMinimized);

  const handleOpenWindow = (id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isOpen: true, isMinimized: false } : w
    ));
    setActiveWindowId(id);
  };

  const handleCloseWindow = (id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isOpen: false, isMaximized: false } : w
    ));
    if (activeWindowId === id) {
      setActiveWindowId('main');
    }
  };

  const handleMinimizeWindow = (id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMinimized: true } : w
    ));
  };

  const handleMaximizeWindow = (id: string) => {
    setWindows(prev => prev.map(w =>
      w.id === id ? { ...w, isMaximized: !w.isMaximized } : w
    ));
    setActiveWindowId(id);
  };

  const handleDockItemClick = (id: string) => {
    const window = windows.find(w => w.id === id);
    if (!window) return;

    if (!window.isOpen) {
      handleOpenWindow(id);
    } else if (window.isMinimized) {
      setWindows(prev => prev.map(w =>
        w.id === id ? { ...w, isMinimized: false } : w
      ));
      setActiveWindowId(id);
    } else {
      if (activeWindowId === id) {
        handleMinimizeWindow(id);
      } else {
        setActiveWindowId(id);
      }
    }
  };

  const handleWindowClick = (id: string) => {
    setActiveWindowId(id);
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-black overflow-hidden">
      <motion.button
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Abrir versão Website"
        className="fixed top-3 right-4 z-[200] flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono text-xs text-white/30 hover:text-white/80 hover:bg-white/10 transition-colors cursor-pointer select-none"
      >
        <span>Visualizar Website</span>
        <Laptop size={14} />
      </motion.button>

      <AnimatePresence mode="wait">
        {areAllWindowsClosed && (
          <motion.div
            key={currentPhraseIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.3, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
          >
            <h1 className="font-mono text-[#33ff00] text-2xl md:text-4xl font-bold text-center px-4 select-none">
              {EASTER_EGG_PHRASES[currentPhraseIndex]}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {windows.map((window, index) => {
          if (!window.isOpen || window.isMinimized) return null;

          const isMain = window.type === 'main';
          const initialX = Math.max(10, (globalThis.innerWidth - WIN_W) / 2 + index * STAGGER);
          const initialY = Math.max(10, (globalThis.innerHeight - WIN_H) / 2 - 30 + index * STAGGER);

          return (
            <TerminalWindow
              key={window.id}
              title={window.title}
              initialX={initialX}
              initialY={initialY}
              zIndex={activeWindowId === window.id ? 50 : 10 + index}
              onClose={() => handleCloseWindow(window.id)}
              onMinimize={() => handleMinimizeWindow(window.id)}
              onMaximize={() => handleMaximizeWindow(window.id)}
              isMaximized={window.isMaximized}
              isActive={activeWindowId === window.id}
              onClick={() => handleWindowClick(window.id)}
            >
              {isMain ? (
                <MainTerminalContent
                  onNavigate={handleOpenWindow}
                  isActive={activeWindowId === window.id}
                />
              ) : (
                <div className="markdown-body text-[#33ff00] h-full outline-none">
                  <Markdown
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-xl font-bold mb-4 text-white/90 border-b border-white/20 pb-2" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-lg font-bold mt-6 mb-2 text-white/80" {...props} />,
                      p: ({node, ...props}) => <p className="mb-4 leading-relaxed opacity-90" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-disc list-inside mb-4 ml-4" {...props} />,
                      li: ({node, ...props}) => <li className="mb-1" {...props} />,
                      strong: ({node, ...props}) => <strong className="text-white font-bold" {...props} />,
                      hr: ({node, ...props}) => <hr className="border-white/20 my-6" {...props} />,
                    }}
                  >
                    {window.content || ''}
                  </Markdown>
                  <div className="mt-8 mb-4">
                    <button
                      onClick={() => handleCloseWindow(window.id)}
                      className="group flex items-center gap-2 text-[#33ff00] hover:bg-[#33ff00] hover:text-black px-3 py-1 rounded transition-colors outline-none focus:bg-[#33ff00] focus:text-black cursor-pointer"
                    >
                      <span>[</span>
                      <span className="font-bold">Voltar para o menu</span>
                      <span>]</span>
                    </button>
                  </div>
                </div>
              )}
            </TerminalWindow>
          );
        })}
      </AnimatePresence>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[100]">
        <Dock windows={windows} onDockItemClick={handleDockItemClick} />
      </div>
    </div>
  );
};

export default Terminal;
