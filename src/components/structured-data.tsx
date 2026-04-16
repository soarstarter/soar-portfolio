import { toJsonLdScript } from "@/lib/metadata";

export function StructuredData({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be embedded as serialized script content.
      dangerouslySetInnerHTML={{ __html: toJsonLdScript(data) }}
    />
  );
}
