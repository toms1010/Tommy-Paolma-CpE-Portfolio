import { useState, useRef, useEffect } from 'react';
import { Download, Sun, Moon, X, ChevronDown } from 'lucide-react';
import { EMAIL, GITHUB_PROFILE } from '../data/portfolio';
import { asset } from '../lib/asset';
import { useTheme } from '../theme/useTheme';
import { GitHubIcon, MailIcon } from './icons';
import { Link, useLocation } from 'react-router-dom';

const CV_FILE = 'Tommy-Paolma-CV.pdf';
const CV_DOWNLOAD_NAME = 'Tommy_Paolma_Resume.pdf';

const PORTFOLIO_SUBITEMS: {
  label: string;
  href: string;
}[] = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Skills', href: '/skills' },
  { label: 'Experience', href: '/experience' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Education', href: '/education' },
];

function isActive(href: string, active: string): boolean {
  if (href === '/') return active === '/';
  return active === href;
}

function triggerDownload(): void {
  const link = document.createElement('a');
  link.href = asset(CV_FILE);
  link.download = CV_DOWNLOAD_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function ThemeToggle(): React.JSX.Element {
  const { theme, toggle } = useTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={theme === 'light'}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
    >
      {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  );
}

/** Desktop top-level nav link. */
function DesktopNavLink({ href, label }: { href: string; label: string }): React.JSX.Element {
  const location = useLocation();
  const active = isActive(href, location.pathname);

  const linkClass = `inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
    active ? 'bg-accent/10 text-accent' : 'text-ink hover:bg-accent/5 hover:text-accent'
  }`;

  return (
    <Link
      to={href}
      aria-current={active ? 'page' : undefined}
      className={linkClass}
    >
      {label}
    </Link>
  );
}

/** Desktop Portfolio dropdown with smooth open/close animation. */
function PortfolioDropdown(): React.JSX.Element {
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const active = PORTFOLIO_SUBITEMS.some((i) => isActive(i.href, location.pathname));

  const triggerClass = `inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
    active || isOpen ? 'bg-accent/10 text-accent' : 'text-ink hover:bg-accent/5 hover:text-accent'
  }`;

  // Close the dropdown when clicking outside or pressing Escape.
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative group" ref={dropdownRef}>
      <button
        type="button"
        onMouseEnter={() => { setIsOpen(true); }}
        onMouseLeave={() => { setIsOpen(false); }}
        onClick={() => { setIsOpen((prev) => !prev); }}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Portfolio submenu"
        className={triggerClass}
      >
        Portfolio
        <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Submenu panel — slides up and fades in */}
      <div
        className={`absolute top-full left-1/2 z-50 mt-2 min-w-[180px] -translate-x-1/2 rounded-xl border border-line bg-card p-2 shadow-xl transition-all duration-200 ease-out ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col gap-0.5">
          {PORTFOLIO_SUBITEMS.map((item) => {
            const itemActive = isActive(item.href, location.pathname);
            return (
              <li key={item.label}>
                <Link
                  to={item.href}
                  aria-current={itemActive ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    itemActive
                      ? 'bg-accent/10 text-accent'
                      : 'text-ink hover:bg-accent/5 hover:text-accent'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function DownloadCvButton({ className }: { className?: string }): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={triggerDownload}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-accent bg-accent px-4 font-semibold text-white transition-colors hover:bg-accent/90 ${className ?? ''}`}
    >
      <Download className="h-5 w-5" aria-hidden="true" />
      <span>DOWNLOAD CV</span>
    </button>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }): React.JSX.Element | null {
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);
  const [portfolioExpanded, setPortfolioExpanded] = useState(
    PORTFOLIO_SUBITEMS.some((i) => isActive(i.href, location.pathname)),
  );

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const focusable = drawer?.querySelectorAll<HTMLElement>(
      'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];

    document.body.style.overflow = 'hidden';
    first?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      const trigger = document.getElementById('mobile-nav-toggle');
      trigger?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleNavClick = (): void => {
    onClose();
  };

  const portfolioActive = PORTFOLIO_SUBITEMS.some((i) => isActive(i.href, location.pathname));

  return (
    <div
      ref={drawerRef}
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      <div
        aria-hidden="true"
        onClick={handleNavClick}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="absolute top-0 right-0 flex h-full w-[86%] max-w-[380px] flex-col bg-page shadow-2xl">
        <div className="flex items-center justify-between border-b border-line p-4">
          <Link
            to="/"
            onClick={handleNavClick}
            aria-label="Tommy Paolma — home"
            className="gradient-text text-2xl font-extrabold"
          >
            TOMMY PAOLMA
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleNavClick}
              aria-label="Close"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="flex flex-1 flex-col overflow-y-auto p-4" aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {/* Home */}
            <li>
              <Link
                to="/"
                onClick={handleNavClick}
                aria-current={isActive('/', location.pathname) ? 'page' : undefined}
                className={`relative flex min-h-11 flex-1 items-center gap-3 rounded-xl px-4 text-lg font-medium transition-colors ${
                  isActive('/', location.pathname)
                    ? 'bg-accent/10 text-accent'
                    : 'text-ink hover:bg-accent/5 hover:text-accent'
                }`}
              >
                {isActive('/', location.pathname) && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-full bg-accent"
                  />
                )}
                Home
              </Link>
            </li>

            {/* Contact */}
            <li>
              <Link
                to="/contact"
                onClick={handleNavClick}
                aria-current={isActive('/contact', location.pathname) ? 'page' : undefined}
                className={`relative flex min-h-11 flex-1 items-center gap-3 rounded-xl px-4 text-lg font-medium transition-colors ${
                  isActive('/contact', location.pathname)
                    ? 'bg-accent/10 text-accent'
                    : 'text-ink hover:bg-accent/5 hover:text-accent'
                }`}
              >
                {isActive('/contact', location.pathname) && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-full bg-accent"
                  />
                )}
                Contact
              </Link>
            </li>

            {/* Mobile Portfolio accordion */}
            <li>
              <div className={`rounded-xl ${portfolioActive ? 'bg-accent/10' : ''}`}>
                <div className="flex items-center gap-1">
                  <Link
                    to="/projects"
                    onClick={handleNavClick}
                    aria-current={portfolioActive ? 'page' : undefined}
                    className={`relative flex min-h-11 flex-1 items-center gap-3 rounded-xl px-4 text-lg font-medium transition-colors ${
                      portfolioActive ? 'bg-accent/10 text-accent' : 'text-ink hover:bg-accent/5 hover:text-accent'
                    }`}
                  >
                    Portfolio
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 ml-auto transition-transform duration-300 ${
                        portfolioExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                  <button
                    type="button"
                    onClick={() => { setPortfolioExpanded((v) => !v); }}
                    aria-expanded={portfolioExpanded}
                    aria-controls="mobile-portfolio-submenu"
                    aria-label="Portfolio submenu"
                    className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl transition-colors text-ink hover:bg-accent/5 hover:text-accent"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${portfolioExpanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <div
                  id="mobile-portfolio-submenu"
                  className={`grid transition-all duration-300 ease-in-out ${
                    portfolioExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                  hidden={!portfolioExpanded}
                >
                  <div className="min-h-0 overflow-hidden">
                    <ul className="mt-1 ml-11 flex flex-col gap-1 border-l border-line pl-3">
                      {PORTFOLIO_SUBITEMS.map((item) => {
                        const itemActive = isActive(item.href, location.pathname);
                        return (
                          <li key={item.label}>
                            <Link
                              to={item.href}
                              onClick={handleNavClick}
                              aria-current={itemActive ? 'page' : undefined}
                              className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-3 text-[15px] font-medium text-left transition-colors ${
                                itemActive
                                  ? 'bg-accent/10 text-accent'
                                  : 'text-ink hover:bg-accent/5 hover:text-accent'
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li>
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tommy Paolma on GitHub (opens in a new tab)"
                className="relative flex min-h-11 flex-1 items-center gap-3 rounded-xl px-4 text-lg font-medium transition-colors text-ink hover:bg-accent/5 hover:text-accent"
              >
                <GitHubIcon className="h-5 w-5 shrink-0" />
                GITHUB
              </a>
            </li>
          </ul>

          <div className="mt-6 border-t border-line pt-5">
            <DownloadCvButton className="w-full px-5 justify-center" />
          </div>

          <div className="mt-5 border-t border-line pt-5 pb-2">
            <p className="mb-3 text-sm font-semibold tracking-wider text-muted uppercase">
              Connect
            </p>
            <div className="flex gap-3">
              <a
                href={`mailto:${EMAIL}`}
                aria-label={`Email Tommy Paolma at ${EMAIL}`}
                className="inline-flex min-h-11 min-w-11 flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-card px-3 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <MailIcon className="h-5 w-5" />
                <span className="text-sm font-medium">Email</span>
              </a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}

export function Navbar(): React.JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur-md print:hidden">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
        >
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/"
              aria-label="Tommy Paolma — home"
              className="flex shrink-0 items-baseline gap-2"
            >
              <span className="gradient-text text-2xl font-extrabold">TOMMY PAOLMA</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <ul className="hidden lg:flex items-center gap-1 lg:gap-4">
              <li>
                <DesktopNavLink href="/" label="Home" />
              </li>
              <li>
                <PortfolioDropdown />
              </li>
              <li>
                <DesktopNavLink href="/contact" label="Contact" />
              </li>
              <li>
                <a
                  href={GITHUB_PROFILE}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tommy Paolma on GitHub (opens in a new tab)"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors text-ink hover:bg-accent/5 hover:text-accent"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">GITHUB</span>
                </a>
              </li>
              <li>
                <DownloadCvButton />
              </li>
            </ul>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => { setOpen((v) => !v); }}
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              id="mobile-nav-toggle"
              className="inline-flex min-h-11 min-w-11 flex-col items-center justify-center gap-[5px] rounded-xl border border-line px-2.5 text-ink lg:hidden"
            >
              <span
                aria-hidden="true"
                className={`h-0.5 w-6 bg-current transition-transform ${open ? 'translate-y-[7px] rotate-45' : ''}`}
              />
              <span
                aria-hidden="true"
                className={`h-0.5 w-6 bg-current transition-opacity ${open ? 'opacity-0' : ''}`}
              />
              <span
                aria-hidden="true"
                className={`h-0.5 w-6 bg-current transition-transform ${open ? '-translate-y-[7px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </nav>
      </header>

      <MobileNav
        key={open ? 'mobile-nav-open' : 'mobile-nav-closed'}
        open={open}
        onClose={() => { setOpen(false); }}
      />
    </>
  );
}
