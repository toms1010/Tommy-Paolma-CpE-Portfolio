import { CERTIFICATIONS } from '../../data/portfolio';
import type { Certification } from '../../types/portfolio';
import { asset } from '../../lib/asset';
import { SectionHeading } from '../../components/SectionHeading';
import { ProjectImage } from '../../components/common/ProjectImage';
import { GalleryModal } from '../../components/common/GalleryModal';
import { ChevronRight, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const CERT_CATEGORIES: Certification['category'][] = [
  'Programming & Software Development',
  'Web Development',
  'Databases & Data Science',
  'Cybersecurity',
  'Cloud Computing',
  'Hardware & System Configuration',
  'Workshops & Technical Training',
];

const CATEGORY_LABELS: Record<Certification['category'], string> = {
  'Programming & Software Development': 'Programming & Software Development',
  'Web Development': 'Web Development',
  'Databases & Data Science': 'Databases & Data Science',
  Cybersecurity: 'Cybersecurity',
  'Cloud Computing': 'Cloud Computing',
  'Hardware & System Configuration': 'Hardware & System Configuration',
  'Workshops & Technical Training': 'Workshops & Technical Training',
};

const ACHIEVEMENT_HIGHLIGHTS = [
  {
    title: 'ICPEP — C Programming Competition',
    detail: 'Competed in C Programming at the Institute of Computer Engineers of the Philippines, solving live problems and defending technical solutions before judges.',
  },
  {
    title: '18 Certifications',
    detail: 'Completed certifications across programming, web development, databases, cybersecurity, cloud computing, and hardware configuration.',
  },
  {
    title: 'Arduino & Programming Mentor',
    detail: 'Mentored peers through Arduino workshops and programming fundamentals (C, Python, Java).',
  },
  {
    title: '7 Live Event Web Apps',
    detail: 'Designed, built, and deployed registration, ordering, navigation, scoring, and sports management web apps used at real events.',
  },
];

export function Achievements(): React.JSX.Element {
  const location = useLocation();
  const navigate = useNavigate();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewCert, setPreviewCert] = useState<Certification | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Certification['category'] | 'all'>(
    'all',
  );

  const SUBNAV = [
    { label: 'Awards', href: '/achievements/awards' },
    { label: 'Competitions', href: '/achievements/competitions' },
    { label: 'Certifications', href: '/achievements/certifications' },
    { label: 'Activities', href: '/achievements/activities' },
  ];

  const isSubnavActive = (href: string): boolean => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  const openCert = (cert: Certification): void => {
    setPreviewCert(cert);
    setPreviewOpen(true);
  };

  const filtered = useMemo(() => {
    return CERTIFICATIONS.filter((cert: Certification) => {
      const matchesCategory =
        selectedCategory === 'all' || cert.category === selectedCategory;
      const matchesSearch =
        cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (cert.issuer?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="achievements-heading" accent="Achievements">
          Achievements & Certifications
        </SectionHeading>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted sm:text-left">
          Competitions, awards, recognitions, and certifications earned through verified
          programs and real-world experience.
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENT_HIGHLIGHTS.map((h) => (
            <div
              key={h.title}
              className="rounded-3xl border border-line bg-card p-6 sm:p-8 hover:border-accent/50 transition-colors duration-200"
            >
              <h3 className="mb-2 text-lg font-bold text-ink">{h.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{h.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading id="certifications-heading" align="left">
            Certifications
          </SectionHeading>
          <p className="mt-2 text-muted">
            {CERTIFICATIONS.length} completed certificates, grouped by subject. Issuing
            organization and completion date are shown only where verified — never fabricated.
            Click “View Certificate” to open the certificate image.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3 sm:justify-start">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search certificates…"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                }}
                className="pl-9 pr-4 py-2 rounded-xl border border-line bg-card text-ink focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                aria-label="Search certificates by name or description"
              />
            </div>
            <div className="flex gap-1 overflow-x-auto scrollbar-hide pb-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                }}
                aria-pressed={selectedCategory === 'all'}
                className={`min-w-[88px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === 'all'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-line bg-card text-ink hover:border-accent'
                }`}
              >
                All
              </button>
              {CERT_CATEGORIES.map((category) => {
                const certs = CERTIFICATIONS.filter((c: Certification) => c.category === category);
                if (certs.length === 0) return null;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(category);
                    }}
                    aria-pressed={selectedCategory === category}
                    className={`min-w-[88px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                      selectedCategory === category
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-line bg-card text-ink hover:border-accent'
                    }`}
                  >
                    {CATEGORY_LABELS[category]}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-center text-xs font-bold tracking-wider text-muted">
            {filtered.length} of {CERTIFICATIONS.length} certificates
          </p>

          <div className="mt-8 flex flex-col gap-8">
            {CERT_CATEGORIES.map((category) => {
              const certs = filtered.filter((c: Certification) => c.category === category);
              if (certs.length === 0) return null;
              return (
                <div key={category}>
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-accent">
                    <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                    {CATEGORY_LABELS[category]}
                    <span className="ml-auto rounded-full border border-line px-3 py-1 text-xs font-semibold text-muted">
                      {certs.length}
                    </span>
                  </h3>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {certs.map((cert: Certification) => {
                      const src = asset(cert.image);
                      return (
                        <article
                          key={cert.name}
                          className="overflow-hidden rounded-3xl border border-line bg-card group"
                          onClick={() => {
                            openCert(cert);
                          }}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e: React.KeyboardEvent) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              openCert(cert);
                            }
                          }}
                          aria-label={`View ${cert.name} certificate`}
                        >
                          <ProjectImage
                            src={src}
                            alt={`${cert.name} certificate`}
                            width={400}
                            height={200}
                            className="h-44 w-full bg-white object-contain group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-opacity opacity-0 group-hover:opacity-100 flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">
                              View certificate <ChevronRight className="h-4 w-4 ml-1" />
                            </span>
                          </div>
                          <div className="p-5">
                            <h3 className="font-bold text-ink">{cert.name}</h3>
                            <p className="mt-1 text-sm text-muted">{cert.description}</p>
                            {cert.issuer || cert.date ? (
                              <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
                                {cert.issuer ? <span>Issuer: {cert.issuer}</span> : null}
                                {cert.issuer && cert.date ? <span>·</span> : null}
                                {cert.date ? <span>Date: {cert.date}</span> : null}
                              </p>
                            ) : null}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="mt-8 rounded-3xl border border-line border-dashed bg-card p-12 text-center">
                <p className="text-muted">No certificates match your filters.</p>
              </div>
            )}
          </div>
        </div>

        <GalleryModal
          images={
            previewCert
              ? [
                  {
                    src: previewCert.image,
                    alt: `${previewCert.name} certificate`,
                    caption: `${previewCert.name} — ${previewCert.description}`,
                  },
                ]
              : []
          }
          open={previewOpen}
          onClose={() => {
            setPreviewOpen(false);
            setPreviewCert(null);
          }}
          title={previewCert ? `Certificate: ${previewCert.name}` : 'Certificate'}
        />
      </div>
    </section>
  );
}
