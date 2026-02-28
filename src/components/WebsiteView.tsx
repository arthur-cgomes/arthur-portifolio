import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Github, Linkedin, Mail, ArrowLeft, Terminal,
  Sun, Moon, Box, Globe, Code2, GitBranch, Database, Server,
} from 'lucide-react';
import { LINKS } from '../data/links';

interface WebsiteViewProps {
  onBack: () => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const stack = {
  'Linguagens': ['TypeScript', 'JavaScript', 'Node.js', 'Python'],
  'Cloud & Infra': ['GCP', 'AWS', 'Docker', 'Kubernetes', 'GKE', 'EKS', 'Cloud Functions', 'Serverless', 'Cloud Tasks', 'Pub/Sub', 'Bucket', 'S3', 'CI/CD'],
  'Frameworks': ['NestJS', 'Express', 'Fastify', 'React'],
  'Bancos & ORMs': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'TypeORM', 'Prisma', 'Drizzle', 'SQL'],
  'Mensageria & Obs.': ['Kafka', 'RabbitMQ', 'SQS', 'SNS', 'Prometheus', 'Grafana', 'Zabbix'],
  'Arquitetura': ['Clean Architecture', 'DDD', 'Hexagonal', 'Event-Driven', 'Microservices', 'RESTful APIs', 'Multi-tenant'],
  'Ferramentas': ['Jest', 'Unit Testing', 'Swagger', 'n8n', 'Claude Code', 'Git / GitHub'],
  'Metodologias Ágeis': ['Scrum', 'Kanban'],
};

const projects = [
  {
    name: 'Cloud Notification Gateway',
    description:
      'Ecossistema de microsserviços para roteamento de e-mail e SMS em larga escala. Clean Architecture com troca transparente de provedores via injeção de dependências, audit logs e alta cobertura de testes.',
    tags: ['TypeScript', 'Clean Architecture', 'AWS SES', 'SendGrid', 'Brevo', 'PostgreSQL', 'Docker', 'Jest'],
  },
  {
    name: 'Event Snap',
    description:
      'Plataforma fullstack para gestão de eventos. API NestJS com JWT, geração de QR Codes, upload de arquivos e Supabase. Frontend em React/Vite com painéis administrativos responsivos.',
    tags: ['NestJS', 'React', 'Vite', 'Supabase', 'JWT', 'QR Code', 'TypeScript'],
  },
  {
    name: 'Scheduling Management API',
    description:
      'Motor backend para agendamentos e serviços B2B/SaaS. RBAC, multi-tenancy, Rate Limiting, JWT Blacklist com Redis, Audit Logs e arquitetura modular escalável.',
    tags: ['NestJS', 'TypeORM', 'PostgreSQL', 'Redis', 'RBAC', 'Docker'],
  },
];

const experience = [
  {
    role: 'Back-End Developer',
    company: 'ClubPetro',
    period: 'Ago/2023 – presente',
    duration: '~2a 7m',
    type: 'Remoto',
    highlights: [
      'Node.js, TypeScript e NestJS em microserviços e cloud functions na GCP; Kubernetes e CI/CD com Bitbucket',
      'PostgreSQL com queries SQL otimizadas; Python para scripts de correção e integridade de dados em produção',
      'Sustentação do sistema legado e desenvolvimento de novas funcionalidades, modernizando a base tecnológica',
      'Ponto focal em incidentes críticos, divergências de dados e integrações sistêmicas',
      'Apoio ao time de Produto em viabilidade técnica, refinamento de requisitos e estratégias de implementação',
      'Automação de processos e agentes de IA com n8n, Flowise e bancos vetoriais',
      'Práticas de DevOps: provisionamento e configuração de ambientes, redimensionamento de recursos, gestão de VPN e FinOps na GCP',
    ],
  },
  {
    role: 'Back-End Developer',
    company: 'AG Tecnologia',
    period: 'Jan/2022 – Mai/2025',
    duration: '~3a 5m',
    type: 'Freelance · Remoto',
    highlights: [
      'APIs e sistemas com NestJS, Express e Fastify; Clean Architecture e Hexagonal',
      'TypeORM, Prisma e Drizzle; PostgreSQL, MongoDB, Redis e Supabase',
      'RBAC, JWT Blacklist, Rate Limiting e Audit Logs em projetos SaaS',
      'Integração com Evolution API (WhatsApp), webhooks e mensageria com Kafka',
      'AI agents com n8n e Claude Code; testes com Jest',
      'Projetos para mineração, tecnologia, educação e varejo',
    ],
  },
];

