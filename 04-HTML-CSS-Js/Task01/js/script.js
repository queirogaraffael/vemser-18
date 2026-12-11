/**
 * VidaClara Saúde — script.js (compartilhado pelas 3 páginas)
 *
 * Recursos:
 *  - Tamanho do texto (A+ / A-), alto contraste e filtro de imagens, com
 *    preferências salvas no navegador;
 *  - Ano dinâmico no rodapé;
 *  - Formulário de cotação com validação acessível, revisão e confirmação
 *    (simulação: nenhum dado sai do navegador).
 *
 * Este arquivo é carregado no <head> (sem defer) para aplicar as preferências
 * salvas antes da primeira pintura e evitar "piscar" de tema. Tudo que
 * depende do DOM só roda após DOMContentLoaded.
 */
(() => {
  'use strict';

  /* ---------------------------------------------------------------------- */
  /* Constantes                                                             */
  /* ---------------------------------------------------------------------- */

  const RAIZ = document.documentElement;

  const CHAVES = Object.freeze({
    escala: 'vidaclara:escala-fonte',
    contraste: 'vidaclara:alto-contraste',
    filtro: 'vidaclara:filtro-imagem',
  });

  const CLASSES = Object.freeze({
    contraste: 'alto-contraste',
    filtro: 'filtro-imagem',
  });

  const ESCALA = Object.freeze({ minima: 0.875, maxima: 2, passo: 0.125, padrao: 1 });

  const MODALIDADES_VALIDAS = Object.freeze(['individual', 'familiar', 'empresarial']);
  const TIPOS_DE_TEXTO = Object.freeze(['text', 'email', 'tel', 'textarea']);
  const ATRASO_ANUNCIO_MS = 50;

  /* ---------------------------------------------------------------------- */
  /* Armazenamento (pode estar indisponível em modo privado)                */
  /* ---------------------------------------------------------------------- */

  /**
   * @param {string} chave
   * @returns {string|null}
   */
  function lerPreferencia(chave) {
    try {
      return window.localStorage.getItem(chave);
    } catch {
      return null;
    }
  }

  /**
   * @param {string} chave
   * @param {string} valor
   */
  function salvarPreferencia(chave, valor) {
    try {
      window.localStorage.setItem(chave, valor);
    } catch {
      /* Sem armazenamento: a preferência vale apenas nesta página. */
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Preferências visuais (executadas imediatamente, antes da pintura)      */
  /* ---------------------------------------------------------------------- */

  const estado = { escala: ESCALA.padrao };

  /**
   * @param {number} valor
   * @returns {number} valor limitado ao intervalo permitido
   */
  function limitarEscala(valor) {
    if (!Number.isFinite(valor)) return ESCALA.padrao;
    return Math.min(ESCALA.maxima, Math.max(ESCALA.minima, valor));
  }

  /** @param {number} escala */
  function aplicarEscala(escala) {
    estado.escala = escala;
    RAIZ.style.setProperty('--escala-fonte', String(escala));
  }

  function aplicarPreferenciasSalvas() {
    RAIZ.classList.replace('sem-js', 'com-js');

    const escalaSalva = lerPreferencia(CHAVES.escala);
    if (escalaSalva !== null) aplicarEscala(limitarEscala(Number(escalaSalva)));

    RAIZ.classList.toggle(CLASSES.contraste, lerPreferencia(CHAVES.contraste) === '1');
    RAIZ.classList.toggle(CLASSES.filtro, lerPreferencia(CHAVES.filtro) === '1');
  }

  aplicarPreferenciasSalvas();

  /* ---------------------------------------------------------------------- */
  /* Utilidades de DOM                                                      */
  /* ---------------------------------------------------------------------- */

  /**
   * Anuncia uma mensagem para leitores de tela (região role="status").
   * @param {string} mensagem
   */
  function anunciar(mensagem) {
    const regiao = document.getElementById('aviso-acessibilidade');
    if (!regiao) return;
    regiao.textContent = '';
    window.setTimeout(() => {
      regiao.textContent = mensagem;
    }, ATRASO_ANUNCIO_MS);
  }

  /**
   * Move o foco para um elemento não interativo (ex.: título de painel).
   * @param {HTMLElement|null} elemento
   */
  function focar(elemento) {
    elemento?.focus();
  }

  /* ---------------------------------------------------------------------- */
  /* Barra de acessibilidade                                                */
  /* ---------------------------------------------------------------------- */

  function iniciarTamanhoFonte() {
    const botoes = document.querySelectorAll('[data-acao="fonte-menor"], [data-acao="fonte-maior"]');
    if (!botoes.length) return;

    const atualizarEstadoDosBotoes = () => {
      botoes.forEach((botao) => {
        const reduzir = botao.dataset.acao === 'fonte-menor';
        const noLimite = reduzir ? estado.escala <= ESCALA.minima : estado.escala >= ESCALA.maxima;
        botao.setAttribute('aria-disabled', String(noLimite));
      });
    };

    const alterarEscala = (direcao) => {
      const nova = limitarEscala(estado.escala + direcao * ESCALA.passo);
      if (nova === estado.escala) {
        anunciar(direcao > 0 ? 'Tamanho máximo do texto atingido.' : 'Tamanho mínimo do texto atingido.');
        return;
      }
      aplicarEscala(nova);
      salvarPreferencia(CHAVES.escala, String(nova));
      atualizarEstadoDosBotoes();
      anunciar(`Tamanho do texto: ${Math.round(nova * 100)}%.`);
    };

    botoes.forEach((botao) => {
      const direcao = botao.dataset.acao === 'fonte-maior' ? 1 : -1;
      botao.addEventListener('click', () => alterarEscala(direcao));
    });

    atualizarEstadoDosBotoes();
  }

  /**
   * Botões de alternância (aria-pressed) que ligam/desligam uma classe em <html>.
   * Vários botões com a mesma ação ficam sincronizados.
   * @param {{acao: string, classe: string, chave: string, ativado: string, desativado: string}} opcoes
   */
  function iniciarAlternancia({ acao, classe, chave, ativado, desativado }) {
    const botoes = document.querySelectorAll(`[data-acao="${acao}"]`);
    if (!botoes.length) return;

    const sincronizar = (ativo) => {
      botoes.forEach((botao) => botao.setAttribute('aria-pressed', String(ativo)));
    };

    sincronizar(RAIZ.classList.contains(classe));

    botoes.forEach((botao) => {
      botao.addEventListener('click', () => {
        const ativo = RAIZ.classList.toggle(classe);
        salvarPreferencia(chave, ativo ? '1' : '0');
        sincronizar(ativo);
        anunciar(ativo ? ativado : desativado);
      });
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Rodapé                                                                 */
  /* ---------------------------------------------------------------------- */

  function iniciarAnoRodape() {
    document.getElementById('ano-atual')?.replaceChildren(String(new Date().getFullYear()));
  }

  /* ---------------------------------------------------------------------- */
  /* Formulário de cotação                                                  */
  /* ---------------------------------------------------------------------- */

  /**
   * Valida os dígitos verificadores de um CPF.
   * @param {string} valor CPF com ou sem pontuação
   * @returns {boolean}
   */
  function cpfValido(valor) {
    const digitos = valor.replace(/\D/g, '');
    if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

    const calcularDigito = (quantidade) => {
      let soma = 0;
      for (let i = 0; i < quantidade; i += 1) {
        soma += Number(digitos[i]) * (quantidade + 1 - i);
      }
      const resto = (soma * 10) % 11;
      return resto === 10 ? 0 : resto;
    };

    return calcularDigito(9) === Number(digitos[9]) && calcularDigito(10) === Number(digitos[10]);
  }

  /**
   * Texto do rótulo (ou legenda) sem o sufixo "(obrigatório)/(opcional)".
   * @param {Element} unidade elemento com data-campo
   * @returns {string}
   */
  function rotuloDe(unidade) {
    const alvo = unidade.querySelector('legend, label');
    if (!alvo) return '';
    const copia = alvo.cloneNode(true);
    copia.querySelectorAll('.campo__status').forEach((no) => no.remove());
    return copia.textContent.trim();
  }

  /**
   * Converte a validade nativa do navegador em uma mensagem clara em português.
   * @param {HTMLInputElement|HTMLTextAreaElement} controle
   * @param {string} rotulo
   * @returns {string}
   */
  function mensagemDeErro(controle, rotulo) {
    const { validity } = controle;

    if (validity.customError) return controle.validationMessage;

    if (validity.valueMissing) {
      if (controle.type === 'radio') return `Escolha uma opção em "${rotulo}".`;
      if (controle.type === 'checkbox') return 'Marque esta opção para continuar.';
      return `Preencha o campo "${rotulo}".`;
    }
    if (validity.typeMismatch || validity.patternMismatch || validity.badInput) {
      return controle.dataset.erroFormato ?? `Verifique o formato de "${rotulo}".`;
    }
    if (validity.tooShort) {
      return `"${rotulo}" precisa ter pelo menos ${controle.minLength} caracteres.`;
    }
    if (validity.rangeUnderflow || validity.rangeOverflow || validity.stepMismatch) {
      return controle.dataset.erroIntervalo ?? `Informe um valor permitido em "${rotulo}".`;
    }
    return `Verifique o campo "${rotulo}".`;
  }

  /**
   * @param {string} iso data no formato AAAA-MM-DD
   * @returns {string} data no formato DD/MM/AAAA
   */
  function formatarData(iso) {
    const [ano, mes, dia] = iso.split('-');
    return ano && mes && dia ? `${dia}/${mes}/${ano}` : iso;
  }

  /** @returns {string} data de hoje (local) no formato AAAA-MM-DD */
  function dataDeHoje() {
    const hoje = new Date();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');
    return `${hoje.getFullYear()}-${mes}-${dia}`;
  }

  function iniciarFormulario() {
    const formulario = document.getElementById('formulario-cotacao');
    if (!formulario) return;

    // A validação nativa continua ativa para as regras (required, pattern...);
    // apenas trocamos os balões do navegador por mensagens em texto no DOM.
    formulario.noValidate = true;

    const areaFormulario = document.getElementById('area-formulario');
    const painelErros = document.getElementById('resumo-erros');
    const listaErros = document.getElementById('lista-erros');
    const tituloErros = document.getElementById('titulo-resumo-erros');
    const painelRevisao = document.getElementById('painel-revisao');
    const tituloRevisao = document.getElementById('titulo-revisao');
    const listaRevisao = document.getElementById('lista-revisao');
    const painelSucesso = document.getElementById('painel-sucesso');
    const tituloSucesso = document.getElementById('titulo-sucesso');
    const tituloFormulario = document.getElementById('titulo-formulario');

    const unidades = Array.from(formulario.querySelectorAll('[data-campo]'));
    let tentouEnviar = false;

    const controlesDe = (unidade) => Array.from(unidade.querySelectorAll('input, select, textarea'));

    /* --- Valores padrão e pré-seleção por link (?plano=...) --- */
    formulario.querySelector('#nascimento')?.setAttribute('max', dataDeHoje());

    const planoDaUrl = new URLSearchParams(window.location.search).get('plano');
    if (MODALIDADES_VALIDAS.includes(planoDaUrl)) {
      const opcao = document.getElementById(`modalidade-${planoDaUrl}`);
      if (opcao) opcao.checked = true;
    }

    /* --- Validação --- */

    /** Regras que o HTML não expressa: dígitos verificadores do CPF. */
    function aplicarRegrasPersonalizadas(controle) {
      if (controle.dataset.validador !== 'cpf') return;
      controle.setCustomValidity('');
      if (controle.value !== '' && controle.validity.valid && !cpfValido(controle.value)) {
        controle.setCustomValidity('Este CPF não é válido. Confira os números digitados.');
      }
    }

    /**
     * Valida uma unidade (campo ou grupo) e atualiza a mensagem na tela.
     * @returns {{unidade: Element, controle: HTMLElement, mensagem: string}|null} erro, se houver
     */
    function validarUnidade(unidade) {
      const controles = controlesDe(unidade);
      controles.forEach(aplicarRegrasPersonalizadas);

      const invalido = controles.find((controle) => !controle.validity.valid) ?? null;
      const mensagem = invalido ? mensagemDeErro(invalido, rotuloDe(unidade)) : '';

      const elementoErro = unidade.querySelector('.campo__erro');
      if (elementoErro) elementoErro.textContent = mensagem ? `Erro: ${mensagem}` : '';

      controles.forEach((controle) => {
        if (controle.type === 'radio') return; // aria-invalid não se aplica a radio
        if (invalido === controle) controle.setAttribute('aria-invalid', 'true');
        else controle.removeAttribute('aria-invalid');
      });

      return invalido ? { unidade, controle: invalido, mensagem } : null;
    }

    function aparar(controle) {
      const tipo = controle.tagName === 'TEXTAREA' ? 'textarea' : controle.type;
      if (TIPOS_DE_TEXTO.includes(tipo)) controle.value = controle.value.trim();
    }

    /** Monta (ou esconde) o resumo de erros no topo do formulário. */
    function atualizarResumoDeErros(erros) {
      if (!painelErros || !listaErros || !tituloErros) return;
      listaErros.replaceChildren();

      if (!erros.length) {
        painelErros.hidden = true;
        return;
      }

      tituloErros.textContent =
        erros.length === 1 ? 'Há 1 campo para corrigir' : `Há ${erros.length} campos para corrigir`;

      erros.forEach(({ controle, mensagem }) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${controle.id}`;
        link.textContent = mensagem;
        link.addEventListener('click', (evento) => {
          evento.preventDefault();
          controle.focus();
        });
        item.append(link);
        listaErros.append(item);
      });

      painelErros.hidden = false;
    }

    const coletarErros = () => unidades.map(validarUnidade).filter(Boolean);

    /* Depois da primeira tentativa de envio, corrige em tempo real. */
    formulario.addEventListener('input', (evento) => {
      if (!tentouEnviar) return;
      const unidade = evento.target.closest?.('[data-campo]');
      if (!unidade) return;
      validarUnidade(unidade);
      atualizarResumoDeErros(coletarErros());
    });

    formulario.addEventListener('change', (evento) => {
      const alvo = evento.target;
      if (!(alvo instanceof HTMLElement)) return;
      aparar(alvo);
      if (!tentouEnviar) return;
      const unidade = alvo.closest('[data-campo]');
      if (!unidade) return;
      validarUnidade(unidade);
      atualizarResumoDeErros(coletarErros());
    });

    /* --- Revisão e confirmação --- */

    function valorParaResumo(unidade) {
      const controle = controlesDe(unidade)[0];
      if (controle.type === 'radio') {
        const marcado = unidade.querySelector('input:checked');
        const rotulo = marcado ? unidade.querySelector(`label[for="${marcado.id}"]`) : null;
        return rotulo?.textContent.trim() ?? '';
      }
      if (controle.type === 'date' && controle.value) return formatarData(controle.value);
      return controle.value.trim();
    }

    function preencherRevisao() {
      if (!listaRevisao) return;
      listaRevisao.replaceChildren();

      unidades
        .filter((unidade) => !unidade.hasAttribute('data-fora-resumo'))
        .forEach((unidade) => {
          const item = document.createElement('div');
          item.className = 'resumo__item';
          const termo = document.createElement('dt');
          termo.textContent = rotuloDe(unidade);
          const descricao = document.createElement('dd');
          descricao.textContent = valorParaResumo(unidade) || 'Não informado';
          item.append(termo, descricao);
          listaRevisao.append(item);
        });
    }

    function mostrarSomente(painel) {
      [areaFormulario, painelRevisao, painelSucesso].forEach((elemento) => {
        if (elemento) elemento.hidden = elemento !== painel;
      });
    }

    formulario.addEventListener('submit', (evento) => {
      evento.preventDefault();
      tentouEnviar = true;

      controlesDe(formulario).forEach(aparar);
      const erros = coletarErros();
      atualizarResumoDeErros(erros);

      if (erros.length) {
        focar(painelErros);
        return;
      }

      preencherRevisao();
      mostrarSomente(painelRevisao);
      focar(tituloRevisao);
    });

    document.getElementById('botao-editar')?.addEventListener('click', () => {
      mostrarSomente(areaFormulario);
      focar(tituloFormulario);
    });

    document.getElementById('botao-confirmar')?.addEventListener('click', () => {
      mostrarSomente(painelSucesso);
      focar(tituloSucesso);
    });

    document.getElementById('botao-nova-solicitacao')?.addEventListener('click', () => {
      formulario.reset();
      tentouEnviar = false;
      unidades.forEach((unidade) => {
        unidade.querySelector('.campo__erro')?.replaceChildren();
        controlesDe(unidade).forEach((controle) => {
          controle.setCustomValidity('');
          controle.removeAttribute('aria-invalid');
        });
      });
      atualizarResumoDeErros([]);
      mostrarSomente(areaFormulario);
      focar(tituloFormulario);
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Inicialização                                                          */
  /* ---------------------------------------------------------------------- */

  function iniciar() {
    iniciarTamanhoFonte();
    iniciarAlternancia({
      acao: 'alto-contraste',
      classe: CLASSES.contraste,
      chave: CHAVES.contraste,
      ativado: 'Alto contraste ativado.',
      desativado: 'Alto contraste desativado.',
    });
    iniciarAlternancia({
      acao: 'filtro-imagem',
      classe: CLASSES.filtro,
      chave: CHAVES.filtro,
      ativado: 'Imagens em tons de cinza ativadas.',
      desativado: 'Imagens em tons de cinza desativadas.',
    });
    iniciarAnoRodape();
    iniciarFormulario();
  }

  document.addEventListener('DOMContentLoaded', iniciar);
})();
