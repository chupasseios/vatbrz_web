# Arquitetura

[Índice](README.md) · [Componentes](COMPONENTS.md) · [APIs](API.md)

## Organização

```text
src/
  app/
    (root)/                 Layout mínimo e redirecionamento de idioma na raiz /
    [lang]/                 Layout localizado, páginas SSG, loading, not-found e error
      events/               Página estática e EventsClient (fetch ao vivo no navegador)
      staff/                Página e StaffClient
      resources/atc-report/ Formulário público de reporte
    global-not-found.tsx    Página 404.html global para GitHub Pages
    globals.css             Tokens e estilos compartilhados
  components/
    ui/date-time/           DatePicker, TimePicker e base comum
    PortalUI.tsx            Títulos, links e ajuda
    ...                     Navegação e funcionalidades
  dictionaries/             Contatos e FAQ em JSON PT/EN
  lib/                      base-path, portal, date-time, vatsim-live e atc-report
  services/                 Filtro/consulta VATSIM e modelo de equipe
  getDictionary.ts          Dicionários usados no build SSG
public/                     Assets estáticos otimizados, logos e .nojekyll
tests/                      Testes unitários com transporte externo simulado
.github/workflows/          Deploy automático no GitHub Pages
docs/                       Referência técnica e de produto
```

## Renderização SSG e fluxos

O site usa App Router em modo **exportação estática (`output: "export"`)**. Todas as rotas sob `[lang]` são pré-geradas no build via `generateStaticParams()` para `pt-br` e `en`, gerando arquivos HTML estáticos em `out/`.

```mermaid
flowchart TD
    Browser[Navegador] --> Pages[GitHub Pages / out/]
    Pages --> UI[Componentes interativos]
    UI --> Live[VATSIM Data JSON - CORS]
    UI --> Events[VATSIM Events API - CORS]
    UI --> Report[Google Forms - POST no-cors]
    UI --> Storage[localStorage / sessionStorage]
```

| Camada | Exemplos | Responsabilidade |
| --- | --- | --- |
| Páginas/layouts SSG | `layout.tsx`, `page.tsx`, `(root)/page.tsx`, `global-not-found.tsx` | HTML estático, metadados localizados e estrutura |
| UI interativa | `NetworkPanel`, `EventsClient`, `ResourceDirectory`, `StaffClient`, `AtcReportForm` | Estado, busca/filtros e chamadas diretas às APIs externas |
| Base de UI | `PortalUI`, `Icon`, `ui/date-time` | Reutilização visual e acessibilidade |
| Utilitários | `base-path`, `portal`, `date-time`, `vatsim-live`, `atc-report` | Prefixos de assets, regras puras e validações |
| Serviços | `services/vatsim`, `services/staff` | Integração VATSIM e modelo de equipe |

## Idiomas e subcaminho (`basePath`)

- As rotas aceitam `pt-br` e `en` (`dynamicParams = false`).
- A página raiz `(root)/page.tsx` detecta `navigator.languages` no navegador e redireciona para `/pt-br/` ou `/en/`, com fallback `<noscript>` e links visíveis.
- `global-not-found.tsx` gera `out/404.html` e também normaliza URLs digitadas em maiúsculas (ex.: `/PT-BR/...` → `/pt-br/...`).
- O subcaminho padrão para GitHub Pages é `/vatbrz_web` (`src/lib/base-path.ts`), aplicado automaticamente em links `<Link>` pelo Next.js e via `assetPath()` em imagens, downloads e máscara SVG.
- O seletor de idioma em `NavBar.tsx` preserva o caminho atual e query strings (`?category=...`).

## Estado e persistência

| Estado | Local | Duração |
| --- | --- | --- |
| Tema | `localStorage`: `vatbrz-theme` | Até remoção pelo navegador/usuário |
| Favoritos | `localStorage`: `vatbrz-favorites` | Mesmo navegador e origem |
| Checklist piloto | `sessionStorage`: `vatbrz-checklist-pilot` | Sessão da aba |
| Checklist ATC | `sessionStorage`: `vatbrz-checklist-atc` | Sessão da aba |
| Busca/filtros | React (`ResourceDirectory` lê `?q`/`?category` via `useSearchParams`) | Instância da página |
| Reporte ATC | Estado React | Enquanto a página permanece montada |
| Rede regional e eventos | Estado React atualizado diretamente da VATSIM | Sessão ativa |
