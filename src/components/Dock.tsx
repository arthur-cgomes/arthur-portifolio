import React from 'react';
import { motion } from 'motion/react';
import { Terminal, User, Code, Folder, Mail, Briefcase } from 'lucide-react';

export interface WindowState {
  id: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  type: 'main' | 'content';
  content?: string;
}

interface DockProps {
  windows: WindowState[];
  onDockItemClick: (id: string) => void;
}

const Dock: React.FC<DockProps> = ({ windows, onDockItemClick }) => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'main': return <Terminal size={24} />;
      case 'sobre': return <User size={24} />;
      case 'tecnologias': return <Code size={24} />;
      case 'projetos': return <Folder size={24} />;
      case 'contato': return <Mail size={24} />;
      case 'experiencia': return <Briefcase size={24} />;
      default: return <Terminal size={24} />;
    }
  };

  return (
    <div className="">
      <div className="flex items-end gap-3 px-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-2xl">
        {windows.map((window) => (
          <motion.button
            key={window.id}
            onClick={() => onDockItemClick(window.id)}
            whileHover={{ scale: 1.2, y: -10 }}
            whileTap={{ scale: 0.9 }}
            className={`relative p-3 rounded-xl transition-all duration-300 group ${
              window.isOpen && !window.isMinimized 
                ? 'bg-white/20 shadow-lg' 
                : 'bg-transparent hover:bg-white/10'
            }`}
          >
            <div className={`text-white ${window.isOpen ? 'opacity-100' : 'opacity-50'}`}>
              {getIcon(window.id)}
            </div>
            
            {/* Indicator dot for open apps */}
            {window.isOpen && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full"></div>
            )}

            {/* Tooltip */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
              {window.title.split(' —')[0]}
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Dock;
