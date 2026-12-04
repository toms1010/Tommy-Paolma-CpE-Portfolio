import { Link } from 'react-router-dom';
import { SOCIAL_LINKS, TYPING_ROLES } from '../../data/portfolio';
import { asset } from '../../lib/asset';
import { useTyping } from '../../hooks/useTyping';
import { CircuitBackdrop } from '../../components/CircuitBackdrop';
import { CpuVisual } from '../../components/CpuVisual';
import { Reveal } from '../../components/Reveal';
import { UiIcon, GitHubIcon } from '../../components/icons';
import { ProjectImage } from '../../components/common/ProjectImage';
import { PROJECTS } from '../../data/portfolio';
import type { Project } from '../../types/portfolio';
import { ReadMore } from '../../components/common/ReadMore';
import { SectionHeading } from '../../components/SectionHeading';
import { ArrowRight } from 'lucide-react';

const TECH_BADGES = [
  'C',
  'C++',
  'C#',
  'Java',
  'Python',
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'React',
];

function projectSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function FeaturedCard({ project }: { project: Project }): React.JSX.Element {
  const slug = projectSlug(project.title);

  return (
    <article
      id={`project-${slug}`}
      aria-label={`Featured project: ${project.title}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-accent/30 bg-card transition-all duration-300 hover:border-accent hover:shadow-xl md:grid-cols-2"
    >
      <ProjectImage
        src={project.imageLocal ? asset(project.image) : project.image}
        alt={project.imageAlt}
        width={640}
        height={360}
        className="aspect-video w-full object-cover object-center sm:aspect-[16/9] md:aspect-auto md:h-full md:min-h-[320px]"
      />
      <div className="flex-1 flex flex-col justify-center p-6 sm:p-8">
        <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-accent uppercase">
          {project.kicker}
        </p>
        <h3 role="heading" className="text-2xl font-extrabold text-ink">
          {project.title}
        </h3>
        {project.badges && project.badges.length > 0 ? (
          <ul aria-label={`${project.title} highlights`} className="mt-3 flex flex-wrap gap-1.5">
            {project.badges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-accent/40 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent"
              >
                {badge}
              </li>
            ))}
          </ul>
        ) : null}
        {project.role ? (
          <p className="mt-1 text-sm font-semibold text-muted">My role: {project.role}</p>
        ) : null}
        <p className="mt-3 text-muted line-clamp-3">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-accent"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-auto pt-4 flex flex-wrap gap-3">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo (opens in a new tab)`}
              className="btn-primary min-h-10 px-5 py-2 text-xs font-semibold"
            >
              Live Demo <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              className="btn-outline min-h-10 px-5 py-2 text-xs font-semibold"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              Source
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function FeaturedProjects(): React.JSX.Element {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section id="featured-projects" className="scroll-mt-24 py-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-center sm:text-left">
              Featured Projects
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center sm:text-left text-muted">
              A selection of the projects I've designed and built — desktop apps, web apps, games,
              and event-management tools.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
          >
            View All Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" aria-label="Featured projects">
          {featured.map((project) => (
            <FeaturedCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home(): React.JSX.Element {
  const typed = useTyping(TYPING_ROLES);
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <>
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="relative flex min-h-[55vh] sm:min-h-[70vh] lg:min-h-[85vh] items-center overflow-clip py-12 sm:py-16"
      >
        <CircuitBackdrop />
        <Reveal className="grid w-full items-center gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <div>
            {/* Availability indicator */}
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 rounded-full"
              >
                <span
                  className="absolute inset-0 rounded-full bg-current animate-ping opacity-75"
                />
                <span className="relative block rounded-full bg-current w-full h-full" />
              </span>
              Open to OJT opportunities and collaborations
            </p>
            <h1
              id="hero-heading"
              className="gradient-text text-5xl font-extrabold tracking-tight sm:text-6xl"
            >
              Tommy Paolma
            </h1>
            <p className="mt-3 text-sm font-semibold tracking-wider text-muted uppercase tech-label">
              Computer Engineering Student · Software Engineer · Technical Writer
            </p>
            <p className="mt-6 max-w-xl text-lg text-muted">
              {typed}
              {typed && !prefersReducedMotion && (
                <span aria-hidden="true" className="typing-caret" />
              )}
            </p>
            <p className="mt-5 max-w-xl text-lg text-muted">
              I build practical software solutions across web, desktop, mobile, and embedded systems
              — turning engineering ideas into working products through programming, system design,
              and hardware-software integration.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary">
                Explore My Projects <UiIcon name="arrowRight" className="h-4 w-4" />
              </Link>
              <a href={asset('Tommy-Paolma-CV.pdf')} download className="btn-outline">
                Download CV
              </a>
              <a href="/contact" className="btn-outline">
                Contact Me
              </a>
            </div>
            <div className="mt-10 flex items-center gap-3">
              <a
                href="https://github.com/toms1010"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tommy Paolma on GitHub (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <svg
                  className="h-5 w-5 shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                <span className="text-sm font-semibold">github.com/toms1010</span>
              </a>
              <a
                href={SOCIAL_LINKS.find((s) => s.icon === 'linkedin')?.href ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tommy Paolma on LinkedIn (opens in a new tab)"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                </svg>
                <span className="text-sm font-semibold">LinkedIn</span>
              </a>
            </div>
            <ul
              aria-label="Technologies I work with"
              className="mt-10 flex flex-wrap gap-2"
            >
              {TECH_BADGES.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-line bg-card px-3 py-1 text-xs font-semibold text-ink uppercase tech-label"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <CpuVisual />
        </Reveal>
      </section>

      {/* About Preview */}
      <section id="about-preview" aria-labelledby="about-preview-heading" className="py-16">
        <Reveal>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading id="about-preview-heading" accent="About">
              About Me
            </SectionHeading>
            <div className="mt-10 rounded-3xl border border-line bg-card p-8 sm:p-12 flex flex-col sm:flex-row gap-8">
              <div className="flex-1">
                <ReadMore
                  preview={
                    <>
                      <p className="text-muted text-lg leading-relaxed">
                        I'm <strong>Tommy Paolma</strong>, a Computer Engineering student at Western
                        Institute of Technology in Iloilo City, Philippines, and a software developer
                        and technical writer.
                      </p>
                      <p className="mt-4 text-muted text-lg leading-relaxed line-clamp-3">
                        I work across web development, programming fundamentals (C, Python, Java,
                        C#), and hardware-software basics (Arduino, embedded systems) — building
                        practical solutions and documenting complex engineering topics clearly.
                      </p>
                    </>
                  }
                  collapsedLabel="Read Less"
                  expandedLabel="Read More"
                >
                  <p className="mt-6 text-muted text-lg leading-relaxed">
                    What I've actually done: consulted on and developed a school rules website, built
                    an educational ocean-themed game site, deployed 7 live event-management web apps
                    used at real events, competed in C Programming at ICPEP, and mentored peers
                    through Arduino workshops and programming fundamentals.
                  </p>
                  <div className="mt-8 grid gap-3 sm:grid-cols-3">
                    {[
                      { title: 'ICPEP', detail: 'C Programming competitor' },
                      { title: '18 certs', detail: 'Programming, security & cloud' },
                      { title: 'Mentor', detail: 'Arduino & programming peers' },
                    ].map((a) => (
                      <div
                        key={a.title}
                        className="min-w-28 rounded-2xl bg-black/5 px-5 py-4 text-center dark:bg-black/30"
                      >
                        <UiIcon
                          name={
                            a.title === 'ICPEP'
                              ? 'trophy'
                              : a.title === '18 certs'
                                ? 'rosette'
                                : 'users'
                          }
                          className="mx-auto mb-2 h-6 w-6 text-accent"
                        />
                        <p className="font-semibold">{a.title}</p>
                        <p className="text-xs text-muted">{a.detail}</p>
                      </div>
                    ))}
                  </div>
                </ReadMore>
              </div>
              <aside className="flex-1 self-start rounded-3xl border-l-[3px] border-l-accent bg-gradient-to-br from-accent/10 to-highlight/10 p-8 sm:p-10">
                <UiIcon name="quote" className="mb-4 h-8 w-8 text-accent" />
                <p className="text-muted text-lg leading-relaxed italic">
                  &ldquo;Technology is best when it brings people together — my mission is to
                  engineer solutions that are both practical and human-centered.&rdquo;
                </p>
              </aside>
            </div>
            <div className="mt-8 flex justify-center">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
              >
                View Full Profile <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Featured Projects */}
      <FeaturedProjects />

      {/* Skills Preview */}
      <section id="skills-preview" aria-labelledby="skills-preview-heading" className="py-16 border-t border-line">
        <Reveal>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading id="skills-preview-heading" accent="Skills">
              Technical Skills
            </SectionHeading>
            <ReadMore
              preview={
                <p className="text-muted text-lg leading-relaxed text-center sm:text-left">
                  I organize my skills by real experience — what I've shipped in completed projects,
                  what I'm familiar with, and what I'm currently learning. No invented proficiency
                  levels, just honest self-classification grounded in actual work.
                </p>
              }
              collapsedLabel="Read Less"
              expandedLabel="Read More"
            >
              <div className="mt-8 grid gap-6">
                <div className="rounded-3xl border border-line bg-card p-7 sm:p-9">
                  <h4 className="mb-4 text-lg font-bold text-ink">Used in Projects</h4>
                  <p className="text-muted text-sm leading-relaxed">
                    C, C++, Java, JavaScript, Python, HTML, CSS, MySQL, Qt, PySide6, Git, GitHub,
                    CMake, Arduino, Microcontrollers, and Pygame — all shipped in completed
                    projects including WIT Barcode, Shadow Hunter, the Student Transport System, and
                    7 event-management web apps.
                  </p>
                </div>
                <div className="rounded-3xl border border-line bg-card p-7 sm:p-9">
                  <h4 className="mb-4 text-lg font-bold text-ink">Familiar With</h4>
                  <p className="text-muted text-sm leading-relaxed">
                    C#, TypeScript, React, Assembly Language, VHDL, Node.js, MongoDB, PostgreSQL,
                    Electron, Android, Godot, Docker, and IoT concepts — practiced but not yet core
                    to a shipped project.
                  </p>
                </div>
                <div className="rounded-3xl border border-line bg-card p-7 sm:p-9">
                  <h4 className="mb-4 text-lg font-bold text-ink">Currently Learning</h4>
                  <p className="text-muted text-sm leading-relaxed">
                    Go, Rust, ASP.NET Core, Neon, AWS, Microsoft Azure, Google Cloud, Firebase,
                    Terraform, and Ansible — actively studying, shown as a learning path not
                    claimed expertise.
                  </p>
                </div>
              </div>
            </ReadMore>
            <div className="mt-10 flex justify-center">
              <Link
                to="/skills"
                className="inline-flex items-center gap-2 rounded-xl border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
              >
                View All Skills <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Experience Preview */}
      <section id="experience-preview" aria-labelledby="experience-preview-heading" className="py-16 border-t border-line">
        <Reveal>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading id="experience-preview-heading" accent="Experience">
              Experience & Leadership
            </SectionHeading>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted sm:text-left">
              Practical technical contributions, organizational leadership, competition experience,
              and mentoring — verified roles only, no invented employment history.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  kicker: 'Competition',
                  title: 'ICPEP — C Programming',
                  description:
                    'Solved timed C programming problems and defended technical solutions before judges.',
                },
                {
                  kicker: 'Consultant · Team',
                  title: 'JDAJNSH School Website',
                  description:
                    'Consultant and software developer on a team-built rules and information site.',
                },
                {
                  kicker: 'Developer · Events',
                  title: 'Event Management Web Apps',
                  description:
                    'Designed, built, and deployed 7 live apps for registrations, orders, navigation, scoring, and sports.',
                },
                {
                  kicker: 'Mentor',
                  title: 'Arduino & Programming',
                  description:
                    'Mentored peers through Arduino workshops and programming fundamentals (C, Python, Java).',
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-line border-l-[3px] border-l-accent bg-card p-6 sm:p-8"
                >
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <p className="text-xs font-bold tracking-wider text-accent uppercase">
                      {item.kicker}
                    </p>
                  </div>
                  <h3 className="text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2 text-muted">{item.description}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Link
                to="/experience"
                className="inline-flex items-center gap-2 rounded-xl border border-accent bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent/90 transition-colors"
              >
                View More Experience <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact Preview */}
      <section id="contact-preview" aria-labelledby="contact-preview-heading" className="py-16 border-t border-line">
        <Reveal>
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeading id="contact-preview-heading" accent="Connect">
              Let's Connect
            </SectionHeading>
            <div className="mt-10 rounded-3xl border border-line bg-card p-8 sm:p-12 text-center">
              <p className="mx-auto mt-4 max-w-xl text-muted text-lg leading-relaxed">
                Open to internships, OJT opportunities, collaborations, and technical conversations.
                Send me a message — I'd love to hear from you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${SOCIAL_LINKS.find((s) => s.icon === 'mail')?.href ?? 'tpaolma@gmail.com'}`}
                  className="btn-primary"
                >
                  Email Me
                </a>
                <Link to="/contact" className="btn-outline">
                  Contact Form
                </Link>
                <a
                  href="https://github.com/toms1010"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Tommy Paolma on GitHub (opens in a new tab)"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line bg-card px-4 text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
