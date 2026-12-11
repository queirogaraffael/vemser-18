# VidaClara Saúde — Mini site de plano de saúde acessível (WCAG 2.2 AA)

Projeto do Estudo Dirigido **Vem Ser 18 — HTML, CSS e JavaScript (Vanilla)**.
Operadora **fictícia**, criada apenas para fins educacionais. Todos os textos, preços, prazos, telefones e registros são inventados.

## Como abrir

Não há dependências nem etapa de build. Abra `index.html` no navegador.

## Estrutura

```
Task01/
├── index.html          Página inicial: apresentação, banner, diferenciais e canais de emergência
├── planos.html         Modalidades, tabela de carências e glossário
├── contato.html        Cotação e atendimento (formulário com revisão antes do envio)
├── favicon.svg
├── css/style.css       Folha de estilos única (variáveis, responsivo, estados)
├── js/script.js        Script único (A+/A-, alto contraste, filtro de imagens, formulário)
└── img/
    ├── logo.svg
    ├── banner-atendimento.jpg   (decorativa)
    ├── etapa-guia.jpg           (informativa)
    ├── etapa-rede.jpg           (informativa)
    └── etapa-agendamento.jpg    (informativa)
```

## 1. Pesquisa prévia

### 1.1 Níveis WCAG no contexto de saúde

| Nível WCAG | Foco técnico principal | Exemplo prático em plano de saúde | Impacto para usuários reais |
| --- | --- | --- | --- |
| **A** | Requisitos indispensáveis: navegação por teclado, alternativas textuais para imagens, rótulos explícitos em campos, estrutura semântica. | Botão de ligação de emergência alcançável por Tab e com nome claro; todo campo do formulário de cotação com `<label for>`; imagens das etapas com `alt`. | Sem este nível, quem usa leitor de tela, teclado ou comando de voz fica bloqueado e não consegue pedir atendimento. |
| **AA** | Padrão legal e prático adotado globalmente: contraste mínimo de 4.5:1 (texto) e 3:1 (componentes), texto ampliável a 200% sem perda de conteúdo, reflow, foco visível, alvos de toque adequados. | Texto da tabela de carências com contraste acima de 4.5:1; indicador de foco evidente ao navegar entre planos e campos; mensagens de erro em texto. | Pessoas com baixa visão, idosos, usuários sob luz solar forte ou com tremor nas mãos conseguem ler e operar o site. |
| **AAA** | Nível aprofundado: contraste 7:1, linguagem simplificada, ausência de interrupções, ajuda contextual. | Glossário de "carência", "coparticipação" e "sinistralidade" (presente em `planos.html`); modo de alto contraste. | Beneficia pessoas com deficiência cognitiva, daltonismo acentuado e baixa literacia em momentos de vulnerabilidade. |

**Critérios de sucesso aplicados neste projeto (A e AA)**

| Critério | Como foi atendido |
| --- | --- |
| 1.1.1 Conteúdo não textual (A) | `alt` descritivo nas imagens informativas e `alt=""` nas decorativas. |
| 1.3.1 Informações e relações (A) | Landmarks, hierarquia de títulos, `caption` e `th scope` na tabela, `fieldset`/`legend` nos grupos. |
| 1.3.5 Identificar finalidade da entrada (AA) | `autocomplete` em nome, e-mail, telefone, nascimento e CEP. |
| 1.4.3 Contraste mínimo (AA) | Todos os pares de cor auditados (seção 1.2). |
| 1.4.4 Redimensionar texto (AA) | Unidades em `rem`; botões A+/A- até 200%; layout sem corte. |
| 1.4.10 Reflow (AA) | Grades fluidas; sem rolagem horizontal a 320px (a tabela rola dentro do próprio contêiner). |
| 1.4.11 Contraste não textual (AA) | Bordas de campos, foco e faixas de cartões com 3:1 ou mais. |
| 1.4.12 Espaçamento de texto (AA) | `line-height` 1.6; sem alturas fixas em blocos de texto. |
| 2.1.1 Teclado (A) | Todos os controles são nativos (`a`, `button`, `input`). |
| 2.4.1 Ignorar blocos (A) | Skip link para `#conteudo-principal`. |
| 2.4.2 Título da página (A) | `<title>` único por página. |
| 2.4.7 Foco visível (AA) | `:focus-visible` com anel duplo. |
| 2.4.11 Foco não obscurecido (AA, WCAG 2.2) | Sem cabeçalho fixo; `scroll-padding-top`. |
| 2.5.3 Rótulo no nome (A) | O nome acessível dos botões contém o texto visível. |
| 2.5.8 Tamanho do alvo (AA, WCAG 2.2) | `min-height` e `min-width` de 44px. |
| 3.1.1 Idioma da página (A) | `<html lang="pt-BR">`. |
| 3.3.1 / 3.3.3 Erros (A / AA) | Mensagens em texto, com sugestão de correção. |
| 3.3.4 Prevenção de erros (AA) | Tela de revisão com "Voltar e editar" antes de confirmar. |
| 4.1.2 Nome, função, valor (A) | Elementos nativos; `aria-pressed`, `aria-current`, `aria-describedby` quando pertinentes. |

