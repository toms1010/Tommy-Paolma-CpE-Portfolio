import { EXPERIENCE_GROUPS, LEADERSHIP } from '../../data/portfolio';
import type { TimelineItem } from '../../types/portfolio';
import { SectionHeading } from '../../components/SectionHeading';
import { UiIcon } from '../../components/icons';
import { useLocation, useNavigate } from 'react-router-dom';

const GROUP_ICONS: Record<string, React.ReactNode> = {
  'Software Development Experience': (
    <UiIcon name="briefcase" className="h-4 w-4" aria-hidden="true" />
  ),
  'Technical Leadership': (
    <UiIcon name="users" className="h-4 w-4" aria-hidden="true" />
  ),
  'Competitions & Achievements': (
    <UiIcon name="trophy" className="h-4 w-4" aria-hidden="true" />
  ),
  'Workshops & Mentoring': (
    <UiIcon name="check" className="h-4 w-4" aria-hidden="true" />
  ),
};

function ExperienceCard({ item }: { item: TimelineItem }): React.JSX.Element {
  return (
    <article
      key={item.title}
      className="rounded-3xl border border-line border-l-[3px] border-l-accent bg-card p-6 sm:p-8"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <p className="text-xs font-bold tracking-wider text-accent uppercase">
          <UiIcon name="briefcase" className="mr-1 h-4 w-4" /> {item.kicker}
        </p>
        {item.date ? (
          <span className="ml-auto text-xs font-medium text-muted">
            {item.date}
          </span>
        ) : null}
      </div>
      {item.organization ? (
        <p className="mb-1 text-sm font-semibold text-muted">
          {item.organization}
        </p>
      ) : null}
      <h3 className="text-lg font-bold text-ink">{item.title}</h3>
      <p className="mt-2 text-muted">{item.description}</p>
      {item.responsibilities && item.responsibilities.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">
            My contributions
          </h4>
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
            {item.responsibilities.map((r: string) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export function Experience(): React.JSX.Element {
  const location = useLocation();
  const navigate = useNavigate();

  const SUBNAV = [
    { label: 'Leadership', href: '/experience/leadership' },
    { label: 'Organizations', href: '/experience/organizations' },
    { label: 'Technical', href: '/experience/technical' },
    { label: 'Volunteer', href: '/experience/volunteer' },
    { label: 'Projects', href: '/experience/projects' },
  ];

  const isSubnavActive = (href: string): boolean => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="experience-heading" accent="Experience">
          Experience & Leadership
        </SectionHeading>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted sm:text-left">
          Practical technical contributions, organizational leadership,
          competition experience, and mentoring. Dates shown only where
          verified; no invented employment history.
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

        {EXPERIENCE_GROUPS.map((group) => (
          <section key={group.title} className="mt-12 last:mt-0">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-extrabold text-ink">
              {GROUP_ICONS[group.title]}
              {group.title}
            </h2>
            <div className="grid gap-6">
              {group.items.map((item: TimelineItem) => (
                <ExperienceCard key={item.title} item={item} />
              ))}
            </div>
          </section>
        ))}

        <section className="mt-16 border-t border-line pt-12">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-extrabold text-ink">
            <UiIcon name="users" className="h-4 w-4 text-accent" aria-hidden="true" />
            Student Leadership
          </h2>
          <p className="mb-6 text-muted">
            Student leadership and organizational experience — communication, teamwork,
            accountability, and meaningful contributions alongside technical work.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERSHIP.map((item: TimelineItem) => (
              <article
                key={item.title}
                className="rounded-3xl border border-line border-l-[3px] border-l-accent bg-card p-6 sm:p-8 hover:border-accent/50 transition-colors duration-200"
              >
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <p className="text-xs font-bold tracking-wider text-accent uppercase">
                    <UiIcon name="users" className="mr-1 h-4 w-4" /> {item.kicker}
                  </p>
                  {item.date ? (
                    <span className="ml-auto text-xs font-medium text-muted">
                      {item.date}
                    </span>
                  ) : null}
                </div>
                {item.organization ? (
                  <p className="mb-1 text-sm font-semibold text-muted">
                    {item.organization}
                  </p>
                ) : null}
                <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-muted">{item.description}</p>
                {item.responsibilities && item.responsibilities.length > 0 && (
                  <div className="mt-4">
                    <h4 className="mb-2 text-xs font-bold tracking-wider text-muted uppercase">
                      Key Contributions
                    </h4>
                    <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
                      {item.responsibilities.map((r: string) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
