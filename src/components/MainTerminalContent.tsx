import React, { useState, useEffect, useRef, useCallback, ReactNode } from 'react';

interface MainTerminalContentProps {
  onNavigate: (windowId: string) => void;
  isActive: boolean;
}

type HistoryEntry = {
  command: string;
  output: ReactNode;
};

const COMMANDS = [
  'help', 'ls', 'whoami', 'about', 'projects', 'contact',
  'skills', 'tech', 'experience', 'exp', 'courses', 'neofetch', 'clear',
  'open github', 'open linkedin', 'open email',
];

import { LINKS } from '../data/links';

const startTime = Date.now();

function getUptime(): string {
  const secs = Math.floor((Date.now() - startTime) / 1000);
  if (secs < 60) return `${secs}s`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ${secs % 60}s`;
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

const Neofetch: React.FC = () => (
  <div className="flex gap-4 items-start">
    <pre className="text-[#33ff00] leading-tight text-xs shrink-0 select-none">{`  █████╗  ██████╗
 ██╔══██╗██╔════╝
 ███████║██║  ███╗
 ██╔══██║██║   ██║
 ██║  ██║╚██████╔╝
 ╚═╝  ╚═╝ ╚═════╝`}</pre>
    <div className="text-sm leading-6 min-w-0">
      <p>
        <span className="text-white font-bold">arthur</span>
        <span className="text-white/40">@</span>
        <span className="text-white font-bold">portfolio</span>
      </p>
      <p className="text-white/30">{'─'.repeat(22)}</p>
      <p><span className="text-[#33ff00]">OS</span><span className="text-white/40">: </span>Web Browser</p>
      <p><span className="text-[#33ff00]">Shell</span><span className="text-white/40">: </span>zsh (simulado)</p>
      <p><span className="text-[#33ff00]">Role</span><span className="text-white/40">: </span>Back-End Developer</p>
      <p><span className="text-[#33ff00]">Languages</span><span className="text-white/40">: </span>TypeScript, Node.js, Python</p>
      <p><span className="text-[#33ff00]">Frameworks</span><span className="text-white/40">: </span>NestJS, Express, Fastify, React</p>
      <p><span className="text-[#33ff00]">Cloud</span><span className="text-white/40">: </span>GCP, AWS, K8s, Cloud Tasks, Pub/Sub</p>
      <p><span className="text-[#33ff00]">Databases</span><span className="text-white/40">: </span>PostgreSQL, MySQL, MongoDB, Redis, Supabase</p>
      <p><span className="text-[#33ff00]">ORMs</span><span className="text-white/40">: </span>TypeORM, Prisma, Drizzle</p>
      <p><span className="text-[#33ff00]">Extras</span><span className="text-white/40">: </span>Kafka, RBAC, Clean Arch, AI Agents</p>
      <p><span className="text-[#33ff00]">Projects</span><span className="text-white/40">: </span>3+ (Cloud Notif. Gateway, Event Snap, Scheduling API)</p>
      <p><span className="text-[#33ff00]">Uptime</span><span className="text-white/40">: </span>{getUptime()}</p>
      <div className="flex gap-1 mt-2">
        {[
          'bg-[#ff5f56]', 'bg-[#ffbd2e]', 'bg-[#27c93f]', 'bg-[#33ff00]',
          'bg-white', 'bg-gray-500', 'bg-gray-700', 'bg-black border border-white/20',
        ].map((c, i) => (
          <span key={i} className={`inline-block w-4 h-4 rounded-sm ${c}`} />
        ))}
      </div>
    </div>
  </div>
);

const HelpOutput: React.FC = () => (
  <div className="text-sm leading-6">
    <p className="text-white/60 mb-1">Comandos disponíveis:</p>
    {([
      ['help', 'exibe esta ajuda'],
      ['ls', 'lista as seções disponíveis'],
      ['about / whoami', 'abre Sobre Mim'],
      ['projects', 'abre Projetos'],
      ['skills / tech', 'abre Tecnologias'],
      ['experience / exp', 'abre Experiência'],
      ['courses', 'abre Cursos & Certificações'],
      ['contact', 'abre Contato'],
      ['neofetch', 'exibe informações do sistema'],
      ['open github', 'abre o GitHub em nova aba'],
      ['open linkedin', 'abre o LinkedIn em nova aba'],
      ['open email', 'abre o cliente de e-mail'],
      ['clear', 'limpa o terminal'],
    ] as [string, string][]).map(([cmd, desc]) => (
      <p key={cmd}>
        <span className="text-[#33ff00] inline-block w-36">{cmd}</span>
        <span className="text-white/50">— {desc}</span>
      </p>
    ))}
  </div>
);

const LsOutput: React.FC = () => (
  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
    {['sobre/', 'projetos/', 'tecnologias/', 'experiencia/', 'cursos/', 'contato/'].map((name) => (
      <span key={name} className="text-[#33ff00]">{name}</span>
    ))}
  </div>
);

const MainTerminalContent: React.FC<MainTerminalContentProps> = ({ onNavigate, isActive }) => {
  const [history, setHistory] = useState<HistoryEntry[]>([
    { command: '', output: <Neofetch /> },
    {
      command: '',
      output: (
        <p className="text-white/50 text-sm mt-2">
          Digite <span className="text-[#33ff00]">help</span> para ver os comandos disponíveis.
        </p>
      ),
    },
  ]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIdx, setCmdHistoryIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    if (isActive) inputRef.current?.focus();
  }, [isActive]);

  const addEntry = useCallback((command: string, output: ReactNode) => {
    setHistory(prev => [...prev, { command, output }]);
  }, []);

  const processCommand = useCallback((raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory(prev => [raw.trim(), ...prev]);
    setCmdHistoryIdx(-1);

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    if (cmd === 'neofetch') {
      addEntry(raw, <Neofetch />);
      return;
    }

    if (cmd === 'help') {
      addEntry(raw, <HelpOutput />);
      return;
    }

    if (cmd === 'ls') {
      addEntry(raw, <LsOutput />);
      return;
    }

    if (cmd === 'about' || cmd === 'whoami') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">sobre-mim</span>...</p>);
      setTimeout(() => onNavigate('sobre'), 300);
      return;
    }

    if (cmd === 'projects') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">projetos</span>...</p>);
      setTimeout(() => onNavigate('projetos'), 300);
      return;
    }

    if (cmd === 'skills' || cmd === 'tech') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">tecnologias</span>...</p>);
      setTimeout(() => onNavigate('tecnologias'), 300);
      return;
    }

    if (cmd === 'experience' || cmd === 'exp') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">experiência</span>...</p>);
      setTimeout(() => onNavigate('experiencia'), 300);
      return;
    }

    if (cmd === 'courses') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">cursos</span>...</p>);
      setTimeout(() => onNavigate('cursos'), 300);
      return;
    }

    if (cmd === 'contact') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">contato</span>...</p>);
      setTimeout(() => onNavigate('contato'), 300);
      return;
    }

    if (cmd === 'open github') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">GitHub</span> em nova aba...</p>);
      window.open(LINKS.github, '_blank', 'noopener noreferrer');
      return;
    }

    if (cmd === 'open linkedin') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">LinkedIn</span> em nova aba...</p>);
      window.open(LINKS.linkedin, '_blank', 'noopener noreferrer');
      return;
    }

    if (cmd === 'open email') {
      addEntry(raw, <p className="text-white/70 text-sm">Abrindo <span className="text-[#33ff00]">e-mail</span>...</p>);
      window.open(LINKS.email);
      return;
    }

    addEntry(raw, (
      <p className="text-red-400/80 text-sm">
        zsh: command not found:{' '}
        <span className="text-white/70">{raw.trim()}</span>
        <br />
        <span className="text-white/40">Digite </span>
        <span className="text-[#33ff00]">help</span>
        <span className="text-white/40"> para ver os comandos disponíveis.</span>
      </p>
    ));
  }, [addEntry, onNavigate]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.toLowerCase();
      if (!partial) return;
      const match = COMMANDS.find(c => c.startsWith(partial) && c !== partial);
      if (match) setInput(match);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(cmdHistoryIdx + 1, cmdHistory.length - 1);
      setCmdHistoryIdx(nextIdx);
      if (cmdHistory[nextIdx] !== undefined) setInput(cmdHistory[nextIdx]);
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = Math.max(cmdHistoryIdx - 1, -1);
      setCmdHistoryIdx(nextIdx);
      setInput(nextIdx === -1 ? '' : (cmdHistory[nextIdx] ?? ''));
      return;
    }

    if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      setHistory([]);
    }
  };

  return (
    <div
      className="flex flex-col h-full"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 overflow-y-auto space-y-3 pb-2">
        {history.map((entry, i) => (
          <div key={i}>
            {entry.command && (
              <p className="text-sm font-bold">
                <span className="text-white/40">arthur@portfolio</span>
                <span className="text-white/30"> ~ </span>
                <span className="text-[#33ff00]">$</span>
                <span className="text-white ml-2">{entry.command}</span>
              </p>
            )}
            <div className="mt-1">{entry.output}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="flex items-center gap-2 pt-2 border-t border-white/10 shrink-0">
        <span className="text-white/40 text-sm whitespace-nowrap select-none">
          arthur@portfolio ~{' '}
          <span className="text-[#33ff00]">$</span>
        </span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          className="flex-1 bg-transparent border-none outline-none text-white text-sm font-bold font-mono caret-[#33ff00]"
          aria-label="Terminal input"
        />
      </div>
    </div>
  );
};

export default MainTerminalContent;
