import Link from "next/link";
import { CompassRose } from "@/components/symbols";
export default function NotFound() {
  return (
    <section className="wide lost-page">
      <CompassRose />
      <p className="eyebrow">A PATH NOT ON THIS MAP</p>
      <h1>
        A little lost?
        <br />
        <em>It happens to the best of us.</em>
      </h1>
      <p>
        This page isn’t here, but there are six stories waiting in the library.
      </p>
      <Link href="/books/" className="button copper">
        Back to the books
      </Link>
    </section>
  );
}
