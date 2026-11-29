import type { Metadata } from "next";
import Link from "next/link";
import { BookLibrary } from "@/components/book-library";
import { Star } from "@/components/symbols";
export const metadata: Metadata = { title: "The books" };
export default function Books() {
  return (
    <div className="wide page-space">
      <header className="page-title centered">
        <p className="eyebrow">SIX STORIES BY MIRA SOLENNE</p>
        <h1>
          Every book is
          <br />
          <em>a door left open.</em>
        </h1>
        <p>
          Three connected journeys through Asterfall.
          <br />
          Three standalone paths into the unexpected.
        </p>
      </header>
      <BookLibrary full />
      <aside className="reading-order-note">
        <Star />
        <div>
          <h2>A note for the long road.</h2>
          <p>
            The Asterfall Cycle follows Tessa’s journey across three books.
            Start with{" "}
            <Link href="/books/a-crown-of-borrowed-stars/">
              A Crown of Borrowed Stars
            </Link>
            , then read The Sea That Kept the Moon and When the Last Kingdom
            Wakes. The other three novels can each be read on their own.
          </p>
        </div>
      </aside>
    </div>
  );
}
