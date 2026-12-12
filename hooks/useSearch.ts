"use client";

import { useRef } from "react";

export function useSearch() {
  const searchRef = useRef("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    searchRef.current = e.target.value;
  };

  return { searchRef, handleChange };
}
