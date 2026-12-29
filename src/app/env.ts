import { z } from 'zod';

const publicEnv = z.strictObject({
  VITE_SUPABASE_URL: z.string().refine((value) => {
    const url = URL.parse(value);
    if (!url) return false;
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    return (
      (url.protocol === 'https:' || (local && url.protocol === 'http:')) &&
      !url.username &&
      !url.password &&
      url.pathname === '/' &&
      !url.search &&
      !url.hash
    );
  }),
  VITE_SUPABASE_PUBLISHABLE_KEY: z.string().regex(/^sb_publishable_[A-Za-z0-9_-]+$/),
});

// Vite가 브라우저에 공개하는 값만 검사한다. 오류에는 입력값을 포함하지 않는다.
export function validatePublicEnv(env: Record<string, string>) {
  const entries = Object.entries(env).filter(([name]) => name.startsWith('VITE_'));
  if (entries.some(([name]) => !Object.hasOwn(publicEnv.shape, name))) {
    throw new Error('허용되지 않은 VITE_ 변수가 있습니다. .env.example을 확인하세요.');
  }

  if (entries.every(([, value]) => value === '')) return;

  if (!publicEnv.safeParse(Object.fromEntries(entries)).success) {
    throw new Error(
      'VITE_SUPABASE_URL과 VITE_SUPABASE_PUBLISHABLE_KEY를 함께 설정하세요. 프로젝트 URL과 sb_publishable_ 형식을 확인하세요.',
    );
  }
}
