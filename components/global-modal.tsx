"use client";
import { useModal } from "@/app/store/useModal";

export function GlobalModal() {
  const { content, close } = useModal();
  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={close}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-white px-6 pt-4 pb-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {content}
      </div>
    </div>
  );
}