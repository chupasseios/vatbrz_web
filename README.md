# VATBRZ · Portal da divisão brasileira

Portal estático (SSG) para a comunidade brasileira da VATSIM, preparado para publicação no GitHub Pages: orientação para pilotos e controladores, recursos de voo, eventos ao vivo, equipe e reporte ATC. Interface em português e inglês, com temas claro e escuro.

![Página inicial do portal VATBRZ](docs/images/inicio.png)

## Começar

Requisitos: Node.js **22.13+ na linha 22 ou 24+** e npm.

Na pasta do repositório:

```sh
npm ci
npm run dev
```

Abra [localhost:3000/vatbrz_web/pt-br/](http://localhost:3000/vatbrz_web/pt-br/). A versão em inglês fica em `/vatbrz_web/en/`.

Para testar ou publicar na raiz de um domínio próprio (sem subcaminho), defina `NEXT_PUBLIC_BASE_PATH=""` e `NEXT_PUBLIC_SITE_URL="https://seu-dominio"`.

Não há banco de dados, backend Node em produção ou credenciais privadas. O build das fontes (Google Fonts) e as integrações diretas no navegador (VATSIM e Google Forms) precisam de acesso à internet.

## Funcionalidades

- Nove páginas estáticas em cada idioma: Início, Pilotos, ATC, Eventos, Recursos, Reporte ATC, Equipe, Contato e Marca (exportadas em `out/`).
- Redirecionamento automático na raiz (`/vatbrz_web/`) conforme o idioma do navegador e página `404.html` global para GitHub Pages.
- Atalhos para cartas, meteorologia, plano de voo, radar e portal de controle.
- Recursos com busca, filtros, parâmetros `?q=`/`?category=` e favoritos locais.
- Checklists separados para pilotos e controladores.
- Eventos brasileiros buscados ao vivo na API pública da VATSIM, com horários Brasília/UTC, briefing sanitizado e arquivo `.ics`.
- Indicadores regionais da rede buscados ao vivo no navegador a cada 60 s, com tratamento de indisponibilidade.
- Reporte ATC com validação, revisão e envio direto pelo navegador ao Google Forms oficial (`no-cors`).
- Biblioteca reutilizável de seletores de data/hora, navegação por teclado e layout responsivo.

## Documentação

| Guia | Conteúdo |
| --- | --- |
| [Índice completo](docs/README.md) | Roteiros de leitura e mapa da documentação |
| [Desenvolvimento](docs/DEVELOPMENT.md) | Instalação, comandos e ambiente local |
| [Arquitetura](docs/ARCHITECTURE.md) | Organização, SSG, idiomas e estado |
| [Páginas e jornadas](docs/PAGES.md) | Rotas, funcionalidades e telas |
| [Design da UI](docs/DESIGN.md) | Cores, tipografia, temas, layout e acessibilidade |
| [Componentes](docs/COMPONENTS.md) | Catálogo, propriedades e exemplos de reutilização |
| [Data e hora](docs/DATE_TIME_PICKERS.md) | API dos seletores, teclado e valores ISO |
| [APIs e integrações](docs/API.md) | Integrações VATSIM e Google Forms no navegador |
| [Conteúdo](docs/CONTENT.md) | Como editar recursos, equipe, textos, links e marca |
| [Dados e segurança](docs/DATA_AND_SECURITY.md) | Fluxos de dados, armazenamento e limites atuais |
| [Testes](docs/TESTING.md) | Suíte automatizada e verificação manual |
| [Publicação](docs/DEPLOYMENT.md) | Build estático e deploy no GitHub Pages |
| [Contribuição](CONTRIBUTING.md) | Fluxo de mudanças, revisão e pull requests |

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Desenvolvimento local com Webpack |
| `npm run build` | Exportação estática (SSG) para a pasta `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos (`tsc --noEmit`) |
| `npm test` | Testes unitários (reporte ATC, calendário/UTC e filtros VATSIM) |

## Estado atual

Os dados da equipe são **demonstrativos**, identificados na interface por `STAFF_DATA_IS_DEMO`. Devem ser substituídos por dados oficiais antes da publicação institucional. A área do membro abre o My VATSIM; este projeto não implementa autenticação própria, painel administrativo privado ou CMS.

O mapa da página inicial é ilustrativo, e a contagem de pilotos é regional e aproximada. As informações destinam-se à simulação de voo.

O formulário de reporte envia diretamente do navegador para o Google Forms configurado em modo `no-cors` (necessário em hospedagem estática). Os testes automatizados usam mocks e nunca enviam reportes reais.

## Stack

Next.js 16.2.10 (`output: "export"`) · React 19.2.4 · TypeScript 5 · CSS global e CSS Modules · DOMPurify · GitHub Pages.
