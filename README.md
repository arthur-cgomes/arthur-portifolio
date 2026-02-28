# Arthur Gomes | Portfolio Terminal

Portfólio interativo com duas experiências distintas: um **ambiente desktop macOS** com terminal interativo e um **website tradicional** com scroll-snap full-page. O visitante escolhe como prefere navegar ao entrar, e pode alternar entre os modos a qualquer momento.

## Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (integração via plugin Vite, sem arquivo de config)
- **Motion** (`motion/react`) — animações de janelas, drag, transições de modo
- **Lucide React** — ícones
- **React Markdown** — renderização do conteúdo das seções do terminal

## Setup

```bash
npm install
npm run dev       # localhost:3000
```

## Scripts

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento na porta 3000 |
| `npm run build` | Build de produção |
| `npm run preview` | Visualiza o build localmente |
| `npm run lint` | Type-check via `tsc --noEmit` |
| `npm run clean` | Remove a pasta `dist/` |

## Modos

### Tela de seleção
Entrada inicial com dois painéis — o visitante escolhe entre **Terminal** ou **Website**. O modo selecionado é persistido no `localStorage` e restaurado ao recarregar a página.

---

### Modo Terminal

Simula um desktop macOS com janelas arrastáveis e um prompt de comandos real.

**Comandos disponíveis:**

| Comando | Ação |
|---|---|
| `help` | Lista todos os comandos |
| `ls` | Lista as seções disponíveis |
| `about` / `whoami` | Abre Sobre Mim |
| `projects` | Abre Projetos |
| `skills` / `tech` | Abre Tecnologias |
| `experience` / `exp` | Abre Experiência |
| `courses` | Abre Cursos & Certificações |
| `contact` | Abre Contato |
| `neofetch` | Exibe informações do sistema |
| `open github` | Abre o GitHub em nova aba |
| `open linkedin` | Abre o LinkedIn em nova aba |
| `open email` | Abre o cliente de e-mail |
| `clear` | Limpa o terminal |

**Atalhos de teclado:**
- `↑ / ↓` — navega no histórico de comandos
- `Tab` — autocompleta o comando
- `Ctrl+L` — limpa o terminal

**Gerenciamento de janelas:**
- Janelas arrastáveis pela barra de título
- Minimizar, maximizar (duplo clique na barra de título) e fechar
- Dock estilo macOS com indicador de janelas abertas e tooltips
- Botões de semáforo com ícones `✕ − +` no hover

**Easter egg:** ao fechar ou minimizar todas as janelas, frases rotativas de humor dev aparecem no fundo em verde terminal.

---

### Modo Website

Portfólio tradicional com scroll-snap full-page (7 páginas) e suporte a dark mode.

**Seções:**
1. **Hero** — apresentação, foto e links
2. **Sobre** — bio e formação acadêmica
3. **Tecnologias** — stack completa por categoria
4. **Projetos** — cards com os projetos destacados
5. **Experiência** — timeline profissional
6. **Cursos** — certificações agrupadas por área
7. **Contato + Footer** — links de contato

Seções com muito conteúdo (Tecnologias, Experiência, Cursos) têm scroll interno antes de avançar para a próxima página.

## Estrutura do projeto

```
src/
├── App.tsx                      # Gerenciamento de modo + persistência localStorage
├── components/
│   ├── SelectionScreen.tsx      # Tela inicial de escolha de modo
│   ├── Terminal.tsx             # Orquestrador do modo terminal (estado das janelas)
│   ├── TerminalWindow.tsx       # Janela arrastável e redimensionável
│   ├── MainTerminalContent.tsx  # Prompt interativo com comandos e histórico
│   ├── Dock.tsx                 # Dock estilo macOS
│   └── WebsiteView.tsx          # Modo website com scroll-snap
└── data/
    ├── content.ts               # Conteúdo markdown das seções do terminal
    └── links.ts                 # URLs de GitHub, LinkedIn e e-mail
```

## Editar conteúdo

- **Texto das seções do terminal:** `src/data/content.ts` (template literals Markdown)
- **Links externos:** `src/data/links.ts`
- **Stack e projetos do website:** topo de `src/components/WebsiteView.tsx`
- **Foto:** `public/img/` (referenciada em `WebsiteView.tsx`)
