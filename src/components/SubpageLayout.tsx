import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface SubpageLayoutProps {
  /** Breadcrumbs shown at the top of the subpage. */
  breadcrumbs: BreadcrumbItem[];
  /** Sub-navigation links for related subpages. */
  subnav: { label: string; href: string }[];
  /** The heading title for the page. */
  title: string;
  /** Optional short description shown under the heading. */
  description?: string;
  /** The section id for the heading anchor. */
  sectionId?: string;
  /** Children page content. */
  children: ReactNode;
}

/**
 * Consistent layout for portfolio subpages.
 *
 * Provides breadcrumbs, a sub-navigation menu for jumping between related
 * subpages, and a section heading — all wrapped in the standard page shell
 * (max-width container, py-16 padding).
 */
export function SubpageLayout({
  breadcrumbs,
  subnav,
  title,
  description,
  sectionId,
  children,
}: SubpageLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const isSubnavActive = (href: string): boolean => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <section className="py-16" aria-labelledby={sectionId ?? title.toLowerCase().replace(/\s/g, '-')}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs">
          <Link
            to="/"
            className="text-muted hover:text-accent transition-colors"
            aria-label="Go to homepage"
          >
            Home
          </Link>
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            return (
              <>
                <span className="text-muted/60">
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                </span>
                {isLast ? (
                  <span className="text-accent font-medium">{crumb.label}</span>
                ) : (
                  <Link
                    to={crumb.href}
                    className="text-muted hover:text-accent transition-colors"
                    aria-label={`Go to ${crumb.label} page`}
                  >
                    {crumb.label}
                  </Link>
                )}
              </>
            );
          })}
        </nav>

        <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h2
              id={sectionId}
              className="text-3xl font-bold tracking-tight sm:text-4xl text-ink"
            >
              {title}
            </h2>
            {description && (
              <p className="mx-auto mt-3 max-w-2xl text-muted text-lg leading-relaxed sm:text-left">
                {description}
              </p>
            )}
          </div>

          {subnav.length > 0 && (
            <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
              {subnav.map((item) => {
                const active = isSubnavActive(item.href);
                return (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      void navigate(item.href);
                    }}
                    aria-pressed={active}
                    className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-line bg-card text-ink hover:border-accent hover:text-accent'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {children}
      </div>
    </section>
  );
}
