import getReadingTime from 'reading-time';
import { toString } from 'mdast-util-to-string';

interface RemarkFile {
  data: {
    astro: {
      frontmatter: Record<string, unknown>;
    };
  };
}

export function remarkReadingTime() {
  return function (tree: unknown, { data }: RemarkFile) {
    const textOnPage = toString(tree);
    const readingTime = getReadingTime(textOnPage);
    data.astro.frontmatter.minutesRead = Math.max(1, Math.round(readingTime.minutes));
  };
}
