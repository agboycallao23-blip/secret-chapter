import Link from "next/link"

export default function HomePage() {
  return (
    <main className="relative min-h-screen vintage-bg">
      {/* Top burned edge */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-burned/40 via-leather/30 to-burned/40" />

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <span className="font-serif text-lg md:text-xl font-bold text-ink tracking-tight">
          Secret Chapter
        </span>
        <div className="flex items-center gap-4 md:gap-6">
          <Link
            href="/send"
            className="font-sans text-sm text-ink/70 hover:text-ink transition-colors"
          >
            Send a Chapter
          </Link>
          <Link
            href="/responses"
            className="font-sans text-sm text-ink/70 hover:text-ink transition-colors"
          >
            Browse
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center px-6 pt-12 pb-8 md:pt-20 md:pb-12 text-center">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight text-ink">
          <span className="block">Your Book.</span>
          <span className="block mt-1 md:mt-2">Your Chapter.</span>
          <span className="block mt-1 md:mt-2 text-leather">Your Message.</span>
        </h1>

        <p className="mt-6 md:mt-8 font-sans text-base md:text-lg text-ink/55 max-w-md leading-relaxed text-pretty">
          Turn a message into a page sealed within a vintage book.
        </p>

        {/* Two CTA buttons */}
        <div className="flex items-center gap-4 mt-8 md:mt-10">
          <Link
            href="/send"
            className="rounded-md bg-ink px-6 py-3 font-sans text-sm font-semibold text-parchment transition-all hover:bg-leather hover:text-parchment-light shadow-lg"
          >
            Send a Chapter
          </Link>
          <Link
            href="/responses"
            className="rounded-md border border-ink/20 bg-parchment-light/50 px-6 py-3 font-sans text-sm font-semibold text-ink transition-all hover:bg-ink hover:text-parchment"
          >
            Browse Chapters
          </Link>
        </div>
      </section>

      {/* Ornamental divider */}
      <div className="flex items-center justify-center gap-4 py-4">
        <div className="h-px w-16 bg-leather/20" />
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-leather/30">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <div className="h-px w-16 bg-leather/20" />
      </div>

      {/* Feature cards */}
      <section className="relative px-6 py-10 md:py-14">
        <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <div className="rounded-lg border border-burned/40 bg-parchment-light/60 p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink/5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-leather">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 113 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
            </div>
            <h3 className="font-serif text-lg font-bold text-ink mb-2">Write a Chapter</h3>
            <p className="font-sans text-sm text-ink/50 leading-relaxed">
              Turn a message into a sealed chapter in a book. Choose a name and write your words.
            </p>
          </div>
          <div className="rounded-lg border border-burned/40 bg-parchment-light/60 p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink/5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-leather">
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
              </svg>
            </div>
            <h3 className="font-serif text-lg font-bold text-ink mb-2">Now Shelved</h3>
            <p className="font-sans text-sm text-ink/50 leading-relaxed">
              Browse chapters and discover messages written by others in the book.
            </p>
          </div>
          <div className="rounded-lg border border-burned/40 bg-parchment-light/60 p-6 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-ink/5">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-leather">
                <path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </div>
            <h3 className="font-serif text-lg font-bold text-ink mb-2">Seal & Send</h3>
            <p className="font-sans text-sm text-ink/50 leading-relaxed">
              Send a sealed chapter to yourself or someone else. Stay anonymous or make it personal.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-burned/30 px-6 py-10 md:py-12">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 text-center">
          <p className="font-serif text-lg font-bold text-ink">Support the Author</p>
          <p className="font-sans text-sm text-ink/45 max-w-md leading-relaxed text-pretty">
            Love Secret Chapter? Consider supporting the project.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a
              href="#"
              className="rounded-md bg-ink px-5 py-2.5 font-sans text-sm font-semibold text-parchment hover:bg-leather transition-colors"
            >
              Support
            </a>
          </div>
          <p className="mt-4 font-sans text-xs text-ink/25 tracking-widest uppercase">
            Every story begins with a single page
          </p>
        </div>
      </footer>

      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-burned/40 via-leather/30 to-burned/40" />
    </main>
  )
}
