# 🚀 Waitlist API - 사전예약 이메일 수집 시스템

Framer, React, Vue 등 어떤 프론트엔드에서든 사용할 수 있는 웨이트리스트 API입니다.

## ✨ 주요 기능

- **🔒 보안**: RLS(Row Level Security)로 데이터베이스 보호
- **🌐 CORS 지원**: 모든 도메인에서 API 호출 가능
- **📱 Framer 호환**: Framer Webhook과 완벽 연동
- **⚡ 빠른 응답**: Supabase 기반 고성능 데이터베이스
- **🛡️ 데이터 검증**: 이메일 형식 및 중복 체크

## 🏗️ 기술 스택

- **Backend**: Next.js 15 + TypeScript
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Frontend**: React + Tailwind CSS

## 환경 설정

### 1. Supabase 설정

1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성합니다.
2. SQL Editor에서 다음 테이블을 생성합니다:

```sql
create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique check (position('@' in email) > 1),
  refer_code text,
  user_agent text,
  created_at timestamptz not null default now()
);

alter table public.waitlist enable row level security;
```

### 2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하고 다음 변수들을 설정합니다:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase 프로젝트 설정에서 확인할 수 있습니다.
- `SUPABASE_SERVICE_ROLE_KEY`: Supabase 프로젝트 설정 > API > service_role 키를 복사합니다.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
