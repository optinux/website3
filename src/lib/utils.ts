import slateConfig from '~@/slate.config';

/**
 * Builds the full document title (`<page> | <site>`).
 */
export function getFullTitle(title?: string): string {
  if (!title) return slateConfig.title;
  return slateConfig.title ? `${title} | ${slateConfig.title}` : title;
}

/**
 * Formats a date using the configured locale.
 * When `omitCurrentYear` is true, dates in the current year omit the year (e.g. "Dec 07").
 */
export function formatDate(
  date: Date | string | undefined,
  options: { omitCurrentYear?: boolean } = {},
): string {
  if (!date) return '';
  const parsed = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(parsed.getTime())) return '';

  const isSameYear = parsed.getFullYear() === new Date().getFullYear();
  const includeYear = !(options.omitCurrentYear && isSameYear);

  return parsed.toLocaleDateString(slateConfig.lang, {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {}),
  });
}
