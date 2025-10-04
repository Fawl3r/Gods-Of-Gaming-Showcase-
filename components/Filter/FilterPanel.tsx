import React, { useState, useCallback } from 'react';
import styles from './FilterPanel.module.css';

export interface FilterOptions {
  priceRange: [number, number];
  sortBy: 'price-low' | 'price-high' | 'newest' | 'oldest';
  showOnlyListed: boolean;
  categories: string[];
}

interface FilterPanelProps {
  onFilterChange: (filters: FilterOptions) => void;
  className?: string;
}

/**
 * Advanced filter panel component with multiple filter options
 * Features: price range, sorting, categories, and more
 */
export default function FilterPanel({ onFilterChange, className = '' }: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [0, 1000],
    sortBy: 'newest',
    showOnlyListed: false,
    categories: [],
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const updateFilters = useCallback((newFilters: Partial<FilterOptions>) => {
    const updatedFilters = { ...filters, ...newFilters };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  }, [filters, onFilterChange]);

  const handlePriceRangeChange = useCallback((index: number, value: number) => {
    const newRange: [number, number] = [...filters.priceRange];
    newRange[index] = value;
    updateFilters({ priceRange: newRange });
  }, [filters.priceRange, updateFilters]);

  const handleSortChange = useCallback((sortBy: FilterOptions['sortBy']) => {
    updateFilters({ sortBy });
  }, [updateFilters]);

  const handleCategoryToggle = useCallback((category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter(c => c !== category)
      : [...filters.categories, category];
    updateFilters({ categories: newCategories });
  }, [filters.categories, updateFilters]);

  const handleShowOnlyListedToggle = useCallback(() => {
    updateFilters({ showOnlyListed: !filters.showOnlyListed });
  }, [filters.showOnlyListed, updateFilters]);

  const clearFilters = useCallback(() => {
    const defaultFilters: FilterOptions = {
      priceRange: [0, 1000],
      sortBy: 'newest',
      showOnlyListed: false,
      categories: [],
    };
    setFilters(defaultFilters);
    onFilterChange(defaultFilters);
  }, [onFilterChange]);

  const categories = ['Warrior', 'Legendary', 'Epic', 'Rare', 'Common'];

  return (
    <div className={`${styles.filterPanel} ${className}`}>
      <button
        className={styles.filterToggle}
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        <span>🔧 Filters</span>
        <span className={`${styles.arrow} ${isExpanded ? styles.expanded : ''}`}>
          ▼
        </span>
      </button>

      {isExpanded && (
        <div className={styles.filterContent}>
          {/* Price Range */}
          <div className={styles.filterSection}>
            <h4>Price Range (BNB)</h4>
            <div className={styles.priceRange}>
              <input
                type="number"
                value={filters.priceRange[0]}
                onChange={(e) => handlePriceRangeChange(0, Number(e.target.value))}
                min="0"
                step="0.01"
                className={styles.priceInput}
              />
              <span>to</span>
              <input
                type="number"
                value={filters.priceRange[1]}
                onChange={(e) => handlePriceRangeChange(1, Number(e.target.value))}
                min="0"
                step="0.01"
                className={styles.priceInput}
              />
            </div>
          </div>

          {/* Sort By */}
          <div className={styles.filterSection}>
            <h4>Sort By</h4>
            <select
              value={filters.sortBy}
              onChange={(e) => handleSortChange(e.target.value as FilterOptions['sortBy'])}
              className={styles.select}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Categories */}
          <div className={styles.filterSection}>
            <h4>Categories</h4>
            <div className={styles.categoryList}>
              {categories.map((category) => (
                <label key={category} className={styles.categoryLabel}>
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(category)}
                    onChange={() => handleCategoryToggle(category)}
                    className={styles.checkbox}
                  />
                  <span>{category}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Show Only Listed */}
          <div className={styles.filterSection}>
            <label className={styles.categoryLabel}>
              <input
                type="checkbox"
                checked={filters.showOnlyListed}
                onChange={handleShowOnlyListedToggle}
                className={styles.checkbox}
              />
              <span>Show only listed items</span>
            </label>
          </div>

          {/* Clear Filters */}
          <button
            onClick={clearFilters}
            className={styles.clearButton}
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}

