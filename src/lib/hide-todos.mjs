/**
 * Keeps notes-to-self out of the published site, so Markdown files can hold writing prompts
 * without visitors ever seeing them:
 *
 * - removes HTML comments (<!-- ... -->), which would otherwise still be readable in the
 *   page source,
 * - removes any paragraph that starts with "TODO:" or "[CONFIRM]" (a drafted sentence the
 *   author hasn't checked yet: delete the marker once it's true and it goes live),
 * - removes an h2/h3 left with nothing under it (e.g. "## My Role" whose only content was a TODO),
 *   so a case study never shows an empty section.
 *
 * Written as a Sätteri hast plugin: Astro 7's default Markdown processor. It runs at build time on
 * every Markdown page (blog posts, case studies, the About story). The prompts stay in your files.
 */

const COMMENT_RAW = /^\s*<!--[\s\S]*-->\s*$/;

const isWhitespace = (node) => node.type === 'text' && !node.value.trim();
const isComment = (node) =>
  node.type === 'comment' || (node.type === 'raw' && COMMENT_RAW.test(node.value ?? ''));

/** Text of a node and its descendants (works on the plain tree, outside the visitor context). */
const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

const NOTE = /^(TODO:|\[CONFIRM\])/;

const isTodoParagraph = (node) =>
  node.type === 'element' && node.tagName === 'p' && NOTE.test(textOf(node).trim());

/** True when a node will be gone from the page (or never showed anything). */
const vanishes = (node) => isWhitespace(node) || isComment(node) || isTodoParagraph(node);

export const hideTodos = {
  name: 'hide-todos',

  comment(node, ctx) {
    ctx.removeNode(node);
  },

  raw(node, ctx) {
    if (COMMENT_RAW.test(node.value ?? '')) ctx.removeNode(node);
  },

  element: [
    {
      filter: ['p'],
      visit(node, ctx) {
        if (NOTE.test(ctx.textContent(node).trim())) ctx.removeNode(node);
      },
    },
    {
      filter: ['h2', 'h3'],
      visit(node, ctx) {
        const parent = ctx.parent(node);
        const index = ctx.indexOf(node);
        if (!parent || index === undefined) return;
        // The next sibling that will still be on the page after the removals above.
        const next = parent.children.slice(index + 1).find((sibling) => !vanishes(sibling));
        const stops = node.tagName === 'h2' ? ['h1', 'h2'] : ['h1', 'h2', 'h3'];
        const endsSection = !next || (next.type === 'element' && stops.includes(next.tagName));
        if (endsSection) ctx.removeNode(node);
      },
    },
  ],
};

export default hideTodos;
