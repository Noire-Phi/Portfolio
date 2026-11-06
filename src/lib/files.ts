/**
 * Build-time file checks. These run in Node while Astro builds the site, never in the
 * visitor's browser.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Does a file exist in public/? `publicPath` is the URL path, e.g. "/resume.pdf".
 * Used to show the résumé button only once the PDF is actually there, so the live site
 * never links to a 404.
 */
export function publicFileExists(publicPath: string): boolean {
  return existsSync(join(process.cwd(), 'public', publicPath));
}
