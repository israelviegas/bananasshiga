(() => {
  const BASE_URL_STORAGE = 'bananas_shiga_qr_base_url_v2';

  const BRAND = {
    nome: 'Bananas S.HIGA',
    subtitulo: 'Distribuidora de Bananas',
    slogan: 'Garantia, Compromisso e Qualidade desde 2002',
    whatsapp: '(11) 94727-4435',
    whatsappRaw: '5511947274435',
    telefone: '(11) 2702-9289',
    email: 'bananasshiga1234@terra.com.br',
    endereco: 'Rua Manuel Emídio, 176 – Vila Nova Paulicéia – São Paulo/SP',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rua+Manuel+Em%C3%ADdio+176+Vila+Nova+Paulic%C3%A9ia+S%C3%A3o+Paulo+SP',
    defaultSiteUrl: 'https://www.bananasshiga.com.br',
    defaultColor: '#183622',
    leafMid: '#224b30',
    bananaYellow: '#ffcb05',
  };

  function escapeXml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function cleanBaseUrl(raw) {
    const val = String(raw || '').trim().replace(/\/+$/, '');
    if (!val) return '';
    if (/^https?:\/\//i.test(val)) return val;
    return `https://${val}`;
  }

  function drawRoundedRect(c, x, y, w, h, radius) {
    c.beginPath();
    c.moveTo(x + radius, y);
    c.arcTo(x + w, y, x + w, y + h, radius);
    c.arcTo(x + w, y + h, x, y + h, radius);
    c.arcTo(x, y + h, x, y, radius);
    c.arcTo(x, y, x + w, y, radius);
    c.closePath();
  }

  // Emblema oficial S.HIGA desenhado vetorialmente no canvas (100% offline, sem erro CORS)
  function drawShigaEmblem(ctx, cx, cy, size) {
    const half = size / 2;
    const s = size / 100;

    ctx.save();
    // Fundo verde escuro arredondado com borda amarela
    drawRoundedRect(ctx, cx - half, cy - half, size, size, 22 * s);
    ctx.fillStyle = '#183622';
    ctx.fill();
    ctx.lineWidth = Math.max(2.5, 3.2 * s);
    ctx.strokeStyle = '#ffcb05';
    ctx.stroke();

    // Arco principal (banana-sorriso S.HIGA)
    ctx.save();
    ctx.translate(cx, cy - 6 * s);

    ctx.beginPath();
    ctx.arc(0, 6 * s, 29 * s, Math.PI, 0, false);
    ctx.strokeStyle = '#ffcb05';
    ctx.lineWidth = 7.2 * s;
    ctx.lineCap = 'butt';
    ctx.stroke();

    // Olho esquerdo (banana)
    ctx.beginPath();
    ctx.moveTo(-20 * s, -4 * s);
    ctx.quadraticCurveTo(-12 * s, -15 * s, -4 * s, -4 * s);
    ctx.quadraticCurveTo(-12 * s, -8 * s, -20 * s, -4 * s);
    ctx.fillStyle = '#ffcb05';
    ctx.fill();

    // Olho direito (banana)
    ctx.beginPath();
    ctx.moveTo(4 * s, -4 * s);
    ctx.quadraticCurveTo(12 * s, -15 * s, 20 * s, -4 * s);
    ctx.quadraticCurveTo(12 * s, -8 * s, 4 * s, -4 * s);
    ctx.fill();

    // Sorriso (banana)
    ctx.beginPath();
    ctx.moveTo(-16 * s, 7 * s);
    ctx.quadraticCurveTo(0, 25 * s, 16 * s, 7 * s);
    ctx.quadraticCurveTo(0, 14 * s, -16 * s, 7 * s);
    ctx.fill();

    ctx.restore();

    // Texto S.HIGA na base do emblema
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${Math.round(16 * s)}px "Plus Jakarta Sans", Arial, sans-serif`;
    ctx.fillText('S.HIGA', cx, cy + 31 * s);

    ctx.restore();
  }

  function initQrStudio(options = {}) {
    const root = document.getElementById('qrApp');
    if (!root) return;

    const isHostedHttp =
      window.location.protocol.startsWith('http') &&
      !window.location.hostname.includes('localhost') &&
      !window.location.hostname.includes('127.0.0.1');

    const defaultOrigin =
      options.defaultUrl ||
      (isHostedHttp
        ? window.location.origin
        : localStorage.getItem(BASE_URL_STORAGE) || BRAND.defaultSiteUrl);

    const slug = options.slug || '';

    document.title = `Gerador de QR Code — ${BRAND.nome}`;

    root.innerHTML = `
      <div class="qr-shell">
        <header class="qr-header">
          <div>
            <div class="qr-brand-row">
              <svg class="qr-brand-seal" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect width="64" height="64" rx="16" fill="#183622" />
                <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#FFCB05" stroke-width="2" />
                <path d="M13 38a19 19 0 0 1 38 0" fill="none" stroke="#FFCB05" stroke-width="4.8" stroke-linecap="butt" />
                <path d="M19 31c2.5-3.8 7.5-3.8 10 0" fill="none" stroke="#FFCB05" stroke-width="3.6" stroke-linecap="round" />
                <path d="M35 31c2.5-3.8 7.5-3.8 10 0" fill="none" stroke="#FFCB05" stroke-width="3.6" stroke-linecap="round" />
                <path d="M21 40c5 8 17 8 22 0-6 3-16 3-22 0z" fill="#FFCB05" />
              </svg>
              <div>
                <span class="qr-eyebrow">Estúdio de QR Code Personalizado</span>
                <h1>${escapeXml(BRAND.nome)}</h1>
              </div>
            </div>
            <p class="qr-sub">
              Gere QR Codes em alta resolução (PNG para gráfica e SVG vetorial) com a identidade da
              <strong>Distribuidora de Bananas S.HIGA</strong> para expositores, caixas, cartões e propostas comerciais.
            </p>
          </div>
          <div class="qr-header-actions">
            <a href="../index.html" class="qr-btn qr-btn-outline">&larr; Ver site</a>
          </div>
        </header>

        <div class="qr-grid">
          <section class="qr-panel">
            <h2>Configuração do QR Code</h2>

            <div class="qr-field">
              <label>Atalho rápido de destino</label>
              <div class="qr-preset-bar" role="group" aria-label="Destino rápido do QR Code">
                <button type="button" class="qr-dest-chip active" data-dest="site">Site S.HIGA</button>
                <button type="button" class="qr-dest-chip" data-dest="whatsapp">WhatsApp Comercial</button>
                <button type="button" class="qr-dest-chip" data-dest="maps">Localização (Maps)</button>
              </div>
            </div>

            <div class="qr-field">
              <label for="baseUrlInput">Endereço de destino (Cloudflare, domínio próprio, WhatsApp ou Maps)</label>
              <input
                type="text"
                id="baseUrlInput"
                value="${escapeXml(defaultOrigin)}"
                placeholder="https://www.bananasshiga.com.br"
              />
              <small>Endereço oficial configurado para www.bananasshiga.com.br (você pode alterar se desejar gerar QR Code para outro link).</small>
            </div>

            <div class="qr-field" id="slugFieldWrap">
              <label for="slugInput">Subcaminho ou âncora opcional (ex.: #produtos ou #expositores)</label>
              <input type="text" id="slugInput" value="${escapeXml(slug)}" placeholder="Deixe vazio para abrir a página inicial" />
            </div>

            <div class="qr-url-preview">
              <span>URL gravada no QR Code:</span>
              <code id="finalUrlCode"></code>
            </div>

            <div class="qr-row-2">
              <div class="qr-field">
                <label for="qrFgColor">Cor do QR Code</label>
                <div class="color-row">
                  <input type="color" id="qrFgColor" value="${BRAND.defaultColor}" />
                  <button type="button" class="qr-chip" data-preset-color="#183622">Verde S.HIGA</button>
                  <button type="button" class="qr-chip" data-preset-color="#224b30">Folha</button>
                  <button type="button" class="qr-chip" data-preset-color="#111111">Preto</button>
                </div>
              </div>

              <div class="qr-field">
                <label for="qrLayoutMode">Formato do PNG</label>
                <select id="qrLayoutMode">
                  <option value="card" selected>Placa / Display p/ Expositor (com marca e contatos)</option>
                  <option value="sticker">Adesivo quadrado p/ Caixa ou Loja</option>
                  <option value="pure">QR Code puro (fundo branco)</option>
                </select>
              </div>
            </div>

            <div class="qr-field">
              <label class="qr-check">
                <input type="checkbox" id="showLogoCheck" checked />
                <span>Exibir emblema oficial S.HIGA no centro do QR Code</span>
              </label>
            </div>

            <div class="qr-field">
              <label for="customLogoInput">Trocar imagem do centro (opcional — PNG/JPG)</label>
              <div class="qr-logo-actions">
                <input type="file" id="customLogoInput" accept="image/*" />
                <button type="button" id="resetLogoBtn" class="qr-chip" style="display: none;">Voltar ao emblema oficial</button>
              </div>
            </div>

            <div class="qr-field" id="calloutFieldWrap">
              <label for="cardCalloutInput">Frase de chamada da arte</label>
              <input
                type="text"
                id="cardCalloutInput"
                value="Aponte a câmera para conhecer nossas variedades"
              />
            </div>

            <div class="qr-actions">
              <button type="button" id="downloadPngBtn" class="qr-btn qr-btn-primary">
                Baixar PNG Alta Resolução (Gráfica)
              </button>
              <button type="button" id="downloadSvgBtn" class="qr-btn qr-btn-outline">
                Baixar SVG Vetorial
              </button>
              <button type="button" id="copyUrlBtn" class="qr-btn qr-btn-ghost">
                Copiar link
              </button>
            </div>
          </section>

          <section class="qr-preview-panel">
            <div class="qr-canvas-wrap">
              <canvas id="qrCanvas" width="1080" height="1480"></canvas>
            </div>
            <p class="qr-tip">
              Dica: aponte a câmera do celular direto para a tela para validar a leitura antes de imprimir.
            </p>
          </section>
        </div>
      </div>
    `;

    const baseUrlInput = document.getElementById('baseUrlInput');
    const slugInput = document.getElementById('slugInput');
    const slugFieldWrap = document.getElementById('slugFieldWrap');
    const finalUrlCode = document.getElementById('finalUrlCode');
    const qrFgColor = document.getElementById('qrFgColor');
    const qrLayoutMode = document.getElementById('qrLayoutMode');
    const showLogoCheck = document.getElementById('showLogoCheck');
    const customLogoInput = document.getElementById('customLogoInput');
    const resetLogoBtn = document.getElementById('resetLogoBtn');
    const cardCalloutInput = document.getElementById('cardCalloutInput');
    const calloutFieldWrap = document.getElementById('calloutFieldWrap');
    const downloadPngBtn = document.getElementById('downloadPngBtn');
    const downloadSvgBtn = document.getElementById('downloadSvgBtn');
    const copyUrlBtn = document.getElementById('copyUrlBtn');
    const canvas = document.getElementById('qrCanvas');
    const ctx = canvas.getContext('2d');
    const destButtons = root.querySelectorAll('[data-dest]');

    let customLogoImg = null;
    let activeDest = 'site';

    function loadLogo(src) {
      return new Promise((resolve) => {
        if (!src) return resolve(null);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    }

    function getTargetUrl() {
      const base = cleanBaseUrl(baseUrlInput.value);
      if (!base) return BRAND.defaultSiteUrl;

      if (activeDest !== 'site') {
        return base;
      }

      const rawSub = slugInput.value.trim();
      if (!rawSub) return `${base}/`;
      if (rawSub.startsWith('#') || rawSub.startsWith('?')) {
        return `${base}/${rawSub}`;
      }
      const cleanSub = rawSub.replace(/^\/+|\/+$/g, '');
      return `${base}/${cleanSub}/`;
    }

    function buildQrMatrix(text) {
      const qr = window.qrcode(0, 'H');
      qr.addData(text);
      qr.make();
      return qr;
    }

    function drawQrModules(qr, qrX, qrY, qrBoxSize, fg) {
      const moduleCount = qr.getModuleCount();
      const cellSize = qrBoxSize / moduleCount;
      ctx.fillStyle = fg;

      for (let row = 0; row < moduleCount; row += 1) {
        for (let col = 0; col < moduleCount; col += 1) {
          if (qr.isDark(row, col)) {
            const x = qrX + col * cellSize;
            const y = qrY + row * cellSize;
            ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(cellSize), Math.ceil(cellSize));
          }
        }
      }
    }

    function drawCenterBadge(qrX, qrY, qrBoxSize, fg) {
      const badgeSize = Math.round(qrBoxSize * 0.235);
      const cx = qrX + qrBoxSize / 2;
      const cy = qrY + qrBoxSize / 2;
      const bx = cx - badgeSize / 2;
      const by = cy - badgeSize / 2;

      // Halo branco protetor
      ctx.fillStyle = '#ffffff';
      drawRoundedRect(ctx, bx - 12, by - 12, badgeSize + 24, badgeSize + 24, 28);
      ctx.fill();

      if (customLogoImg) {
        ctx.strokeStyle = fg;
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.save();
        drawRoundedRect(ctx, bx, by, badgeSize, badgeSize, 18);
        ctx.clip();
        const scale = Math.min(badgeSize / customLogoImg.width, badgeSize / customLogoImg.height);
        const dw = customLogoImg.width * scale;
        const dh = customLogoImg.height * scale;
        ctx.drawImage(customLogoImg, bx + (badgeSize - dw) / 2, by + (badgeSize - dh) / 2, dw, dh);
        ctx.restore();
      } else {
        drawShigaEmblem(ctx, cx, cy, badgeSize);
      }
    }

    function renderQr() {
      const targetUrl = getTargetUrl();
      finalUrlCode.textContent = targetUrl;

      const fg = qrFgColor.value || BRAND.defaultColor;
      const mode = qrLayoutMode.value;
      const showLogo = showLogoCheck.checked;
      const callout =
        cardCalloutInput.value.trim() || 'Aponte a câmera para conhecer nossas variedades';

      calloutFieldWrap.style.display = mode === 'pure' ? 'none' : 'flex';

      const qr = buildQrMatrix(targetUrl);

      if (mode === 'card') {
        canvas.width = 1080;
        canvas.height = 1480;

        // Fundo creme natural
        ctx.fillStyle = '#faf8f2';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Cabeçalho faixa verde S.HIGA no topo do card
        ctx.save();
        drawRoundedRect(ctx, 42, 42, canvas.width - 84, canvas.height - 84, 38);
        ctx.clip();

        ctx.fillStyle = '#183622';
        ctx.fillRect(42, 42, canvas.width - 84, 240);

        // Faixa amarela banana dividindo o cabeçalho
        ctx.fillStyle = '#ffcb05';
        ctx.fillRect(42, 274, canvas.width - 84, 10);
        ctx.restore();

        // Moldura externa verde
        ctx.strokeStyle = fg;
        ctx.lineWidth = 6;
        drawRoundedRect(ctx, 42, 42, canvas.width - 84, canvas.height - 84, 38);
        ctx.stroke();

        // Textos do cabeçalho verde
        ctx.fillStyle = '#ffcb05';
        ctx.textAlign = 'center';
        ctx.font = '700 74px "Fraunces", Georgia, serif';
        ctx.fillText('BANANAS S.HIGA', canvas.width / 2, 162);

        ctx.fillStyle = '#faf8f2';
        ctx.font = '600 28px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillText(BRAND.slogan, canvas.width / 2, 226);

        // Caixa branca do QR
        const qrBoxSize = 740;
        const qrX = (canvas.width - qrBoxSize) / 2;
        const qrY = 342;

        ctx.fillStyle = '#ffffff';
        drawRoundedRect(ctx, qrX - 40, qrY - 40, qrBoxSize + 80, qrBoxSize + 80, 32);
        ctx.fill();
        ctx.strokeStyle = '#dfdacb';
        ctx.lineWidth = 3;
        ctx.stroke();

        drawQrModules(qr, qrX, qrY, qrBoxSize, fg);
        if (showLogo) {
          drawCenterBadge(qrX, qrY, qrBoxSize, fg);
        }

        // Chamada inferior
        ctx.fillStyle = '#16221a';
        ctx.textAlign = 'center';
        ctx.font = '700 33px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillText(callout, canvas.width / 2, 1216);

        // Pílula verde com WhatsApp e Telefone
        ctx.fillStyle = '#183622';
        drawRoundedRect(ctx, 110, 1252, canvas.width - 220, 72, 36);
        ctx.fill();

        ctx.fillStyle = '#ffcb05';
        ctx.font = '700 26px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillText(
          `WhatsApp ${BRAND.whatsapp}   •   Tel ${BRAND.telefone}`,
          canvas.width / 2,
          1297
        );

        // Endereço no rodapé
        ctx.fillStyle = '#4b5c51';
        ctx.font = '600 21px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillText(BRAND.endereco, canvas.width / 2, 1380);
      } else if (mode === 'sticker') {
        canvas.width = 1080;
        canvas.height = 1080;

        ctx.fillStyle = '#faf8f2';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = fg;
        ctx.lineWidth = 8;
        drawRoundedRect(ctx, 32, 32, canvas.width - 64, canvas.height - 64, 40);
        ctx.stroke();

        ctx.fillStyle = '#183622';
        ctx.textAlign = 'center';
        ctx.font = '700 54px "Fraunces", Georgia, serif';
        ctx.fillText('BANANAS S.HIGA', canvas.width / 2, 116);

        // Faixa amarela curta
        ctx.fillStyle = '#ffcb05';
        drawRoundedRect(ctx, canvas.width / 2 - 75, 134, 150, 7, 4);
        ctx.fill();

        const qrBoxSize = 640;
        const qrX = (canvas.width - qrBoxSize) / 2;
        const qrY = 178;

        ctx.fillStyle = '#ffffff';
        drawRoundedRect(ctx, qrX - 28, qrY - 28, qrBoxSize + 56, qrBoxSize + 56, 26);
        ctx.fill();
        ctx.strokeStyle = '#dfdacb';
        ctx.lineWidth = 3;
        ctx.stroke();

        drawQrModules(qr, qrX, qrY, qrBoxSize, fg);
        if (showLogo) {
          drawCenterBadge(qrX, qrY, qrBoxSize, fg);
        }

        ctx.fillStyle = '#16221a';
        ctx.font = '700 29px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillText(callout, canvas.width / 2, 916);

        ctx.fillStyle = '#224b30';
        ctx.font = '700 27px "Plus Jakarta Sans", -apple-system, sans-serif';
        ctx.fillText(`WhatsApp ${BRAND.whatsapp}  •  Desde 2002`, canvas.width / 2, 974);
      } else {
        canvas.width = 1080;
        canvas.height = 1080;

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const qrBoxSize = 900;
        const qrX = (canvas.width - qrBoxSize) / 2;
        const qrY = (canvas.height - qrBoxSize) / 2;

        drawQrModules(qr, qrX, qrY, qrBoxSize, fg);
        if (showLogo) {
          drawCenterBadge(qrX, qrY, qrBoxSize, fg);
        }
      }
    }

    function generatePureSvg() {
      const targetUrl = getTargetUrl();
      const fg = qrFgColor.value || BRAND.defaultColor;
      const showLogo = showLogoCheck.checked;
      const qr = buildQrMatrix(targetUrl);
      const count = qr.getModuleCount();
      const margin = 4;
      const total = count + margin * 2;
      const rects = [];

      for (let rIdx = 0; rIdx < count; rIdx += 1) {
        for (let cIdx = 0; cIdx < count; cIdx += 1) {
          if (qr.isDark(rIdx, cIdx)) {
            rects.push(`<rect x="${cIdx + margin}" y="${rIdx + margin}" width="1" height="1" />`);
          }
        }
      }

      let centerSealSvg = '';
      if (showLogo) {
        const cx = total / 2;
        const cy = total / 2;
        const box = count * 0.24;
        const scale = box / 64;
        const halo = box + 2;
        centerSealSvg = `
  <g transform="translate(${cx}, ${cy})">
    <rect x="${(-halo / 2).toFixed(2)}" y="${(-halo / 2).toFixed(2)}" width="${halo.toFixed(2)}" height="${halo.toFixed(2)}" rx="${(halo * 0.22).toFixed(2)}" fill="#ffffff" />
    <g transform="translate(${(-box / 2).toFixed(2)}, ${(-box / 2).toFixed(2)}) scale(${scale.toFixed(4)})">
      <rect width="64" height="64" rx="16" fill="#183622" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" fill="none" stroke="#FFCB05" stroke-width="2" />
      <path d="M13 38a19 19 0 0 1 38 0" fill="none" stroke="#FFCB05" stroke-width="4.8" />
      <path d="M19 31c2.5-3.8 7.5-3.8 10 0" fill="none" stroke="#FFCB05" stroke-width="3.6" stroke-linecap="round" />
      <path d="M35 31c2.5-3.8 7.5-3.8 10 0" fill="none" stroke="#FFCB05" stroke-width="3.6" stroke-linecap="round" />
      <path d="M21 40c5 8 17 8 22 0-6 3-16 3-22 0z" fill="#FFCB05" />
    </g>
  </g>`;
      }

      return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="1024" height="1024" shape-rendering="crispEdges">
  <rect width="100%" height="100%" fill="#ffffff" />
  <g fill="${escapeXml(fg)}">
    ${rects.join('\n    ')}
  </g>${centerSealSvg}
</svg>`;
    }

    destButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDest = btn.dataset.dest || 'site';
        destButtons.forEach((b) => b.classList.toggle('active', b === btn));

        if (activeDest === 'site') {
          baseUrlInput.value = localStorage.getItem(BASE_URL_STORAGE) || defaultOrigin;
          slugFieldWrap.style.display = 'flex';
          cardCalloutInput.value = 'Aponte a câmera para conhecer nossas variedades';
        } else if (activeDest === 'whatsapp') {
          baseUrlInput.value = `https://wa.me/${BRAND.whatsappRaw}?text=Ol%C3%A1%2C%20equipe%20S.HIGA!%20Gostaria%20de%20solicitar%20uma%20cota%C3%A7%C3%A3o%20de%20bananas.`;
          slugFieldWrap.style.display = 'none';
          cardCalloutInput.value = 'Solicite sua cotação direto pelo WhatsApp';
        } else if (activeDest === 'maps') {
          baseUrlInput.value = BRAND.mapsUrl;
          slugFieldWrap.style.display = 'none';
          cardCalloutInput.value = 'Aponte a câmera para abrir nossa rota no Maps';
        }
        renderQr();
      });
    });

    baseUrlInput.addEventListener('input', () => {
      if (activeDest === 'site') {
        const clean = cleanBaseUrl(baseUrlInput.value);
        if (clean) localStorage.setItem(BASE_URL_STORAGE, clean);
      }
      renderQr();
    });

    [slugInput, qrFgColor, qrLayoutMode, showLogoCheck, cardCalloutInput].forEach((el) => {
      el.addEventListener(
        el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input',
        renderQr
      );
    });

    root.querySelectorAll('[data-preset-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        qrFgColor.value = btn.dataset.presetColor;
        renderQr();
      });
    });

    customLogoInput.addEventListener('change', () => {
      const file = customLogoInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        customLogoImg = await loadLogo(reader.result);
        showLogoCheck.checked = true;
        resetLogoBtn.style.display = 'inline-flex';
        renderQr();
      };
      reader.readAsDataURL(file);
    });

    resetLogoBtn.addEventListener('click', () => {
      customLogoImg = null;
      customLogoInput.value = '';
      resetLogoBtn.style.display = 'none';
      showLogoCheck.checked = true;
      renderQr();
    });

    downloadPngBtn.addEventListener('click', () => {
      const link = document.createElement('a');
      const modeMap = { card: 'expositor', sticker: 'adesivo', pure: 'qr' };
      const modeSuffix = modeMap[qrLayoutMode.value] || 'qr';
      const destSuffix = activeDest === 'site' ? '' : `-${activeDest}`;
      link.download = `qrcode-bananas-shiga${destSuffix}-${modeSuffix}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    });

    downloadSvgBtn.addEventListener('click', () => {
      const svgText = generatePureSvg();
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const destSuffix = activeDest === 'site' ? '' : `-${activeDest}`;
      link.download = `qrcode-bananas-shiga${destSuffix}.svg`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
    });

    copyUrlBtn.addEventListener('click', async () => {
      const url = getTargetUrl();
      try {
        await navigator.clipboard.writeText(url);
        copyUrlBtn.textContent = 'Link copiado!';
        setTimeout(() => {
          copyUrlBtn.textContent = 'Copiar link';
        }, 2000);
      } catch {
        alert(url);
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(renderQr);
    }

    renderQr();
  }

  window.QrStudio = { init: initQrStudio };
})();
