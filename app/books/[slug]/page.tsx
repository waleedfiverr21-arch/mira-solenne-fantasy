import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { books, bookBySlug, cover, places, readingOrder } from "@/lib/books";
import ExcerptDialog from "@/components/excerpt-dialog";
import { BookTile } from "@/components/book-library";
import { Star } from "@/components/symbols";
export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = bookBySlug(slug);
  return { title: book?.title || "Story not found", description: book?.hook };
}
export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = bookBySlug(slug);
  if (!book) notFound();
  const place = places.find((place) => place.id === book.place)!;
  const others = books
    .filter((item) => item.slug !== book.slug && !item.series)
    .slice(0, 2);
  return (
    <>
      <div className="wide">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/books/">The books</Link>
          <span>/</span>
          <span>{book.title}</span>
        </nav>
        <section className="book-detail">
          <figure className="detail-jacket">
            <div>
              <span className="corner top-left" />
              <span className="corner top-right" />
              <span className="corner bottom-left" />
              <span className="corner bottom-right" />
              <img
                src={cover(book)}
                width="500"
                height="750"
                alt={`${book.title} by Mira Solenne, original cover`}
              />
            </div>
            <figcaption>
              {book.series
                ? `${book.series} · Book ${book.order}`
                : "A complete standalone story"}
            </figcaption>
          </figure>
          <div className="detail-story">
            <p className="eyebrow">
              {book.genre} {book.order ? `· ASTERFALL ${book.order}` : ""}
            </p>
            <h1>{book.title}</h1>
            <p className="detail-hook">{book.hook}</p>
            <div className="detail-blurb">
              {book.description.map((p, index) => (
                <p key={index}>{p}</p>
              ))}
            </div>
            <ul className="themes">
              {book.themes.map((theme) => (
                <li key={theme}>
                  <Star />
                  {theme}
                </li>
              ))}
            </ul>
            <div className="detail-actions">
              <ExcerptDialog book={book} />
              <a
                href={`/excerpts/${book.slug}.txt`}
                download
                className="underlink"
              >
                Download the opening
              </a>
            </div>
            <p className="small-note">
              An original fictional novel concept. Preview pages are available
              to read now.
            </p>
          </div>
        </section>
        <section className="book-location">
          <Star />
          <div>
            <p className="eyebrow">A PLACE IN THIS STORY</p>
            <h2>{place.name}</h2>
            <p>{place.description}</p>
          </div>
          <Link className="button outline" href={`/atlas/?place=${place.id}`}>
            Find it in the atlas
          </Link>
        </section>
        {book.series && (
          <section className="series-order">
            <div>
              <p className="eyebrow">THE ASTERFALL CYCLE</p>
              <h2>
                One journey.
                <br />
                <em>Three books.</em>
              </h2>
              <p>Follow Tessa’s story in this order.</p>
            </div>
            <ol>
              {readingOrder.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/books/${item.slug}/`}
                    aria-current={item.slug === book.slug ? "page" : undefined}
                  >
                    <span>Book {item.order}</span>
                    <strong>{item.title}</strong>
                    {item.slug === book.slug && <small>You are here</small>}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}
        <section className="related-stories">
          <p className="eyebrow">ANOTHER DOOR IS ALWAYS OPEN</p>
          <h2>Wander a little further.</h2>
          <div className="related-grid">
            {others.map((item) => (
              <BookTile book={item} key={item.slug} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
