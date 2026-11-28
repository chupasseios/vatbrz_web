# Integrações externas

[Índice](README.md) · [Arquitetura](ARCHITECTURE.md) · [Dados e segurança](DATA_AND_SECURITY.md)

Como o portal roda em modo estático (SSG) no GitHub Pages, não existem rotas `/api/*` próprias. As consultas de rede/eventos e o envio de reporte ocorrem diretamente pelo navegador do visitante. Exemplos neste documento são fictícios e não devem ser enviados ao formulário oficial para testar.

## Tráfego ao vivo VATSIM

- **Fonte**: `https://data.vatsim.net/v3/vatsim-data.json` (`Access-Control-Allow-Origin: *`, comprimido com gzip).
- **Implementação**: [vatsim-live.ts](../src/lib/vatsim-live.ts) e [NetworkPanel.tsx](../src/components/NetworkPanel.tsx).
- **Comportamento**: consulta a cada 60 segundos com timeout de 12 segundos, filtra ATC pelos prefixos brasileiros (`SB/SD/SN/SW/SS/SI/SJ`) com `facility > 0` e conta pilotos dentro da caixa geográfica do Brasil com plano brasileiro ou dentro do polígono aproximado.

## Eventos VATSIM

- **Fonte**: `https://my.vatsim.net/api/v1/events/all` (`Access-Control-Allow-Origin: *`).
- **Implementação**: [vatsim.ts](../src/services/vatsim.ts) e [EventsClient.tsx](../src/app/%5Blang%5D/events/EventsClient.tsx).
- **Comportamento**: busca ao abrir a página com timeout de 10 segundos, mantém eventos não encerrados com divisão `BRZ` ou aeroporto de prefixo brasileiro, ordenados pelo início. O resumo e o briefing são sanitizados com DOMPurify, e links externos do briefing abrem com `target="_blank" rel="noopener noreferrer"`.

## Reporte ATC (Google Forms)

- **Destino**: [Feedback ATC - VATSIM Brasil](https://docs.google.com/forms/d/e/1FAIpQLSfg3W9ivSToH9wdz8RXPb082jBUBxnTP4vGq2tz0lsipvsm_w/viewform) (`/formResponse?hl=en`).
- **Implementação**: [atc-report.ts](../src/lib/atc-report.ts), [atc-report-delivery.ts](../src/lib/atc-report-delivery.ts) e [AtcReportForm.tsx](../src/components/AtcReportForm.tsx).
- **Comportamento**: valida todos os campos no navegador, exige etapa de revisão e envia **uma única** requisição `POST` com `mode: "no-cors"` e `URLSearchParams` (timeout de 15 segundos, sem reenvio automático).

| Dado | Parâmetro | Validação |
| --- | --- | --- |
| CID do membro | `entry.1781118946` | Dígitos entre 800000 e 3000000 |
| Nome | `entry.420586714` | 2–120 caracteres |
| E-mail | `entry.1326481568` | Formato válido, até 254 caracteres |
| Nome do controlador | `entry.1304941585` | Opcional, até 120 caracteres |
| CID do controlador | `entry.258151617` | Opcional; quando preenchido, 800000–2100000 |
| Posição | `entry.641875680` | Formato `PREFIXO_SUFIXO` (ex.: `SBSP_TWR`), até 40 caracteres |
| Ano/mês/dia | `entry.158787368_year`, `_month`, `_day` | Data válida `YYYY-MM-DD` (UTC) |
| Hora/minuto | `entry.1751532403_hour`, `_minute` | `HH:mm` 00:00–23:59 (UTC) |
| Avaliação | `entry.548207857` | `Excelente / Excellent`, `Bom / Good`, `Regular` ou `Ruim / Bad` |
| Relato | `entry.1270383311` | 3–5000 caracteres |

**Limite do modo estático (`no-cors`)**: como o Google Forms não expõe cabeçalhos CORS, o navegador recebe uma resposta opaca e não consegue ler o HTML retornado pelo Google para confirmar programaticamente se o formulário aceitou ou rejeitou campos alterados no futuro. Sempre valide alterações do formulário oficial com testes locais simulados (`npm test`).
