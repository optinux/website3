/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module 'sanitize-html' {
  interface SanitizeOptions {
    allowedTags?: string[] | false;
    [key: string]: unknown;
  }

  interface SanitizeHtml {
    (dirty: string, options?: SanitizeOptions): string;
    defaults: {
      allowedTags: string[];
    };
  }

  const sanitizeHtml: SanitizeHtml;
  export default sanitizeHtml;
}
