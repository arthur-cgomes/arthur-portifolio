import React, { ReactNode, useEffect, useRef } from 'react';
import { motion, useMotionValue, useDragControls, animate } from 'motion/react';

export const WIN_W = 650;
export const WIN_H = 420;

interface TerminalWindowProps {
  children: ReactNode;
  title: string;
  initialX: number;
  initialY: number;
  zIndex: number;
  onClose?: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  isMaximized?: boolean;
  isActive?: boolean;
  onClick?: () => void;
}

const TerminalWindow: React.FC<TerminalWindowProps> = ({
  children,
  title,
  initialX,
  initialY,
  zIndex,
  onClose,
  onMinimize,
  onMaximize,
  isMaximized = false,
  isActive = true,
  onClick,
}) => {
  const dragControls = useDragControls();
  const x = useMotionValue(initialX);
  const y = useMotionValue(initialY);
  const didMaximize = useRef(false);

  useEffect(() => {
    if (isMaximized) {
      didMaximize.current = true;
      animate(x, 0, { duration: 0.3, ease: 'easeInOut' });
      animate(y, 0, { duration: 0.3, ease: 'easeInOut' });
    } else if (didMaximize.current) {
      animate(x, initialX, { duration: 0.3, ease: 'easeInOut' });
      animate(y, initialY, { duration: 0.3, ease: 'easeInOut' });
    }
  }, [isMaximized]);

  return (
    <motion.div
      drag={!isMaximized}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragElastic={0}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1, borderRadius: isMaximized ? 0 : '0.75rem' }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`bg-[#1e1e1e] shadow-2xl overflow-hidden flex flex-col font-mono text-[#33ff00] border border-white/10 ${
        isMaximized ? 'fixed inset-0' : 'absolute rounded-xl'
      }`}
      style={
        isMaximized
          ? { x, y, zIndex }
          : { x, y, zIndex, width: WIN_W, height: WIN_H }
      }
      onClick={onClick}
    >
      {/* Title Bar */}
      <div
        className={`h-8 bg-[#2d2d2d] flex items-center px-4 relative border-b border-black/20 shrink-0 select-none ${
          !isMaximized ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
        onPointerDown={(e) => {
          if (!isMaximized) dragControls.start(e);
        }}
        onDoubleClick={onMaximize}
      >
        <div className="flex gap-2 absolute left-4 group">
          <div
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onClose?.(); }}
            className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] cursor-pointer hover:bg-[#ff5f56]/80 active:bg-[#bf4c45] flex items-center justify-center"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[#7a1a12] leading-none" style={{ fontSize: '8px', fontWeight: 900 }}>✕</span>
          </div>
          <div
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onMinimize?.(); }}
            className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] cursor-pointer hover:bg-[#ffbd2e]/80 active:bg-[#d19a20] flex items-center justify-center"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[#7a5800] leading-none" style={{ fontSize: '8px', fontWeight: 900 }}>−</span>
          </div>
          <div
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => { e.stopPropagation(); onMaximize?.(); }}
            className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] cursor-pointer hover:bg-[#27c93f]/80 active:bg-[#208b22] flex items-center justify-center"
          >
            <span className="opacity-0 group-hover:opacity-100 text-[#0a4d17] leading-none" style={{ fontSize: '8px', fontWeight: 900 }}>+</span>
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
