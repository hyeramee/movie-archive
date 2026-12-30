import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import App from './App';

function renderRoute(path: string) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

it('홈 경로에 검색 조건이 있어도 홈 화면을 표시한다', () => {
  const html = renderRoute('/?region=seoul');
  expect(html).toContain('Movie Archive');
  expect(html).toContain('aria-label="주 메뉴"');
  expect(html).toContain('aria-current="page"');
});

it('등록되지 않은 하위 경로에서 404 안내와 홈 링크를 제공한다', () => {
  const html = renderRoute('/unknown/page');
  expect(html).toContain('404');
  expect(html).not.toContain('<nav');
  expect(html).toContain('href="/"');
});
