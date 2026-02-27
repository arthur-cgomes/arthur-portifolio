import React, { ReactNode } from 'react';
import { motion } from 'motion/react';

interface TerminalWindowProps {
  children: ReactNode;
  title: string;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  isMaximized?: boolean;
  isActive?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  offsetX?: string | number;
  offsetY?: string | number;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({ 
  children, 
  title, 
  onClose, 
  onMinimize,
  onMaximize,
  isMaximized = false,
  isActive = true,
  onClick,
  className = "",
  style = {},
  offsetX,
  offsetY
}) => {
  return (
    <motion.div 
      initial={{ 
        opacity: 0, 
        scale: 0.95,
        x: offsetX || "-50%", 
        y: offsetY || "-50%" 
      }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        x: isMaximized ? 0 : (offsetX || "-50%"),
        y: isMaximized ? 0 : (offsetY || "-50%"),
        width: isMaximized ? "100vw" : undefined,
        height: isMaximized ? "100vh" : undefined,
        top: isMaximized ? 0 : undefined,
        left: isMaximized ? 0 : undefined,
        borderRadius: isMaximized ? 0 : "0.75rem", // rounded-xl is 0.75rem
      }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className={`bg-[#1e1e1e] shadow-2xl overflow-hidden flex flex-col font-mono text-[#33ff00] border border-white/10 ${
        isMaximized ? 'fixed inset-0 z-50' : `rounded-xl ${className}`
      }`}
      style={!isMaximized ? style : {}}
      onClick={onClick}
    >
      {/* Title Bar */}
      <div className="h-8 bg-[#2d2d2d] flex items-center px-4 relative border-b border-black/20 shrink-0" onDoubleClick={onMaximize}>
        <div className="flex gap-2 absolute left-4 group">
          <div 
            onClick={(e) => { e.stopPropagation(); onClose?.(); }}
            className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] cursor-pointer hover:bg-[#ff5f56]/80 active:bg-[#bf4c45] flex items-center justify-center"
          >
          </div>
          <div 
            onClick={(e) => { e.stopPropagation(); onMinimize?.(); }}
            className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] cursor-pointer hover:bg-[#ffbd2e]/80 active:bg-[#d19a20] flex items-center justify-center"
          >
          </div>
          <div 
            onClick={(e) => { e.stopPropagation(); onMaximize?.(); }}
            className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] cursor-pointer hover:bg-[#27c93f]/80 active:bg-[#208b22] flex items-center justify-center"
          >
          </div>
        </div>
        <div className="w-full text-center text-gray-400 text-xs font-medium font-sans select-none">
          {title}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 overflow-y-auto text-sm md:text-base leading-relaxed selection:bg-green-500/30 font-bold relative scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/20 hover:scrollbar-thumb-white/30">
        {children}
      </div>
    </motion.div>
  );
};

export default TerminalWindow;
