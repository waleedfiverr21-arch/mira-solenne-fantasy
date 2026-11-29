import type { Metadata } from "next";
import Atlas from "@/components/atlas";
import { Star } from "@/components/symbols";
export const metadata: Metadata = { title: "The Morrowlands atlas" };
export default function AtlasPage() {
  return (
    <div className="atlas-page">
      <header className="wide page-title centered">
        <p className="eyebrow">AN ATLAS OF IMAGINED PLACES</p>
        <h1>
          The Morrowlands.
          <br />
          <em>Yours to explore.</em>
        </h1>
        <p>
          Choose a place on the map, or follow a name below it.
          <br />
          Every location opens a different part of a story.
        </p>
        <Star />
      </header>
      <div className="wide">
        <Atlas />
        <p className="atlas-disclaimer">
          A decorative fictional atlas, created for these six original book
          concepts. Its geography is imagined.
        </p>
      </div>
    </div>
  );
}
