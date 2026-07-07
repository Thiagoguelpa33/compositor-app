# 🎵 Compositor RÉssonância

App do Compositor de letras com IA, protegido por login do Google.

---

## 🚀 Passo a passo de deploy (faz uma vez só)

Calma, vai um passo de cada vez. Não precisa saber programar — só seguir.

**Tempo total: ~30 minutos.**

---

### ✅ PASSO 1 — Criar conta no GitHub (se não tiver)

1. Vai em https://github.com/signup
2. Cria com seu email
3. Confirma o email

---

### ✅ PASSO 2 — Criar conta no Vercel

1. Vai em https://vercel.com/signup
2. Clica em **"Continue with GitHub"** (vincula com o GitHub que criou no passo 1)
3. Aceita os termos
4. Escolhe o plano **Hobby (Free)** — não precisa pagar nada

---

### ✅ PASSO 3 — Subir o código pro GitHub

**Forma mais fácil: pelo navegador.**

1. Vai em https://github.com/new
2. Nome do repositório: `compositor-ressonancia`
3. Marca **Private** (importante! pra ninguém ver seu código)
4. Clica em **"Create repository"**

Agora você precisa subir os arquivos. Tem duas formas:

**Forma A — Pelo GitHub Desktop (mais visual):**
1. Baixa o GitHub Desktop: https://desktop.github.com/
2. Instala e loga
3. Clica em "Add" → "Add Existing Repository"
4. Aponta pra pasta `compositor-app` (que eu te entrego)
5. Clica em "Publish repository"

**Forma B — Direto no navegador (mais simples):**
1. Na página do repositório recém-criado, clica em **"uploading an existing file"**
2. Arrasta TODOS os arquivos da pasta `compositor-app` pra lá
3. Embaixo, escreve "primeiro commit" e clica em **"Commit changes"**

---

### ✅ PASSO 4 — Criar o Google OAuth (login)

1. Vai em https://console.cloud.google.com/
2. Loga com sua conta Google
3. No topo, clica em **"Select a project"** → **"New Project"**
4. Nome: `Compositor RÉssonância` → Create
5. Espera carregar e seleciona o projeto criado

**Agora ativa a API do Google:**

6. No menu lateral: **"APIs & Services"** → **"OAuth consent screen"**
7. Escolhe **External** → Create
8. Preenche:
   - App name: `Compositor RÉssonância`
   - User support email: seu email
   - Developer email: seu email
9. Save and Continue → Save and Continue → Save and Continue → Back to Dashboard

**Agora cria as credenciais:**

10. No menu: **"Credentials"** → **"+ Create Credentials"** → **"OAuth client ID"**
11. Application type: **Web application**
12. Name: `Compositor`
13. Em **Authorized JavaScript origins**, adiciona:
    - `http://localhost:3000` (pra testes futuros)
    - `https://compositor.eusouthiagocesar.com.br` (depois de configurar domínio)
14. Em **Authorized redirect URIs**, adiciona:
    - `http://localhost:3000/api/auth/callback/google`
    - `https://compositor.eusouthiagocesar.com.br/api/auth/callback/google`
15. Clica em **Create**
16. **GUARDA OS DOIS VALORES:**
    - **Client ID** (algo tipo `123456-xxx.apps.googleusercontent.com`)
    - **Client Secret** (algo tipo `GOCSPX-xxxx`)

> ⚠️ Se ainda não decidiu o subdomínio, pode botar `https://compositor-ressonancia.vercel.app` por enquanto. Depois você atualiza.

---

### ✅ PASSO 5 — Pegar a API Key da Anthropic

1. Vai em https://console.anthropic.com/
2. Loga
3. Vai em **"API Keys"** no menu
4. Clica em **"Create Key"**
5. Nome: `Compositor Producao`
6. **GUARDA A CHAVE** (começa com `sk-ant-...`)

> ⚠️ Vai sumir depois que você fechar a tela, então salva num lugar seguro!

---

### ✅ PASSO 6 — Adicionar seu email na lista de alunos

Antes de fazer deploy, abre o arquivo `data/alunos.js` no seu computador (ou pelo GitHub no navegador) e:

1. Troca `thiago@gmail.com` pelo SEU email Gmail (o que você usa pra logar no Google)
2. Salva
3. Se subiu pelo GitHub direto, edita o arquivo lá e clica em "Commit changes"