type FloatingDef = {
  Icon: React.FC<{ size?: number }>;
  left: string;
  top: string;
  duration: number;
  delay: number;
  size: number;
};

const FLOATING: FloatingDef[] = [
  { Icon: Box,        left: '3%',  top: '30%', duration: 7,   delay: 0,   size: 44 },
  { Icon: Globe,      left: '7%',  top: '62%', duration: 8,   delay: 1.2, size: 36 },
  { Icon: Server,     left: '2%',  top: '50%', duration: 6,   delay: 2.1, size: 28 },
  { Icon: Code2,      left: '88%', top: '22%', duration: 6.5, delay: 0.5, size: 50 },
  { Icon: GitBranch,  left: '86%', top: '58%', duration: 7.5, delay: 1.5, size: 38 },
  { Icon: Database,   left: '91%', top: '40%', duration: 5.5, delay: 0.9, size: 30 },
];

const courses = [
  {
    category: 'Backend, Infra & Bancos de Dados',
    emoji: '⚙️',
    items: [
      { name: 'Formação Node.Js', platform: 'DIO' },
      { name: 'NestJS Zero to Hero', platform: 'Udemy' },
      { name: 'Swagger: documentando suas APIs', platform: 'Alura' },
      { name: 'Banco de Dados', platform: 'B7Web' },
      { name: 'Firebase', platform: 'B7Web' },
      { name: 'Docker', platform: 'B7Web' },
      { name: 'Linux', platform: 'Projeto Desenvolve' },
    ],
  },
  {
    category: 'Linguagens & Fundamentos',
    emoji: '💻',
    items: [
      { name: 'TypeScript', platform: 'B7Web' },
      { name: 'JavaScript', platform: 'B7Web' },
      { name: 'JavaScript: tipos, variáveis e funções', platform: 'Alura' },
      { name: 'JavaScript: programação orientada a objetos', platform: 'Alura' },
      { name: 'Lógica de programação (série)', platform: 'Alura' },
      { name: 'Python', platform: 'Projeto Desenvolve' },
      { name: 'Programação Básica Web', platform: 'Projeto Desenvolve' },
    ],
  },
  {
    category: 'Inteligência Artificial & Dados',
    emoji: '🤖',
    items: [
      { name: 'Whatsapp + AI: MVP com Flowise, Typebot, Evolution API', platform: 'Udemy' },
      { name: 'Imersão Avançada: BI de Ponta a Ponta', platform: 'Xperiun' },
      { name: 'AI for Devs', platform: 'Rocketseat' },
    ],
  },
  {
    category: 'Soft Skills & Liderança',
    emoji: '🧠',
    items: [
      { name: 'Habilidades Estratégicas para Líderes Transformadores', platform: 'LinkedIn' },
      { name: 'Gestão Remota', platform: 'Escola Conquer' },
      { name: 'Inteligência Emocional 2.0', platform: 'Escola Conquer' },
      { name: 'Comunicação & Oratória', platform: 'Escola Conquer' },
    ],
  },
  {
    category: 'Ferramentas & Versionamento',
    emoji: '🛠️',
    items: [
      { name: 'Git / GitHub', platform: 'B7Web' },
      { name: 'Microsoft Office Avançado', platform: 'Sigma Treinamentos' },
    ],
  },
];

const ACCENT = '#22cc00';

