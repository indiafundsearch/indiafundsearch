/** Renders a JSON-LD script tag. Data is app-authored (safe to inline). */
export function JsonLd({ data }: { data: object | (object | null)[] }) {
  const items = (Array.isArray(data) ? data : [data]).filter((d): d is object => d !== null)
  return (
    <>
      {items.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  )
}
