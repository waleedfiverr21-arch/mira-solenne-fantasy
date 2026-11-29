"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { books, cover, readingOrder } from "@/lib/books";
import { questions, recommendBooks } from "@/lib/compass.mjs";
import { CompassRose, Star } from "./symbols";
export default function StoryCompass() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const q = questions[step];
  const ranked = recommendBooks(books, answers);
  const book = ranked[0];
  function move(next: number) {
    setStep(next);
    top.current?.focus();
  }
  function reset() {
    setAnswers({});
    setStep(0);
    setResult(false);
    top.current?.focus();
  }
  return (
    <section
      className="story-compass"
      ref={top}
      tabIndex={-1}
      aria-label="Story Compass"
    >
      {result ? (
        <div className="compass-result">
          <div className="result-jacket">
            <CompassRose />
            <img
              src={cover(book)}
              alt={`${book.title} cover`}
              width="300"
              height="450"
            />
          </div>
          <div className="result-copy">
            <p className="eyebrow">YOUR NEXT DOORWAY</p>
            <h2>{book.title}</h2>
            <p>{book.hook}</p>
            <p className="result-tone">{book.tone}</p>
            <Link className="button copper" href={`/books/${book.slug}/`}>
              Meet your story
              <Star />
            </Link>
            {book.order && book.order > 1 ? (
              <p className="series-guidance">
                This is book {book.order} of The Asterfall Cycle. New to the
                series?{" "}
                <Link href={`/books/${readingOrder[0].slug}/`}>
                  Begin with book one.
                </Link>
              </p>
            ) : (
              <p className="series-guidance">
                {book.series
                  ? "The first step in a three-book epic."
                  : "A complete standalone journey."}
              </p>
            )}
            <button className="underlink" type="button" onClick={reset}>
              Try the compass again
            </button>
          </div>
          <div className="also-stories">
            <p className="eyebrow">TWO OTHER PATHS YOU MIGHT ENJOY</p>
            {ranked.slice(1, 3).map((other) => (
              <Link href={`/books/${other.slug}/`} key={other.slug}>
                <span>{other.genre}</span>
                <strong>{other.title}</strong>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div
            className="compass-progress"
            aria-label={`Question ${step + 1} of ${questions.length}`}
          >
            {questions.map((question, index) => (
              <span
                key={question.key}
                className={index <= step ? "reached" : ""}
              />
            ))}
          </div>
          <div className="question-heading">
            <CompassRose />
            <p className="eyebrow">A READING PATH, CHOSEN BY YOU</p>
            <h2>{q.title}</h2>
            <p>{q.hint}</p>
          </div>
          <fieldset className="compass-options">
            <legend className="sr-only">{q.title}</legend>
            {q.options.map((option) => (
              <label
                key={option.value}
                className={answers[q.key] === option.value ? "chosen" : ""}
              >
                <input
                  type="radio"
                  name={q.key}
                  checked={answers[q.key] === option.value}
                  onChange={() =>
                    setAnswers((a) => ({ ...a, [q.key]: option.value }))
                  }
                />
                <span>
                  <strong>{option.label}</strong>
                  <small>{option.description}</small>
                </span>
                <Star />
              </label>
            ))}
          </fieldset>
          <div className="compass-controls">
            <button
              type="button"
              className="underlink"
              disabled={step === 0}
              onClick={() => move(step - 1)}
            >
              Go back
            </button>
            <span>
              Question {step + 1} of {questions.length}
            </span>
            <button
              type="button"
              className="button copper"
              disabled={!answers[q.key]}
              onClick={() => {
                if (step === questions.length - 1) {
                  setResult(true);
                  top.current?.focus();
                } else move(step + 1);
              }}
            >
              {step === questions.length - 1 ? "Find my story" : "Continue"}
              <Star />
            </button>
          </div>
          <p className="compass-note">
            A playful guide to Mira’s six fictional novels. Your answers stay on
            this page.
          </p>
        </>
      )}
    </section>
  );
}
