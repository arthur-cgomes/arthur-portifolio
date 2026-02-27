import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import TerminalWindow from './TerminalWindow';
import MainTerminalContent from './MainTerminalContent';
import Dock, { WindowState } from './Dock';
import Markdown from 'react-markdown';
import { aboutContent, techContent, projectsContent } from '../data/content';

const Terminal: React.FC = () => {
  const [windows, setWindows] = useState<WindowState[]>([
    { id: 'main', title: 'arthur-gomes', isOpen: true, isMinimized: false, isMaximized: false, type: 'main' },
    { id: 'sobre', title: 'sobre-mim — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: aboutContent },
    { id: 'tecnologias', title: 'tecnologias — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: techContent },
    { id: 'projetos', title: 'projetos — -zsh', isOpen: false, isMinimized: false, isMaximized: false, type: 'content', content: projectsContent },
  ]);

  const [activeWindowId, setActiveWindowId] = useState<string>('main');

  // Easter Egg State
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const phrases = [
    '$ git commit -m "🙏🏻"',
    "It's not a bug, it's a feature!",
    "rm -rf node_modules && npm install"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
    }, 5000);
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
      // Find another open window to focus, or default to main if open, or null
      setActiveWindowId('main'); // fallback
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
      // If already open and focused, maybe minimize? Or just focus?
      // macOS behavior: if focused, nothing happens or minimize. Let's just focus.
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

  // Helper to get z-index. Active window should be highest.
  const getZIndex = (id: string) => {
    if (id === activeWindowId) return 30;
    return 10; // Base z-index
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-black overflow-hidden">
      {/* Background Easter Egg */}
      <AnimatePresence mode="wait">
        {areAllWindowsClosed && (
          <motion.div
            key={currentPhraseIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 0.3, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
          >
            <h1 className="font-mono text-[#33ff00] text-2xl md:text-4xl font-bold text-center px-4 select-none">
              {phrases[currentPhraseIndex]}
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {windows.map((window, index) => {
          if (!window.isOpen || window.isMinimized) return null;

          const isMain = window.type === 'main';
          
          // Calculate offsets
          const offsetX = `-${50 - (index * 2)}%`;
          const offsetY = `-${50 - (index * 2)}%`;
          
          // Positioning logic:
          // Moved entirely to inline styles to avoid Tailwind conflicts
          // Centering + Offset calculation based on index
          const positionStyle: React.CSSProperties = {
            position: 'absolute',
            top: '50%',
            left: '50%',
            zIndex: activeWindowId === window.id ? 50 : 10 + index,
            width: '100%',
            maxWidth: '650px',
            height: '420px'
          };

          return (
            <TerminalWindow
              key={window.id}
              title={window.title}
              onClose={() => handleCloseWindow(window.id)}
              onMinimize={() => handleMinimizeWindow(window.id)}
              onMaximize={() => handleMaximizeWindow(window.id)}
              isMaximized={window.isMaximized}
              isActive={activeWindowId === window.id}
              onClick={() => handleWindowClick(window.id)}
              className=""
              style={positionStyle}
              offsetX={offsetX}
              offsetY={offsetY}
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
