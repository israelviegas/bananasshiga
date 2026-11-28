(() => {
  const WHATSAPP_NUMBER = '5511947274435';
  const CONTACT_EMAIL = 'bananasshiga1234@terra.com.br';

  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const productCtas = document.querySelectorAll('.product-cta');
  const subjectSelect = document.getElementById('subjectSelect');
  const contactForm = document.getElementById('contactForm');
  const sendEmailBtn = document.getElementById('sendEmailBtn');
  const formFeedback = document.getElementById('formFeedback');
  const toast = document.getElementById('toast');
  const currentYearEl = document.getElementById('currentYear');

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2800);
  }

  // Cabeçalho fixo ao rolar
  function syncHeaderScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  // Menu mobile
  function closeMobileMenu() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  // Botões de variedades e expositor pré-selecionam o assunto no formulário
  productCtas.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.product || '';
      if (subjectSelect && target) {
        const option = [...subjectSelect.options].find((o) => o.value === target);
        if (option) subjectSelect.value = target;
      }
      const contactSection = document.getElementById('contato');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      const nameInput = document.getElementById('clientName');
      setTimeout(() => nameInput?.focus(), 450);
    });
  });

  // Copiar e-mail
  document.querySelectorAll('.copy-pill').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copiado: ${text}`);
      } catch {
        showToast('Selecione e copie o e-mail manualmente.');
      }
    });
  });

  // Validação e envio via WhatsApp ou E-mail
  function collectFormData() {
    const name = document.getElementById('clientName')?.value.trim() || '';
    const company = document.getElementById('clientCompany')?.value.trim() || '';
    const phone = document.getElementById('clientPhone')?.value.trim() || '';
    const email = document.getElementById('clientEmail')?.value.trim() || '';
    const subject = subjectSelect?.value || 'Cotação de bananas';
    const message = document.getElementById('clientMessage')?.value.trim() || '';

    if (!name || !phone || !message) {
      if (formFeedback) {
        formFeedback.textContent =
          'Por favor, preencha seu nome, telefone/WhatsApp e sua mensagem.';
        formFeedback.classList.remove('hidden');
      }
      return null;
    }

    if (formFeedback) {
      formFeedback.classList.add('hidden');
    }

    return { name, company, phone, email, subject, message };
  }

  function formatStructuredMessage(data) {
    const lines = [
      'Olá, equipe Distribuidora de Bananas S.HIGA!',
      '',
      `• Nome: ${data.name}`,
    ];
    if (data.company) lines.push(`• Supermercado/Empresa: ${data.company}`);
    lines.push(`• Telefone/WhatsApp: ${data.phone}`);
    if (data.email) lines.push(`• E-mail: ${data.email}`);
    lines.push(`• Assunto: ${data.subject}`);
    lines.push('');
    lines.push(`Mensagem:\n${data.message}`);
    return lines.join('\n');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = collectFormData();
      if (!data) return;
      const text = formatStructuredMessage(data);
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      showToast('Abrindo WhatsApp com sua mensagem preenchida!');
    });
  }

  if (sendEmailBtn) {
    sendEmailBtn.addEventListener('click', () => {
      const data = collectFormData();
      if (!data) return;
      const subject = `Contato pelo site — ${data.subject} (${data.name})`;
      const body = formatStructuredMessage(data);
      const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast('Abrindo seu aplicativo de e-mail...');
    });
  }

  // Animação suave de entrada
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
