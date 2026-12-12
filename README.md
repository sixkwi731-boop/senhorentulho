# Senhor Entulho — site

Next.js 16 (App Router) + Tailwind CSS 4 + Motion. Página estática, pronta para a Vercel.

## Antes de publicar (editar em `src/lib/site.ts`)

- `whatsapp` e `phone` — números reais (somente dígitos, com 55 + DDD)
- `phoneDisplay` — número formatado exibido no site
- `region` — cidade/região atendida
- `hours` — horário de atendimento (aparece no topo, no rodapé e no SEO)
- `DUMPSTERS` — preços e medidas das caçambas
- `FAQS` — perguntas frequentes (também alimentam o SEO)

## Rodar localmente

```powershell
npm install
npm run dev
```

## Publicar na Vercel

1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com → **Add New → Project** → importe o repositório (Framework: Next.js, detectado automaticamente).
3. (Opcional) Em **Settings → Environment Variables** crie `NEXT_PUBLIC_SITE_URL` = `https://entulhosemobra.com`.
4. **Deploy**. Depois, em **Settings → Domains**, adicione `entulhosemobra.com`.

## Imagens

As imagens estão em `public/images` (WebP já otimizado). A imagem de compartilhamento do WhatsApp/redes (`public/og.jpg`) é gerada com:

```powershell
node scripts/generate-og.mjs
```
