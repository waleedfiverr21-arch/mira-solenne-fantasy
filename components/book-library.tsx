"use client";
import Link from "next/link";
import { useState } from "react";
import { books, Book, cover } from "@/lib/books";
import { Star } from "./symbols";
export function BookTile({ book }: { book: Book }) {
  return (
    <article className="book-tile">
      <Link
        href={`/books/${book.slug}/`}
        className="jacket"
        aria-label={`Discover ${book.title}`}
      >
        <img
          src={cover(book)}
          width="400"
          height="600"
          alt={`${book.title} by Mira Solenne, original illustrated cover`}
          loading="lazy"
        />
        <span className="jacket-inscription">
          <Star />
          Step inside
        </span>
      </Link>
      <p className="book-type">
        {book.series ? `ASTERFALL · BOOK ${book.order}` : book.genre}
      </p>
      <h3>
        <Link href={`/books/${book.slug}/`}>{book.title}</Link>
      </h3>
      <p className="book-hook">{book.hook}</p>
      <Link href={`/books/${book.slug}/`} className="underlink">
        Discover the story
      </Link>
    </article>
  );
}
export function BookLibrary({ full = false }: { full?: boolean }) {
  const [collection, setCollection] = useState("all");
  const [search, setSearch] = useState("");
  const list = books.filter(
    (book) =>
      (collection === "all" ||
        (collection === "series" ? !!book.series : !book.series)) &&
      `${book.title} ${book.genre} ${book.themes.join(" ")}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  return (
    <>
      <div className="library-controls">
        <div
          className="collection-tabs"
          role="group"
          aria-label="Book collections"
        >
          {[
            ["all", "Every story"],
            ["series", "The Asterfall Cycle"],
            ["standalone", "Standalone journeys"],
          ].map(([key, text]) => (
            <button
              key={key}
              type="button"
              aria-pressed={collection === key}
              onClick={() => setCollection(key)}
            >
              {text}
            </button>
          ))}
        </div>
        {full && (
          <div className="book-search">
            <label className="sr-only" htmlFor="book-search">
              Search the books
            </label>
            <input
              id="book-search"
              type="search"
              placeholder="Search a title or theme"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <Star />
          </div>
        )}
      </div>
      {full && (
        <p className="library-count" aria-live="polite">
          {list.length} {list.length === 1 ? "story" : "stories"} to discover
        </p>
      )}
      {list.length ? (
        <div className="library-grid">
          {list.map((book) => (
            <BookTile key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="empty-library">
          <Star />
          <h3>No story found here.</h3>
          <p>Try another title or theme, or return to the whole collection.</p>
          <button
            className="button copper"
            type="button"
            onClick={() => {
              setSearch("");
              setCollection("all");
            }}
          >
            Show all six books
          </button>
        </div>
      )}
    </>
  );
}
