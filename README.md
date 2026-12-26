# SkinBoxd

Resenhas honestas de maquiagem e skincare, sem publicidade, sempre com o contexto da pele de quem escreveu.

Plano do produto: ver o documento "SkinBoxd — Plano de construção".

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000 (a tela de login fica em `/entrar`).

## Estado atual

- Telas do Figma implementadas: login, início com categorias, lista por categoria e página do produto com resenhas.
- Dados de exemplo em `src/lib/data.ts`. O banco e o login de verdade entram com o Supabase.
- Lançamento com Maquiagem e Skincare. Cabelo e Perfume aparecem como "em breve".
- Telas provisórias (ainda sem design): perfil público, Grupos e Rotina.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS. Próximos passos: Supabase (banco, login, fotos) e deploy na Vercel.
