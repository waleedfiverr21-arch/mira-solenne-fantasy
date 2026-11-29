import type { Metadata } from "next";
import StoryCompass from "@/components/story-compass";
export const metadata: Metadata = { title: "Find your story" };
export default function CompassPage() {
  return (
    <div className="compass-page">
      <header className="wide page-title centered">
        <p className="eyebrow">THE STORY COMPASS</p>
        <h1>
          Follow a feeling.
          <br />
          <em>Find your next read.</em>
        </h1>
        <p>
          Three small questions to find a doorway into Mira’s worlds.
          <br />
          There is no wrong way to wander.
        </p>
      </header>
      <div className="wide">
        <StoryCompass />
      </div>
    </div>
  );
}
