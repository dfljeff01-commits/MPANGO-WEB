import { Support } from './Support';
import { ArrowUpRight } from 'lucide-react';

export function Navbar() {
  return (
    <header className="site-bar">
      <nav className="wrap flex items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="wordmark" aria-label="MPANGO home">
          <img src="/favicon.svg" alt="" width="34" height="34" /> MPANGO
        </a>
        <div className="hidden gap-9 text-sm font-semibold md:flex">
          <a href="#benefits">Product tour</a>
          <a href="#warehouse">Inventory</a>
          <a href="#closing">Payments</a>
          <a href="#start">FAQ</a>
        </div>
        <div className="flex items-center gap-2">
          <Support />
          <a href="#trial" className="nav-cta">Try for free <ArrowUpRight size={17} /></a>
        </div>
      </nav>
    </header>
  );
}
