import sanitizeHtml from "sanitize-html";

/**
 * Sanitizes rich-text HTML before it is stored or rendered publicly.
 * The allowlist matches what the blog body styling supports
 * (headings, lists, tables, blockquotes, callout/table classes, images, links).
 */
export function sanitizeRichText(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "strong", "b", "em", "i", "u", "s", "a", "img",
      "h2", "h3", "h4", "h5", "blockquote", "ul", "ol", "li",
      "table", "thead", "tbody", "tr", "th", "td", "div", "span",
      "figure", "figcaption", "pre", "code", "hr",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      div: ["class"],
      span: ["class"],
      table: ["class"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["http", "https"] },
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }, true),
    },
  });
}
