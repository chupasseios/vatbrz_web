# Testes e verificação

[Índice](README.md) · [Contribuição](../CONTRIBUTING.md) · [Publicação](DEPLOYMENT.md)

## Verificações reproduzíveis

Após `npm ci`, na raiz do projeto:

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

Os mesmos comandos são executados automaticamente no workflow de deploy em [.github/workflows/deploy.yml](../.github/workflows/deploy.yml) antes da publicação no GitHub Pages.

## Suíte automatizada

Os arquivos de teste usam `node:test`, `assert`, TypeScript e módulos executados em contexto isolado, sem depender de servidor Next em execução nem de chamadas reais de rede.

| Arquivo | Cobertura |
| --- | --- |
| [atc-report.test.mjs](../tests/atc-report.test.mjs) | Limites dos campos, formato de posição ATC, datas/UTC, mapeamento de entradas do Google Forms, envio único `no-cors` e erro sem reenvio |
| [date-time.test.mjs](../tests/date-time.test.mjs) | Datas inválidas, anos bissextos, mudança de mês/ano, limites, início da semana e meia-noite em UTC/Brasília |
| [vatsim.test.mjs](../tests/vatsim.test.mjs) | Filtro regional de pilotos e ATC no Brasil, tratamento seguro de timestamps inválidos e filtro/ordenação de eventos sem quebra quando `airports` está ausente |

Nenhum teste envia registros ao Google Forms oficial.

## Conferência da exportação estática (`out/`)

Após `npm run build`, confira se `out/` contém:

- `out/.nojekyll`, `out/index.html` e `out/404.html`
- Todas as 18 rotas sob `out/pt-br/.../index.html` e `out/en/.../index.html`
- Assets sob `out/assets/` e `out/logos/`, referenciados com o `basePath` (`/vatbrz_web`)

## Roteiro manual da interface

Execute `npm run dev`, abra `/vatbrz_web/pt-br/` e repita as verificações em `/vatbrz_web/en/` (temas claro/escuro e larguras 320, 390, 768 e 1440 px):

- **Navegação**: menu móvel, Esc, subrota `/resources/atc-report` destacando "Recursos", troca de idioma preservando `?category=atc`.
- **Recursos e checklists**: busca sem acentos, filtros, favoritos (`localStorage`) e checklists independentes (`sessionStorage`).
- **Eventos e rede ao vivo**: carregamento direto da VATSIM no navegador, alternância Brasília/UTC, `.ics` e recuperação de falha.
- **Reporte ATC**: validações, seletores de data/hora, etapa de revisão e bloqueio contra clique duplo.
- **Marca e contato**: downloads SVG/PNG com `basePath`, cópia de cores e links `mailto:`.
