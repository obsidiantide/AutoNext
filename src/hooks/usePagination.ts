import { useState } from 'react';

interface UsePaginationProps {
  totalItems: number;
  initialPage?: number;
  initialPageSize?: number;
}

export function usePagination({ totalItems, initialPage = 1, initialPageSize = 12 }: UsePaginationProps) {
  const [requestedPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalPages = Math.ceil(totalItems / pageSize) || 1;
  // Keep the page valid when items shrink (e.g. after filtering) or the page size grows.
  const currentPage = Math.max(1, Math.min(requestedPage, totalPages));

  const nextPage = () => setCurrentPage(Math.min(currentPage + 1, totalPages));
  const prevPage = () => setCurrentPage(Math.max(currentPage - 1, 1));
  const goToPage = (page: number) => {
    const pageNumber = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(pageNumber);
  };

  return {
    currentPage,
    pageSize,
    totalPages,
    setPageSize,
    nextPage,
    prevPage,
    goToPage,
  };
}
