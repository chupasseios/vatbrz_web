# Publicação e operação (GitHub Pages / SSG)

[Índice](README.md) · [Desenvolvimento](DEVELOPMENT.md) · [Dados e segurança](DATA_AND_SECURITY.md)

## Hospedagem estática

O portal é compilado como **Site Estático (SSG)** com `output: "export"` e `trailingSlash: true` em [next.config.mjs](../next.config.mjs). O comando `npm run build` gera todos os arquivos HTML, CSS, JS e assets na pasta `out/`, incluindo `out/.nojekyll`, `out/index.html` e `out/404.html`.

Não há servidor Node.js, Route Handlers (`/api/*`) ou `proxy.ts` em produção: o site roda integralmente no **GitHub Pages** (ou qualquer hospedagem estática).

| Configuração | Valor padrão |
| --- | --- |
| Runtime de build | Node.js 22.13+ ou 24+ |
| Instalação | `npm ci` |
| Build estático | `npm run build` |
| Diretório publicado | `out/` |
| `NEXT_PUBLIC_BASE_PATH` | `/vatbrz_web` (use `""` para domínio próprio na raiz) |
| `NEXT_PUBLIC_SITE_URL` | `https://chupasseios.github.io` |

## Deploy automático via GitHub Actions

O repositório inclui [.github/workflows/deploy.yml](../.github/workflows/deploy.yml), que a cada push em `master`/`main` (ou execução manual):

1. Instala dependências com `npm ci`.
2. Executa `npm run typecheck`, `npm run lint` e `npm test`.
3. Compila a exportação estática com `npm run build` para `out/`.
4. Publica `out/` no GitHub Pages via `actions/upload-pages-artifact` e `actions/deploy-pages`.

No repositório do GitHub, em **Settings → Pages → Build and deployment**, selecione **Source: GitHub Actions**.

## Rede e integrações

Durante o build, o ambiente precisa acessar o Google Fonts (`next/font/google`). Em execução no navegador do visitante, o site consulta diretamente:

- `https://data.vatsim.net/v3/vatsim-data.json` (CORS `*`) — indicadores regionais da rede.
- `https://my.vatsim.net/api/v1/events/all` (CORS `*`) — agenda de eventos brasileiros.
- `https://docs.google.com/forms/.../formResponse` (`mode: "no-cors"`) — envio do reporte ATC.

## Domínio próprio (opcional no futuro)

Para migrar de `https://chupasseios.github.io/vatbrz_web/` para um domínio próprio (ex.: `https://vatbrz.net`):

1. Configure o domínio personalizado em **Settings → Pages** no GitHub.
2. Atualize `NEXT_PUBLIC_BASE_PATH: ""` e `NEXT_PUBLIC_SITE_URL: "https://vatbrz.net"` no workflow `.github/workflows/deploy.yml` (ou em `next.config.mjs` e `src/lib/base-path.ts`).

## Antes da publicação institucional

- Substituir os dados demonstrativos da equipe em `src/services/staff.ts` e alterar `STAFF_DATA_IS_DEMO` para `false`.
- Conferir e-mails, links sociais, logotipos e recursos externos.
- Validar o destino do reporte ATC e os procedimentos de atendimento.
- Executar `npm run typecheck`, `npm run lint`, `npm test` e `npm run build`.
