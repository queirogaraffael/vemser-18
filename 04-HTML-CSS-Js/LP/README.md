# PlayTroca — Landing Page de Cadastro para Vendas de Games

Landing Page responsiva (mobile + desktop) criada a partir do protótipo e paleta gerados no **Google Stitch**, refatorada em HTML, CSS e JavaScript puros para máxima pontuação no **Lighthouse**, **Google PageSpeed Insights** e **WAVE**.

## Como abrir

Abra `index.html` diretamente no navegador ou via Live Server. Não há dependências.

## Paleta do Google Stitch

| Papel | Tema Claro | Tema Escuro |
| --- | --- | --- |
| Primária | `#005F3C` | `#7CD9A6` |
| Secundária (CTA) | `#B52603` | `#FFB4A3` |
| Superfície | `#F6FBF4` | `#101511` |
| Texto principal | `#181D19` | `#DFE4DE` |
| Borda de campo | `#6E7A71` | `#88948A` |

## Ajustes feitos para Lighthouse, PageSpeed e WAVE

- **Performance:** Tailwind Play CDN e fonte Material Symbols removidos; `css/style.css` puro, `js/script.js` com `defer`, fontes não-bloqueantes (`preload` + `display=swap`) e SVGs inline.
- **Imagens e CLS:** imagens locais otimizadas em `img/` com `width`/`height` explícitos, `srcset`/`sizes` no banner principal (`480w` no mobile e `960w` no desktop), `fetchpriority="high"` na hero e `loading="lazy"` nos avatares.
- **Acessibilidade (WCAG AA):** skip link, controles minimalistas de tamanho de texto (`A-`/`A+`) e modo escuro, `<label for>` explícito, validação inline com `aria-describedby`/`aria-invalid`, contraste auditado nos modos claro e escuro (bordas ≥ 3:1), alvos ≥ 44px, `scroll-padding-top` e `prefers-reduced-motion`.
- **SEO e Boas Práticas:** `<meta name="description">`, `theme-color`, `favicon.ico`, 1 único `<h1>` e semântica limpa.
