"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { databaseConnected, recordSubmission } from "@/lib/submissions";
import { Star } from "./symbols";
export function LetterForm({ id = "letters" }: { id?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<"demo" | "connected" | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      setResult(
        await recordSubmission("dispatch", {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "")
            .trim()
            .toLowerCase(),
          consent: data.get("consent") === "on",
        }),
      );
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="letter-success" role="status">
        <Star />
        <h3>A place at the writing desk.</h3>
        <p>
          {result === "demo"
            ? "Your demo signup is saved in this browser. No email has been sent."
            : "Your signup has been recorded. Thank you for joining Mira’s reader list."}
        </p>
        <Link href="/books/a-crown-of-borrowed-stars/" className="underlink">
          Open the first Asterfall story
        </Link>
        <button
          type="button"
          className="quiet-button"
          onClick={() => setResult(null)}
        >
          Back to the form
        </button>
      </div>
    );
  return (
    <form className="letter-form" onSubmit={submit}>
      <div className="letter-fields">
        <div className="field">
          <label htmlFor={`${id}-name`}>First name</label>
          <input
            id={`${id}-name`}
            name="name"
            placeholder="Your name"
            autoComplete="given-name"
            maxLength={80}
          />
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>Email address</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            placeholder="Your email address"
            autoComplete="email"
            maxLength={254}
          />
        </div>
      </div>
      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>
          I would like letters from Mira and have read the{" "}
          <Link href="/privacy/">privacy note.</Link>
        </span>
      </label>
      <button className="button copper" type="submit" disabled={busy}>
        {busy ? "Saving your place…" : "Send me a little wonder"}
        <Star />
      </button>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <p className="demo-note">
        {databaseConnected
          ? "Your details will be recorded in the configured reader list."
          : "Portfolio demo. Details stay in this browser; no email is sent."}
      </p>
    </form>
  );
}
export function ContactForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<"demo" | "connected" | null>(null);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      setResult(
        await recordSubmission("message", {
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "")
            .trim()
            .toLowerCase(),
          message: String(data.get("message") || "").trim(),
        }),
      );
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  if (result)
    return (
      <div className="contact-success" role="status">
        <Star />
        <h2>Your note has a home.</h2>
        <p>
          {result === "demo"
            ? "This demo message is saved on your device. It has not been sent to an author."
            : "Your note has been recorded in the configured author database."}
        </p>
        <button
          type="button"
          className="button copper"
          onClick={() => setResult(null)}
        >
          Write another note
        </button>
      </div>
    );
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field">
        <label htmlFor="note-name">Your name</label>
        <input
          id="note-name"
          name="name"
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          placeholder="Your full name"
        />
      </div>
      <div className="field">
        <label htmlFor="note-email">Email address</label>
        <input
          id="note-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="Where a reply would reach you"
        />
      </div>
      <div className="field">
        <label htmlFor="note-message">Your note</label>
        <textarea
          id="note-message"
          name="message"
          required
          minLength={20}
          maxLength={3000}
          rows={5}
          placeholder="A question, a favourite passage, a book-club thought…"
        />
      </div>
      <button type="submit" className="button copper" disabled={busy}>
        {busy ? "Saving your note…" : "Leave a note"}
        <Star />
      </button>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      <p className="demo-note">
        {databaseConnected
          ? "Your note will be recorded in the configured database."
          : "Portfolio demo. Notes stay on this device and are not sent."}
      </p>
    </form>
  );
}
export function ClearDemo() {
  const [cleared, setCleared] = useState(false);
  return (
    <div className="clear-demo">
      <button
        type="button"
        className="button ink"
        onClick={() => {
          try {
            for (const key of [
              "mira-solenne-letter-demo",
              "mira-solenne-note-demo",
            ])
              localStorage.removeItem(key);
            setCleared(true);
          } catch {
            setCleared(false);
          }
        }}
      >
        Clear my demo entries
      </button>
      {cleared && (
        <p role="status">
          Your demo signups and notes have been removed from this browser.
        </p>
      )}
    </div>
  );
}
