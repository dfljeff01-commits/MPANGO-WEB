export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2 font-bold"><span className="rounded-xl bg-orange-600 px-3 py-2 text-white">M</span>MPANGO</a>
        <a href="#benefits" className="rounded-full bg-zinc-950 px-5 py-2 text-sm font-semibold text-white">How it works</a>
      </nav>
    </header>
  );
}
