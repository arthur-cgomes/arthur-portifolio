import React, { useState, useEffect } from 'react';

interface MainTerminalContentProps {
  onNavigate: (windowId: string) => void;
  isActive: boolean;
}

const MainTerminalContent: React.FC<MainTerminalContentProps> = ({ onNavigate, isActive }) => {
  const [lastLogin, setLastLogin] = useState('');
  const [typedText, setTypedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [inputAllowed, setInputAllowed] = useState(false);
  const [actionConfirmed, setActionConfirmed] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');
  
  // Menu State
  const [showMenu, setShowMenu] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const fullText = "visitante: Olá, eu sou o Arthur Gomes, gostaria de me conhecer melhor? S/n";
  const typingSpeed = 50; // ms per char
  
  const menuOptions = ["Sobre Mim", "Tecnologias", "Projetos"];

  useEffect(() => {
    // Set Last Login
    const now = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const dayNum = now.getDate();
    
    // Format time as HH:MM:SS
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const time = `${hours}:${minutes}:${seconds}`;
    
    setLastLogin(`Last login: ${dayName} ${monthName} ${dayNum} ${time} on Visitante`);

    // Start Typing Effect after a small delay
    let currentIndex = 0;
    let timeoutId: NodeJS.Timeout;

    const startTyping = setTimeout(() => {
      const typeChar = () => {
        if (currentIndex < fullText.length) {
          setTypedText(fullText.slice(0, currentIndex + 1));
          currentIndex++;
          timeoutId = setTimeout(typeChar, typingSpeed);
        } else {
          setIsTyping(false);
          setInputAllowed(true);
        }
      };
      typeChar();
    }, 1000);

    return () => {
      clearTimeout(startTyping);
      clearTimeout(timeoutId);
    };
  }, []);

  const handleOptionSelect = (option: string) => {
    console.log(`Sessão escolhida: ${option}`);
    if (option === "Sobre Mim") {
      onNavigate('sobre');
    } else if (option === "Tecnologias") {
      onNavigate('tecnologias');
    } else if (option === "Projetos") {
      onNavigate('projetos');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only handle keys if this window is active/focused (conceptually)
      // In a real OS, focus is handled by the window manager. 
      // Here we rely on the parent passing `isActive`.
      if (!isActive) return;

      // Menu Navigation
      if (showMenu) {
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex(prev => (prev - 1 + menuOptions.length) % menuOptions.length);
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex(prev => (prev + 1) % menuOptions.length);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          handleOptionSelect(menuOptions[selectedIndex]);
        }
        return;
      }

      // Prompt Interaction
      if (!inputAllowed || actionConfirmed) return;

      if (e.key === 'Enter' || e.key.toLowerCase() === 's') {
        console.log("Ação confirmada");
        setResponseMessage("Ação confirmada...");
        setActionConfirmed(true);
        
        // Show menu after delay
        setTimeout(() => {
          setShowMenu(true);
        }, 800);
        
      } else if (e.key.toLowerCase() === 'n' || e.key === 'Escape') {
        console.log("Ação cancelada");
        setResponseMessage("Tudo bem, nos vemos na próxima!");
        setActionConfirmed(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputAllowed, actionConfirmed, showMenu, selectedIndex, isActive]);

  return (
    <>
      <div className="text-gray-400">
        {lastLogin}
      </div>
      
      <div className="h-6"></div>
      
      <div className="whitespace-pre-wrap break-words">
        {typedText}
        {!actionConfirmed && (
          <span className="animate-pulse inline-block w-2.5 h-5 bg-[#33ff00] align-middle ml-1"></span>
        )}
      </div>

      {actionConfirmed && (
        <div className={`mt-2 text-[#33ff00] opacity-80 ${responseMessage === "Ação confirmada..." ? "animate-blink-text" : ""}`}>
          {responseMessage}
        </div>
      )}

      {showMenu && (
        <div className="mt-4 flex flex-col gap-1">
          {menuOptions.map((option, index) => (
            <div 
              key={option}
              className={`cursor-pointer px-2 py-1 transition-colors duration-100 ${
                index === selectedIndex 
                  ? 'bg-[#33ff00] text-black font-bold' 
                  : 'text-[#33ff00] hover:bg-[#33ff00]/10'
              }`}
              onMouseEnter={() => setSelectedIndex(index)}
              onClick={() => handleOptionSelect(option)}
            >
              <span className="mr-2">{index === selectedIndex ? '>' : ' '}</span>
              {option}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default MainTerminalContent;
