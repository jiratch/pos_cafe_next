"use client";

import { useState } from "react";

export function usePage(itemsPerPage: number) {
  const [page, setPage] = useState(1);

  const totalPages = (total: number) => Math.ceil(total / itemsPerPage);

  return { page, setPage, totalPages };
}
