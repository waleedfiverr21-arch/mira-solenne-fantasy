"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { places, bookBySlug, cover } from "@/lib/books";
import { Star } from "./symbols";
export default function Atlas() {
  const [selected, setSelected] = useState(places[0].id);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("place");
    if (places.some((place) => place.id === id)) setSelected(id!);
  }, []);
  const place = places.find((place) => place.id === selected)!;
  const book = bookBySlug(place.book)!;
  function visit(id: string) {
    setSelected(id);
    const url = new URL(location.href);
    url.searchParams.set("place", id);
    history.replaceState(null, "", url.pathname + url.search);
  }
  return (
    <div className="atlas-experience">
      <div className="atlas-map">
        <img
          src="/images/morrowlands-atlas.webp"
          width="1536"
          height="1024"
          alt="A decorative illustrated map of the fictional Morrowlands, with coastlines, mountain observatories, forests and islands"
        />
        {places.map((p) => (
          <button
            type="button"
            className={`map-pin ${p.id === selected ? "selected" : ""}`}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            key={p.id}
            aria-label={`Visit ${p.name}`}
            aria-pressed={p.id === selected}
            onClick={() => visit(p.id)}
          >
            <Star />
            <span>{p.name}</span>
          </button>
        ))}
        <span className="map-label">THE MORROWLANDS</span>
        <p className="map-caption">An imagined atlas. Six places to begin.</p>
      </div>
      <div className="atlas-bottom">
        <nav className="atlas-places" aria-label="Explore the Morrowlands">
          {places.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={p.id === selected}
              onClick={() => visit(p.id)}
            >
              <Star />
              <span>
                {p.name}
                <small>{p.type}</small>
              </span>
            </button>
          ))}
        </nav>
        <section
          className="place-panel"
          aria-live="polite"
          aria-atomic="true"
          key={place.id}
        >
          <div className="place-copy">
            <p className="eyebrow">{place.type}</p>
            <h2>{place.name}</h2>
            <p>{place.description}</p>
            <p className="place-lore">{place.detail}</p>
          </div>
          <div className="place-book">
            <img
              src={cover(book)}
              alt={`${book.title} cover`}
              width="110"
              height="165"
            />
            <div>
              <span>Find it in</span>
              <h3>{book.title}</h3>
              <Link href={`/books/${book.slug}/`} className="underlink">
                Explore this book
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
