import type { Metadata } from "next";
import { ClearDemo } from "@/components/forms";
export const metadata: Metadata = { title: "Privacy & demo data" };
export default function Privacy() {
  return (
    <article className="wide privacy-page">
      <p className="eyebrow">A SMALL NOTE ABOUT YOUR DETAILS</p>
      <h1>
        Your words.
        <br />
        <em>Your choice.</em>
      </h1>
      <p>
        This website is an original Chapterform portfolio concept. Mira Solenne,
        her biography, all six novels and the Morrowlands are fictional.
      </p>
      <h2>The demo forms</h2>
      <p>
        Without a configured database, the letter signup and contact form save
        your entries in this browser only. They do not send email, contact an
        author, or subscribe you to an actual mailing service. The buttons below
        let you remove those local entries.
      </p>
      <h2>The Story Compass and atlas</h2>
      <p>
        Your compass answers stay in the current page’s memory and are cleared
        when you leave or restart. The atlas can include your selected location
        in its page address so you can return to that place. These features do
        not need an account.
      </p>
      <h2>The optional Supabase connection</h2>
      <p>
        The source includes an optional adapter for recording signups and
        messages in a Supabase project configured by the site owner. It records
        entries; it does not send newsletters or contact notifications. A real
        author’s version needs an email provider and a privacy notice that
        reflects its actual setup.
      </p>
      <h2>No added analytics</h2>
      <p>
        No advertising or analytics scripts have been added. Fonts and
        illustrations are bundled with the website. Excerpt downloads are plain
        text.
      </p>
      <ClearDemo />
    </article>
  );
}
