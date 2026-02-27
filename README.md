# Arthur Gomes | Terminal

Um portfólio interativo que simula um ambiente desktop macOS com janelas de terminal. O visitante interage com um prompt que exibe o menu de navegação via teclado ou mouse.

## Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (integração via plugin Vite, sem arquivo de config)
- **Motion** (`motion/react`) — animações de entrada/saída das janelas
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

## Editar conteúdo do portfólio

Todo o conteúdo das seções (**Sobre Mim**, **Tecnologias**, **Projetos**) está em `src/data/content.ts` como template literals Markdown. Edite esse arquivo para atualizar o portfólio.

## Easter egg

Ao minimizar ou fechar todas as janelas, uma frase rotativa aparece no fundo da tela em verde terminal.
