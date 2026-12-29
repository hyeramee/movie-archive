import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-wide flex-col items-center justify-center">
      <h1>404 · 페이지를 찾을 수 없습니다</h1>
      <Link className="underline" to="/">
        홈으로 이동
      </Link>
    </main>
  );
}
