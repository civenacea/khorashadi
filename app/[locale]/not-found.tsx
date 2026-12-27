import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center justify-center px-5 pt-32 pb-20">
      <div className="text-center">
        <p className="font-serif text-sm tracking-[0.3em] text-gold">404</p>
        <h1 className="mt-5 text-3xl font-semibold leading-[1.5] text-ivory">صفحه پیدا نشد</h1>
        <p className="mt-2 text-sm text-muted-foreground">Page not found</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-gold/60 hover:text-gold"
          >
            خانه
          </Link>
          <Link
            href="/en"
            className="border border-border px-5 py-2.5 text-sm text-foreground transition-colors hover:border-gold/60 hover:text-gold"
          >
            Home (English)
          </Link>
        </div>
      </div>
    </section>
  )
}
