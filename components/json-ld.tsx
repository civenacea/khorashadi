export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Payloads are built from our own typed content; "<" is escaped to keep the script safe.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
