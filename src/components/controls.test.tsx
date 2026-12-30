import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import Badge from './Badge';
import Button from './Button';
import IconButton from './IconButton';

it('기본 버튼은 폼을 제출하지 않고 명시한 제출 타입은 유지한다', () => {
  expect(renderToStaticMarkup(<Button>취소</Button>)).toContain('type="button"');
  expect(renderToStaticMarkup(<Button type="submit">저장</Button>)).toContain('type="submit"');
});

it('필터의 선택과 비활성 상태를 각각 전달한다', () => {
  const html = renderToStaticMarkup(
    <Button variant="filter" aria-pressed={false} disabled>
      재상영
    </Button>,
  );
  expect(html).toContain('aria-pressed="false"');
  expect(html).toContain('disabled=""');
});

it('아이콘 버튼은 이름과 선택 상태를 노출하고 장식 아이콘은 숨긴다', () => {
  const html = renderToStaticMarkup(
    <IconButton aria-label="찜" aria-pressed>
      <svg />
    </IconButton>,
  );
  expect(html).toContain('type="button"');
  expect(html).toContain('aria-label="찜"');
  expect(html).toContain('aria-pressed="true"');
  expect(html).toContain('aria-hidden="true"');
});

it.each(['subtle', 'strong'] as const)('%s 배지는 텍스트만 표시한다', (variant) => {
  const html = renderToStaticMarkup(<Badge variant={variant}>GV</Badge>);
  expect(html).toMatch(/^<span[^>]*>GV<\/span>$/);
});
