import { useState } from 'react';
import MovieCard from '../features/movies/MovieCard';
import { movieCardSchema } from '../features/movies/movieCardSchema';

const movies = movieCardSchema.array().parse([
  {
    id: '40000000-0000-4000-8000-000000000001',
    title: '물의 저편',
    rating: '12',
    posterUrl: '/src/dev/shore.svg',
    screening: { status: 'nowShowing' },
  },
  {
    id: '40000000-0000-4000-8000-000000000002',
    title: '밤의 궤도',
    rating: 'ALL',
    posterUrl: '/src/dev/orbit.svg',
    screening: { status: 'upcoming', date: '2027-02-14', release: 'rerelease' },
  },
  {
    id: '40000000-0000-4000-8000-000000000003',
    title: '언젠가 우리가 다시 만날 때 그날의 편지를 처음부터 끝까지 읽어 줄 수 있다면',
  },
]);

export default function MovieCardPreview() {
  const [favorites, setFavorites] = useState([movies[0].id]);

  return (
    <main className="page-width py-section">
      <h1 className="text-heading">영화 카드 미리보기</h1>
      <p className="mt-2 text-secondary">
        개발용 가상 데이터입니다. 찜은 새로고침하면 초기화됩니다.
      </p>
      <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-[repeat(3,184px)] lg:grid-cols-[repeat(3,216px)]">
        <h2 className="sr-only">예시 영화</h2>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            isFavorite={favorites.includes(movie.id)}
            onFavoriteChange={(id, next) =>
              setFavorites((prev) => (next ? [...prev, id] : prev.filter((item) => item !== id)))
            }
          />
        ))}
      </section>
    </main>
  );
}
