# Arquitetura, integrações e deploy

[README](../README.md) · [Desenvolvimento](DEVELOPMENT.md) · [Conteúdo](CONTENT.md)

## Organização de código

```text
src/
  app/
    layout.tsx              Root layout estático (html, body, fontes Ubuntu e boot de tema)
    page.tsx                Redirecionamento automático de idioma na raiz /
    global-not-found.tsx    Página out/404.html e normalização de locale em maiúsculas
    globals.css             Tokens de tema (claro/escuro) e estilos globais
    [lang]/
      layout.tsx            Layout aninhado por idioma (NavBar, Footer, HtmlLangSync e metadados)
      page.tsx              Página inicial (capa, caminhos piloto/ATC, atividade ao vivo e ferramentas do dia a dia)
      piloto/page.tsx       Área do piloto / Pilot Briefing interativo em 9 etapas (PilotBriefing)
      atc/page.tsx          Área do controlador / ATC Operations interativo em 8 etapas (AtcBriefing)
      events/               Agenda de eventos ao vivo (page.tsx + EventsClient.tsx)
      resources/            Central de recursos e subrota atc-report/
      staff/                Estrutura da equipe (page.tsx + StaffClient.tsx)
      contact/page.tsx      Canais de contato por departamento
      branding/page.tsx     Downloads de logotipos (SVG/PNG) e paleta institucional
      not-found.tsx         404 no segmento [lang]
      error.tsx             Boundary de erro por idioma
  components/
    ui/date-time/           DatePicker, TimePicker e PickerField reutilizáveis
    AtcBriefing.tsx         Guia interativo de ATC Operations em 8 etapas (?step=1..8)
    AtcReportForm.tsx       Formulário de reporte ATC com validação e etapa de revisão
    BrandPalette.tsx        Paleta copiável da marca
    BriefingShell.tsx       Estrutura compartilhada (useBriefingStep, BriefingPageFrame, BriefingStage)
    FavoritesMenu.tsx       Dropdown de recursos favoritados no cabeçalho e menu móvel
    Footer.tsx              Rodapé institucional e canais oficiais
    HeroStartLink.tsx       Rolagem suave e destaque na seção #comecar
    HtmlLangSync.tsx        Mantém documentElement.lang atualizado na troca PT/EN
    Icon.tsx                Ícones SVG tipados
    LiveActivity.tsx        Próximos eventos e tráfego/posições ATC da VATSIM ao vivo
    NavBar.tsx              Navegação principal, tema, idioma e menu móvel
    PilotBriefing.tsx       Guia interativo em 9 etapas (?step=1..9) com softwares, MTL, plano VFR/IFR e fonia
    PortalUI.tsx            PageHeading, SectionHeading, ActionLink e HelpBanner
    ResourceDirectory.tsx   Busca, filtros em pílula e favoritos em localStorage
    ThemeToggle.tsx         Alternância entre tema claro e escuro
  dictionaries/             Todos os textos PT-BR e EN em JSON (pt-br.json, en.json)
  lib/                      base-path, favorites, fonts, i18n, portal, date-time, vatsim-live, atc-report e entrega
  services/                 Filtro de eventos VATSIM e modelo de equipe
  getDictionary.ts          Carregamento assíncrono por idioma no build SSG
```

## Exportação estática (SSG) e rotas

O portal usa Next.js App Router com `output: "export"` e `trailingSlash: true` em [next.config.mjs](../next.config.mjs). O comando `npm run build` gera todas as 22 rotas estáticas na pasta `out/`, incluindo `out/.nojekyll`, `out/index.html` e `out/404.html`. Não há servidor Node.js, rotas `/api/*` ou `proxy.ts` em produção.

- **Idiomas**: `pt-br` e `en` (`dynamicParams = false`). A raiz `/` redireciona conforme `navigator.languages`, com fallback `<noscript>` e links visíveis.
- **Root layout único**: `src/app/layout.tsx` mantém `<html>`, `<body>` e o script de boot do tema montados entre trocas de idioma, evitando flash de tema e erros de `<script>` no cliente.
- **Subcaminho (`basePath`)**: o padrão é `/vatbrz_web` (`src/lib/base-path.ts`). O `<Link>` do Next.js aplica o prefixo automaticamente; imagens, downloads e máscaras SVG usam `assetPath()`.

## Integrações externas no navegador

| Integração | Origem / destino | Comportamento |
| --- | --- | --- |
| Tráfego ao vivo | `https://data.vatsim.net/v3/vatsim-data.json` (CORS `*`) | Consulta a cada 60 s (pausada em abas ocultas, timeout 12 s) em `vatsim-live.ts` / `LiveActivity.tsx`. Filtra ATC brasileiro (`SB/SD/SN/SW/SS/SI/SJ`, `facility > 0`) e pilotos na região. |
| Eventos | `https://my.vatsim.net/api/v1/events/all` (CORS `*`) | Busca ao abrir `/events` (timeout 10 s) em `services/vatsim.ts` / `EventsClient.tsx`. Filtra eventos ativos da divisão `BRZ` ou aeroportos brasileiros, sanitiza HTML com DOMPurify e gera `.ics`. |
| Reporte ATC | Google Forms oficial (`/formResponse?hl=en`) | Valida campos no navegador (`atc-report.ts`), exige revisão e envia um único `POST` em `mode: "no-cors"` (`atc-report-delivery.ts`, timeout 15 s, sem reenvio automático). |

## Dados locais e limites de segurança

- **Persistência no navegador**: `localStorage` (`vatbrz-theme`, `vatbrz-favorites`). O reporte ATC fica apenas em memória até sair da página.
- **Sanitização**: briefings externos passam por DOMPurify (`FORBID_TAGS: style, iframe, form, input, button`), links de briefing recebem `rel="noopener noreferrer"` e URLs externas são validadas com `safeExternalUrl()` (somente HTTPS).
- **Limite do `no-cors`**: como o Google Forms não expõe cabeçalhos CORS, o navegador recebe resposta opaca e não consegue inspecionar o HTML retornado. Qualquer alteração de campos no formulário oficial deve ser conferida com `npm test`.

## Deploy no GitHub Pages

O workflow [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) roda a cada push em `master` (ou disparo manual):

1. `npm ci` com Node.js 22.
2. `npm run typecheck`, `npm run lint` e `npm test`.
3. `npm run build` com `NEXT_PUBLIC_BASE_PATH=/vatbrz_web` e `NEXT_PUBLIC_SITE_URL=https://chupasseios.github.io`.
4. Publicação de `out/` via `actions/upload-pages-artifact` e `actions/deploy-pages`.

Para migrar para um domínio próprio no futuro, configure o domínio em **Settings > Pages** e ajuste `NEXT_PUBLIC_BASE_PATH: ""` e `NEXT_PUBLIC_SITE_URL` no workflow.
