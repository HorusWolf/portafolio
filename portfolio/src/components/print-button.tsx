"use client";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-ghost whitespace-nowrap px-3 py-2 text-[12px] sm:px-[1.1rem] sm:py-[0.7rem] sm:text-[0.875rem]"
    >
      {label}
      <span aria-hidden="true">↓</span>
    </button>
  );
}
