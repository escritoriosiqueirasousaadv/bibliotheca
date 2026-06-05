# Bibliotheca — Instruções de Instalação

## O que você vai precisar
- Conta no GitHub (já tem: escritoriosiqueirasousaadv)
- Conta no Supabase (gratuita) — supabase.com
- Conta no Vercel (gratuita) — vercel.com
- Chave da API Anthropic (para a Mel) — console.anthropic.com

---

## PASSO 1 — Configurar o Supabase

1. Acesse **supabase.com** e crie uma conta
2. Clique em **New Project** e dê o nome **bibliotheca**
3. Guarde a senha do banco que você definir
4. Após criar, vá em **SQL Editor**
5. Cole o conteúdo do arquivo **SUPABASE_SCHEMA.sql** e clique em **RUN**
6. Vá em **Project Settings → API** e copie:
   - **Project URL** → sua `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → sua `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## PASSO 2 — Publicar no GitHub

1. Acesse **github.com** logado na sua conta
2. Crie um novo repositório chamado **bibliotheca** (privado)
3. No terminal do Mac, navegue até a pasta do projeto e execute:

```bash
git init
git add .
git commit -m "Bibliotheca — versão inicial"
git remote add origin https://github.com/escritoriosiqueirasousaadv/bibliotheca.git
git push -u origin main
```

---

## PASSO 3 — Deploy no Vercel

1. Acesse **vercel.com** e faça login com o GitHub
2. Clique em **New Project** e importe o repositório **bibliotheca**
3. Antes de clicar em Deploy, vá em **Environment Variables** e adicione:
   - `NEXT_PUBLIC_SUPABASE_URL` = (sua URL do Supabase)
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = (sua chave anon do Supabase)
   - `ANTHROPIC_API_KEY` = (sua chave da Anthropic)
4. Clique em **Deploy**

Pronto! O site estará disponível em `https://bibliotheca-[hash].vercel.app`

---

## PASSO 4 — Adicionar ao Dock

1. Abra o Safari e acesse o link do Vercel
2. Menu **Arquivo → Adicionar à Dock...**
3. Nome: **Bibliotheca**
4. Clique em **Adicionar**