---

### ✅ PASSO 7 — Deploy no Vercel

1. Vai em https://vercel.com/new
2. Aparece a lista dos seus repositórios do GitHub
3. Encontra `compositor-ressonancia` e clica em **"Import"**
4. Em **"Configure Project"**:
   - **Framework Preset:** Next.js (já vem automático)
   - **Root Directory:** deixa em branco
5. Em **"Environment Variables"** (importantíssimo!), adiciona uma por uma:

   | Nome | Valor |
   |------|-------|
   | `ANTHROPIC_API_KEY` | sua chave que pegou no passo 5 |
   | `GOOGLE_CLIENT_ID` | o Client ID do passo 4 |
   | `GOOGLE_CLIENT_SECRET` | o Client Secret do passo 4 |
   | `NEXTAUTH_SECRET` | gere uma string aleatória em https://generate-secret.vercel.app/32 |
   | `NEXTAUTH_URL` | `https://compositor-ressonancia.vercel.app` (URL inicial do Vercel) |

6. Clica em **Deploy**
7. Espera ~2 minutos
8. **DEU CERTO!** Vai aparecer um URL tipo `https://compositor-ressonancia.vercel.app`

---

### ✅ PASSO 8 — Testar

1. Abre o URL que o Vercel deu
2. Aparece a tela de login
3. Clica em **"Entrar com Google"**
4. Loga com o Gmail que você botou na lista de alunos
5. **Pronto! Você tá dentro do Compositor!**

Se der erro de "não autorizado", confere se seu email no arquivo `data/alunos.js` está exatamente igual ao do Gmail.

---

### ✅ PASSO 9 — Configurar seu domínio Hostinger (opcional mas recomendado)

Pra ficar `compositor.eusouthiagocesar.com.br`:

**No Vercel:**
1. Vai no projeto → **Settings** → **Domains**
2. Em "Add", digita: `compositor.eusouthiagocesar.com.br`
3. Clica em "Add"
4. Vercel vai te mostrar um CNAME (algo tipo `cname.vercel-dns.com`)

**Na Hostinger:**
5. Entra no painel da Hostinger
6. Vai em **Domínios** → **DNS / Nameservers** do `eusouthiagocesar.com.br`
7. Adiciona um novo registro:
   - **Tipo:** CNAME
   - **Nome:** `compositor`
   - **Aponta para:** o valor que o Vercel deu (algo tipo `cname.vercel-dns.com`)
   - **TTL:** 14400
8. Salva
9. Espera ~5-30 minutos (DNS demora)

**De volta no Vercel:**
10. Atualiza a variável `NEXTAUTH_URL` pra `https://compositor.eusouthiagocesar.com.br`
11. No Google Cloud (passo 4), adiciona essa URL nas autorizadas

---

## 📝 Como adicionar novos alunos (depois)

Quando vender pra um aluno novo:

1. Pega o email Gmail do aluno
2. Abre o arquivo `data/alunos.js` no GitHub
3. Adiciona o email na lista:
   ```js
   export const ALUNOS_AUTORIZADOS = [
     "thiago@gmail.com",
     "alunonovo@gmail.com",  // <-- novo aluno
   ];
   ```
4. Commit changes (botão verde)
5. **PRONTO!** O Vercel faz redeploy automático em ~1 minuto.

---

## 💰 Quanto custa?

- **Vercel:** Grátis (Hobby plan)
- **Domínio:** já tem (Hostinger)
- **Google OAuth:** Grátis
- **API da Anthropic:** ~R$ 0,15 por composição
  - Se 50 alunos gerarem 20 composições/mês = ~R$ 150/mês de API

**Total: o que você gastar de API.**

---

## 🆘 Deu erro? Cheque:

| Sintoma | O que fazer |
|---------|-------------|
| Login não funciona | Confere as URLs do Google OAuth |
| "Não autorizado" no login | Seu email não está na lista `data/alunos.js` |
| "Erro ao gerar composição" | API Key da Anthropic errada ou sem crédito |
| Tela branca | Veja logs em: Vercel → Projeto → Deployments → último deploy → "View Logs" |

---

Qualquer dúvida, me chama! 🚀
