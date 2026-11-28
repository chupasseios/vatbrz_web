# Dados e segurança da implementação

[Índice](README.md) · [Integrações](API.md) · [Publicação](DEPLOYMENT.md)

Este documento descreve o comportamento técnico do código estático (SSG). Não substitui uma política institucional de privacidade, retenção ou atendimento.

## Dados tratados

| Dado | Origem e destino | Armazenamento implementado |
| --- | --- | --- |
| Tema e favoritos | Navegador do membro | `localStorage` da mesma origem |
| Checklists | Navegador do membro | `sessionStorage` por perfil |
| Reporte ATC | Navegador → Google Forms configurado (`POST no-cors`) | Estado React até sair da página; sem servidor intermediário ou banco |
| Tráfego | Feed público VATSIM → navegador | Estado React em memória |
| Eventos | API pública VATSIM → navegador | Estado React em memória |
| Equipe | Arquivo do projeto → página estática | Modelo demonstrativo versionado |

## Controles existentes

- Validação completa dos campos do reporte antes da revisão e antes do envio.
- Destino externo fixo no código (`ATC_REPORT_ENDPOINT`).
- Uma requisição por tentativa, com bloqueio de cliques concorrentes e sem reenvio automático.
- Sanitização de resumos e briefings de eventos com DOMPurify e proteção `rel="noopener noreferrer"` nos links externos.
- Validação HTTPS (`safeExternalUrl`) para links e banners externos de eventos.

## Limites atuais (GitHub Pages / SSG)

- Não há backend próprio, cabeçalhos customizados do Next.js (GitHub Pages não aplica `next.config.mjs headers()`), rate limiting próprio ou autenticação.
- Por usar `mode: "no-cors"` no envio ao Google Forms, o navegador não consegue inspecionar o corpo da resposta do Google para detectar mudanças silenciosas no formulário externo.
- Arquivos em `public/` são servidos publicamente; mantenha a pasta enxuta e sem arquivos de teste ou dados pessoais.
