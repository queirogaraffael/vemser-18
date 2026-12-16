# Chesapeake Bistrô — Alta Gastronomia & Delivery

Mini site institucional e de pedidos online desenvolvido para a **Task02** do módulo de HTML, CSS e JavaScript (Vem Ser 18), inspirado na arquitetura de `Aula04/miniSite` e na estética de alta gastronomia da série *Hannibal*.

## Funcionalidades

- **Vitrine de Cardápio com Cards e Filtros:** exibição de pratos e rótulos da adega com filtros por categoria (`Todos`, `Carnes`, `Massas` e `Vinhos & Champanhes`), notas de harmonização e anúncio dinâmico para leitores de tela (`aria-live="polite"`).
- **Consumo de APIs e JS Assíncrono:**
  - **TheMealDB API:** o botão **"+ Carregar novos pratos (API)"** consulta `Beef` e `Pasta` em paralelo com `fetch`, `async/await` e `Promise.all`, adicionando novos pratos sem duplicatas.
  - **ViaCEP API:** ao preencher os 8 dígitos do CEP, busca automaticamente `Rua`, `Bairro` e `Cidade/UF` e exibe a previsão de entrega para a região.
- **Carrinho persistente (`localStorage`):** permite adicionar múltiplos pratos e bebidas, ajustar quantidades (`-` / `+`), remover itens e calcular o total automaticamente.
- **Integração com WhatsApp (`wa.me`):**
  - Botão no cabeçalho e rodapé com mensagem pronta para atendimento.
  - Botão único **"Confirmar e enviar pelo WhatsApp"** no formulário, que valida os dados e abre o WhatsApp com o resumo completo (itens, quantidades, valor total, endereço e pagamento).
- **Acessibilidade e Responsividade:**
  - Modo **Alto Contraste** (WCAG AAA) e controles discretos **`A-` / `A+`** salvos no `localStorage`.
  - Skip link, menu mobile acessível (`aria-expanded`), alvos mínimos de `44px`, `:focus-visible`, `@media (prefers-reduced-motion: reduce)` e layout responsivo mobile-first (cards empilhados no celular e layout lado a lado no formulário em telas maiores).

## Estrutura de Pastas

```text
Task02/
├── css/
│   └── style.css               # Estilos responsivos, paleta borgonha/creme e Alto Contraste
├── img/
│   ├── hero-bistro.jpg         # Imagem principal (desktop)
│   ├── hero-bistro-mobile.jpg  # Imagem principal otimizada (mobile / srcset)
│   ├── vinho-chianti.jpg       # Adega: Chianti Classico Riserva
│   ├── vinho-cabernet.jpg      # Adega: Cabernet Sauvignon Reserve
│   └── champagne-brut.jpg      # Adega: Champagne Brut Vintage
├── js/
│   └── app.js                  # Lógica assíncrona, carrinho, ViaCEP, WhatsApp e acessibilidade
├── favicon.svg                 # Ícone da aba do navegador
├── index.html                  # Estrutura semântica da aplicação
└── README.md                   # Documentação do projeto
```

## Como executar

1. Clone ou baixe o repositório.
2. Abra a pasta `04-HTML-CSS-Js/Task02/` no VS Code.
3. Clique com o botão direito em `index.html` e selecione **Open with Live Server** (recomendado para evitar bloqueios ao consultar as APIs externas).

## Tecnologias

- **HTML5** semântico e acessível (WCAG 2.2 AA)
- **CSS3** (Custom Properties, Grid, Flexbox, `prefers-reduced-motion`)
- **JavaScript (Vanilla)** com `fetch`, `async/await`, `Promise.all` e `localStorage`
- **APIs:** [TheMealDB](https://www.themealdb.com/) e [ViaCEP](https://viacep.com.br/)