### 1.2 Psicologia das cores e contraste

| Cor | Significado no setor de saúde | Uso no projeto | Valor |
| --- | --- | --- | --- |
| Azul | Confiança, serenidade, profissionalismo | Cor primária: links, botões, navegação | `#0B5C8A` |
| Verde | Bem-estar e prevenção | Faixa superior dos cartões, selo do logotipo | `#1E7A4C` |
| Branco / off-white | Clareza e higiene | Fundos | `#FFFFFF`, `#F3F8FB` |
| Vermelho escuro | Alerta e urgência (sempre com texto e ícone, nunca só a cor) | Emergência, erros | `#A4261F` |
| Azul-petróleo escuro | Seriedade e legibilidade | Rodapé, cabeçalho da tabela | `#10304A`, `#08425F` |
| Cinza-azulado | Neutro, apoio | Texto (`#1B2733`), texto secundário (`#445468`), bordas (`#5C6D7E`) | — |

Razões de contraste calculadas com a fórmula de luminância relativa da WCAG (conferidas também por script):

| Combinação | Razão | Mínimo | Resultado |
| --- | --- | --- | --- |
| Texto `#1B2733` sobre `#FFFFFF` | 15,17:1 | 4,5:1 | Passa |
| Texto `#1B2733` sobre `#F3F8FB` | 14,18:1 | 4,5:1 | Passa |
| Texto secundário `#445468` sobre `#FFFFFF` | 7,74:1 | 4,5:1 | Passa |
| Texto secundário `#445468` sobre `#F3F8FB` | 7,23:1 | 4,5:1 | Passa |
| Link `#0B5C8A` sobre `#FFFFFF` | 7,21:1 | 4,5:1 | Passa |
| Link `#0B5C8A` sobre `#F3F8FB` | 6,74:1 | 4,5:1 | Passa |
| Branco sobre botão `#0B5C8A` | 7,21:1 | 4,5:1 | Passa |
| Branco sobre `#08425F` (hover, cabeçalho da tabela) | 10,74:1 | 4,5:1 | Passa |
| Branco sobre botão de alerta `#A4261F` | 7,30:1 | 4,5:1 | Passa |
| Erro `#A4261F` sobre `#FFFFFF` | 7,30:1 | 4,5:1 | Passa |
| Erro `#A4261F` sobre fundo `#FDF1F0` | 6,61:1 | 4,5:1 | Passa |
| Branco sobre rodapé `#10304A` | 13,60:1 | 4,5:1 | Passa |
| Borda de campo `#5C6D7E` sobre `#FFFFFF` | 5,32:1 | 3:1 | Passa |
| Faixa verde `#1E7A4C` sobre `#FFFFFF` | 5,33:1 | 3:1 | Passa |
| Foco: contorno `#1B2733` sobre `#FFFFFF` | 15,17:1 | 3:1 | Passa |
| Foco: anel `#FFBF47` sobre rodapé `#10304A` | 8,29:1 | 3:1 | Passa |
| Alto contraste: branco sobre `#000000` | 21,00:1 | 7:1 | Passa (AAA) |
| Alto contraste: `#FFD966` sobre `#000000` | 15,37:1 | 7:1 | Passa (AAA) |

