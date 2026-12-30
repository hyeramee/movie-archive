import { useState } from 'react';
import { Link } from 'react-router';
import IconButton from '../../components/IconButton';
import type { MovieCardData } from './movieCardSchema';

type MovieCardProps = {
  movie: MovieCardData;
  detailTo?: string;
  isFavorite: boolean;
  isPending?: boolean;
  onFavoriteChange: (movieId: string, next: boolean) => void;
};

function Poster({ src }: { src: MovieCardData['posterUrl'] }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <span className="grid size-full place-items-center text-caption text-secondary">
        포스터 준비 중
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      className="size-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}

export default function MovieCard({
  movie,
  detailTo,
  isFavorite,
  isPending = false,
  onFavoriteChange,
}: MovieCardProps) {
  const { id, title, posterUrl, rating, screening } = movie;

  return (
    <article className="movie-card relative min-w-0">
      <div className="aspect-2/3 overflow-hidden rounded-badge bg-media">
        <Poster key={posterUrl} src={posterUrl} />
      </div>
      {rating && (
        <span className="absolute top-2 left-2 grid min-h-6 min-w-6 place-items-center rounded-badge bg-action px-1 text-caption font-bold text-on-action">
          <span className="sr-only">관람등급 </span>
          {rating}
        </span>
      )}
      <h3 className="mt-2 line-clamp-2 wrap-anywhere font-bold" title={title}>
        {detailTo ? (
          <Link
            className="after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:outline-focus"
            to={detailTo}
          >
            {title}
          </Link>
        ) : (
          title
        )}
      </h3>
      {screening && (
        <p className="mt-px text-caption text-secondary">
          {screening.status === 'nowShowing' ? (
            '상영 중'
          ) : (
            <>
              <time dateTime={screening.date}>{screening.date.replaceAll('-', '.')}</time>
              {screening.release === 'rerelease' ? ' 재개봉' : ' 개봉'}
            </>
          )}
        </p>
      )}
      <div className="poster-action absolute top-0.5 right-0.5">
        <IconButton
          variant="poster"
          aria-label={`${title} 찜`}
          aria-pressed={isFavorite}
          aria-busy={isPending}
          disabled={isPending}
          onClick={() => onFavoriteChange(id, !isFavorite)}
        >
          <svg
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
            fill={isFavorite ? 'currentColor' : 'none'}
          >
            <path d="M12 21 3.6 12.7C-1 7.5 5.8.1 11 5.1L12 6l1-.9C18.2.1 25 7.5 20.4 12.7Z" />
          </svg>
        </IconButton>
      </div>
    </article>
  );
}
