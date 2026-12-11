/**
 * Single place that serialises JSON-LD. Escapes "<" so editable content
 * (titles, excerpts) can never close the script tag (stored XSS).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
