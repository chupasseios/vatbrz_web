# VATBRZ | Portal da divisão brasileira

Portal estático (SSG) da divisão brasileira da VATSIM, publicado em [chupasseios.github.io/vatbrz_web](https://chupasseios.github.io/vatbrz_web/). Reúne orientação para pilotos e controladores, catálogo de recursos, eventos ao vivo, estrutura da equipe, kit de marca e formulário de reporte ATC, em português e inglês, nos temas claro e escuro.

## Começar

Requisitos: Node.js **22.13+ (linha 22) ou 24+** e npm.

```sh
npm ci
npm run dev
```

Abra [localhost:3000/vatbrz_web/pt-br/](http://localhost:3000/vatbrz_web/pt-br/) (inglês em `/vatbrz_web/en/`).

Para publicar na raiz de um domínio próprio sem subcaminho, defina `NEXT_PUBLIC_BASE_PATH=""` e `NEXT_PUBLIC_SITE_URL="https://seu-dominio"`.

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Servidor local de desenvolvimento com Webpack |
| `npm run build` | Exportação estática (SSG) para `out/` |
| `npm run typecheck` | Verificação de tipos (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm test` | Testes unitários (reporte ATC, calendário/UTC e filtros VATSIM) |

## Estrutura do projeto

```text
.github/workflows/deploy.yml   Deploy automático no GitHub Pages
docs/                          Documentação técnica e de conteúdo
public/                        Assets estáticos otimizados, logos e .nojekyll
src/
  app/                         Root layout, redirect raiz, 404 global, CSS e rotas /[lang]
  components/                  Componentes compartilhados e seletores de data/hora
  dictionaries/                Todos os textos e traduções (pt-br.json e en.json)
  lib/                         basePath, fontes, i18n, recursos, VATSIM live e reporte ATC
  services/                    Filtro de eventos VATSIM e dados da equipe
tests/                         Testes unitários isolados (sem chamadas externas)
```

## Documentação

- [Arquitetura, integrações e deploy](docs/ARCHITECTURE.md)
- [Desenvolvimento, design e testes](docs/DEVELOPMENT.md)
- [Manutenção de conteúdo](docs/CONTENT.md)

## Observações

- Os dados da equipe em `src/services/staff.ts` são demonstrativos (`STAFF_DATA_IS_DEMO = true`) e devem ser trocados por dados oficiais antes da publicação institucional.
- O mapa da página inicial é ilustrativo e a contagem regional de pilotos é aproximada.
- O formulário de reporte ATC envia diretamente do navegador para o Google Forms oficial (`mode: "no-cors"`). A suíte de testes usa mocks e nunca envia registros reais.

## Stack

Next.js 16.2.10 (`output: "export"`) · React 19.2.4 · TypeScript 5 · Ubuntu / Ubuntu Sans / Ubuntu Sans Mono · DOMPurify · GitHub Pages.
