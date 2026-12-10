import React, { useState, useEffect } from 'react';
import { ArrowRight, Trophy, Heart, Users, MapPin, Sparkles, Award, ChevronLeft, ChevronRight } from 'lucide-react';

// 5 authentic high-resolution rotating photos: Marks & Evelina, Kristers & Amanda, Iveta Zile, and Championship
const DIENAS_FOTO_SLIDES = [
  {
    url: '/images/hero/hero-marks-evelina-latin.jpg?v=2',
    webpUrl: '/images/hero/hero-marks-evelina-latin.webp?v=2',
    title: 'Marks & Evelīna • Jauniešu A Klase',
    subtitle: 'Latvijas Čempionāts Latīņamerikas dejās — kluba meistarības flagmanis',
    position: 'object-[center_20%]'
  },
  {
    url: '/images/hero/hero-kristers-amanda-standard.jpg?v=2',
    webpUrl: '/images/hero/hero-kristers-amanda-standard.webp?v=2',
    title: 'Kristers & Amanda • Juniori I C Klase',
    subtitle: '7 gadi partnerībā no 1. klases līdz valsts čempionātu virsotnēm',
    position: 'object-[center_25%]'
  },
  {
    url: '/images/hero/hero-iveta-zile-founder.jpg?v=2',
    webpUrl: '/images/hero/hero-iveta-zile-founder.webp?v=2',
    title: 'Kluba dibinātāja • Iveta Zīle',
    subtitle: 'Sporta deju tradīcijas, pedagoģiskā meistarība un mīlestība pret deju kopš 1995. gada',
    position: 'object-[center_18%]'
  },
  {
    url: '/images/hero/hero-cempionati-abipori.jpg?v=2',
    webpUrl: '/images/hero/hero-cempionati-abipori.webp?v=2',
    title: 'Latvijas Čempionāts Latīņamerikas dejās',
    subtitle: 'Marks & Evelīna uz 1. vietas goda pjedestāla Saldus kausā',
    position: 'object-[center_20%]'
  },
  {
    url: '/images/hero/hero-marks-evelina-waltz.jpg?v=2',
    webpUrl: '/images/hero/hero-marks-evelina-waltz.webp?v=2',
    title: 'Marks & Evelīna • Standartdejas',
    subtitle: 'Nevainojama stāja, valša vieglums un kluba meistarība',
    position: 'object-[center_18%]'
  }
];

