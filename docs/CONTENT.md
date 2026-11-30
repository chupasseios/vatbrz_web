# Manutenção de conteúdo

[README](../README.md) · [Arquitetura](ARCHITECTURE.md) · [Desenvolvimento](DEVELOPMENT.md)

Todo o conteúdo fica versionado no repositório e é publicado a cada build estático.

## Onde editar

| Conteúdo | Arquivo |
| --- | --- |
| E-mails de departamentos e FAQ base | `src/dictionaries/pt-br.json` e `src/dictionaries/en.json` |
| Links oficiais e catálogo de recursos | `src/lib/portal.ts` |
| Navegação e rodapé | `src/components/NavBar.tsx` e `src/components/Footer.tsx` |
| Passos e destaques de Pilotos e ATC | `src/components/CareerPage.tsx` |
| Itens dos checklists | `src/components/FlightChecklist.tsx` |
| Equipe e departamentos | `src/services/staff.ts` e rótulos em `src/app/[lang]/staff/StaffClient.tsx` |
| Logotipos e paleta institucional | `public/logos/`, `src/app/[lang]/branding/page.tsx` e `src/components/BrandPalette.tsx` |
| Regras e campos do reporte ATC | `src/lib/atc-report.ts`, `src/lib/atc-report-delivery.ts` e `src/components/AtcReportForm.tsx` |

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
