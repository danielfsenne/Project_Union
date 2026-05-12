# Sistema de Enquetes em Tempo Real

Sistema de enquetes com votação em tempo real desenvolvido com Next.js, TypeScript, Tailwind CSS, Supabase e Storybook.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (banco de dados + realtime)
- **React Hook Form + Zod** (formulários e validação)
- **Storybook** (documentação de componentes)
- **Vitest + Testing Library** (testes unitários)

## Configuração do Supabase

1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute o script SQL em `supabase/schema.sql` no editor SQL do Supabase
3. Copie o `.env.example` para `.env.local` e preencha com suas credenciais:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
```

## Instalação e execução

```bash
npm install
npm run dev
```

## Storybook

```bash
npm run storybook
```

## Testes

```bash
npm run test
npm run test:coverage
```

## Regras de negócio

- A enquete deve ter um título (3–100 caracteres)
- A enquete deve ter data de início e data de término
- A data de término deve ser posterior à data de início
- A enquete deve ter no mínimo 3 opções de resposta
- Status:
  - **Não iniciado**: hora atual < data de início
  - **Em andamento**: data início ≤ hora atual ≤ data fim
  - **Finalizado**: hora atual > data de fim
- Votação só é permitida enquanto a enquete estiver **em andamento**
- Os votos são atualizados em tempo real via Supabase Realtime
- Cada usuário pode votar apenas uma vez por enquete (persistido em localStorage)
