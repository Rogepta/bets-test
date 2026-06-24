import { useEffect, useRef } from 'react';
import type { GameDto } from '@/entities/game';
import { GameCard } from '@/entities/game';
import { useInfiniteScroll } from '@/shared/hooks';
import * as styles from './GamesGrid.module.scss';

interface GamesGridProps {
  games: GameDto[];
  resetKey: unknown;
}

export const GamesGrid = (props: GamesGridProps) => {
  const { games, resetKey } = props;
  const previousKeyRef = useRef(resetKey);
  const ref = useRef<HTMLDivElement>(null);
  const { items, reset } = useInfiniteScroll({
    data: games,
    step: 40,
    ref,
    options: {
      rootMargin: '200px'
    }
  });

  useEffect(() => {
    if (previousKeyRef.current !== resetKey) {
      previousKeyRef.current = resetKey;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    reset();
  }, [resetKey, reset]);

  return (
    <div ref={ref} className={styles.grid}>
      {items.map(({ gameID, gameName }) => (
        <GameCard key={gameID} gameID={gameID} gameName={gameName} />
      ))}
    </div>
  );
};
