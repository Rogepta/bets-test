import { useGetGameListQuery } from '@/entities/game';
import pragmaticPlayIcon from '@/shared/assets/icons/pragmatic-play.svg';
import { useGamesFilter } from '../model/useGamesFilter';
import { CatalogHeader } from './CatalogHeader/CatalogHeader';
import { GamesGrid } from './GamesGrid/GamesGrid';
import * as styles from './GamesCatalog.module.scss';
import { Image } from '@/shared/ui/Image';

export const GamesCatalog = () => {
  const { data: games, isLoading, isError } = useGetGameListQuery();
  const {
    searchQuery,
    selectedType,
    filteredGames,
    resetKey,
    submitSearch,
    onSearchChange,
    setSelectedType
  } = useGamesFilter(games);

  if (isLoading) {
    return <div className={styles.status}>Загрузка игр…</div>;
  }

  if (isError) {
    return (
      <div className={styles.status}>
        Ошибка загрузки. Попробуйте обновить страницу.
      </div>
    );
  }

  return (
    <div className={styles.catalog}>
      <CatalogHeader
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onSearchSubmit={submitSearch}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        games={games}
      />
      <h2 className={styles.sectionTitle}>
        <Image src={pragmaticPlayIcon} />
        Pragmatic Play
      </h2>
      <GamesGrid games={filteredGames} resetKey={resetKey} />
    </div>
  );
};
