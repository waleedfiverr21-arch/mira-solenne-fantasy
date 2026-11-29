export const questions = [
  {
    key: "scope",
    title: "How far would you like to go?",
    hint: "A long road, or a complete journey in one book.",
    options: [
      {
        value: "series",
        label: "Let me stay awhile",
        description: "A three-book epic, read in order.",
      },
      {
        value: "standalone",
        label: "One book, one journey",
        description: "A standalone story with its own way home.",
      },
    ],
  },
  {
    key: "tone",
    title: "What should the story leave you feeling?",
    hint: "Choose the feeling you want to follow.",
    options: [
      {
        value: "wonder",
        label: "A little awestruck",
        description: "Vast skies, old magic and impossible places.",
      },
      {
        value: "comfort",
        label: "Warmly at home",
        description: "Quiet magic, odd company and a kettle on.",
      },
      {
        value: "shadow",
        label: "Beautifully unsettled",
        description: "Secrets hidden inside something lovely.",
      },
      {
        value: "longing",
        label: "A slow, hopeful ache",
        description: "Love, memory and promises worth questioning.",
      },
    ],
  },
  {
    key: "pull",
    title: "What would make you turn the page?",
    hint: "The question you would follow into another world.",
    options: [
      {
        value: "discovery",
        label: "What is waiting to be found?",
        description: "Maps, hidden doors and a first step into the unknown.",
      },
      {
        value: "loyalty",
        label: "Who is worth the risk?",
        description: "Trust tested when keeping a promise becomes difficult.",
      },
      {
        value: "transformation",
        label: "What has to change?",
        description: "Old bargains broken and new futures chosen.",
      },
    ],
  },
];
export function recommendBooks(books, answers) {
  return books
    .map((book, index) => ({
      book,
      index,
      score:
        (book.compass.scope === answers.scope ? 4 : 0) +
        (book.compass.tone === answers.tone ? 5 : 0) +
        (book.compass.pull === answers.pull ? 3 : 0),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((item) => item.book);
}
