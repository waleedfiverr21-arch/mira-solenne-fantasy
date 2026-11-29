import Link from "next/link";
import { BookLibrary } from "@/components/book-library";
import { LetterForm } from "@/components/forms";
import { Star, CompassRose } from "@/components/symbols";
export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-landscape"
          src="/images/morrowlands-hero.webp"
          alt=""
          width="1920"
          height="960"
          fetchPriority="high"
        />
        <div className="hero-veil" />
        <div className="hero-constellation" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="hero-copy">
          <p className="hero-kicker">FANTASY FICTION BY MIRA SOLENNE</p>
          <div className="hero-ornament" aria-hidden="true">
            <span />
            <Star />
            <span />
          </div>
          <h1>
            The world is wider
            <br />
            <em>than you know.</em>
          </h1>
          <p>
            For the curious. The dreamers.
            <br />
            And everyone who has ever looked for another door.
          </p>
          <div className="hero-buttons">
            <Link className="button copper" href="/books/">
              Explore the books
              <Star />
            </Link>
            <Link className="button glass" href="/story-compass/">
              Find your story
            </Link>
          </div>
        </div>
        <div className="wide hero-foot">
          <span>SIX STORIES. ENDLESS POSSIBILITY.</span>
          <span>WELCOME TO THE MORROWLANDS</span>
        </div>
        <div className="hero-seal" aria-hidden="true">
          <CompassRose />
        </div>
      </section>
      <section className="wide library-section" id="books">
        <div className="section-title arrival">
          <p className="eyebrow">THE BOOK COLLECTION</p>
          <h2>
            Find a door.
            <br />
            <em>Follow a story.</em>
          </h2>
          <p>
            Constellations to steal. Maps to wake.
            <br />A world waiting on the other side of the cover.
          </p>
        </div>
        <BookLibrary />
      </section>
      <section className="compass-invitation">
        <div className="wide compass-invitation-inner">
          <div className="turning-compass" aria-hidden="true">
            <CompassRose />
            <Star />
          </div>
          <div className="arrival">
            <p className="eyebrow">NOT SURE WHERE TO BEGIN?</p>
            <h2>
              Let the story
              <br />
              <em>find you.</em>
            </h2>
            <p>
              A little wonder? A darker path? Three questions, six possible
              doors. Follow what calls to you.
            </p>
            <Link href="/story-compass/" className="button copper">
              Try the Story Compass
              <Star />
            </Link>
            <span className="invitation-note">
              No signup. Just your next read.
            </span>
          </div>
        </div>
      </section>
      <section className="atlas-invitation">
        <div className="wide atlas-invitation-copy arrival">
          <p className="eyebrow">BEYOND THE PAGE</p>
          <h2>
            Every place
            <br />
            <em>has a story.</em>
          </h2>
          <p>
            From the cliffs of Asterwatch to a house that refuses to stay put.
            Visit the Morrowlands and discover what waits there.
          </p>
          <Link href="/atlas/" className="button ink">
            Unfold the atlas
            <Star />
          </Link>
        </div>
        <Link
          href="/atlas/"
          className="atlas-invitation-art"
          aria-label="Explore the interactive Morrowlands atlas"
        >
          <img
            src="/images/morrowlands-atlas.webp"
            alt="An illustrated atlas of the fictional Morrowlands"
            width="1536"
            height="1024"
            loading="lazy"
          />
          <span>
            <Star />
            An atlas for the curious
          </span>
        </Link>
      </section>
      <section className="wide author-introduction arrival">
        <div className="author-round">
          <img
            src="/images/mira-portrait.webp"
            alt="Editorial portrait of the fictional fantasy author Mira Solenne"
            width="480"
            height="600"
            loading="lazy"
          />
          <Star />
        </div>
        <div className="author-introduction-copy">
          <p className="eyebrow">THE PERSON BEHIND THE PLACES</p>
          <h2>
            A little ink.
            <br />
            <em>A very large world.</em>
          </h2>
          <p>
            I write about people who step through the wrong door and find
            something they needed. About difficult promises, quiet courage, and
            the sort of magic that changes a life before it changes a kingdom.
          </p>
          <Link className="underlink" href="/author/">
            Meet Mira
          </Link>
        </div>
      </section>
      <section className="letters-section">
        <div className="wide letters-inner">
          <div className="letters-heading">
            <Star />
            <p className="eyebrow">LETTERS FROM THE OTHER SIDE</p>
            <h2>
              A little wonder
              <br />
              <em>in your inbox.</em>
            </h2>
            <p>
              New-story notes, opening pages and the things found between one
              draft and the next.
            </p>
          </div>
          <LetterForm id="home-letters" />
        </div>
      </section>
    </>
  );
}
