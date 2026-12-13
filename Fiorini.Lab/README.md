# Fiorini.Lab — Site & Portfólio (`FioriniLab.Art`)

Site estático (HTML + CSS + JS puros, sem build nem servidor pago) criado com a identidade oficial **Fiorini.Lab V5** (monograma `F.` alinhado horizontalmente ao logotipo `FIORINI .LAB` e paleta **Monólito Urbano**).

---

## 1. Como editar seus dados e projetos

Abra o arquivo `app.js`:

- **`CONFIG`** (linhas iniciais):
  - `email`: coloque seu e-mail real (ex.: `contato@fiorinilab.art` ou seu Gmail).
  - `whatsappNumber`: coloque seu número com DDI + DDD sem sinais (ex.: `5511999999999`).
  - `formspreeEndpoint`: opcional — cole a URL gratuita do [Formspree](https://formspree.io) ou [Web3Forms](https://web3forms.com) para que o formulário envie direto pelo site sem abrir o aplicativo de e-mail do visitante.
- **`PROJECTS`**: adicione, remova ou edite seus cases. Você pode substituir o `coverSVG` por uma imagem real (`<img src="./assets/nome-do-projeto.webp" alt="...">`) colocando as imagens em uma pasta `assets/`.

---

## 2. Alternativas 100% gratuitas para publicar com o domínio `FioriniLab.Art`

Como este site é **100% estático**, você não precisa pagar servidor. Todas as opções abaixo oferecem **HTTPS/SSL gratuito automático** e aceitam **domínio próprio `.art`**:

### Opção 1 — Cloudflare Pages *(Mais rápida e generosa)*
- **Vantagens**: largura de banda **ilimitada** no plano gratuito, CDN global ultra-rápida e proteção DDoS.
- **Como publicar**:
  1. Crie uma conta gratuita na [Cloudflare](https://dash.cloudflare.com) e adicione o domínio `fiorinilab.art` (apontando os *Nameservers* no registrador onde você comprou o domínio para os dois servidores da Cloudflare).
  2. Em **Workers & Pages → Create → Pages**, você pode conectar um repositório do GitHub **ou** subir a pasta do projeto direto pelo botão **Direct Upload** (arrastar e soltar).
  3. Em **Custom domains**, adicione `fiorinilab.art` e `www.fiorinilab.art`. O SSL ativa em minutos.

### Opção 2 — GitHub Pages *(Simples e direto do repositório)*
- **Vantagens**: hospedagem gratuita eterna direto do GitHub, já inclui o arquivo `CNAME` configurado nesta pasta (`fiorinilab.art`).
- **Como publicar**:
  1. Crie um repositório público no GitHub (ex.: `fiorinilab-site`) e envie todos os arquivos desta pasta.
  2. Vá em **Settings → Pages → Build and deployment**: selecione **Deploy from a branch**, branch `main` e pasta `/ (root)`.
  3. No painel DNS onde você comprou `fiorinilab.art`, crie:
     - **4 registros `A`** para `@` apontando para os IPs do GitHub Pages: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
     - **1 registro `CNAME`** para `www` apontando para `seuusuario.github.io`.
  4. Em **Settings → Pages**, marque **Enforce HTTPS**.

### Opção 3 — Netlify *(Arrastar e soltar + Formulário nativo)*
- **Vantagens**: basta arrastar a pasta para publicar e o plano gratuito inclui **Netlify Forms** (100 envios de formulário/mês grátis sem precisar de Formspree).
- **Como publicar**:
  1. Acesse [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually** e arraste esta pasta.
  2. Em **Domain management → Add a domain**, insira `fiorinilab.art` e siga as instruções de DNS (`A` para `75.2.60.5` e `CNAME` `www` para o subdomínio `.netlify.app`).

### Opção 4 — Vercel
- **Vantagens**: deploy automático a cada `git push` e previews instantâneos.
- **Como publicar**: importe o repositório em [vercel.com/new](https://vercel.com/new), deixe o *Framework Preset* como **Other** (sem comando de build) e adicione `fiorinilab.art` em **Settings → Domains**.

---

## 3. Como receber e-mails pelo domínio `contato@fiorinilab.art` de graça

Se você usar a **Cloudflare** (Opção 1) para gerenciar o DNS do `FioriniLab.Art`:
- Ative o **Cloudflare Email Routing** (100% gratuito): ele cria `contato@fiorinilab.art` e redireciona automaticamente todos os e-mails recebidos para a sua caixa pessoal do Gmail/Outlook.
- Para que o formulário do site envie sem abrir o app de e-mail do cliente, crie uma conta gratuita no **Formspree** (50 envios/mês) ou **Web3Forms** (250 envios/mês) e cole o link no campo `formspreeEndpoint` em `app.js`. Enquanto isso, o site já funciona com abertura automática do **WhatsApp** e **e-mail (`mailto:`)**.
