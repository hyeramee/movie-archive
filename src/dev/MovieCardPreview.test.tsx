import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import MovieCardPreview from './MovieCardPreview';

it('개발용 카드가 로컬 포스터와 이미지 없는 예시를 함께 렌더링한다', () => {
  const html = renderToStaticMarkup(<MovieCardPreview />);
  expect(html).toContain('src="/src/dev/shore.svg"');
  expect(html).toContain('src="/src/dev/orbit.svg"');
  expect(html).toContain('포스터 준비 중');
});
