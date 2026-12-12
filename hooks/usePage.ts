"use client";

import { useCallback, useState } from "react";

export function usePage(itemsPerPage: number) {
  const [page, setPage] = useState(1);

  const range = useCallback(() => {
    const from = (page - 1) * itemsPerPage;
    const to = from + (itemsPerPage - 1);
    return { from, to };
  }, [page, itemsPerPage]);

  const totalPages = (total: number) => Math.ceil(total / itemsPerPage);

  return { page, setPage, range, totalPages };
}
