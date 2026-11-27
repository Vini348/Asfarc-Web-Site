# ASFARC | Team Hub — como ligar ao Supabase e instalar como app

## 1. Banco de dados
1. Supabase → **SQL Editor** → cole o conteúdo de `schema.sql` → **Run** (pode rodar de novo sem problema).
2. Isso cria: `maps`, `players`, `matches`, `tactics`, `trophies`, `trainings`, `training_notes`,
   o bucket de fotos `asfarc` e ativa o tempo real.

## 2. Chaves
1. Supabase → **Project Settings → API** → copie **Project URL** e **anon public key**.
2. Preencha o `.env` (já vem com todos os nomes: SUPABASE_*, NEXT_PUBLIC_*, VITE_*).
3. No `asfarc-elenco.html`, no topo, preencha:
   `window.ASFARC_CONFIG={url:'https://SEU-PROJETO.supabase.co',key:'SUA_ANON_KEY'};`
   (a anon key é pública por natureza; a service_role NUNCA vai no front-end).

## 3. Publicar como app (PWA instalável)
Suba estes arquivos juntos, na mesma pasta, em um host com HTTPS (Netlify, Vercel, Cloudflare Pages…):
`asfarc-elenco.html` (renomeie para `index.html`), `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`.
O botão **INSTALAR APP** aparece no Chrome/Edge/Android; no iPhone: Compartilhar → Adicionar à Tela de Início.

## 4. Segurança (importante)
O `schema.sql` vem no **Modo A**: site fechado, sem login — quem tiver o link edita e apaga.
Mantenha o deploy privado (senha/convite do host). Para exigir login, use o Supabase Auth e troque
`to anon, authenticated` por `to authenticated` nas policies.
