# Distribuidora de Bananas S.HIGA — Site Institucional

Site moderno e responsivo da **Distribuidora de Bananas S.HIGA** (*Bananas Sérgio Higa*), desenvolvido em HTML, CSS e JavaScript puros, pronto para publicação em qualquer hospedagem estática (Cloudflare Pages, Vercel, GitHub Pages ou servidor próprio).

## Estrutura

- `index.html` — Página institucional completa com SEO local, Open Graph, Twitter Card, canonical e dados estruturados (`WholesaleStore`) configurados para `https://www.bananasshiga.com.br/`.
- `robots.txt` e `sitemap.xml` — Configurados para o domínio oficial `https://www.bananasshiga.com.br/`, bloqueando o diretório interno `/gerador-qr/` dos buscadores.
- `css/styles.css` — Identidade visual nas cores oficiais da marca (verde folha de bananeira, amarelo banana e creme orgânico), totalmente responsiva.
- `js/main.js` — Menu mobile, pré-seleção de variedade/expositor no formulário, envio estruturado por WhatsApp ou E-mail e cópia rápida de e-mail.
- `assets/images/` — Painel oficial S.HIGA, foto real do expositor, fotos das 5 variedades de bananas, logotipos dos 6 parceiros e imagem editorial do hero.
- `gerador-qr/` — Estúdio offline de QR Code personalizado (não indexado no Google) apontando por padrão para `https://www.bananasshiga.com.br`.

## Publicação no servidor

Por ser um site 100% estático (sem banco de dados ou backend), basta enviar todos os arquivos e pastas deste diretório diretamente para a raiz pública do servidor (ex.: `public_html/` ou `www/`), substituindo o `index.html` antigo (faça backup dos arquivos antigos antes, se desejar).

## Como visualizar localmente

Basta dar duplo clique em `index.html` para abrir diretamente no navegador, ou rodar:

```powershell
npx serve .
```
