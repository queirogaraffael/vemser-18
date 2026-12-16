# Chesapeake Bistrô — Alta Gastronomia & Delivery

Mini site responsivo e acessível desenvolvido na **Task02** (`04-HTML-CSS-Js/Task02`), tendo como base a arquitetura da `Aula04/miniSite`.

## Como abrir

Abra `index.html` com o **Live Server** (ou outro servidor HTTP local) para testar o consumo assíncrono das APIs sem bloqueios.

## Funcionalidades

- **Cards com filtros e API assíncrona:** categorias `Todos`, `Carnes`, `Massas` e `Vinhos & Champanhes`. O botão **"+ Carregar novos pratos (API)"** consome a **TheMealDB API** (`Beef` e `Pasta`) em paralelo usando `fetch` + `async/await` + `Promise.all`.
- **Carrinho no `localStorage`:** permite adicionar múltiplos pratos e rótulos da adega, ajustar quantidades (`-` / `+`) e calcular o total automaticamente.
- **ViaCEP no formulário:** preenche `Rua`, `Bairro` e `Cidade/UF` automaticamente ao digitar 8 dígitos no CEP e exibe a previsão de entrega.
- **WhatsApp com mensagem pronta:** link direto no cabeçalho/rodapé para dúvidas e botão pós-confirmação que envia o pedido completo (itens, quantidades, total, endereço e pagamento).
- **Acessibilidade e Responsividade:** modo **Alto Contraste**, controles discretos **`A-` / `A+`**, skip link, menu mobile acessível, alvos ≥ 44px e `prefers-reduced-motion`.
