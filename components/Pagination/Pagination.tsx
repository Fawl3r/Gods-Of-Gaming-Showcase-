import React from 'react';
import { useRouter } from 'next/router';
import styles from './Pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  className?: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  className = '',
}: PaginationProps) {
  const router = useRouter();

  const setCurrentPage = (page: number) => {
    router.push({
      pathname: basePath,
      query: { page },
    });
  };

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={`${styles.paginationContainer} ${className}`}>
      <button
        onClick={() => paginate(1)}
        disabled={currentPage === 1}
        className={styles.paginationButton}
        aria-label="Go to first page"
      >
        First
      </button>
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        className={styles.paginationButton}
        aria-label="Go to previous page"
      >
        Prev
      </button>
      <span className={styles.pageInfo}>
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={styles.paginationButton}
        aria-label="Go to next page"
      >
        Next
      </button>
      <button
        onClick={() => paginate(totalPages)}
        disabled={currentPage === totalPages}
        className={styles.paginationButton}
        aria-label="Go to last page"
      >
        Last
      </button>
    </div>
  );
}