const WebsiteView: React.FC<WebsiteViewProps> = ({ onBack }) => {
  const [isDark, setIsDark] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const bg        = isDark ? '#0f0f0f'                    : '#f8f8f8';
  const bgCard    = isDark ? '#1a1a1a'                    : '#ffffff';
  const bgHeader  = isDark ? 'rgba(15,15,15,0.92)'        : 'rgba(248,248,248,0.92)';
  const iconColor = isDark ? 'rgba(255,255,255,0.055)'    : 'rgba(0,0,0,0.055)';

  const tc = {
    title:        isDark ? 'text-white'              : 'text-gray-900',
    muted:        isDark ? 'text-white/60'           : 'text-gray-500',
    faint:        isDark ? 'text-white/30'           : 'text-gray-400',
    border:       isDark ? 'border-white/10'         : 'border-gray-200',
    cardHover:    isDark ? 'hover:border-white/25'   : 'hover:border-gray-400',
    badge:        isDark ? 'bg-white/10 text-white/80' : 'bg-gray-900 text-white',
    tag:          isDark ? 'bg-white/5 text-white/50'  : 'bg-gray-100 text-gray-500',
    navLink:      isDark ? 'text-white/50 hover:text-white' : 'text-gray-500 hover:text-gray-900',
    primaryBtn:   isDark ? 'bg-white text-gray-900 hover:bg-white/85' : 'bg-gray-900 text-white hover:bg-gray-700',
    secondaryBtn: isDark ? 'border-white/20 text-white/70 hover:bg-white/5' : 'border-gray-300 text-gray-700 hover:bg-gray-100',
    timelineLine: isDark ? 'border-white/10'         : 'border-gray-200',
    timelineDot:  isDark ? 'border-white/30'         : 'border-gray-400',
    footerText:   isDark ? 'text-white/30'           : 'text-gray-400',
    footerHover:  isDark ? 'hover:text-white/60'     : 'hover:text-gray-700',
  };

  const snapSection = (id: string, children: React.ReactNode, scrollable = false) => (
    <div
      id={id}
      style={{ height: '100vh', scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
      className="relative z-10 flex flex-col justify-center"
    >
      <div
        className="max-w-5xl mx-auto w-full px-6"
        style={scrollable ? { overflowY: 'auto', maxHeight: 'calc(100vh - 56px)', paddingTop: '72px', paddingBottom: '24px' } : { paddingTop: '72px' }}
      >
        {children}
      </div>
    </div>
  );

  return (
    <motion.div
      className={`h-screen overflow-y-scroll font-sans ${tc.title}`}
      style={{ background: bg, transition: 'background 0.35s, color 0.35s', scrollSnapType: 'y mandatory' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.4 } }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
    >
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {FLOATING.map(({ Icon, left, top, duration, delay, size }, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left, top, color: iconColor, transition: 'color 0.35s' }}
            animate={{ y: [0, -16, 0] }}
            transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
          >
            <Icon size={size} />
          </motion.div>
        ))}
      </div>

      <header
        className={`fixed top-0 inset-x-0 z-50 backdrop-blur border-b ${tc.border}`}
        style={{ background: bgHeader, transition: 'background 0.35s, border-color 0.35s' }}
      >
        <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className={`font-bold text-lg tracking-tight ${tc.title}`}>AG</span>

          <div className="hidden md:flex items-center gap-6 text-sm">
            {[['hero','Início'],['sobre','Sobre'],['tecnologias','Tecnologias'],['projetos','Projetos'],['experiencia','Experiência'],['cursos','Cursos'],['contato','Contato']].map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`${tc.navLink} transition-colors cursor-pointer`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => setIsDark(!isDark)}
              whileTap={{ scale: 0.9 }}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                isDark
                  ? 'text-white/40 hover:text-white/80 hover:bg-white/10'
                  : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100'
              }`}
              aria-label="Alternar tema"
            >
              <motion.div
                animate={{ rotate: isDark ? 0 : 180, scale: [1, 0.8, 1] }}
                transition={{ duration: 0.35 }}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </motion.div>
            </motion.button>

            <button
              onClick={onBack}
              className={`flex items-center gap-1.5 text-sm transition-colors cursor-pointer ${tc.navLink}`}
            >
              <span>Visualizar Terminal</span>
              <Terminal size={14} />
            </button>
          </div>
        </nav>
      </header>

      {snapSection('hero',
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col md:flex-row md:items-center gap-10 md:gap-14"
        >
          <motion.div variants={fadeUp} className="shrink-0 self-center md:self-auto">
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: `conic-gradient(${ACCENT} 0%, ${ACCENT} 75%, transparent 75%)`,
                  padding: '3px',
                  borderRadius: '9999px',
                }}
              />
              <div
                className="relative w-44 h-44 rounded-full overflow-hidden flex items-center justify-center border-[3px]"
                style={{ borderColor: ACCENT, background: isDark ? '#111' : '#e8e8e8' }}
              >
                <img src="/img/Evento_Google.jpg" alt="Arthur Gomes" className="w-full h-full object-cover" />
              </div>
              <div
                className="absolute bottom-2 right-2 w-4 h-4 rounded-full border-2"
                style={{ background: ACCENT, borderColor: isDark ? '#0f0f0f' : '#f8f8f8', transition: 'border-color 0.35s' }}
              />
            </div>
          </motion.div>

          <div className="flex-1">
            <motion.p variants={fadeUp} className="text-sm font-mono tracking-widest uppercase" style={{ color: ACCENT }}>
              Back-End Developer
            </motion.p>
            <motion.h1 variants={fadeUp} className={`text-5xl md:text-6xl font-bold tracking-tight leading-tight mt-3 ${tc.title}`}>
              Arthur Gomes
            </motion.h1>
            <motion.p variants={fadeUp} className={`mt-4 text-lg max-w-xl ${tc.muted}`}>
              Sistemas escaláveis, arquitetura cloud e automação de fluxos.
              Minas Gerais, Brasil — trabalho remoto.
            </motion.p>
            <motion.p variants={fadeUp} className={`mt-1 text-sm ${tc.faint}`}>
              @ AG Consultoria e Desenvolvimento / @ ClubPetro
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-8">
              <a href={LINKS.github} target="_blank" rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${tc.primaryBtn}`}>
                <Github size={15} /> GitHub
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${tc.secondaryBtn}`}>
                <Linkedin size={15} /> LinkedIn
              </a>
              <a href={LINKS.email}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${tc.secondaryBtn}`}>
                <Mail size={15} /> Email
              </a>
            </motion.div>
          </div>
        </motion.div>
      )}

      {snapSection('sobre',
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>Sobre</SectionLabel>
          <h2 className={`text-2xl font-bold mt-2 mb-4 ${tc.title}`}>Quem sou</h2>
          <p className={`leading-relaxed max-w-2xl ${tc.muted}`}>
            Apaixonado por construir sistemas escaláveis e bem arquitetados — Clean Architecture,
            microsserviços, mensageria e automação de fluxos com AI agents.
            Foco em performance, observabilidade e soluções orientadas ao negócio.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-2xl">
            {[
              { label: 'Graduação', title: 'Análise e Desenvolvimento de Sistemas', sub: 'Estácio · 2022–2024' },
              { label: 'Pós-graduação', title: 'Ciência de Dados e Inteligência Artificial', sub: 'Uninter · 2025' },
            ].map((card) => (
              <motion.div
                key={card.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className={`p-5 rounded-xl border ${tc.border} ${tc.cardHover} transition-colors`}
                style={{ background: bgCard, transition: 'background 0.35s, border-color 0.2s, transform 0.2s' }}
              >
                <p className={`text-xs uppercase tracking-wide mb-1 ${tc.faint}`}>{card.label}</p>
                <p className={`font-semibold text-sm ${tc.title}`}>{card.title}</p>
                <p className={`text-xs mt-0.5 ${tc.faint}`}>{card.sub}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {snapSection('tecnologias',
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>Tecnologias</SectionLabel>
          <h2 className={`text-2xl font-bold mt-2 mb-6 ${tc.title}`}>Tecnologias</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Object.entries(stack).map(([category, items], catIdx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: catIdx * 0.07, ease: 'easeOut' as const }}
              >
                <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${tc.faint}`}>{category}</p>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.1, y: -2 }}
                      transition={{ duration: 0.15 }}
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full cursor-default ${tc.badge}`}
                      style={{ transition: 'background 0.35s, color 0.35s' }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>,
        true
      )}

      {snapSection('projetos',
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>Projetos</SectionLabel>
          <h2 className={`text-2xl font-bold mt-2 mb-6 ${tc.title}`}>Destaques</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' as const }}
                whileHover={{ y: -6, boxShadow: isDark ? '0 12px 40px rgba(0,0,0,0.6)' : '0 12px 40px rgba(0,0,0,0.1)' }}
                className={`p-5 rounded-xl border ${tc.border} ${tc.cardHover} transition-colors`}
                style={{ background: bgCard, transition: 'background 0.35s, border-color 0.2s' }}
              >
                <div className="w-2 h-2 rounded-full mb-3" style={{ background: ACCENT }} />
                <h3 className={`font-bold text-sm mb-1.5 ${tc.title}`}>{p.name}</h3>
                <p className={`text-xs leading-relaxed mb-3 ${tc.muted}`}>{p.description}</p>
                <div className="flex flex-wrap gap-1">
                  {p.tags.map((t) => (
                    <span key={t} className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${tc.tag}`}
                      style={{ transition: 'background 0.35s, color 0.35s' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {snapSection('experiencia',
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>Experiência</SectionLabel>
          <h2 className={`text-2xl font-bold mt-2 mb-8 ${tc.title}`}>Histórico profissional</h2>
          <div className={`relative pl-6 border-l-2 space-y-8 ${tc.timelineLine}`}>
            {experience.map((e, i) => (
              <motion.div
                key={i}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12, ease: 'easeOut' as const }}
              >
                <div
                  className={`absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 ${tc.timelineDot}`}
                  style={{ background: bg, transition: 'background 0.35s, border-color 0.35s' }}
                />
                <p className={`text-xs mb-0.5 font-mono ${tc.faint}`}>{e.period} · {e.duration} · {e.type}</p>
                <h3 className={`font-bold text-sm ${tc.title}`}>{e.role}</h3>
                <p className="text-xs font-semibold mb-2" style={{ color: ACCENT }}>{e.company}</p>
                <ul className="space-y-1">
                  {e.highlights.map((h, j) => (
                    <li key={j} className={`text-xs flex gap-2 ${tc.muted}`}>
                      <span className={`shrink-0 ${tc.faint}`}>–</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>,
        true
      )}

      {snapSection('cursos',
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <SectionLabel>Cursos</SectionLabel>
          <h2 className={`text-2xl font-bold mt-2 mb-6 ${tc.title}`}>Certificações & Cursos</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: gi * 0.07, ease: 'easeOut' as const }}
                className={`p-4 rounded-xl border ${tc.border} transition-colors`}
                style={{ background: bgCard, transition: 'background 0.35s, border-color 0.2s' }}
              >
                <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 flex items-center gap-1.5 ${tc.faint}`}>
                  <span>{group.emoji}</span>
                  <span>{group.category}</span>
                </p>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="flex items-start justify-between gap-2">
                      <span className={`text-[11px] leading-snug ${tc.muted}`}>{item.name}</span>
                      <span className={`text-[9px] px-1.5 py-0.5 rounded shrink-0 font-medium ${tc.tag}`}
                        style={{ transition: 'background 0.35s' }}>
                        {item.platform}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>,
        true
      )}

      <div
        id="contato"
        style={{ height: '100vh', scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
        className="relative z-10 flex flex-col justify-between"
      >
        <div className="max-w-5xl mx-auto w-full px-6 flex-1 flex flex-col justify-center" style={{ paddingTop: '72px' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <SectionLabel>Contato</SectionLabel>
            <h2 className={`text-2xl font-bold mt-2 mb-6 ${tc.title}`}>Vamos conversar?</h2>
            <div className="flex flex-col sm:flex-row gap-4">
              {[
                { href: LINKS.github,   Icon: Github,   label: 'GitHub',   sub: 'arthur-cgomes',              rel: 'noopener noreferrer', target: '_blank' },
                { href: LINKS.linkedin, Icon: Linkedin, label: 'LinkedIn', sub: 'arthur-gomes-701549193',     rel: 'noopener noreferrer', target: '_blank' },
                { href: LINKS.email,    Icon: Mail,     label: 'Email',    sub: 'contato.arthurdev@gmail.com', rel: undefined,            target: undefined },
              ].map(({ href, Icon, label, sub, rel, target }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={target}
                  rel={rel}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1, ease: 'easeOut' as const }}
                  whileHover={{ y: -4 }}
                  className={`flex items-center gap-3 px-5 py-4 rounded-xl border ${tc.border} ${tc.cardHover} transition-colors`}
                  style={{ background: bgCard, transition: 'background 0.35s, border-color 0.2s' }}
                >
                  <Icon size={20} className={tc.faint} />
                  <div>
                    <p className={`text-sm font-semibold ${tc.title}`}>{label}</p>
                    <p className={`text-xs ${tc.faint}`}>{sub}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <footer
          className={`border-t ${tc.border}`}
          style={{ background: bg, transition: 'background 0.35s, border-color 0.35s' }}
        >
          <div className={`max-w-5xl mx-auto px-6 h-14 flex items-center justify-between text-sm ${tc.footerText}`}>
            <span>© {new Date().getFullYear()} Arthur Gomes</span>
            <button
              onClick={onBack}
              className={`flex items-center gap-1.5 transition-colors cursor-pointer ${tc.footerHover}`}
            >
              <ArrowLeft size={13} />
              <span>Ver versão Terminal</span>
            </button>
          </div>
        </footer>
      </div>
    </motion.div>
  );
};

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="text-xs font-mono tracking-widest uppercase" style={{ color: ACCENT }}>
    {children}
  </p>
);

export default WebsiteView;
