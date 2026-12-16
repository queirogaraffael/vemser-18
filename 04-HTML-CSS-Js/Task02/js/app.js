/**
 * Chesapeake Bistrô — app.js
 * Funcionalidades:
 *  - Modo Alto Contraste e tamanho de fonte (A- / A+) persistentes
 *  - Menu mobile acessível
 *  - Vitrine de pratos e adega com filtros + consumo assíncrono da TheMealDB API
 *  - Carrinho salvo no localStorage (múltiplos itens e quantidades)
 *  - Consulta automática de endereço via ViaCEP + previsão de entrega
 *  - Validação acessível e montagem de mensagem completa para WhatsApp
 */
(() => {
  'use strict';

  /* ---------------------------------------------------------------------- */
  /* 1. Constantes e Preferências                                           */
  /* ---------------------------------------------------------------------- */

  const RAIZ = document.documentElement;
  const WHATSAPP_LOJA = '5551999999999';

  const CHAVES = Object.freeze({
    contraste: 'chesapeake:alto-contraste',
    escala: 'chesapeake:escala-fonte',
    carrinho: 'chesapeake:carrinho',
  });

  const ESCALA = Object.freeze({ minima: 0.875, maxima: 2, passo: 0.125, padrao: 1 });
  let escalaAtual = ESCALA.padrao;
  let filtroAtual = 'todos';

  const HARMONIZACOES_CARNES = [
    'Chianti Classico Riserva',
    'Cabernet Sauvignon Reserve',
    'Brunello di Montalcino',
    'Pinot Noir Borgonha',
  ];

  const HARMONIZACOES_MASSAS = [
    'Chianti Classico Riserva',
    'Barolo Tradicional',
    'Champagne Brut Vintage',
    'Pinot Noir Borgonha',
  ];

  /** @param {string} chave @returns {string|null} */
  function lerStorage(chave) {
    try {
      return window.localStorage.getItem(chave);
    } catch {
      return null;
    }
  }

  /** @param {string} chave @param {string} valor */
  function salvarStorage(chave, valor) {
    try {
      window.localStorage.setItem(chave, valor);
    } catch {
      /* Sem suporte a armazenamento local: segue apenas na sessão atual. */
    }
  }

  function ativarFontesExternas() {
    const linkFontes = document.getElementById('google-fonts-css');
    if (linkFontes && linkFontes.media !== 'all') linkFontes.media = 'all';
  }

  function aplicarPreferenciasIniciais() {
    ativarFontesExternas();
    RAIZ.classList.toggle('alto-contraste', lerStorage(CHAVES.contraste) === '1');

    const escalaSalva = Number(lerStorage(CHAVES.escala));
    if (Number.isFinite(escalaSalva) && escalaSalva >= ESCALA.minima && escalaSalva <= ESCALA.maxima) {
      escalaAtual = escalaSalva;
      RAIZ.style.setProperty('--escala-fonte', String(escalaAtual));
    }
  }

  aplicarPreferenciasIniciais();

  /* ---------------------------------------------------------------------- */
  /* 2. Estado do Cardápio e Carrinho                                       */
  /* ---------------------------------------------------------------------- */

  const catalogo = [
    {
      id: 'carne-1',
      nome: 'Filé Wellington ao Vinho',
      categoria: 'carnes',
      categoriaRotulo: 'Carnes',
      preco: 98,
      descricao: 'Corte alto envolto em massa folhada dourada, duxelles de cogumelos e redução de vinho tinto.',
      harmonizacao: 'Cabernet Sauvignon Reserve',
      imagem: 'https://www.themealdb.com/images/media/meals/vvpprx1487325699.jpg',
    },
    {
      id: 'massa-1',
      nome: 'Fettuccine Alfredo Clássico',
      categoria: 'massas',
      categoriaRotulo: 'Massas',
      preco: 68,
      descricao: 'Massa fresca artesanal envolvida em creme de parmesão envelhecido e pimenta-do-reino moída na hora.',
      harmonizacao: 'Champagne Brut Vintage',
      imagem: 'https://www.themealdb.com/images/media/meals/uquqtu1511178042.jpg',
    },
    {
      id: 'carne-2',
      nome: 'Ossobuco Braseado de Baltimore',
      categoria: 'carnes',
      categoriaRotulo: 'Carnes',
      preco: 89,
      descricao: 'Cozido lentamente em baixa temperatura com ervas aromáticas, legumes tostados e vinho tinto seco.',
      harmonizacao: 'Chianti Classico Riserva',
      imagem: 'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg',
    },
    {
      id: 'vinho-1',
      nome: 'Chianti Classico Riserva (750 ml)',
      categoria: 'vinhos',
      categoriaRotulo: 'Vinhos & Champanhes',
      preco: 145,
      descricao: 'Tinto toscano elegante com notas de cereja madura, especiarias e taninos aveludados.',
      harmonizacao: 'Ideal para carnes braseadas e massas com ragu',
      imagem: 'img/vinho-chianti.jpg',
    },
    {
      id: 'vinho-2',
      nome: 'Cabernet Sauvignon Reserve (750 ml)',
      categoria: 'vinhos',
      categoriaRotulo: 'Vinhos & Champanhes',
      preco: 168,
      descricao: 'Encorpado e estruturado, com passagem por carvalho francês e final longo e equilibrado.',
      harmonizacao: 'Ideal para cortes nobres e reduções ao vinho',
      imagem: 'img/vinho-cabernet.jpg',
    },
    {
      id: 'vinho-3',
      nome: 'Champagne Brut Vintage (750 ml)',
      categoria: 'vinhos',
      categoriaRotulo: 'Vinhos & Champanhes',
      preco: 210,
      descricao: 'Perlage fino e persistente, notas cítricas e brioche tostado para brindar a noite.',
      harmonizacao: 'Ideal para massas cremosas e aperitivos',
      imagem: 'img/champagne-brut.jpg',
    },
  ];

  /** @returns {Array<{id: string, nome: string, preco: number, quantidade: number}>} */
  function carregarCarrinhoSalvo() {
    try {
      const bruto = lerStorage(CHAVES.carrinho);
      const parsed = bruto ? JSON.parse(bruto) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  let carrinho = carregarCarrinhoSalvo();

  function salvarCarrinho() {
    salvarStorage(CHAVES.carrinho, JSON.stringify(carrinho));
  }

  /** @param {number} valor @returns {string} */
  function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  /* ---------------------------------------------------------------------- */
  /* 3. Inicialização após DOMContentLoaded                                 */
  /* ---------------------------------------------------------------------- */

  document.addEventListener('DOMContentLoaded', () => {
    const statusAcessibilidade = document.getElementById('status-acessibilidade');
    const btnContraste = document.getElementById('btn-contraste');
    const btnsFonte = document.querySelectorAll('[data-acao="fonte-menor"], [data-acao="fonte-maior"]');
    const btnMenu = document.getElementById('btn-menu');
    const menuLista = document.getElementById('menu-lista');

    const listaPratosEl = document.getElementById('lista-pratos');
    const statusCardapioEl = document.getElementById('status-cardapio');
    const botoesFiltro = document.querySelectorAll('.btn-filtro');
    const btnCarregarApi = document.getElementById('btn-carregar-api');

    const contadorCarrinhoEl = document.getElementById('contador-carrinho');
    const listaCarrinhoEl = document.getElementById('lista-carrinho');
    const carrinhoVazioEl = document.getElementById('carrinho-vazio');
    const linhaTotalEl = document.getElementById('linha-total');
    const valorTotalEl = document.getElementById('valor-total');
    const btnLimparCarrinho = document.getElementById('btn-limpar-carrinho');
    const erroCarrinhoEl = document.getElementById('erro-carrinho');

    const formPedido = document.getElementById('form-pedido');
    const inputCep = document.getElementById('cep');
    const statusCep = document.getElementById('status-cep');
    const previsaoEntregaEl = document.getElementById('previsao-entrega');
    const inputTelefone = document.getElementById('telefone');
    const feedbackPedido = document.getElementById('feedback-pedido');
    const feedbackTexto = document.getElementById('feedback-texto');
    const feedbackResumo = document.getElementById('feedback-resumo');
    const btnEnviarWhatsapp = document.getElementById('btn-enviar-whatsapp');

    function anunciar(mensagem) {
      if (!statusAcessibilidade) return;
      statusAcessibilidade.textContent = '';
      window.setTimeout(() => {
        statusAcessibilidade.textContent = mensagem;
      }, 50);
    }

    /* --- Alto Contraste --- */
    if (btnContraste) {
      btnContraste.setAttribute('aria-pressed', String(RAIZ.classList.contains('alto-contraste')));
      btnContraste.addEventListener('click', () => {
        const ativo = RAIZ.classList.toggle('alto-contraste');
        salvarStorage(CHAVES.contraste, ativo ? '1' : '0');
        btnContraste.setAttribute('aria-pressed', String(ativo));
        anunciar(ativo ? 'Alto contraste ativado.' : 'Alto contraste desativado.');
      });
    }

    /* --- Controles discretos A- / A+ --- */
    if (btnsFonte.length) {
      const atualizarBotoesFonte = () => {
        btnsFonte.forEach((btn) => {
          const reduzir = btn.dataset.acao === 'fonte-menor';
          const noLimite = reduzir ? escalaAtual <= ESCALA.minima : escalaAtual >= ESCALA.maxima;
          btn.setAttribute('aria-disabled', String(noLimite));
        });
      };

      const alterarFonte = (direcao) => {
        const nova = Math.min(ESCALA.maxima, Math.max(ESCALA.minima, escalaAtual + direcao * ESCALA.passo));
        if (nova === escalaAtual) {
          anunciar(direcao > 0 ? 'Tamanho máximo do texto atingido.' : 'Tamanho mínimo do texto atingido.');
          return;
        }
        escalaAtual = nova;
        RAIZ.style.setProperty('--escala-fonte', String(escalaAtual));
        salvarStorage(CHAVES.escala, String(escalaAtual));
        atualizarBotoesFonte();
        anunciar(`Tamanho do texto: ${Math.round(escalaAtual * 100)}%.`);
      };

      btnsFonte.forEach((btn) => {
        const direcao = btn.dataset.acao === 'fonte-maior' ? 1 : -1;
        btn.addEventListener('click', () => alterarFonte(direcao));
      });
      atualizarBotoesFonte();
    }

    /* --- Menu Mobile --- */
    if (btnMenu && menuLista) {
      btnMenu.addEventListener('click', () => {
        const aberto = menuLista.classList.toggle('aberto');
        btnMenu.setAttribute('aria-expanded', String(aberto));
        btnMenu.setAttribute('aria-label', aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
      });

      menuLista.addEventListener('click', (evento) => {
        if (evento.target.closest('a') && menuLista.classList.contains('aberto')) {
          menuLista.classList.remove('aberto');
          btnMenu.setAttribute('aria-expanded', 'false');
          btnMenu.setAttribute('aria-label', 'Abrir menu de navegação');
        }
      });
    }

    /* --- Renderização dos Cards (sem innerHTML com strings externas) --- */
    function criarCardPrato(item) {
      const artigo = document.createElement('article');
      artigo.className = 'card-prato';

      const img = document.createElement('img');
      img.className = 'card-prato__imagem';
      img.src = item.imagem;
      img.alt = `${item.nome} — ${item.categoriaRotulo} do Chesapeake Bistrô`;
      img.width = 600;
      img.height = 450;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.addEventListener('error', () => {
        if (!img.dataset.fallback) {
          img.dataset.fallback = '1';
          img.src = 'img/hero-bistro-mobile.jpg';
        }
      });

      const corpo = document.createElement('div');
      corpo.className = 'card-prato__corpo';

      const topo = document.createElement('div');
      topo.className = 'card-prato__topo';

      const badge = document.createElement('span');
      badge.className = 'badge-categoria';
      badge.textContent = item.categoriaRotulo;

      const preco = document.createElement('span');
      preco.className = 'card-prato__preco';
      preco.textContent = formatarMoeda(item.preco);

      topo.append(badge, preco);

      const titulo = document.createElement('h3');
      titulo.className = 'card-prato__titulo';
      titulo.textContent = item.nome;

      const descricao = document.createElement('p');
      descricao.className = 'card-prato__descricao';
      descricao.textContent = item.descricao;

      const harmonizacao = document.createElement('p');
      harmonizacao.className = 'card-prato__harmonizacao';
      harmonizacao.textContent =
        item.categoria === 'vinhos' ? item.harmonizacao : `Harmoniza com: ${item.harmonizacao}`;

      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'btn btn--primario btn--largo btn-adicionar-prato';
      botao.dataset.id = item.id;
      botao.textContent = 'Adicionar ao pedido';

      corpo.append(topo, titulo, descricao, harmonizacao, botao);
      artigo.append(img, corpo);
      return artigo;
    }

    function renderizarCardapio() {
      if (!listaPratosEl) return;
      const filtrados =
        filtroAtual === 'todos' ? catalogo : catalogo.filter((item) => item.categoria === filtroAtual);

      listaPratosEl.replaceChildren(...filtrados.map(criarCardPrato));
      if (statusCardapioEl) {
        statusCardapioEl.textContent = `Exibindo ${filtrados.length} opções no cardápio.`;
      }
    }

    /* --- Carrinho (localStorage) --- */
    function renderizarCarrinho() {
      if (!listaCarrinhoEl || !carrinhoVazioEl || !linhaTotalEl || !valorTotalEl || !contadorCarrinhoEl) return;

      const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);
      const totalValor = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

      contadorCarrinhoEl.textContent = String(totalItens);
      contadorCarrinhoEl.setAttribute('aria-label', `${totalItens} ${totalItens === 1 ? 'item' : 'itens'} no pedido`);

      if (!carrinho.length) {
        listaCarrinhoEl.replaceChildren();
        carrinhoVazioEl.hidden = false;
        linhaTotalEl.hidden = true;
        if (btnLimparCarrinho) btnLimparCarrinho.hidden = true;
        return;
      }

      carrinhoVazioEl.hidden = true;
      linhaTotalEl.hidden = false;
      if (btnLimparCarrinho) btnLimparCarrinho.hidden = false;
      valorTotalEl.textContent = formatarMoeda(totalValor);

      const nos = carrinho.map((item) => {
        const li = document.createElement('li');
        li.className = 'carrinho-item';

        const info = document.createElement('div');
        info.className = 'carrinho-item__info';
        const nome = document.createElement('span');
        nome.className = 'carrinho-item__nome';
        nome.textContent = item.nome;
        const preco = document.createElement('span');
        preco.className = 'carrinho-item__preco';
        preco.textContent = `${formatarMoeda(item.preco)} cada`;
        info.append(nome, preco);

        const acoes = document.createElement('div');
        acoes.className = 'carrinho-item__acoes';

        const btnMenos = document.createElement('button');
        btnMenos.type = 'button';
        btnMenos.className = 'btn-qtd';
        btnMenos.dataset.acao = 'diminuir';
        btnMenos.dataset.id = item.id;
        btnMenos.setAttribute('aria-label', `Diminuir quantidade de ${item.nome}`);
        btnMenos.textContent = '-';

        const qtd = document.createElement('span');
        qtd.className = 'carrinho-qtd';
        qtd.textContent = String(item.quantidade);

        const btnMais = document.createElement('button');
        btnMais.type = 'button';
        btnMais.className = 'btn-qtd';
        btnMais.dataset.acao = 'aumentar';
        btnMais.dataset.id = item.id;
        btnMais.setAttribute('aria-label', `Aumentar quantidade de ${item.nome}`);
        btnMais.textContent = '+';

        const btnRemover = document.createElement('button');
        btnRemover.type = 'button';
        btnRemover.className = 'btn-qtd';
        btnRemover.dataset.acao = 'remover';
        btnRemover.dataset.id = item.id;
        btnRemover.setAttribute('aria-label', `Remover ${item.nome} do pedido`);
        btnRemover.textContent = 'Remover';

        acoes.append(btnMenos, qtd, btnMais, btnRemover);
        li.append(info, acoes);
        return li;
      });

      listaCarrinhoEl.replaceChildren(...nos);
    }

    function adicionarAoCarrinho(id) {
      const produto = catalogo.find((p) => p.id === id);
      if (!produto) return;

      const existente = carrinho.find((item) => item.id === id);
      if (existente) existente.quantidade += 1;
      else carrinho.push({ id: produto.id, nome: produto.nome, preco: produto.preco, quantidade: 1 });

      salvarCarrinho();
      renderizarCarrinho();
      if (erroCarrinhoEl) erroCarrinhoEl.textContent = '';
      anunciar(`${produto.nome} adicionado ao pedido.`);
    }

    listaPratosEl?.addEventListener('click', (evento) => {
      const botao = evento.target.closest('.btn-adicionar-prato');
      if (!botao) return;
      adicionarAoCarrinho(botao.dataset.id);
    });

    listaCarrinhoEl?.addEventListener('click', (evento) => {
      const botao = evento.target.closest('.btn-qtd');
      if (!botao) return;
      const { acao, id } = botao.dataset;
      const item = carrinho.find((i) => i.id === id);
      if (!item) return;

      if (acao === 'aumentar') item.quantidade += 1;
      else if (acao === 'diminuir') item.quantidade -= 1;
      else if (acao === 'remover') item.quantidade = 0;

      carrinho = carrinho.filter((i) => i.quantidade > 0);
      salvarCarrinho();
      renderizarCarrinho();
    });

    btnLimparCarrinho?.addEventListener('click', () => {
      carrinho = [];
      salvarCarrinho();
      renderizarCarrinho();
      anunciar('Pedido limpo.');
    });

    /* --- Filtros --- */
    botoesFiltro.forEach((btn) => {
      btn.addEventListener('click', () => {
        botoesFiltro.forEach((b) => b.setAttribute('aria-pressed', 'false'));
        btn.setAttribute('aria-pressed', 'true');
        filtroAtual = btn.dataset.filtro || 'todos';
        renderizarCardapio();
      });
    });

    /* --- Consumo assíncrono da TheMealDB API (Promise.all) --- */
    async function carregarNovosPratosApi() {
      if (!btnCarregarApi) return;
      btnCarregarApi.disabled = true;
      btnCarregarApi.textContent = 'Buscando pratos...';

      try {
        const [resCarnes, resMassas] = await Promise.all([
          fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Beef'),
          fetch('https://www.themealdb.com/api/json/v1/1/filter.php?c=Pasta'),
        ]);

        if (!resCarnes.ok || !resMassas.ok) {
          throw new Error('Falha ao consultar o cardápio na API.');
        }

        const [dadosCarnes, dadosMassas] = await Promise.all([resCarnes.json(), resMassas.json()]);
        const existentes = new Set(catalogo.map((item) => item.nome.toLowerCase()));

        const escolherNovo = (lista, categoria, rotulo, harmonizacoes, precoBase) => {
          const candidatos = (lista?.meals || []).filter((m) => !existentes.has(m.strMeal.toLowerCase()));
          if (!candidatos.length) return null;
          const escolhido = candidatos[Math.floor(Math.random() * candidatos.length)];
          existentes.add(escolhido.strMeal.toLowerCase());
          return {
            id: `api-${escolhido.idMeal}`,
            nome: escolhido.strMeal,
            categoria,
            categoriaRotulo: rotulo,
            preco: precoBase + (Number(escolhido.idMeal.slice(-2)) % 25),
            descricao:
              categoria === 'carnes'
                ? 'Preparo especial da casa selecionado em tempo real da cozinha do bistrô.'
                : 'Massa artesanal preparada sob encomenda com ingredientes selecionados.',
            harmonizacao: harmonizacoes[Math.floor(Math.random() * harmonizacoes.length)],
            imagem: escolhido.strMealThumb,
          };
        };

        const novos = [
          escolherNovo(dadosCarnes, 'carnes', 'Carnes', HARMONIZACOES_CARNES, 79),
          escolherNovo(dadosMassas, 'massas', 'Massas', HARMONIZACOES_MASSAS, 64),
        ].filter(Boolean);

        if (!novos.length) {
          anunciar('Todos os pratos disponíveis na API já foram carregados.');
          return;
        }

        catalogo.push(...novos);
        renderizarCardapio();
        anunciar(`${novos.length} novos pratos carregados no cardápio.`);
      } catch (erro) {
        console.error('Erro TheMealDB:', erro);
        if (statusCardapioEl) {
          statusCardapioEl.textContent = 'Não foi possível carregar novos pratos agora.';
        }
      } finally {
        btnCarregarApi.disabled = false;
        btnCarregarApi.textContent = '+ Carregar novos pratos (API)';
      }
    }

    btnCarregarApi?.addEventListener('click', carregarNovosPratosApi);

    /* --- ViaCEP + Previsão de Entrega --- */
    function definirErro(campo, mensagem) {
      if (!campo) return;
      campo.setAttribute('aria-invalid', 'true');
      const erroEl = document.getElementById(`erro-${campo.id}`);
      if (erroEl) erroEl.textContent = mensagem;
    }

    function limparErro(campo) {
      if (!campo) return;
      campo.removeAttribute('aria-invalid');
      const erroEl = document.getElementById(`erro-${campo.id}`);
      if (erroEl) erroEl.textContent = '';
    }

    async function consultarCep(cepLimpo) {
      if (statusCep) statusCep.textContent = 'Buscando CEP...';
      if (previsaoEntregaEl) previsaoEntregaEl.hidden = true;
      limparErro(inputCep);

      try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
        if (!resposta.ok) throw new Error('Falha ao consultar ViaCEP.');

        const dados = await resposta.json();
        if (dados.erro) {
          definirErro(inputCep, 'CEP não encontrado. Confira os números digitados.');
          return;
        }

        const logradouro = document.getElementById('logradouro');
        const bairro = document.getElementById('bairro');
        const cidade = document.getElementById('cidade');

        if (logradouro) logradouro.value = dados.logradouro || '';
        if (bairro) bairro.value = dados.bairro || '';
        if (cidade) cidade.value = `${dados.localidade}/${dados.uf}`;

        [logradouro, bairro, cidade].forEach(limparErro);

        if (previsaoEntregaEl) {
          const local = dados.bairro ? `${dados.bairro}, ${dados.localidade}` : `${dados.localidade}/${dados.uf}`;
          previsaoEntregaEl.textContent = `Entrega disponível para ${local} · Tempo estimado: 40 min`;
          previsaoEntregaEl.hidden = false;
        }
      } catch (erro) {
        console.error('Erro ViaCEP:', erro);
        definirErro(inputCep, 'Não foi possível consultar o CEP. Preencha manualmente.');
      } finally {
        if (statusCep) statusCep.textContent = '';
      }
    }

    inputCep?.addEventListener('input', (evento) => {
      const valor = evento.target.value.replace(/\D/g, '').replace(/^(\d{5})(\d)/, '$1-$2').slice(0, 9);
      evento.target.value = valor;
      const digitos = valor.replace(/\D/g, '');
      if (digitos.length === 8) consultarCep(digitos);
    });

    inputTelefone?.addEventListener('input', (evento) => {
      evento.target.value = evento.target.value
        .replace(/\D/g, '')
        .replace(/^(\d{2})(\d)/, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2')
        .slice(0, 15);
    });

    /* --- Validação e Envio para WhatsApp --- */
    function validarPedido() {
      let valido = true;
      let primeiroErro = null;

      if (!carrinho.length) {
        if (erroCarrinhoEl) {
          erroCarrinhoEl.textContent = 'Adicione pelo menos um prato ou bebida do cardápio antes de confirmar.';
        }
        valido = false;
      } else if (erroCarrinhoEl) {
        erroCarrinhoEl.textContent = '';
      }

      const obrigatorios = [
        { id: 'nome', msg: 'Informe seu nome completo (mínimo 3 caracteres).' },
        { id: 'telefone', msg: 'Informe seu WhatsApp com DDD.' },
        { id: 'email', msg: 'Informe um e-mail válido.' },
        { id: 'cep', msg: 'Informe um CEP válido com 8 dígitos.' },
        { id: 'numero', msg: 'Informe o número do endereço.' },
        { id: 'logradouro', msg: 'Informe a rua ou avenida.' },
        { id: 'bairro', msg: 'Informe o bairro.' },
        { id: 'cidade', msg: 'Informe a cidade e UF.' },
      ];

      obrigatorios.forEach(({ id, msg }) => {
        const campo = document.getElementById(id);
        if (!campo) return;
        const invalido = !campo.checkValidity() || (id === 'cep' && campo.value.replace(/\D/g, '').length !== 8);
        if (invalido) {
          definirErro(campo, msg);
          valido = false;
          if (!primeiroErro) primeiroErro = campo;
        } else {
          limparErro(campo);
        }
      });

      const pagamento = formPedido?.querySelector('input[name="pagamento"]:checked');
      const erroPagamento = document.getElementById('erro-pagamento');
      if (!pagamento) {
        if (erroPagamento) erroPagamento.textContent = 'Selecione a forma de pagamento.';
        valido = false;
        if (!primeiroErro) primeiroErro = formPedido?.querySelector('input[name="pagamento"]');
      } else if (erroPagamento) {
        erroPagamento.textContent = '';
      }

      primeiroErro?.focus();
      return valido;
    }

    formPedido?.addEventListener('submit', (evento) => {
      evento.preventDefault();
      if (feedbackPedido) feedbackPedido.hidden = true;
      if (!validarPedido()) return;

      const dados = new FormData(formPedido);
      const nome = String(dados.get('nome') || '').trim();
      const telefone = String(dados.get('telefone') || '').trim();
      const cep = String(dados.get('cep') || '').trim();
      const logradouro = String(dados.get('logradouro') || '').trim();
      const numero = String(dados.get('numero') || '').trim();
      const bairro = String(dados.get('bairro') || '').trim();
      const cidade = String(dados.get('cidade') || '').trim();
      const pagamento = String(dados.get('pagamento') || '').trim();
      const observacoes = String(dados.get('observacoes') || '').trim();

      const totalValor = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
      const linhasItens = carrinho
        .map((item) => `• ${item.quantidade}x ${item.nome} (${formatarMoeda(item.preco * item.quantidade)})`)
        .join('\n');

      const mensagemWhatsapp = [
        'Olá! Gostaria de fazer um pedido no *Chesapeake Bistrô*:',
        '',
        linhasItens,
        `*Total:* ${formatarMoeda(totalValor)}`,
        '',
        `*Cliente:* ${nome} — ${telefone}`,
        `*Entrega:* ${logradouro}, ${numero} — ${bairro}, ${cidade} (CEP ${cep})`,
        `*Pagamento:* ${pagamento}`,
        observacoes ? `*Observações:* ${observacoes}` : '',
      ]
        .filter(Boolean)
        .join('\n');

      const urlWhatsapp = `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagemWhatsapp)}`;

      if (btnEnviarWhatsapp) {
        btnEnviarWhatsapp.href = urlWhatsapp;
      }
      if (feedbackTexto) {
        feedbackTexto.textContent = `Pedido confirmado, ${nome}!`;
      }
      if (feedbackResumo) {
        feedbackResumo.textContent = `Total de ${formatarMoeda(totalValor)} para entrega em ${logradouro}, ${numero} (${bairro}). O WhatsApp foi aberto com o resumo completo.`;
      }
      if (feedbackPedido) {
        feedbackPedido.hidden = false;
        feedbackPedido.focus();
      }

      window.open(urlWhatsapp, '_blank', 'noopener,noreferrer');
    });

    /* --- Inicialização --- */
    const anoEl = document.getElementById('ano-atual');
    if (anoEl) anoEl.textContent = String(new Date().getFullYear());
    renderizarCardapio();
    renderizarCarrinho();
  });
})();
