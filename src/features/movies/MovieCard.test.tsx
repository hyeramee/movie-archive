import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import MovieCard from './MovieCard';
import { movieCardSchema, type MovieCardData } from './movieCardSchema';

const movie = { id: '40000000-0000-4000-8000-000000000001', title: '물의 저편' };

function renderCard(data: MovieCardData) {
  return renderToStaticMarkup(
    <MovieCard movie={data} isFavorite={false} onFavoriteChange={() => {}} />,
  );
}

it('포스터·등급·일정이 없는 작품도 임의 상태 없이 표시한다', () => {
  const html = renderCard(movieCardSchema.parse(movie));
  expect(html).toContain('포스터 준비 중');
  expect(html).not.toMatch(/<img|관람등급|상영 중|개봉|<a /);
});

it('확인된 관람등급과 상영 상태를 표시한다', () => {
  const html = renderCard({
    ...movie,
    rating: '12',
    posterUrl: '/poster.jpg',
    screening: { status: 'nowShowing' },
  });
  expect(html).toContain('관람등급');
  expect(html).toContain('상영 중');
  expect(html).toContain('loading="lazy"');
});

it.each([
  ['first', ' 개봉'],
  ['rerelease', ' 재개봉'],
] as const)('예정된 %s 개봉일을 상영 중으로 바꾸지 않는다', (release, label) => {
  const html = renderCard({
    ...movie,
    screening: { status: 'upcoming', release, date: '2027-01-01' },
  });
  expect(html).toContain('2027.01.01</time>' + label);
  expect(html).not.toContain('상영 중');
});

it.each([
  { title: ' ' },
  { id: 'external-id' },
  { posterUrl: 'javascript:void(0)' },
  { screening: { status: 'upcoming', release: 'first', date: '2027-02-29' } },
  { screening: { status: 'upcoming', release: 'first' } },
])('잘못된 카드 데이터 거부 (%#)', (fields) => {
  expect(movieCardSchema.safeParse({ ...movie, ...fields }).success).toBe(false);
});

it('처리 중인 찜 버튼은 상세 링크 밖에 있고 중복 조작할 수 없다', () => {
  const html = renderToStaticMarkup(
    <MemoryRouter>
      <MovieCard
        movie={movie}
        detailTo="/movies/1"
        isFavorite
        isPending
        onFavoriteChange={() => {}}
      />
    </MemoryRouter>,
  );
  expect(html).toMatch(/href="\/movies\/1".*<\/a>.*<button/);
  expect(html).toContain('aria-pressed="true"');
  expect(html).toContain('disabled=""');
});