Nenhum texto é colocado sobre imagem; as imagens não contêm texto embutido.

### 1.3 Tipografia

Fonte escolhida: **Atkinson Hyperlegible** (Google Fonts), criada pelo Braille Institute para maximizar a distinção entre letras parecidas (como `I`, `l` e `1`), o que ajuda pessoas com baixa visão. Diferente da Montserrat usada na Aula01.

- Os `<link rel="preconnect">` para `fonts.googleapis.com` e `fonts.gstatic.com` estão em todas as páginas.
- Usa `display=swap`: o texto aparece imediatamente com a fonte do sistema e troca quando a fonte carrega.
- No CSS: `--fonte-base: "Atkinson Hyperlegible", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;`.

## 2. Decisões de implementação

- **HTML nativo antes de ARIA.** ARIA só onde agrega: `aria-current`, `aria-pressed`, `aria-describedby`, `aria-labelledby`, `aria-required` e `role="status"`.
- **Logo sem leitura duplicada.** O logotipo fica dentro do link da página inicial, com `alt=""`, ao lado do nome em texto visível. O leitor de tela lê "VidaClara Saúde" uma vez.
- **`aria-pressed` só em alternâncias.** Alto contraste e filtro de imagens são alternâncias. A+ e A- são ações; o novo tamanho é anunciado por uma região `role="status"`.
- **Preferências persistentes.** Tamanho, contraste e filtro ficam no `localStorage` e são aplicados no `<head>`, antes da pintura, para não haver "piscada" ao trocar de página.
- **Validação nativa + mensagens acessíveis.** Os atributos `required`, `type`, `pattern`, `minlength`, `inputmode` e `autocomplete` ficam no HTML. O JavaScript usa a Constraint Validation API e troca os balões do navegador por mensagens em texto.
- **Sem backend.** O formulário não envia nada: valida, mostra o resumo para conferência e exibe uma confirmação simulada.
- **Sem JavaScript.** O conteúdo continua legível; os botões de acessibilidade são ocultados.
- **Cabeçalho, rodapé e `<head>` idênticos** nas 3 páginas, exceto `aria-current` e `<title>`/descrição.

## 3. Respostas às reflexões

**Q1 — Erros de preenchimento.** Cada campo tem uma mensagem de erro em texto ("Erro: ..."), ligada ao campo por `aria-describedby`, e `aria-invalid="true"` nos campos de texto. Ao enviar com erros, um resumo no topo recebe o foco e lista cada problema com link para o campo. A cor vermelha é só reforço: há texto, borda mais grossa e a mensagem diz como corrigir. O CPF tem validação dos dígitos verificadores.

**Q2 — Tabelas de carência.** `<caption>` descreve a tabela; `<thead>` com `<th scope="col">` nomeia as colunas; cada linha começa com `<th scope="row">` (a cobertura). O leitor de tela anuncia "Parto, Prazo de carência, 300 dias". O contêiner rolável é uma região nomeada com `tabindex="0"`, para quem usa só teclado.

**Q3 — Imagens médicas e decoração.** A foto decorativa do banner usa `alt=""` (o leitor de tela ignora). Um infográfico de "como emitir a guia" é informativo: o `alt` deve dar o conteúdo, por exemplo "Passo 1: abra o aplicativo e escolha 'Solicitar guia'. Passo 2: informe o procedimento. Passo 3: baixe a autorização." Se o texto for longo, deve aparecer também como texto na página. No projeto, as imagens das etapas têm `alt` descritivo.

**Q4 — Movimento.** Não há carrossel nem animações automáticas. As transições (cor dos botões) e a rolagem suave só existem dentro de `@media (prefers-reduced-motion: no-preference)`. Com `reduce`, o CSS define `animation: none`, `transition: none` e `scroll-behavior: auto`.

**Q5 — Falhas críticas e reversibilidade.** A WCAG 3.3.4 (AA) recomenda, para ações financeiras ou legais, que o envio seja reversível, verificado ou confirmado. O projeto mostra um resumo legível de tudo o que foi preenchido, permite "Voltar e editar" com os dados preservados e só conclui após "Confirmar envio". A 3.3.7 (Entrada redundante, WCAG 2.2) também é respeitada: nada é pedido duas vezes.
