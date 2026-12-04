import { GALLERY, EDUCATION } from '../../data/portfolio';
import { Reveal } from '../../components/Reveal';
import { SectionHeading } from '../../components/SectionHeading';
import { UiIcon } from '../../components/icons';
import { ProjectImage } from '../../components/common/ProjectImage';
import { Link } from 'react-router-dom';

const ACHIEVEMENTS = [
  { icon: 'trophy', title: 'ICPEP', detail: 'C Programming competitor' },
  { icon: 'rosette', title: '18 certs', detail: 'Programming, security & cloud' },
  { icon: 'users', title: 'Mentor', detail: 'Arduino & programming peers' },
] as const;

export function About(): React.JSX.Element {
  return (
    <>
      <section
        aria-labelledby="about-heading"
        className="scroll-mt-24 py-16"
      >
        <Reveal>
          <SectionHeading id="about-heading" accent="Me">
            About
          </SectionHeading>

          <div className="mt-10 flex flex-col sm:flex-row gap-8">
            <div className="flex-1 rounded-3xl border border-line bg-card p-8 sm:p-10">
              <p className="text-muted text-lg leading-relaxed">
                I'm <strong>Tommy Paolma</strong>, a{' '}
                <strong>Computer Engineering student</strong> at Western Institute of Technology in
                Iloilo City, Philippines, a <strong>software developer</strong>, and a{' '}
                <strong>technical writer</strong>.
              </p>
              <p className="mt-6 text-muted text-lg leading-relaxed">
                I work across web development (HTML, CSS, JavaScript, Google Apps Script),
                programming fundamentals (C, Python, Java, C#), and hardware-software basics
                (Arduino, C++, embedded systems) — with an engineering mindset: understand the
                problem, build simply, test, and iterate. I also document complex engineering
                topics into clear, accessible technical guides.
              </p>
              <p className="mt-6 text-muted text-lg leading-relaxed">
                What I've actually done: consulted on and developed a school rules website, built
                an educational ocean-themed game site, deployed 7 live event-management web apps
                used at real events, competed in C Programming at ICPEP, and mentored peers
                through Arduino workshops and programming fundamentals.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {ACHIEVEMENTS.map((a) => (
                  <div
                    key={a.title}
                    className="min-w-28 rounded-2xl bg-black/5 px-5 py-4 text-center dark:bg-black/30"
                  >
                    <UiIcon name={a.icon} className="mx-auto mb-2 h-6 w-6 text-accent" />
                    <p className="font-semibold">{a.title}</p>
                    <p className="text-xs text-muted">{a.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="flex-1 self-start rounded-3xl border-l-[3px] border-l-accent bg-gradient-to-br from-accent/10 to-highlight/10 p-8 sm:p-10">
              <UiIcon name="quote" className="mb-4 h-8 w-8 text-accent" />
              <p className="text-muted text-lg leading-relaxed italic">
                &ldquo;Technology is best when it brings people together — my mission is to
                engineer solutions that are both practical and human-centered.&rdquo;
              </p>
            </aside>
          </div>
        </Reveal>
      </section>

      <section
        aria-labelledby="computer-engineering-heading"
        className="py-16 border-y border-line"
      >
        <Reveal>
          <SectionHeading id="computer-engineering-heading" accent="Engineering">
            Computer Engineering
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted sm:text-left">
            Computer Engineering sits at the intersection of hardware and software — designing
            computing systems, embedded devices, and the software that interacts with the physical
            world. As a student, I build primarily on the software side while learning how the
            hardware underneath works.
          </p>

          <div className="mt-12 rounded-3xl border border-line bg-card p-6 sm:p-8">
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center sm:justify-center">
              <div className="flex flex-col gap-6 w-full max-w-md sm:w-auto">
                <article className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <UiIcon name="chip" className="h-5 w-5 text-accent" />
                    <h3 className="font-bold text-ink">Hardware Engineering</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Microcontrollers
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Digital logic & circuits
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Sensors & instrumentation
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Computer architecture
                    </li>
                  </ul>
                  <p className="mt-3 text-xs text-muted">
                    Studied through coursework and Arduino activities — not yet professional
                    experience.
                  </p>
                </article>
                <article className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <UiIcon name="code" className="h-5 w-5 text-accent" />
                    <h3 className="font-bold text-ink">Software Engineering</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Programming & algorithms
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Web & application development
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Desktop & mobile applications
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Database systems
                    </li>
                  </ul>
                  <p className="mt-3 text-xs text-muted">
                    Applied in completed projects and certifications.
                  </p>
                </article>
              </div>

              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <div className="relative flex items-center justify-center rounded-full border border-accent/40 bg-accent/10 px-6 py-4 font-bold text-accent shadow-[0_0_20px_rgba(56,189,248,0.25)]">
                    <span className="text-sm font-bold">CpE</span>
                  </div>
                  <div className="absolute -inset-1 rounded-full border border-accent/20 animate-ping" />
                </div>
                <p className="mt-2 text-xs font-medium text-muted uppercase tracking-wider">
                  Central connecting discipline
                </p>
              </div>

              <div className="flex flex-col gap-6 w-full max-w-md sm:w-auto">
                <article className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <UiIcon name="terminal" className="h-5 w-5 text-accent" />
                    <h3 className="font-bold text-ink">Embedded & Connected Systems</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Embedded systems
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Firmware development
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      IoT concepts
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Robotics & automation basics
                    </li>
                  </ul>
                  <p className="mt-3 text-xs text-muted">
                    Explored through Arduino workshops and mentoring.
                  </p>
                </article>
                <article className="rounded-2xl border border-line bg-card p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <UiIcon name="shield" className="h-5 w-5 text-accent" />
                    <h3 className="font-bold text-ink">Computer Systems</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-muted">
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Computer networks
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      System design
                    </li>
                    <li className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                      Systems integration
                    </li>
                  </ul>
                  <p className="mt-3 text-xs text-muted">
                    Learning through the degree curriculum.
                  </p>
                </article>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-3 text-center text-sm font-semibold">
              <span className="h-5 w-5 shrink-0 text-accent" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
              </span>
              Systems Integration — hardware + software working together
            </div>
          </div>

          <div className="mt-12">
            <h3 className="mb-6 text-center font-bold text-ink">Applied Through My Projects</h3>
            <ul className="grid gap-4 sm:grid-cols-3 max-w-5xl mx-auto">
              <li className="rounded-2xl border border-line bg-card p-5 text-center">
                <h4 className="font-bold text-ink">WIT Barcode Student Information System</h4>
                <p className="mt-1 text-xs text-muted">Desktop software + database + barcode scanning</p>
              </li>
              <li className="rounded-2xl border border-line bg-card p-5 text-center">
                <h4 className="font-bold text-ink">Student Transport Management System</h4>
                <p className="mt-1 text-xs text-muted">C++ desktop app + shared domain layer</p>
              </li>
              <li className="rounded-2xl border border-line bg-card p-5 text-center">
                <h4 className="font-bold text-ink">Arduino Workshops & Mentoring</h4>
                <p className="mt-1 text-xs text-muted">Embedded systems + hardware-software basics</p>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section
        aria-labelledby="education-heading"
        className="py-16"
      >
        <Reveal>
          <SectionHeading id="education-heading" accent="Education">
            Education
          </SectionHeading>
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
                <Link to="/resume" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
                  Download CV <UiIcon name="download" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="py-16 border-t border-line">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-center mb-2">In Practice</h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-muted">
            Moments from building, presenting, and competing.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((g) => (
              <figure
                key={g.src}
                className="overflow-hidden rounded-2xl border border-line bg-card transition-transform duration-300 hover:-translate-y-1.5 hover:border-accent"
              >
                <ProjectImage
                  src={g.src}
                  alt={g.alt}
                  width={400}
                  height={225}
                  className="h-48 w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-sm text-muted text-center">
                  {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}
