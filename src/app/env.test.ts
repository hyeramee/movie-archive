import { describe, expect, it } from 'vitest';
import { validatePublicEnv } from './env';

const settings = {
  VITE_SUPABASE_URL: 'https://example.supabase.co',
  VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test-only',
};

describe('공개 환경변수', () => {
  it('Supabase 연결 전에는 미설정과 빈 예시 파일을 허용한다', () => {
    expect(() => validatePublicEnv({})).not.toThrow();
    expect(() =>
      validatePublicEnv({ VITE_SUPABASE_URL: '', VITE_SUPABASE_PUBLISHABLE_KEY: '' }),
    ).not.toThrow();
  });

  it('공개 키와 프로젝트 URL 또는 로컬 개발 주소를 허용한다', () => {
    expect(() => validatePublicEnv(settings)).not.toThrow();
    expect(() =>
      validatePublicEnv({ ...settings, VITE_SUPABASE_URL: 'http://127.0.0.1:54321' }),
    ).not.toThrow();
  });

  it.each<Record<string, string>>([
    { VITE_SUPABASE_URL: 'invalid' },
    { VITE_SUPABASE_URL: 'http://example.com' },
    { VITE_SUPABASE_URL: 'https://example.com/?token=test' },
    { VITE_SUPABASE_URL: '' },
    { VITE_SUPABASE_PUBLISHABLE_KEY: '' },
    { VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_test' },
    { VITE_SUPABASE_SERVICE_ROLE_KEY: 'test' },
  ])('잘못된 설정을 거부한다 (%#)', (override) => {
    expect(() => validatePublicEnv({ ...settings, ...override })).toThrow(/VITE_/);
  });
});
