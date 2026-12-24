"use client";
import { create } from "zustand";
import type { ReactNode } from "react";

interface ModalStore  {
  content: ReactNode | null;
  open: (content: ReactNode) => void;
  close: () => void;
};

export const useModal = create<ModalStore>((set) => ({
  content: null,
  open: (content) => set({ content }),
  close: () => set({ content: null }),
}));