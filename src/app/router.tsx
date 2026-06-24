import { BrowserRouter, Routes, Route } from 'react-router';
import { routes } from '../shared/constants';
import { lazy, Suspense } from 'react';

const GamesPage = lazy(() =>
  import('@/pages/GamesPage').then((module) => ({ default: module.GamesPage }))
);

export const Router = () => {
  return (
    <BrowserRouter>
      <Suspense>
        <Routes>
          <Route path={routes.home} element={<GamesPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};
