import { Fragment } from "react";
import { ArrowRight, Clock, HeartPulse, MapPin, Phone, ScanLine, Shield, Siren, Smile, Sparkles, Star, Sun, Heart, Armchair, Leaf, Plus } from "lucide-react";
import { Booking } from "@/components/booking";
import { CLINIC, FAQ, REVIEWS, SERVICES, TEAM } from "@/lib/content";

const ICONS = { sparkles: Sparkles, sun: Sun, smile: Smile, shield: Shield, heart: Heart, siren: Siren } as const;

function Tooth({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 220" className={className} aria-hidden>
      <defs>
        <linearGradient id="t" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e9f6f2" />
        </linearGradient>
      </defs>
      <path
        d="M100 28c-14-12-40-16-58-4-22 15-22 48-12 80 7 22 9 46 13 70 3 18 10 30 20 30 14 0 15-24 19-46 3-15 8-24 18-24s15 9 18 24c4 22 5 46 19 46 10 0 17-12 20-30 4-24 6-48 13-70 10-32 10-65-12-80-18-12-44-8-58 4z"
        fill="url(#t)"
        stroke="#0d1f1c"
        strokeOpacity=".08"
        strokeWidth="2"
      />
      <path d="M62 52c8-6 20-8 28-3" stroke="#22a68f" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-night/5 bg-sand-50/85 backdrop-blur">
        <div className="container-x flex h-16 items-center gap-8">
          <a href="#" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-sea-600 text-white"><Leaf size={16} /></span>
            <span className="font-display text-xl">Solace<span className="text-sea-600">.</span></span>
          </a>
          <nav className="hidden gap-7 text-sm font-medium text-night/70 md:flex">
            <a href="#services" className="hover:text-night">Treatments</a>
            <a href="#team" className="hover:text-night">Our team</a>
            <a href="#reviews" className="hover:text-night">Reviews</a>
            <a href="#faq" className="hover:text-night">FAQ</a>
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <a href={`tel:${CLINIC.phone}`} className="hidden items-center gap-2 text-sm font-semibold lg:flex"><Phone size={15} /> {CLINIC.phone}</a>
            <a href="#book" className="btn-dark !py-2.5">Book a visit</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sea-200 bg-white px-3 py-1.5 text-xs font-semibold text-sea-700">
              <span className="h-1.5 w-1.5 rounded-full bg-sea-500" /> Accepting new patients · Portland
            </span>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] tracking-tight md:text-7xl">
              Dentistry that feels <em className="text-sea-600">calm</em>, not clinical.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-night/70">
              Gentle check-ups, whitening, clear aligners and implants — with longer appointments, honest prices and zero judgement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#book" className="btn-dark">Book online in 60 seconds <ArrowRight size={16} /></a>
              <a href="#services" className="btn-light">See treatments & prices</a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div className="flex -space-x-2">
                {["bg-sea-200", "bg-[#f6d7cf]", "bg-sand-200", "bg-sea-400"].map((c, i) => (
                  <span key={i} className={`h-10 w-10 rounded-full border-2 border-sand-50 ${c}`} />
                ))}
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm font-bold">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={15} className="fill-amber-400 text-amber-400" />)}
                  <span className="ml-1">4.9</span>
                </p>
                <p className="text-xs text-night/60">from 1,240 Google reviews</p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-0 rounded-[42%_58%_55%_45%/45%_40%_60%_55%] bg-gradient-to-br from-sea-200 via-sea-100 to-sand-100" />
            <div className="absolute inset-[14%] rounded-full bg-white/50 blur-2xl" />
            <div className="absolute left-1/2 top-[46%] w-[48%] -translate-x-1/2 -translate-y-1/2">
              <Tooth className="floaty-slow w-full drop-shadow-[0_30px_40px_rgba(13,87,77,.25)]" />
            </div>
            <div className="floaty absolute left-0 top-[14%] rounded-2xl bg-white p-4 shadow-xl shadow-sea-900/10">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-night/50">Next available</p>
              <p className="mt-1 flex items-center gap-2 font-bold"><Clock size={16} className="text-sea-600" /> Today, 15:30</p>
            </div>
            <div className="floaty-slow absolute -bottom-2 right-[-4%] w-56 rounded-2xl bg-white p-4 shadow-xl shadow-sea-900/10">
              <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} className="fill-amber-400 text-amber-400" />)}</div>
              <p className="mt-2 text-sm leading-snug">“First dentist I&apos;m not scared of. Truly.”</p>
              <p className="mt-1 text-xs text-night/50">Olivia P.</p>
            </div>
            <div className="absolute bottom-[18%] left-[6%] grid h-14 w-14 place-items-center rounded-2xl bg-night text-white shadow-xl"><ScanLine size={24} /></div>
          </div>
        </div>

        <div className="border-y border-night/5 bg-white">
          <div className="container-x grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
            {[["12+", "years caring for Portland"], ["18k", "happy patients"], ["98%", "would recommend us"], ["Same-day", "emergency visits"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl md:text-4xl">{n}</p>
                <p className="mt-1 text-sm text-night/60">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow">Treatments</p>
            <h2 className="h2 mt-3">Everything your smile needs, under one calm roof.</h2>
          </div>
          <p className="max-w-sm text-night/65">Transparent prices up front. Your exact plan and cost are confirmed before any treatment starts.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <article key={s.id} className="group rounded-3xl border border-night/5 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-sea-900/5">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sea-50 text-sea-700 transition group-hover:bg-sea-600 group-hover:text-white"><Icon size={22} /></span>
                <h3 className="mt-6 text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-night/65">{s.desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-night/5 pt-4 text-sm">
                  <span className="font-bold text-sea-700">{s.price}</span>
                  <span className="text-night/50">{s.time}</span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Why us */}
      <section className="bg-night text-white">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-2">
          <div>
            <p className="eyebrow !text-sea-400">Why Solace</p>
            <h2 className="h2 mt-3">Designed around people who don&apos;t love the dentist.</h2>
            <p className="mt-5 max-w-md text-white/65">We rebuilt the dental visit from scratch: more time, less noise, and a team that explains before it treats.</p>
            <a href="#book" className="btn mt-8 bg-white text-night hover:bg-sea-100">Book your first visit <ArrowRight size={16} /></a>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [Armchair, "Comfort menu", "Headphones, weighted blankets and mild sedation on request."],
              [ScanLine, "3D digital scans", "No goopy impressions. See your plan on screen before we begin."],
              [HeartPulse, "Longer visits", "60-minute first appointments, so nothing feels rushed."],
              [Shield, "Honest pricing", "Written estimates, insurance pre-checks and 0% monthly plans."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Shield;
              return (
                <div key={t as string} className="rounded-3xl border border-white/10 bg-white/[.04] p-6">
                  <I size={22} className="text-sea-400" />
                  <p className="mt-5 font-bold">{t as string}</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{d as string}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="container-x py-20 md:py-28">
        <p className="eyebrow">Our team</p>
        <h2 className="h2 mt-3 max-w-xl">Specialists who take the time to listen.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TEAM.map((m) => (
            <div key={m.name} className="overflow-hidden rounded-3xl bg-white">
              <div className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${m.tone}`}>
                <span className="font-display text-7xl text-night/80">{m.initials}</span>
                <span className="absolute bottom-4 left-4 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold backdrop-blur">{m.years} years experience</span>
              </div>
              <div className="p-6">
                <p className="text-lg font-bold">{m.name}</p>
                <p className="text-sm text-night/60">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-sea-50">
        <div className="container-x py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Reviews</p>
              <h2 className="h2 mt-3">Rated 4.9 by 1,240 patients.</h2>
            </div>
            <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={22} className="fill-amber-400 text-amber-400" />)}</div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-3xl bg-white p-7">
                <div className="flex items-center gap-1">{Array.from({ length: r.stars }).map((_, i) => <Star key={i} size={14} className="fill-amber-400 text-amber-400" />)}</div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-6 flex items-center justify-between text-sm">
                  <span className="font-bold">{r.name}</span>
                  <span className="rounded-full bg-sea-50 px-2.5 py-1 text-xs font-semibold text-sea-700">{r.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="container-x py-20 md:py-28">
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-sea-900/10 lg:grid-cols-[.9fr_1.1fr]">
          <div className="bg-gradient-to-br from-sea-700 to-sea-900 p-8 text-white md:p-12">
            <p className="eyebrow !text-sea-200">Book online</p>
            <h2 className="h2 mt-3">Pick a time that suits you.</h2>
            <p className="mt-4 text-white/70">Real-time availability. Confirmation by text in seconds — no phone tag.</p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin size={18} className="shrink-0 text-sea-200" /> {CLINIC.address}</li>
              <li className="flex gap-3"><Phone size={18} className="shrink-0 text-sea-200" /> {CLINIC.phone}</li>
              <li className="flex gap-3">
                <Clock size={18} className="shrink-0 text-sea-200" />
                <span className="grid grid-cols-[auto_auto] gap-x-6 gap-y-1">
                  {CLINIC.hours.map(([d, h]) => (<Fragment key={d}><span>{d}</span><span className="whitespace-nowrap text-white/70">{h}</span></Fragment>))}
                </span>
              </li>
            </ul>
          </div>
          <div className="min-h-[520px]">
            <Booking />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-x grid gap-10 pb-24 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="h2 mt-3">Good questions.</h2>
          <p className="mt-4 text-night/65">Can&apos;t find your answer? Call us at {CLINIC.phone}.</p>
        </div>
        <div className="divide-y divide-night/10 border-y border-night/10">
          {FAQ.map(([q, a], i) => (
            <details key={q} className="group py-5" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold">
                {q}
                <Plus size={20} className="shrink-0 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 max-w-xl leading-relaxed text-night/65">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="bg-night text-white/60">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-10 text-sm">
          <span className="font-display text-xl text-white">Solace<span className="text-sea-400">.</span></span>
          <span>{CLINIC.address}</span>
          <span>© 2026 Solace Dental Studio · Demo website</span>
        </div>
      </footer>
    </>
  );
}
