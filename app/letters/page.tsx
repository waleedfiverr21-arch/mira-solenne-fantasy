import type { Metadata } from "next";
import { LetterForm } from "@/components/forms";
import { Star, CompassRose } from "@/components/symbols";
export const metadata: Metadata = { title: "Letters from Mira" };
export default function Letters() {
  return (
    <section className="wide letters-page">
      <div className="letters-page-intro">
        <p className="eyebrow">LETTERS FROM THE OTHER SIDE</p>
        <h1>
          For the space
          <br />
          <em>between books.</em>
        </h1>
        <p>
          A note from the writing desk. An opening page. A glimpse of the place
          taking shape in the margins.
        </p>
        <ul>
          <li>
            <Star />A closer look at the stories and their worlds.
          </li>
          <li>
            <Star />
            Notes on the small details behind the magic.
          </li>
          <li>
            <Star />
            Original excerpts to begin reading now.
          </li>
        </ul>
        <CompassRose />
      </div>
      <div className="letter-card">
        <Star />
        <h2>
          Leave a little
          <br />
          <em>room for wonder.</em>
        </h2>
        <LetterForm />
      </div>
    </section>
  );
}
