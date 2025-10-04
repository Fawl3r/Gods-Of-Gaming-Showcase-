import React, { useState, useCallback } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  debounceMs?: number;
  className?: string;
}

/**
 * Advanced search bar component with debouncing and accessibility
 * Features: debounced input, keyboard navigation, clear functionality
 */
export default function SearchBar({
  onSearch,
  placeholder = 'Search NFTs...',
  debounceMs = 300,
  className = '',
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, debounceMs);

  // Trigger search when debounced query changes
  React.useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  }, []);

  const handleClear = useCallback(() => {
    setQuery('');
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  }, [handleClear]);

  return (
    <div className={`${styles.searchContainer} ${className}`}>
      <div className={styles.searchInputWrapper}>
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={styles.searchInput}
          aria-label="Search NFTs"
          autoComplete="off"
        />
        {query && (
          <button
            onClick={handleClear}
            className={styles.clearButton}
            aria-label="Clear search"
            type="button"
          >
            ✕
          </button>
        )}
        <div className={styles.searchIcon}>
          🔍
        </div>
      </div>
    </div>
  );
}

