# Arthur Gomes | Terminal

Portfólio interativo que simula um ambiente desktop macOS com janelas de terminal. O visitante interage com um **prompt de comandos real** — digita comandos, navega pelo histórico, usa tab completion — e explora as seções do portfólio através de uma experiência autêntica de terminal.

## Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (integração via plugin Vite, sem arquivo de config)
- **Motion** (`motion/react`) — animações de janelas, drag, entrada/saída
- **Lucide React** — ícones do Dock
- **React Markdown** — renderização do conteúdo das seções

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

## Funcionalidades

### Terminal interativo
O terminal principal simula um shell real com:

| Comando | Ação |
|---|---|
| `help` | Lista todos os comandos |
| `ls` | Lista as seções disponíveis |
| `about` / `whoami` | Abre Sobre Mim |
| `projects` | Abre Projetos |
| `skills` / `tech` | Abre Tecnologias |
| `experience` / `exp` | Abre Experiência |
| `contact` | Abre Contato |
| `neofetch` | Exibe informações do sistema |
| `open github` | Abre o GitHub em nova aba |
| `open linkedin` | Abre o LinkedIn em nova aba |
| `open email` | Abre o cliente de e-mail |
| `clear` | Limpa o terminal |

- **`↑ / ↓`** — navega no histórico de comandos
- **`Tab`** — autocompleta o comando
- **`Ctrl+L`** — limpa o terminal

### Gerenciamento de janelas
- Janelas **arrastáveis** pela barra de título
- Minimizar, maximizar (duplo clique na barra de título) e fechar
- Dock estilo macOS com indicador de janelas abertas e tooltips
- Botões de semáforo com ícones `✕ − +` no hover

### Seções
- **Sobre Mim** — apresentação e formação
- **Tecnologias** — stack técnica completa
- **Projetos** — projetos destacados
- **Experiência** — histórico profissional
- **Contato** — links e atalhos de terminal

### Easter egg
Ao fechar ou minimizar todas as janelas, frases rotativas de humor dev aparecem no fundo em verde terminal.

## Editar conteúdo

Todo o conteúdo das seções está em `src/data/content.ts` como template literals Markdown.
Links e dados do neofetch ficam no topo de `src/components/MainTerminalContent.tsx`.
