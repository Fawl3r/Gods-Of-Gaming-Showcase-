import { useRouter } from 'next/router';
import { useMemo } from 'react';

interface UsePaginationProps {
  itemsPerPage: number;
  totalItems: number;
  basePath: string;
}

interface UsePaginationReturn {
  currentPage: number;
  totalPages: number;
  currentItems: any[];
  setCurrentPage: (page: number) => void;
  paginate: (pageNumber: number) => void;
}

export function usePagination<T>(
  items: T[],
  { itemsPerPage, totalItems, basePath }: UsePaginationProps
): UsePaginationReturn {
  const router = useRouter();
  const currentPage = parseInt(router.query.page as string) || 1;

  const totalPages = useMemo(() => {
    return Math.ceil(totalItems / itemsPerPage);
  }, [totalItems, itemsPerPage]);

  const currentItems = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return items.slice(indexOfFirstItem, indexOfLastItem);
  }, [items, currentPage, itemsPerPage]);

  const setCurrentPage = (page: number) => {
    router.push({
      pathname: basePath,
      query: { page },
    });
  };

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  return {
    currentPage,
    totalPages,
    currentItems,
    setCurrentPage,
    paginate,
  };
}
