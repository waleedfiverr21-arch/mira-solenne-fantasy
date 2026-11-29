"use client";
import { useEffect, useRef, useState } from "react";
import type { Book } from "@/lib/books";
import { BookSymbol, CloseSymbol, Star } from "./symbols";
export default function ExcerptDialog({ book }: { book: Book }) {
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const ref = useRef<HTMLDialogElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const total = Math.ceil(book.excerpt.length / 2);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog?.open) {
      dialog?.showModal();
    } else if (!open && dialog?.open) dialog.close();
    if (open) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [open]);
  useEffect(() => {
    text.current?.scrollTo({ top: 0 });
  }, [page]);
  return (
    <>
      <button
        className="button copper"
        type="button"
        onClick={() => {
          setPage(0);
          setOpen(true);
        }}
      >
        <BookSymbol />
        Read the opening
      </button>
      <dialog
        ref={ref}
        className="excerpt-dialog"
        aria-labelledby="excerpt-title"
        onCancel={() => setOpen(false)}
        onClose={() => setOpen(false)}
      >
        <div className="excerpt-top">
          <span>THE OPENING PAGES</span>
          <button
            type="button"
            aria-label="Close excerpt"
            onClick={() => setOpen(false)}
          >
            <CloseSymbol />
          </button>
        </div>
        <div
          ref={text}
          className="excerpt-content"
          tabIndex={0}
          aria-label={`${book.title} excerpt`}
        >
          <p className="eyebrow">MIRA SOLENNE</p>
          <h2 id="excerpt-title">{book.title}</h2>
          <div
            className={`excerpt-prose ${page === 0 ? "first-page" : ""}`}
            key={page}
          >
            {book.excerpt
              .slice(page * 2, page * 2 + 2)
              .map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
          </div>
          {page === total - 1 && (
            <p className="excerpt-end">
              <Star />
              End of the original preview
            </p>
          )}
        </div>
        <div className="excerpt-pagination">
          <button
            type="button"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            Previous page
          </button>
          <span aria-live="polite">
            {page + 1} of {total}
          </span>
          <button
            type="button"
            disabled={page === total - 1}
            onClick={() => setPage((p) => Math.min(total - 1, p + 1))}
          >
            Next page
          </button>
        </div>
        <p className="excerpt-note">
          An original fictional excerpt for a Chapterform portfolio.
        </p>
      </dialog>
    </>
  );
}
