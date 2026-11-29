import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms";
import { Star } from "@/components/symbols";
export const metadata: Metadata = { title: "Get in touch" };
export default function Contact() {
  return (
    <section className="wide contact-page">
      <div>
        <p className="eyebrow">A NOTE ACROSS THE DISTANCE</p>
        <h1>
          There is always
          <br />
          <em>room for a letter.</em>
        </h1>
        <p>
          A reader’s question, a thought for a book club, or something a story
          made you notice. Leave a note here.
        </p>
        <Star />
        <p>
          Looking for your first book?
          <br />
          <Link href="/story-compass/" className="underlink">
            Let the Story Compass help.
          </Link>
        </p>
      </div>
      <div className="contact-card">
        <ContactForm />
      </div>
    </section>
  );
}
