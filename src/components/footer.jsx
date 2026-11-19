function Footer() {
  return (
    <footer id="contact" className="mt-16 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <a href="#top" className="inline-flex items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-xl">
              🍕
            </span>
            <span className="text-xl font-black">
              Pizza <span className="text-orange-400">Paradise</span>
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Hand-tossed, oven-fresh pizza made with better ingredients and a
            whole lot of love.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">
            Explore
          </h2>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <a href="#menu" className="transition hover:text-orange-400">
              Our menu
            </a>
            <a href="#about" className="transition hover:text-orange-400">
              Our story
            </a>
            <a href="#contact" className="transition hover:text-orange-400">
              Contact us
            </a>
          </div>
        </div>

        <div id="about">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white">
            Visit us
          </h2>
          <p className="mt-4 text-sm leading-6 text-slate-400">
            12 Olive Street
            <br />
            Open daily, 11am–11pm
          </p>
          <a
            href="tel:+911234567890"
            className="mt-3 inline-block text-sm font-semibold text-orange-400 hover:text-orange-300"
          >
            +91 123 456 7890
          </a>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© 2025 Pizza Paradise. Made for pizza lovers.</p>
          <p>Freshly baked. Always delicious.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;