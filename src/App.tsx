import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  ABOUT_PRINCIPLES,
  KEY_FACTS,
  PROFILE,
  SKILLS,
  WORKS,
  type WorkCategory,
  type WorkItem,
} from './data/portfolioData';
import {
  BowOrnament,
  CornerLaceFlourish,
  FloralSprig,
  ScallopBorder,
  SparklePearl,
} from './components/CoquetteOrnaments';
import { ImageWithFallback } from './components/ImageWithFallback';
import { Navbar } from './components/Navbar';
import { RibbonDivider } from './components/RibbonDivider';
import { WorkModal } from './components/WorkModal';

const WORK_FILTERS: { id: WorkCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Karya' },
  { id: 'event', label: 'Event & Pameran' },
  { id: 'teknologi', label: 'Teknologi & Coding' },
  { id: 'kuliner', label: 'Kuliner & Pastri' },
];

export default function App() {
  const [activeSkillId, setActiveSkillId] = useState<string>(SKILLS[0].id);
  const [activeFilter, setActiveFilter] = useState<WorkCategory>('semua');
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [copiedLinkedin, setCopiedLinkedin] = useState(false);

  // Form state (pure client-side validation & feedback)
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('Kolaborasi Event MICE');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const filteredWorks =
    activeFilter === 'semua'
      ? WORKS
      : WORKS.filter((work) => work.category === activeFilter);

  const activeSkill =
    SKILLS.find((skill) => skill.id === activeSkillId) ?? SKILLS[0];

  const handleCopyLinkedin = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.linkedinUrl);
      setCopiedLinkedin(true);
      setTimeout(() => setCopiedLinkedin(false), 2500);
    } catch {
      setCopiedLinkedin(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    const trimmedName = senderName.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setFormError('Mohon masukkan nama lengkap Anda (minimal 2 karakter).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Mohon masukkan alamat email yang valid.');
      return;
    }

    if (!trimmedMessage || trimmedMessage.length < 10) {
      setFormError('Mohon tuliskan pesan singkat minimal 10 karakter.');
      return;
    }

    setFormSubmitted(true);
    setSenderName('');
    setSenderEmail('');
    setMessage('');
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FFF9FB] text-[#2D1D25]">
      <Navbar />

      <main>
        {/* 1. PEMBUKA / HERO SPLIT */}
        <section
          id="pembuka"
          className="relative overflow-hidden bg-gradient-to-b from-[#FFF7FA] via-[#FFFDFD] to-[#EFF7FD] pt-10 pb-10 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16"
        >
          {/* Delicate Ambient Pastel Blobs & Floating Pearls */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#FCE2EE]/65 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 -right-24 h-80 w-80 rounded-full bg-[#D9ECFB]/70 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="bg-coquette-dots pointer-events-none absolute inset-0 opacity-65"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Coquette Editorial Intro */}
              <div className="relative flex flex-col justify-between rounded-3xl border border-[#F2D2DF] bg-white/85 p-6 shadow-xs backdrop-blur-xs sm:p-8 lg:col-span-7">
                <div className="pointer-events-none absolute top-2.5 left-2.5">
                  <CornerLaceFlourish position="top-left" />
                </div>
                <div className="pointer-events-none absolute right-2.5 bottom-2.5">
                  <CornerLaceFlourish position="bottom-right" />
                </div>

                <div className="relative pt-2">
                  <div className="flex items-center gap-2">
                    <SparklePearl className="h-4 w-4 shrink-0" />
                    <p className="text-sm font-medium text-[#9E345E]">
                      {PROFILE.headlineRole}
                    </p>
                  </div>

                  <h1
                    className="mt-3 font-display font-bold tracking-tight text-[#2D1D25] [text-wrap:balance]"
                    style={{ fontSize: 'clamp(2.4rem, 4.6vw, 4rem)', lineHeight: 1.05 }}
                  >
                    {PROFILE.name}
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C4351] sm:text-lg">
                    {PROFILE.heroIntro}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#karya"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#B4436C] px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors duration-150 hover:bg-[#9E345E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] focus-visible:ring-offset-2"
                    >
                      Lihat Karya Pilihan
                    </a>

                    <a
                      href="#kontak"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#C2DCF0] bg-[#EBF5FC] px-6 py-3 text-sm font-semibold text-[#234B6E] transition-colors duration-150 hover:border-[#9CC7E8] hover:bg-[#DCEEFB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A80B0] focus-visible:ring-offset-2"
                    >
                      Hubungi via LinkedIn
                    </a>
                  </div>
                </div>

                <div className="relative mt-10 border-t border-[#F2D2DF] pt-5 text-sm text-[#5C4351]">
                  <span className="font-semibold text-[#2D1D25]">Fokus Studi &amp; Karya:</span>{' '}
                  Meeting, Incentive, Convention, and Exhibition · Pengembangan Web · Komunikasi Publik
                </div>
              </div>

              {/* Right Column: Soft Framed Coquette Portrait with Ribbon Bow & Pearl Accents */}
              <div className="relative lg:col-span-5">
                <div className="pointer-events-none absolute -top-4 left-1/2 z-10 -translate-x-1/2">
                  <BowOrnament tone="pink" className="h-9 w-14 drop-shadow-xs" />
                </div>
                <div className="pointer-events-none absolute -right-2 bottom-6 z-10 hidden sm:block">
                  <FloralSprig className="h-12 w-12" />
                </div>

                <div className="h-full min-h-[320px] rounded-3xl border-2 border-[#F2D2DF] bg-white p-3 shadow-sm sm:min-h-[380px]">
                  <div className="h-full overflow-hidden rounded-[20px] border border-[#DCEEFB] bg-[#FDEFF4]">
                    <ImageWithFallback
                      src={PROFILE.portraitUrl}
                      alt={PROFILE.portraitAlt}
                      fallbackLabel={PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Soft Pastel Facts Strip */}
            <div className="relative mt-10 grid grid-cols-1 rounded-3xl border border-[#F2D2DF] bg-white/90 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
              {KEY_FACTS.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={`p-5 ${
                    idx > 0 ? 'border-t border-[#F2D2DF] sm:border-t-0' : ''
                  } ${idx % 2 === 1 ? 'sm:border-l sm:border-[#F2D2DF]' : ''} ${
                    idx > 0 ? 'lg:border-l lg:border-[#F2D2DF]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-medium text-[#2C5E8A]">{fact.label}</p>
                    <SparklePearl className="h-3.5 w-3.5 shrink-0 opacity-75" />
                  </div>
                  <p className="mt-1 font-display text-xl font-bold tracking-tight text-[#2D1D25] tabular-nums">
                    {fact.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C4351]">{fact.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <ScallopBorder fillClass="text-[#EDF6FC]" />
          </div>
        </section>

        {/* 2. TENTANG SAYA */}
        <section
          id="tentang"
          className="relative bg-[#EDF6FC] py-14 sm:py-20 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="bg-coquette-gingham pointer-events-none absolute inset-0 opacity-55"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <div className="relative rounded-3xl border border-[#CAE2F5] bg-white/90 p-6 shadow-xs">
                  <div className="pointer-events-none absolute -top-3.5 right-5">
                    <BowOrnament tone="blue" className="h-8 w-12" />
                  </div>

                  <p className="text-sm font-semibold text-[#2C5E8A]">
                    Profil Akademik &amp; Pribadi
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D1D25] sm:text-4xl [text-wrap:balance]">
                    Tentang Saya
                  </h2>
                  <div className="mt-6 space-y-3 border-t border-[#CAE2F5] pt-5 text-sm">
                    <div>
                      <span className="block text-xs text-[#5C4351]">Perguruan Tinggi</span>
                      <span className="font-semibold text-[#2D1D25]">{PROFILE.institution}</span>
                    </div>
                    <div>
                      <span className="block text-xs text-[#5C4351]">Program Studi</span>
                      <span className="font-semibold text-[#2D1D25]">{PROFILE.major}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="relative rounded-3xl border border-[#F2D2DF] bg-white/95 p-6 shadow-xs sm:p-8">
                  <div className="pointer-events-none absolute top-3 right-3">
                    <FloralSprig className="h-10 w-10 opacity-85" />
                  </div>

                  <div className="space-y-5 pr-4 text-base leading-relaxed text-[#47333D]">
                    {ABOUT_PARAGRAPHS.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {ABOUT_PRINCIPLES.map((principle, idx) => (
                    <div
                      key={principle.title}
                      className={`relative rounded-2xl border bg-white/95 p-5 shadow-xs ${
                        idx % 2 === 0 ? 'border-[#F2D2DF]' : 'border-[#CAE2F5]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-[#2D1D25]">
                          {principle.title}
                        </h3>
                        <SparklePearl className="h-4 w-4 shrink-0" />
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C4351]">
                        {principle.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="bg-[#EDF6FC]">
          <ScallopBorder fillClass="text-white" />
        </div>

        {/* 3. KEAHLIAN */}
        <section id="keahlian" className="relative bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#F2D2DF] pb-8 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-2">
                  <SparklePearl className="h-4 w-4 shrink-0" />
                  <p className="text-sm font-semibold text-[#9E345E]">Kompetensi Utama</p>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D1D25] sm:text-4xl [text-wrap:balance]">
                  Keahlian Terpadu untuk Acara &amp; Karya Digital
                </h2>
              </div>

              {/* Interactive Skill Switcher */}
              <div
                role="tablist"
                aria-label="Pilih keahlian untuk melihat fokus detail"
                className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#F2D2DF] bg-[#FFF9FB] p-1.5"
              >
                {SKILLS.map((skill) => {
                  const isActive = skill.id === activeSkillId;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSkillId(skill.id)}
                      className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] ${
                        isActive
                          ? 'bg-[#B4436C] text-white shadow-xs'
                          : 'text-[#5C4351] hover:bg-[#FDEFF4] hover:text-[#2D1D25]'
                      }`}
                    >
                      {skill.number}. {skill.title}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Skill Detail Panel (Soft Blush Pink & Powder Blue Harmony + Lace Frame) */}
            <div className="bg-coquette-dots relative mt-8 rounded-3xl border-2 border-[#F2D2DF] bg-gradient-to-br from-[#FDEFF4] via-[#FFF9FB] to-[#E5F1FA] p-6 shadow-xs sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute -top-4 left-8">
                <BowOrnament tone="pink" className="h-8 w-12" />
              </div>
              <div className="pointer-events-none absolute top-3 left-3">
                <CornerLaceFlourish position="top-left" />
              </div>
              <div className="pointer-events-none absolute right-3 bottom-3">
                <CornerLaceFlourish position="bottom-right" />
              </div>

              <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <p className="text-xs font-semibold text-[#2C5E8A]">
                    {activeSkill.number} · {activeSkill.categoryLabel}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D1D25] sm:text-4xl">
                    {activeSkill.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#47333D] sm:text-base">
                    {activeSkill.summary}
                  </p>
                  <p className="mt-5 border-t border-[#EBC4D4] pt-4 text-xs font-semibold text-[#9E345E]">
                    {activeSkill.applicationContext}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#CAE2F5] bg-white/95 p-6 shadow-xs lg:col-span-7">
                  <h4 className="font-display text-xl font-bold text-[#2D1D25]">
                    Ruang Lingkup Kemampuan
                  </h4>
                  <ul className="mt-4 space-y-3.5">
                    {activeSkill.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#47333D]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B4436C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Numbered Editorial Capability Overview (All 3 always visible) */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {SKILLS.map((skill) => {
                const isSelected = skill.id === activeSkillId;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setActiveSkillId(skill.id)}
                    className={`group relative flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] ${
                      isSelected
                        ? 'border-[#B4436C] bg-[#FDEFF4]/70 shadow-xs'
                        : 'border-[#CAE2F5] bg-[#F8FBFE] hover:border-[#9CC7E8] hover:bg-[#EFF7FD]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5C4351]">
                        <span className="font-semibold text-[#9E345E] tabular-nums">
                          {skill.number}. {skill.title}
                        </span>
                        <SparklePearl className="h-3.5 w-3.5 shrink-0" />
                      </div>
                      <p className="mt-2 text-xs font-medium text-[#2C5E8A]">
                        {skill.categoryLabel}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#47333D]">
                        {skill.summary}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center text-xs font-semibold text-[#9E345E] group-hover:underline">
                      {isSelected ? 'Sedang ditampilkan di atas' : 'Lihat rincian keahlian'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <div className="bg-white py-3">
          <RibbonDivider />
        </div>

        {/* 4. KARYA PILIHAN */}
        <section
          id="karya"
          className="relative bg-[#FFF9FB] py-14 sm:py-20 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="bg-coquette-dots pointer-events-none absolute inset-0 opacity-55"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end">
              <div>
                <div className="flex items-center gap-2">
                  <FloralSprig className="h-6 w-6 shrink-0" />
                  <p className="text-sm font-semibold text-[#9E345E]">Portofolio Nyata</p>
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D1D25] sm:text-4xl [text-wrap:balance]">
                  Karya &amp; Pengalaman Praktik
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C4351] sm:text-base">
                  Rangkaian karya yang mencerminkan perpaduan manajemen pameran, pemrograman aplikasi web, dan ketelitian kuliner.
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                role="group"
                aria-label="Filter kategori karya"
                className="flex flex-wrap items-center gap-2"
              >
                {WORK_FILTERS.map((filter) => {
                  const active = activeFilter === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setActiveFilter(filter.id)}
                      className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] ${
                        active
                          ? 'border-[#B4436C] bg-[#B4436C] text-white shadow-xs'
                          : 'border-[#CAE2F5] bg-[#EFF7FD] text-[#234B6E] hover:border-[#9CC7E8] hover:bg-[#DCEEFB]'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Bento / Showcase Grid */}
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12">
              {filteredWorks.map((work, index) => {
                const isFeaturedLayout =
                  activeFilter === 'semua' && index === 0;
                return (
                  <article
                    key={work.id}
                    className={`relative flex flex-col overflow-hidden rounded-3xl border-2 border-[#F2D2DF] bg-white shadow-xs transition-colors duration-150 hover:border-[#D99BB3] ${
                      isFeaturedLayout
                        ? 'md:col-span-2 lg:col-span-12 lg:grid lg:grid-cols-12'
                        : 'lg:col-span-6'
                    }`}
                  >
                    <div
                      className={`overflow-hidden bg-[#FDEFF4] p-2.5 ${
                        isFeaturedLayout
                          ? 'aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-full'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <div className="h-full w-full overflow-hidden rounded-2xl border border-[#DCEEFB]">
                        <ImageWithFallback
                          src={work.imageUrl}
                          alt={work.imageAlt}
                          fallbackLabel={work.fallbackLabel}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      </div>
                    </div>

                    <div
                      className={`relative flex flex-col justify-between p-6 sm:p-8 ${
                        isFeaturedLayout ? 'lg:col-span-5' : ''
                      }`}
                    >
                      <div className="pointer-events-none absolute right-4 bottom-4 opacity-70">
                        <CornerLaceFlourish position="bottom-right" />
                      </div>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C4351]">
                          <span className="font-semibold text-[#9E345E]">
                            {work.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#2C5E8A]">{work.role}</span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#2D1D25] sm:text-3xl">
                          {work.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-[#5C4351] sm:text-base">
                          {work.shortDesc}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-[#F2D2DF] pt-4">
                          {work.highlights.slice(0, 2).map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs leading-relaxed text-[#47333D] sm:text-sm"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2C5E8A]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedWork(work)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F2D2DF] bg-[#FDEFF4] px-5 py-2.5 text-xs font-semibold text-[#9E345E] transition-colors duration-150 hover:border-[#B4436C] hover:bg-[#B4436C] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C]"
                        >
                          <span>Lihat Detail Karya</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="mt-14">
            <ScallopBorder fillClass="text-[#E9F3FB]" />
          </div>
        </section>

        {/* 5. KONTAK & LINKEDIN (Soft Powder Blue & Blush Pink Editorial Band) */}
        <section
          id="kontak"
          className="relative bg-gradient-to-br from-[#E9F3FB] via-[#F2F8FD] to-[#FDEFF4] py-14 text-[#2D1D25] sm:py-20 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="bg-coquette-gingham pointer-events-none absolute inset-0 opacity-45"
          />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: LinkedIn Profile & Direct Actions */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2">
                    <SparklePearl className="h-4 w-4 shrink-0" />
                    <p className="text-sm font-semibold text-[#2C5E8A]">
                      Kontak &amp; Jejaring Profesional
                    </p>
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2D1D25] sm:text-4xl [text-wrap:balance]">
                    Mari Terhubung untuk Kolaborasi &amp; Peluang Baru
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#47333D] sm:text-base">
                    Terbuka untuk diskusi seputar proyek manajemen acara MICE, pengembangan aplikasi web, maupun kesempatan menjadi pembawa acara dan pembicara.
                  </p>

                  {/* Coquette LinkedIn Card with Ribbon Bow */}
                  <div className="relative mt-8 rounded-3xl border-2 border-[#F2D2DF] bg-white p-6 shadow-xs">
                    <div className="pointer-events-none absolute -top-4 right-6">
                      <BowOrnament tone="pink" className="h-8 w-12" />
                    </div>

                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F2D2DF] bg-[#FDEFF4] text-[#B4436C]">
                        <Linkedin className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#2C5E8A]">Profil Resmi LinkedIn</p>
                        <p className="truncate font-display text-xl font-bold text-[#2D1D25]">
                          {PROFILE.linkedinHandle}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#B4436C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E345E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C]"
                      >
                        <span>Buka LinkedIn</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyLinkedin}
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#CAE2F5] bg-[#EFF7FD] px-5 py-2.5 text-sm font-semibold text-[#234B6E] transition-colors hover:bg-[#DCEEFB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A80B0]"
                      >
                        {copiedLinkedin ? (
                          <>
                            <Check className="h-4 w-4 text-[#9E345E]" />
                            <span>Tautan Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            <span>Salin Tautan</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-2.5 text-xs font-medium text-[#5C4351]">
                  <Mail className="h-4 w-4 shrink-0 text-[#9E345E]" />
                  <span>Politeknik Negeri Jakarta · Depok, Jawa Barat</span>
                </div>
              </div>

              {/* Right Column: Minimalist Message Form */}
              <div className="lg:col-span-7">
                <div className="relative rounded-3xl border-2 border-[#CAE2F5] bg-white p-6 text-[#2D1D25] shadow-xs sm:p-8">
                  <div className="pointer-events-none absolute top-3 right-3">
                    <FloralSprig className="h-10 w-10 opacity-85" />
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#2D1D25]">
                    Kirim Pesan Singkat
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C4351]">
                    Lengkapi formulir di bawah ini untuk menyampaikan kebutuhan kerja sama atau pertanyaan.
                  </p>

                  {formSubmitted ? (
                    <div
                      role="status"
                      className="mt-6 rounded-2xl border border-[#F2D2DF] bg-[#FFF9FB] p-6"
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B4436C] text-white">
                          <Check className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="font-display text-xl font-bold text-[#2D1D25]">
                            Pesan Anda Tercatat
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-[#5C4351]">
                            Terima kasih telah menghubungi Hany Mufyda Aristi. Untuk respons tercepat, Anda juga dapat mengirim pesan langsung melalui LinkedIn{' '}
                            <a
                              href={PROFILE.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-[#9E345E] underline"
                            >
                              {PROFILE.linkedinHandle}
                            </a>
                            .
                          </p>
                          <button
                            type="button"
                            onClick={() => setFormSubmitted(false)}
                            className="mt-4 min-h-[40px] rounded-full border border-[#CAE2F5] bg-[#EFF7FD] px-5 py-2 text-xs font-semibold text-[#234B6E] transition-colors hover:bg-[#DCEEFB]"
                          >
                            Kirim Pesan Lain
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="mt-6 space-y-4">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-name"
                            className="block text-xs font-semibold text-[#2D1D25]"
                          >
                            Nama Lengkap
                          </label>
                          <input
                            id="contact-name"
                            type="text"
                            value={senderName}
                            onChange={(e) => setSenderName(e.target.value)}
                            placeholder="Nama Anda"
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#EBC4D4] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#2D1D25] placeholder:text-[#9C7D8C] focus:border-[#B4436C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B4436C]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-semibold text-[#2D1D25]"
                          >
                            Alamat Email
                          </label>
                          <input
                            id="contact-email"
                            type="email"
                            value={senderEmail}
                            onChange={(e) => setSenderEmail(e.target.value)}
                            placeholder="nama@perusahaan.com"
                            className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#EBC4D4] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#2D1D25] placeholder:text-[#9C7D8C] focus:border-[#B4436C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B4436C]/20"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-topic"
                          className="block text-xs font-semibold text-[#2D1D25]"
                        >
                          Topik Kebutuhan
                        </label>
                        <select
                          id="contact-topic"
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#EBC4D4] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#2D1D25] focus:border-[#B4436C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B4436C]/20"
                        >
                          <option value="Kolaborasi Event MICE">Kolaborasi Event MICE</option>
                          <option value="Pengembangan Web & Coding">Pengembangan Web &amp; Coding</option>
                          <option value="MC / Public Speaking">MC / Public Speaking</option>
                          <option value="Diskusi Karya & Proyek">Diskusi Karya &amp; Proyek</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold text-[#2D1D25]"
                        >
                          Pesan
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tuliskan detail singkat mengenai acara, proyek, atau kolaborasi..."
                          className="mt-1.5 w-full rounded-xl border border-[#EBC4D4] bg-[#FFF9FB] px-3.5 py-2.5 text-sm text-[#2D1D25] placeholder:text-[#9C7D8C] focus:border-[#B4436C] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B4436C]/20"
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                        >
                          {formError}
                        </p>
                      )}

                      <div className="pt-1">
                        <button
                          type="submit"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#B4436C] px-7 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#9E345E] sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B4436C] focus-visible:ring-offset-2"
                        >
                          <Send className="h-4 w-4" />
                          <span>Kirim Pesan</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET COQUETTE FOOTER */}
      <footer className="border-t border-[#F2D2DF] bg-[#FFF9FB] py-10 text-[#5C4351]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <BowOrnament tone="pink" className="h-6 w-9 shrink-0" />
            <div>
              <p className="font-display text-lg font-bold text-[#2D1D25]">{PROFILE.name}</p>
              <p className="mt-0.5 text-xs text-[#5C4351]">
                Mahasiswa MICE · Politeknik Negeri Jakarta
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#5C4351]">
            <a href="#tentang" className="hover:text-[#9E345E] transition-colors">
              Tentang
            </a>
            <a href="#keahlian" className="hover:text-[#9E345E] transition-colors">
              Keahlian
            </a>
            <a href="#karya" className="hover:text-[#9E345E] transition-colors">
              Karya
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#9E345E] hover:underline"
            >
              LinkedIn {PROFILE.linkedinHandle}
            </a>
          </div>
        </div>
      </footer>

      {/* WORK DETAIL LIGHTBOX MODAL */}
      <WorkModal work={selectedWork} onClose={() => setSelectedWork(null)} />
    </div>
  );
}
