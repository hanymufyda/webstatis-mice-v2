import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Karya', href: '#karya' },
  { label: 'Kontak', href: '#kontak' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2D2DF] bg-[#FFF9FB]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#pembuka"
          className="font-display text-xl font-bold tracking-tight text-[#2D1D25] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] focus-visible:ring-offset-2 rounded"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C4351]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 transition-colors duration-150 hover:text-[#9E345E] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] focus-visible:ring-offset-2 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#B4436C] px-5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#9E345E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] focus-visible:ring-offset-2"
          >
            LinkedIn
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#F2D2DF] bg-white text-[#2D1D25] transition-colors hover:bg-[#FDEFF4] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#F2D2DF] bg-[#FFF9FB] px-4 py-4 md:hidden"
        >
          <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#5C4351] transition-colors hover:bg-[#FDEFF4] hover:text-[#9E345E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-[#B4436C] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E345E]"
            >
              Terhubung di LinkedIn ({PROFILE.linkedinHandle})
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
