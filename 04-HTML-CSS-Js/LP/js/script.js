/**
 * PlayTroca — script.js
 * Alternância de tema claro/escuro (tokens do Google Stitch) e validação
 * acessível do formulário de cadastro de vendedores.
 */
(() => {
  'use strict';

  const RAIZ = document.documentElement;
  const CHAVE_TEMA = 'playtroca:tema';
  const CHAVE_ESCALA = 'playtroca:escala-fonte';
  const CLASSE_ESCURO = 'tema-escuro';
  const COR_CLARA = '#005F3C';
  const COR_ESCURA = '#101511';
  const ESCALA = Object.freeze({ minima: 0.875, maxima: 2, passo: 0.125, padrao: 1 });
  let escalaAtual = ESCALA.padrao;

  /** @param {string} chave @returns {string|null} */
  function lerPreferencia(chave) {
    try {
      return window.localStorage.getItem(chave);
    } catch {
      return null;
    }
  }

  /** @param {string} chave @param {string} valor */
  function salvarPreferencia(chave, valor) {
    try {
      window.localStorage.setItem(chave, valor);
    } catch {
      /* Sem armazenamento: a preferência vale apenas nesta sessão. */
    }
  }

  /** @param {number} valor @returns {number} */
  function limitarEscala(valor) {
    if (!Number.isFinite(valor)) return ESCALA.padrao;
    return Math.min(ESCALA.maxima, Math.max(ESCALA.minima, valor));
  }

  /** @param {number} escala */
  function aplicarEscala(escala) {
    escalaAtual = escala;
    RAIZ.style.setProperty('--escala-fonte', String(escala));
  }

  /** @param {boolean} escuro */
  function aplicarTema(escuro) {
    RAIZ.classList.toggle(CLASSE_ESCURO, escuro);
    const metaTema = document.querySelector('meta[name="theme-color"]');
    if (metaTema) metaTema.setAttribute('content', escuro ? COR_ESCURA : COR_CLARA);
  }

  function ativarFontesExternas() {
    const linkFontes = document.getElementById('google-fonts-css');
    if (linkFontes && linkFontes.media !== 'all') linkFontes.media = 'all';
  }

  // Aplica preferências salvas assim que o script defer executa.
  ativarFontesExternas();
  const temaSalvo = lerPreferencia(CHAVE_TEMA);
  const prefereEscuro =
    temaSalvo === 'escuro' ||
    (temaSalvo === null && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  aplicarTema(prefereEscuro);

  const escalaSalva = lerPreferencia(CHAVE_ESCALA);
  if (escalaSalva !== null) aplicarEscala(limitarEscala(Number(escalaSalva)));

  /** @param {string} mensagem */
  function anunciar(mensagem) {
    const status = document.getElementById('status-tema');
    if (!status) return;
    status.textContent = '';
    window.setTimeout(() => {
      status.textContent = mensagem;
    }, 50);
  }

  function iniciarAlternadorDeTema() {
    const botao = document.getElementById('botao-tema');
    const rotulo = document.getElementById('texto-tema');
    if (!botao) return;

    const sincronizar = (escuro) => {
      botao.setAttribute('aria-pressed', String(escuro));
      botao.setAttribute('aria-label', escuro ? 'Ativar modo claro' : 'Ativar modo escuro');
      if (rotulo) rotulo.textContent = escuro ? 'Modo claro' : 'Modo escuro';
    };

    sincronizar(RAIZ.classList.contains(CLASSE_ESCURO));

    botao.addEventListener('click', () => {
      const escuro = !RAIZ.classList.contains(CLASSE_ESCURO);
      aplicarTema(escuro);
      salvarPreferencia(CHAVE_TEMA, escuro ? 'escuro' : 'claro');
      sincronizar(escuro);
      anunciar(escuro ? 'Modo escuro ativado.' : 'Modo claro ativado.');
    });
  }

  function iniciarTamanhoFonte() {
    const botoes = document.querySelectorAll('[data-acao="fonte-menor"], [data-acao="fonte-maior"]');
    if (!botoes.length) return;

    const atualizarEstado = () => {
      botoes.forEach((botao) => {
        const reduzir = botao.dataset.acao === 'fonte-menor';
        const noLimite = reduzir ? escalaAtual <= ESCALA.minima : escalaAtual >= ESCALA.maxima;
        botao.setAttribute('aria-disabled', String(noLimite));
      });
    };

    const alterar = (direcao) => {
      const nova = limitarEscala(escalaAtual + direcao * ESCALA.passo);
      if (nova === escalaAtual) {
        anunciar(direcao > 0 ? 'Tamanho máximo do texto atingido.' : 'Tamanho mínimo do texto atingido.');
        return;
      }
      aplicarEscala(nova);
      salvarPreferencia(CHAVE_ESCALA, String(nova));
      atualizarEstado();
      anunciar(`Tamanho do texto: ${Math.round(nova * 100)}%.`);
    };

    botoes.forEach((botao) => {
      const direcao = botao.dataset.acao === 'fonte-maior' ? 1 : -1;
      botao.addEventListener('click', () => alterar(direcao));
    });

    atualizarEstado();
  }

  /**
   * Formata dígitos de telefone brasileiro sem atrapalhar a edição.
   * @param {string} valor
   * @returns {string}
   */
  function formatarWhatsapp(valor) {
    const d = valor.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }

  function iniciarFormulario() {
    const form = document.getElementById('seller-signup-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    const campos = [
      {
        el: document.getElementById('nome'),
        erro: document.getElementById('nome-erro'),
        validar(input) {
          const valor = input.value.trim();
          if (!valor) return 'Informe seu nome completo.';
          if (valor.length < 3) return 'Digite pelo menos 3 caracteres no nome.';
          return '';
        },
      },
      {
        el: document.getElementById('email'),
        erro: document.getElementById('email-erro'),
        validar(input) {
          const valor = input.value.trim();
          if (!valor) return 'Informe seu e-mail.';
          if (!input.validity.valid) return 'Informe um e-mail válido, como voce@email.com.';
          return '';
        },
      },
      {
        el: document.getElementById('whatsapp'),
        erro: document.getElementById('whatsapp-erro'),
        validar(input) {
          const digitos = input.value.replace(/\D/g, '');
          if (!digitos) return 'Informe seu WhatsApp com DDD.';
          if (digitos.length < 10 || digitos.length > 11) {
            return 'Digite o DDD e o número completo, ex.: (11) 99999-9999.';
          }
          return '';
        },
      },
    ];

    const campoWhatsapp = document.getElementById('whatsapp');
    campoWhatsapp?.addEventListener('input', () => {
      campoWhatsapp.value = formatarWhatsapp(campoWhatsapp.value);
    });

    const validarCampo = ({ el, erro, validar }) => {
      if (!el || !erro) return true;
      const mensagem = validar(el);
      erro.textContent = mensagem;
      if (mensagem) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
      return !mensagem;
    };

    let tentouEnviar = false;

    campos.forEach((item) => {
      item.el?.addEventListener('input', () => {
        if (tentouEnviar) validarCampo(item);
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      tentouEnviar = true;
      feedback.hidden = true;

      let primeiroInvalido = null;
      campos.forEach((item) => {
        const ok = validarCampo(item);
        if (!ok && !primeiroInvalido) primeiroInvalido = item.el;
      });

      if (primeiroInvalido) {
        primeiroInvalido.focus();
        return;
      }

      form.reset();
      tentouEnviar = false;
      campos.forEach(({ el, erro }) => {
        if (erro) erro.textContent = '';
        el?.removeAttribute('aria-invalid');
      });
      feedback.hidden = false;
      feedback.focus();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    iniciarAlternadorDeTema();
    iniciarTamanhoFonte();
    iniciarFormulario();
  });
})();
