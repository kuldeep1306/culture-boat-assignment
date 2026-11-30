import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Work & Clients', to: '/work' },
  { label: 'Contact', to: '/#contact' },
];

export default function Navbar({ onOpenInquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const isActive = (to) => {
    if (to === '/') return pathname === '/' && !hash;
    if (to === '/work') return pathname === '/work';
    return pathname === '/' && hash === to.replace('/', '');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#181715]/10 bg-[#F7F4EF]/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-baseline gap-2.5"
        >
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#181715] sm:text-3xl">
            cultre <span className="italic font-normal text-[#C44D34]">boat</span>
          </span>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-[#635E56] sm:inline">
            New Delhi
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`text-sm font-medium transition-colors ${
                isActive(item.to)
                  ? 'text-[#C44D34]'
                  : 'text-[#181715]/80 hover:text-[#181715]'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="inline-flex items-center gap-2 rounded-full bg-[#181715] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FCFBF8] transition hover:bg-[#C44D34]"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#181715]/15 bg-[#FCFBF8] text-[#181715] transition hover:border-[#181715] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#181715]/10 bg-[#F7F4EF] px-5 pb-8 pt-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#181715]/10">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`py-4 font-serif text-2xl transition-colors ${
                  isActive(item.to) ? 'text-[#C44D34]' : 'text-[#181715]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenInquiry();
            }}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#181715] px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] transition hover:bg-[#C44D34]"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
