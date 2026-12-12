export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#fcfaf5]/95 backdrop-blur">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-10">
        <a href="#home" className="flex items-center gap-2 text-xl font-extrabold tracking-tight"><span aria-hidden="true" className="rounded-xl bg-orange-600 px-3 py-1.5 text-white">M</span>MPANGO</a>
        <div className="hidden gap-9 font-medium md:flex"><a href="#benefits">Product tour</a><a href="#start">Getting started</a></div>
        <a href="#trial" className="rounded-full border border-[#093b36] px-4 py-2 text-sm font-semibold hover:bg-white">Try for free</a>
      </nav>
    </header>
  );
}
