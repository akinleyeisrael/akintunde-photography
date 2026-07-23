export default function About() {
  return (
    <footer id="about" className="relative bg-void px-6 md:px-14 py-20 md:py-28 text-gray-50">
      <div className="max-w-3xl">
        <span className="text-xs tracking-[0.25em] uppercase text-bone/60">
          About
        </span>
        <p className="font-display italic text-2xl md:text-4xl leading-snug text-bone mt-5">
        Akintunde Akinleye (born 19 April 1971) is a Nigerian photojournalist whose images centre around photo-activism and trial 
        narrative subjects. A former Reuters photographer covering West Africa,
         his photography has documented Nigeria&apos;s postcolonial history.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <a
            href="mailto:hello@elenavasquez.com"
            className="text-sm tracking-[0.15em] uppercase text-bone border-b border-bone/40 pb-1 hover:border-bone transition-colors w-fit"
          >
            hello@akintunde.com
          </a>
          <a
            href="#"
            className="text-sm tracking-[0.15em] uppercase text-bone/70 hover:text-bone transition-colors w-fit"
          >
            Instagram
          </a>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-bone/10 flex flex-col sm:flex-row justify-between gap-2 text-xs tracking-[0.15em] uppercase text-bone/40">
        <span>&copy; {new Date().getFullYear()} Akintunde</span>
        <span>All work reserved</span>
      </div>
    </footer>
  );
}
