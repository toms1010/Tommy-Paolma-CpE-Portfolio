import { EDUCATION } from '../../data/portfolio';
import { asset } from '../../lib/asset';
import { SectionHeading } from '../../components/SectionHeading';
import { UiIcon } from '../../components/icons';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Education(): React.JSX.Element {
  const location = useLocation();
  const navigate = useNavigate();

  const SUBNAV = [
    { label: 'Background', href: '/education/background' },
    { label: 'Coursework', href: '/education/coursework' },
    { label: 'Training', href: '/education/training' },
    { label: 'Academic Projects', href: '/education/academic-projects' },
  ];

  const isSubnavActive = (href: string): boolean => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="education-heading" accent="Education">
          Education
        </SectionHeading>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted sm:text-left">
          Academic background, school information, and relevant coursework.
        </p>

        <div className="mt-10 flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {SUBNAV.map((item) => {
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

        <div className="mt-10 grid gap-6">
          {EDUCATION.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-line bg-card p-6 sm:p-8"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold tracking-wider text-accent uppercase">
                  <UiIcon name="cap" className="mr-1 h-4 w-4" /> {item.kicker}
                </p>
              </div>
              <h3 className="text-xl font-bold text-ink">{item.title}</h3>
              {item.organization ? (
                <p className="mt-1 text-sm font-semibold text-muted">
                  {item.organization}
                </p>
              ) : null}
              <p className="mt-3 text-muted">{item.description}</p>
              {item.responsibilities && item.responsibilities.length > 0 && (
                <div className="mt-4">
                  <h4 className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">
                    Focus areas
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {item.responsibilities.map((r: string) => (
                      <li
                        key={r}
                        className="rounded-full border border-line bg-black/5 px-3 py-1 text-xs text-muted"
                      >
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="mt-6 flex gap-3">
                <a
                  href={asset('Tommy-Paolma-CV.pdf')}
                  download
                  className="btn-outline flex-1"
                >
                  Download CV
                </a>
                <Link to="/contact" className="btn-outline flex-1">
                  Contact Me
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
