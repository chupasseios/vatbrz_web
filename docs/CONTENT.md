# Manutenção de conteúdo

[README](../README.md) · [Arquitetura](ARCHITECTURE.md) · [Desenvolvimento](DEVELOPMENT.md)

Todo o conteúdo fica versionado no repositório e é publicado a cada build estático.

## Onde editar

Todo texto visível da interface (títulos, navegação, rodapé, recursos, eventos, equipe, contato, marca, reporte ATC, erros e seletores de data/hora) está centralizado em `src/dictionaries/pt-br.json` e `src/dictionaries/en.json`. O TypeScript (`src/lib/i18n.ts`) e o teste `tests/dictionaries.test.mjs` exigem paridade exata entre os dois arquivos.

| Conteúdo | Arquivo |
| --- | --- |
| Todos os textos, rótulos, FAQ, e-mails e mensagens de erro | `src/dictionaries/pt-br.json` e `src/dictionaries/en.json` |
| URLs externas e estrutura do catálogo de recursos | `src/lib/portal.ts` |
| Estrutura de equipe e departamentos | `src/services/staff.ts` |
| Logotipos e códigos hex da paleta | `public/logos/` e `src/components/BrandPalette.tsx` |
| Regras de validação e mapeamento do reporte ATC | `src/lib/atc-report.ts` e `src/lib/atc-report-delivery.ts` |

## Adicionar ou editar recursos

Edite `getResources(lang)` em `src/lib/portal.ts`. Cada item segue o tipo `Resource`:

- `id`: identificador único e estável (usado para salvar favoritos em `localStorage`).
- `category`: `"pilot"`, `"atc"` ou `"community"`.
- `href`: rota interna (`"/" + lang + "/..."`) ou URL externa `https://`.

Os cards de destaque em `/piloto` e `/atc` filtram IDs específicos dentro de `src/components/CareerPage.tsx`.

## Substituir dados demonstrativos da equipe

1. Atualize os departamentos, membros e vagas em `src/services/staff.ts`.
2. Altere `STAFF_DATA_IS_DEMO` para `false`.
3. Se criar novos IDs de departamento ou cargos, adicione as traduções correspondentes em `src/app/[lang]/staff/StaffClient.tsx`.

## Idiomas, marca e checklists

- Mantenha textos equivalentes em PT-BR e EN. Não traduza IDs, caminhos de rota nem os valores oficiais de `ATC_RATINGS` enviados ao Google Forms.
- Arquivos em `public/` são públicos e entregues direto no build; mantenha apenas assets realmente usados no site.
- Os checklists guardam índices (`0` a `3`) em `sessionStorage`. Se mudar a quantidade ou a ordem dos itens, atualize a validação de índices em `FlightChecklist.tsx`.
