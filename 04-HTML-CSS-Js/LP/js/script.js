/**
 * PlayTroca — script.js
 * Alternância de tema claro/escuro (tokens do Google Stitch) e validação
 * acessível do formulário de cadastro de vendedores.
 */
(() => {
  'use strict';

  const RAIZ = document.documentElement;
  const CHAVE_TEMA = 'playtroca:tema';
  const CLASSE_ESCURO = 'tema-escuro';
  const COR_CLARA = '#005F3C';
  const COR_ESCURA = '#101511';

  /** @returns {string|null} */
  function lerTemaSalvo() {
    try {
      return window.localStorage.getItem(CHAVE_TEMA);
    } catch {
      return null;
    }
  }

  /** @param {'claro'|'escuro'} tema */
  function salvarTema(tema) {
    try {
      window.localStorage.setItem(CHAVE_TEMA, tema);
    } catch {
      /* Sem armazenamento: a preferência vale apenas nesta sessão. */
    }
  }

  /** @param {boolean} escuro */
  function aplicarTema(escuro) {
    RAIZ.classList.toggle(CLASSE_ESCURO, escuro);
    const metaTema = document.querySelector('meta[name="theme-color"]');
    if (metaTema) metaTema.setAttribute('content', escuro ? COR_ESCURA : COR_CLARA);
  }

  // Aplica o tema antes da pintura inicial para evitar flash claro/escuro.
  const temaSalvo = lerTemaSalvo();
  const prefereEscuro =
    temaSalvo === 'escuro' ||
    (temaSalvo === null && window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  aplicarTema(prefereEscuro);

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
      salvarTema(escuro ? 'escuro' : 'claro');
      sincronizar(escuro);
      anunciar(escuro ? 'Modo escuro ativado.' : 'Modo claro ativado.');
    });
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
    iniciarFormulario();
  });
})();
