function Header() {
  return (
    <header className="border-b border-orange-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="text-xl font-bold text-orange-500">
          Pizza Paradise
        </a>
        <nav className="flex gap-5 text-sm font-semibold text-slate-600" aria-label="Main navigation">
          <a href="#menu" className="hover:text-orange-500">Menu</a>
          <a href="#about" className="hover:text-orange-500">About</a>
          <a href="#contact" className="hover:text-orange-500">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;