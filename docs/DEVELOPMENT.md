# Desenvolvimento, design e testes

[README](../README.md) · [Arquitetura](ARCHITECTURE.md) · [Conteúdo](CONTENT.md)

## Ambiente local

Use Node.js **22+** (ou 20 LTS+) e npm.

```sh
npm ci
npm run dev
```

O servidor sobe em `http://localhost:3000/vatbrz_web/pt-br/`. Para usar outra porta, passe `-- --port 3001`. Os scripts usam `--webpack` para evitar problemas de symlink/junction do Turbopack no Windows/OneDrive.

Não é necessário criar arquivo `.env` local. O build precisa de acesso à internet apenas para baixar as fontes no `next/font/google`.

## Design e componentes

- **Tipografia**: configurada em `src/lib/fonts.ts` com **Ubuntu** (`--font-display`), **Ubuntu Sans** (`--font-body`) e **Ubuntu Sans Mono** (`--font-mono-face`).
- **Temas e tokens**: definidos em `src/app/globals.css` alinhados ao **VATBRZ Design System** (`--vat-navy` `#050a2d`, `--vat-blue-electric` `#010edb`, `--vat-blue` `#0054db`, `--vat-green` `#0ddb6e`, `--vat-yellow` `#fedf00`, rampa azulada `--navy-50..950` e `--dept-*` por departamento em claro/escuro).
- **Base compartilhada**: reutilize `PageHeading`, `SectionHeading`, `ActionLink` e `HelpBanner` (`src/components/PortalUI.tsx`), `Icon` (`src/components/Icon.tsx`) e `BriefingShell` (`src/components/BriefingShell.tsx`).
- **Seletores de data e hora**: importe `DatePicker` e `TimePicker` de `@/components/ui/date-time`. Eles operam com valores controlados ISO (`YYYY-MM-DD` e `HH:mm`), suporte a teclado (setas, Home/End, Page Up/Down, Esc) e fuso explícito (UTC por padrão).

## Verificação e testes

Antes de enviar mudanças para `master`, rode:

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

A suíte em `tests/` usa `node:test` com módulos TypeScript executados em contexto isolado (sem rede):

| Arquivo | Cobertura |
| --- | --- |
| [atc-report.test.mjs](../tests/atc-report.test.mjs) | Limites de CID, datas válidas, hora UTC, indicativo ATC, mapeamento para Google Forms e envio único `no-cors` sem reenvio em erro |
| [date-time.test.mjs](../tests/date-time.test.mjs) | Datas inválidas, anos bissextos, mudança de mês/ano, grade semanal e meia-noite em UTC/Brasília |
| [dictionaries.test.mjs](../tests/dictionaries.test.mjs) | Paridade completa de chaves, tipos e arrays entre `pt-br.json` e `en.json` sem valores vazios |
| [vatsim.test.mjs](../tests/vatsim.test.mjs) | Filtro regional de pilotos e ATC no Brasil, timestamps inválidos e ordenação/filtro de eventos mesmo sem campo `airports` |

## Problemas frequentes no Windows

- **`EPERM` em `.next` durante build**: pare o `npm run dev` antes de rodar `npm run build` (especialmente em pastas sincronizadas pelo OneDrive).
- **Tipos obsoletos após mover/remover rotas**: remova `.next/types` e `.next/dev/types` antes de rodar `npm run typecheck` ou `npm run build`.
