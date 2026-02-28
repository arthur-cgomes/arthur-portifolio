import { motion } from 'motion/react';

type Mode = 'terminal' | 'website';

interface SelectionScreenProps {
  onSelect: (mode: Mode) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, duration: 0.4 },
  },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.3 } },
};

const panelVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const SelectionScreen: React.FC<SelectionScreenProps> = ({ onSelect }) => {
  return (
    <motion.div
      className="fixed inset-0 flex"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <motion.button
        className="relative flex-1 flex flex-col items-center justify-center cursor-pointer outline-none border-none p-0"
        style={{ background: '#0a0a0a' }}
        variants={panelVariants}
        whileHover="hover"
        onClick={() => onSelect('terminal')}
        aria-label="Acessar via Terminal"
      >
        <motion.div
          className="flex flex-col items-center gap-6 select-none"
          variants={{ hover: { scale: 1.03 } }}
          transition={{ duration: 0.2 }}
        >
          <pre className="text-[#33ff00] text-xs leading-tight opacity-60 hidden sm:block">{`  █████╗  ██████╗
 ██╔══██╗██╔════╝
 ███████║██║  ███╗
 ██╔══██║██║   ██║
 ██║  ██║╚██████╔╝
 ╚═╝  ╚═╝ ╚═════╝`}</pre>

          <div className="font-mono text-xs text-white/40 space-y-1 text-left">
            <p><span className="text-white/30">arthur@portfolio</span> <span className="text-[#33ff00]">~</span> <span className="text-[#33ff00]">$</span> <span className="text-white/60">help</span></p>
            <p className="text-[#33ff00]/50">about · projects · skills</p>
            <p className="text-[#33ff00]/50">experience · contact</p>
            <p><span className="text-white/30">arthur@portfolio</span> <span className="text-[#33ff00]">~</span> <span className="text-[#33ff00]">$</span> <span className="animate-pulse">_</span></p>
          </div>

          <div className="text-center">
            <p className="font-mono text-[#33ff00] text-2xl font-bold tracking-wide">Terminal</p>
            <p className="font-mono text-white/30 text-sm mt-1">Interface de linha de comando</p>
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-0 pointer-events-none"
          variants={{ hover: { backgroundColor: 'rgba(51,255,0,0.04)' } }}
          initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
          transition={{ duration: 0.2 }}
        />
      </motion.button>

      <div className="w-px bg-white/10 shrink-0" />

      <motion.button
        className="relative flex-1 flex flex-col items-center justify-center cursor-pointer outline-none border-none p-0"
        style={{ background: '#f8f8f8' }}
        variants={panelVariants}
        whileHover="hover"
        onClick={() => onSelect('website')}
        aria-label="Acessar via Website"
      >
        <motion.div
          className="flex flex-col items-center gap-6 select-none"
          variants={{ hover: { scale: 1.03 } }}
          transition={{ duration: 0.2 }}
        >
          <div className="space-y-3 text-left w-52">
            <div>
              <div className="h-2 w-32 bg-gray-800 rounded-full" />
              <div className="h-1.5 w-24 bg-gray-400 rounded-full mt-1.5" />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {['Node.js', 'TypeScript', 'GCP', 'NestJS', 'Docker'].map((t) => (
                <span key={t} className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-800 text-white">
                  {t}
                </span>
              ))}
            </div>
            <div className="space-y-1.5">
              <div className="h-12 w-full bg-white rounded-lg border border-gray-200 flex items-center px-3 gap-2">
                <div className="w-2 h-2 rounded-full bg-[#33ff00]" />
                <div className="space-y-1 flex-1">
                  <div className="h-1.5 w-20 bg-gray-300 rounded" />
                  <div className="h-1 w-28 bg-gray-200 rounded" />
                </div>
              </div>
              <div className="h-12 w-full bg-white rounded-lg border border-gray-200 flex items-center px-3 gap-2">
                <div className="w-2 h-2 rounded-full bg-gray-400" />
                <div className="space-y-1 flex-1">
                  <div className="h-1.5 w-24 bg-gray-300 rounded" />
                  <div className="h-1 w-20 bg-gray-200 rounded" />
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <p className="font-sans text-gray-900 text-2xl font-bold tracking-tight">Website</p>
            <p className="font-sans text-gray-400 text-sm mt-1">Portfólio tradicional</p>
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-0 pointer-events-none"
          variants={{ hover: { backgroundColor: 'rgba(0,0,0,0.03)' } }}
          initial={{ backgroundColor: 'rgba(0,0,0,0)' }}
          transition={{ duration: 0.2 }}
        />
      </motion.button>
    </motion.div>
  );
};

export default SelectionScreen;
