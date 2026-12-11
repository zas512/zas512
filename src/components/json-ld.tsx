export function JsonLd({ data }: Readonly<{ data: Record<string, unknown> }>) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json">{json}</script>;
}
