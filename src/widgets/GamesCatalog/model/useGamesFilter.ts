import { useState, useMemo, useCallback } from 'react';
import type { GameDto } from '@/entities/game';

interface UseGamesFilterReturn {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  submitSearch: VoidFunction;
  selectedType: string;
  setSelectedType: (v: string) => void;
  filteredGames: GameDto[];
  resetKey: string;
}

export const useGamesFilter = (games?: GameDto[]): UseGamesFilterReturn => {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const onSearchChange = useCallback((value: string) => {
    setSearchQuery(value);

    if (!value.trim()) {
      setAppliedQuery('');
    }
  }, []);

  const submitSearch = useCallback(() => {
    setAppliedQuery(searchQuery.trim());
  }, [searchQuery]);

  const filteredGames = useMemo(() => {
    let result = games ?? [];

    if (selectedType) {
      result = result.filter(({ gameTypeID }) => gameTypeID === selectedType);
    }

    const query = appliedQuery.toLowerCase().trim();

    if (query) {
      result = result.filter(({ gameName }) =>
        gameName.toLowerCase().includes(query)
      );
    }

    return result;
  }, [games, selectedType, appliedQuery]);

  const resetKey = `${selectedType}__${appliedQuery}`;

  return {
    searchQuery,
    onSearchChange,
    submitSearch,
    selectedType,
    setSelectedType,
    filteredGames,
    resetKey
  };
};