export default function Hero({ onOpenCompetitions }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % DIENAS_FOTO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = DIENAS_FOTO_SLIDES[currentSlide] || DIENAS_FOTO_SLIDES[0];

  return (
    <section
      id="sakums"
      className="relative hero-bg-base bg-[#070D18] flex flex-col justify-between pt-28 sm:pt-32 lg:pt-36 pb-10 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle ambient glow (never covers or blurs the photos) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl"
      />

      {/* MAIN SPLIT CONTENT: Stacked cleanly on phone (zero text over photo), side-by-side on desktop */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* LEFT COLUMN: Welcome Text & CTAs */}
          <div className="lg:col-span-5 text-center lg:text-left hero-text-card">
            {/* Badge in club logo electric green */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#070D18]/85 backdrop-blur-md border border-[#00FF00]/40 text-[#00FF00] text-xs font-bold uppercase tracking-widest mb-4 shadow-xl shadow-black/40">
              <Sparkles className="w-3.5 h-3.5 text-[#00FF00]" />
              <span>Sporta Deju Klubs kopš 1995. gada</span>
            </div>

            {/* Main Title / Tagline in SDK Zīle electric green */}
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-5xl font-sans font-black tracking-tight text-white leading-[1.08] mb-4">
              DEJA IR KUSTĪBA, <br />
              <span className="text-[#00FF00] text-zile-green">
                KUSTĪBA IR PATI DZĪVE
              </span>
            </h1>

            {/* Welcoming Subheading in Italics */}
            <p
              className="text-sm sm:text-base text-slate-200 italic font-medium leading-relaxed mb-6 max-w-lg mx-auto lg:mx-0"
              style={{ fontStyle: 'italic' }}
            >
              Laipni lūgti sporta deju klubā <strong className="text-white !text-white font-bold underline decoration-[#00FF00]/80 underline-offset-4">“Zīle”</strong>! Aicinām bērnus,
              jauniešus un pieaugušos apgūt sporta deju soli Siguldas novadā un tās apkaimē — no pirmajiem soļiem
              līdz augstākās klases čempionātu godalgām.
            </p>

            {/* Compact CTA Buttons */}
            <div className="flex flex-col gap-3 max-w-[360px] mx-auto lg:mx-0 w-full">
              <a
                href="#kontakti"
                className="w-full px-6 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wider text-brand-dark bg-gradient-to-r from-amber-400 via-brand-gold to-amber-500 shadow-xl shadow-brand-gold/30 hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-2 group ring-2 ring-brand-gold/50"
              >
                <span>Pieteikties Nodarbībām</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <div className="flex flex-col sm:flex-row gap-2.5 w-full">
                <a
                  href="#kazu-dejas"
                  className="flex-1 px-4 py-3 rounded-xl font-bold text-xs tracking-wider text-white bg-slate-900/90 hover:bg-slate-800 backdrop-blur-md border border-slate-600/80 hover:border-brand-gold/60 shadow-xl shadow-black/40 transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <Heart className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  <span>Kāzu Dejas</span>
                </a>

                <button
                  onClick={onOpenCompetitions}
                  className="flex-1 px-4 py-3 rounded-xl font-semibold text-xs text-slate-200 hover:text-brand-gold transition-colors flex items-center justify-center gap-1.5 bg-[#070D18]/80 hover:bg-white/10 backdrop-blur-md border border-white/15 shadow-lg cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                  <span>Rezultāti</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Crisp Framed 4:3 Photo Carousel (never stretched full-bleed, never covered by text) */}
          <div className="lg:col-span-7 w-full">
            <div className="hero-photos-container relative aspect-[4/3] w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-brand-gold/30 shadow-2xl bg-slate-950">
              {DIENAS_FOTO_SLIDES.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={slide.url}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                    }`}
                  >
                    <picture className="w-full h-full block">
                      <source srcSet={slide.webpUrl} type="image/webp" />
                      <img
                        src={slide.url}
                        alt={slide.title}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        fetchPriority={index === 0 ? 'high' : 'auto'}
                        decoding="async"
                        className={`w-full h-full object-cover hero-sharp-img ${slide.position || 'object-center'}`}
                      />
                    </picture>
                  </div>
                );
              })}
            </div>

            {/* Photo Caption & Pagination Controls cleanly BELOW the image */}
            <div className="hero-caption-bar mt-3.5 p-3.5 sm:p-4 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-pulse shrink-0 mt-1.5" />
                <div className="min-w-0 text-left">
                  <div className="hero-caption-title text-sm sm:text-base font-bold text-white leading-snug">
                    {activeSlide.title}
                  </div>
                  <div className="hero-caption-subtitle text-xs sm:text-sm text-slate-300 leading-relaxed mt-0.5">
                    {activeSlide.subtitle}
                  </div>
                </div>
              </div>

              <div className="hero-caption-controls inline-flex items-center justify-center gap-2 self-center sm:self-auto bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700 shadow-sm shrink-0">
                <button
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + DIENAS_FOTO_SLIDES.length) % DIENAS_FOTO_SLIDES.length)}
                  className="p-1.5 rounded-full text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Iepriekšējais foto"
                  aria-label="Iepriekšējais foto"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1.5 px-1">
                  {DIENAS_FOTO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentSlide
                          ? 'w-5 bg-brand-gold'
                          : 'w-2 bg-slate-500 hover:bg-slate-300'
                      }`}
                      title={`Foto ${idx + 1}`}
                      aria-label={`Foto ${idx + 1}`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % DIENAS_FOTO_SLIDES.length)}
                  className="p-1.5 rounded-full text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Nākamais foto"
                  aria-label="Nākamais foto"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM SECTION: 4 Stats Cards */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 border-t border-slate-700/60 pt-5">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 shadow-lg">
            <div className="p-2 rounded-lg bg-amber-500/15 border border-amber-500/30 text-brand-gold shrink-0">
              <Trophy className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg sm:text-xl font-extrabold text-white">30+</div>
              <div className="text-xs text-slate-300 font-medium">Gadi Deju Zālē</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 shadow-lg">
            <div className="p-2 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg sm:text-xl font-extrabold text-white leading-tight">Siguldas novads</div>
              <div className="text-xs text-slate-300 font-medium">un tās apkaimē</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 shadow-lg">
            <div className="p-2 rounded-lg bg-pink-500/15 border border-pink-500/30 text-pink-400 shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg sm:text-xl font-extrabold text-white">No 4 g.v.</div>
              <div className="text-xs text-slate-300 font-medium">Līdz S klasei</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 shadow-lg">
            <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
              <Award className="w-4 h-4" />
            </div>
            <div className="text-left">
              <div className="text-lg sm:text-xl font-extrabold text-white">LSDF</div>
              <div className="text-xs text-slate-300 font-medium">Sertificēti Treneri</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
