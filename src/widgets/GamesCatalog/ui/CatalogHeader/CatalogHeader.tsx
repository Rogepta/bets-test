import { useMemo, type ChangeEvent } from 'react';
import type { GameDto } from '@/entities/game';
import { Button, Input, Select } from '@/shared/ui';
import type { SelectOption } from '@/shared/ui';
import searchIcon from '@/shared/assets/icons/search.svg';
import * as styles from './CatalogHeader.module.scss';
import { emptyCode, GAME_TYPE_LABELS } from '../../model/constants';
import { Image } from '@/shared/ui/Image';

interface CatalogHeaderProps {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  onSearchSubmit: VoidFunction;
  selectedType: string;
  onTypeChange: (v: string) => void;
  games?: GameDto[] | undefined;
}

export const CatalogHeader = (props: CatalogHeaderProps) => {
  const {
    searchQuery,
    onSearchChange,
    onSearchSubmit,
    selectedType,
    onTypeChange,
    games
  } = props;
  const typeOptions: SelectOption[] = useMemo(() => {
    if (!games?.length) {
      return [emptyCode];
    }

    const codes = Array.from(new Set(games.map(({ gameTypeID }) => gameTypeID)))
      .sort()
      .map((code) => ({
        value: code,
        label: GAME_TYPE_LABELS[code] ?? code.toUpperCase()
      }));

    return [emptyCode, ...codes];
  }, [games]);

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchChange(event.target.value);
  };

  const handleTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    onTypeChange(event.target.value);
  };

  const leftIcon = <Image src={searchIcon} width={20} height={20} />;

  return (
    <div className={styles.header}>
      <div className={styles.filterBlock}>
        <label className={styles.label}>Game Type</label>
        <Select
          value={selectedType}
          onChange={handleTypeChange}
          options={typeOptions}
        />
      </div>
      <div className={styles.searchBlock}>
        <label className={`${styles.label} ${styles.searchLabel}`}>Search</label>
        <div className={styles.searchRow}>
          <Input
            value={searchQuery}
            onChange={handleSearchChange}
            onEnter={onSearchSubmit}
            placeholder='Search'
            leftIcon={leftIcon}
            className={styles.searchInput}
          />
          <Button onClick={onSearchSubmit}>Search</Button>
        </div>
      </div>
    </div>
  );
};
