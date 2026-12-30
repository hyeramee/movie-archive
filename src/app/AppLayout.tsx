import { Link, NavLink, Outlet } from 'react-router';

function MainNavigation() {
  return (
    <nav
      aria-label="주 메뉴"
      className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-3 border-t border-divider bg-page pb-[env(safe-area-inset-bottom)] text-center text-secondary md:static md:flex md:gap-6 md:border-0 md:pb-0"
    >
      <NavLink
        to="/"
        end
        className="grid min-h-nav place-items-center border-b-2 border-transparent aria-[current=page]:border-primary aria-[current=page]:font-bold aria-[current=page]:text-primary"
      >
        HOME
      </NavLink>
      <button type="button" disabled title="캘린더 준비 중">
        CALENDAR
      </button>
      <button type="button" disabled title="아카이브 준비 중">
        ARCHIVE
      </button>
    </nav>
  );
}

function HeaderActions() {
  return (
    <div className="flex gap-2 text-secondary">
      <button
        type="button"
        className="grid size-9 place-items-center"
        disabled
        aria-label="전역 검색 준비 중"
      >
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="10.5" cy="10.5" r="7.5" />
          <path d="m16 16 5 5" />
        </svg>
      </button>
      <button
        type="button"
        className="grid size-9 place-items-center"
        disabled
        aria-label="알림 준비 중"
      >
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M5 10a7 7 0 0 1 14 0v4l2 3H3l2-3zM10 20a2 2 0 0 0 4 0" />
        </svg>
      </button>
      <button
        type="button"
        className="grid size-9 place-items-center"
        disabled
        aria-label="계정 설정 준비 중"
      >
        <svg
          aria-hidden="true"
          className="size-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 7 0 0 1 16 0" />
        </svg>
      </button>
    </div>
  );
}

export default function AppLayout() {
  return (
    <div className="flex min-h-dvh flex-col pb-[calc(var(--spacing-nav)+1px+env(safe-area-inset-bottom))] md:pb-0">
      <header className="border-b border-divider bg-page">
        <div className="page-width flex min-h-nav items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-brand whitespace-nowrap">
              CINE ARCHIVE
            </Link>
            <MainNavigation />
          </div>
          <HeaderActions />
        </div>
      </header>
      <main className="page-width flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
