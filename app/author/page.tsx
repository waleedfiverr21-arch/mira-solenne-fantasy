import type { Metadata } from "next";
import Link from "next/link";
import { Star } from "@/components/symbols";
export const metadata: Metadata = { title: "Meet Mira" };
export default function Author() {
  return (
    <>
      <section className="wide author-page">
        <div className="author-portrait">
          <img
            src="/images/mira-portrait.webp"
            width="640"
            height="800"
            alt="Mira Solenne, a fictional author, at her writing desk"
          />
          <span>THE WRITER AT THE EDGE OF THE MAP</span>
        </div>
        <div className="author-bio">
          <p className="eyebrow">HELLO, I’M MIRA.</p>
          <h1>
            I make up places.
            <br />
            <em>
              And people
              <br />
              who get lost in them.
            </em>
          </h1>
          <p className="author-lead">
            I think a story can be a place you visit, a question you carry, or a
            small light left on when you need one.
          </p>
          <p>
            My stories tend to begin with an ordinary inconvenience. A chart
            that won’t stay accurate. A house that turns up in the wrong place.
            A promise nobody can remember making. I follow it until it becomes
            something larger.
          </p>
          <p>
            I’m drawn to quiet acts of courage, to people who change their
            minds, and to magic that asks more of its keepers than a few
            well-chosen words. Even in the widest world, the small human things
            are what bring me back to the desk.
          </p>
          <p>
            The Morrowlands grew from that habit of wondering. The six novels
            here explore different corners of it, from the long road through
            Asterfall to an island where the maps have opinions.
          </p>
          <Link href="/books/" className="button copper">
            Come meet the stories
            <Star />
          </Link>
          <p className="small-note">
            Mira is a fictional author created for this Chapterform portfolio
            concept.
          </p>
        </div>
      </section>
      <section className="writing-beliefs">
        <div className="wide">
          <p className="eyebrow">THINGS I KEEP COMING BACK TO</p>
          <div className="belief-grid">
            <div>
              <Star />
              <h2>Magic with a cost.</h2>
              <p>
                The spell is interesting. What someone is willing to give up for
                it is where the story starts.
              </p>
            </div>
            <div>
              <Star />
              <h2>Room for kindness.</h2>
              <p>
                A world can be frightening and still leave space for a cup of
                tea, an unexpected ally, a good place to sit.
              </p>
            </div>
            <div>
              <Star />
              <h2>A way forward.</h2>
              <p>
                Not every ending restores what was lost. Sometimes the hopeful
                thing is learning what to build next.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
