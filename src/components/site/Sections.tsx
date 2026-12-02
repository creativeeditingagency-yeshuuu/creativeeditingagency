import { Check, Compass, Film, Layers, Repeat, Mail, Instagram, CalendarPlus, FolderOpen } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import waves from "@/assets/hero-waves.jpg.asset.json";
import { Logo } from "./Logo";
import { AUDIENCES, EMAIL, FAQS, INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV, PROJECTS, REASONS, SERVICES_CONTENT, STEPS, TESTIMONIALS } from "./content";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

function Heading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="reveal font-accent text-lg italic text-muted-foreground">{eyebrow}</p>
      <h2 className="reveal mt-2 text-4xl font-semibold leading-tight sm:text-5xl" style={d(80)}>{title}</h2>
      {intro && <p className="reveal mt-5 leading-relaxed text-muted-foreground" style={d(160)}>{intro}</p>}
    </div>
  );
}

export function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src={waves.url} alt="" fetchPriority="high" className="animate-drift h-full w-full object-cover opacity-60 mix-blend-multiply sepia-[.35]" />
        <div className="absolute inset-0 bg-linear-to-b from-background/30 via-background/40 to-background" />
      </div>
      <div className="mx-auto flex min-h-[calc(100dvh-5rem)] max-w-4xl flex-col items-center justify-center px-6 py-16 text-center">
        <Logo className="animate-fade-up w-72 rounded-3xl shadow-[var(--shadow-soft)] sm:w-[26rem] lg:w-[28rem]" />
        <h1 className="animate-fade-up mt-10 text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl" style={d(150)}>We Create. You Grow.</h1>
        <p className="animate-fade-up mt-5 font-accent text-2xl italic text-muted-foreground sm:text-3xl" style={d(300)}>
          Your Content. Our Strategy. Organic Growth.
        </p>
        <p className="animate-fade-up mt-6 max-w-2xl leading-relaxed text-muted-foreground" style={d(450)}>
          We help creators, brands and businesses build a stronger online presence through creative content ideas, professional video editing, content preparation, consistent publishing and organic growth-focused strategies.
        </p>
        <div className="animate-fade-up mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row" style={d(600)}>
          <a href="#our-work" className="rounded-full border border-tan bg-card/60 px-8 py-3.5 font-medium transition-all hover:-translate-y-0.5 hover:bg-cream">Explore Our Work</a>
          <button onClick={onBook} className="rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-all hover:-translate-y-0.5 hover:bg-tan">Book a Project</button>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="what-we-do" className="bg-cream px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="What We Do" title="Five clear ways we support your content" intro="Each service has a distinct role — pick one, or combine them all with Complete Content Management." />
        <div className="space-y-20 sm:space-y-28">
          {SERVICES_CONTENT.map((s, i) => (
            <article key={s.no} className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${i === 4 ? "rounded-3xl border border-tan/50 bg-ivory p-6 sm:p-10" : ""}`}>
              <div className={`overflow-hidden rounded-2xl shadow-[var(--shadow-soft)] ${i % 2 ? "md:order-2" : ""}`}>
                <img src={s.img} alt={s.alt} loading="lazy" width={1472} height={1104} className="reveal-img aspect-[4/3] w-full object-cover" />
              </div>
              <div>
                <span className="reveal font-accent text-5xl italic text-tan">{s.no}</span>
                <h3 className="reveal mt-1 text-3xl font-semibold sm:text-4xl" style={d(80)}>{s.title}</h3>
                <p className="reveal mt-3 text-sm font-medium uppercase tracking-wider text-muted-foreground" style={d(120)}>{s.focus}</p>
                <p className="reveal mt-4 leading-relaxed" style={d(160)}>{s.text}</p>
                <p className="reveal mt-6 text-sm font-semibold" style={d(200)}>What you receive</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {s.items.map((it, k) => (
                    <li key={it} className="reveal flex gap-2 text-sm text-muted-foreground" style={d(220 + k * 50)}>
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-tan" aria-hidden="true" />{it}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhoWeHelp() {
  return (
    <section id="who-we-help" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="Who We Help" title="Made for people who show up online" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a, i) => (
            <article key={a.no} className="reveal group overflow-hidden rounded-2xl border border-tan/40 bg-sand/60 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]" style={d(i * 100)}>
              <div className="overflow-hidden">
                <img src={a.img} alt={a.alt} loading="lazy" width={1152} height={1440} className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <span className="font-accent text-xl italic text-muted-foreground">{a.no}</span>
                <h3 className="mt-1 text-2xl font-semibold">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const REASON_ICONS = [Compass, Film, Layers, Repeat];
export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-cream px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Why Choose Us" title="Thoughtful work, done consistently" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r, i) => {
            const Icon = REASON_ICONS[i] ?? Compass;
            return (
              <article key={r.no} className="reveal rounded-2xl border border-tan/40 bg-ivory p-7 transition-all duration-500 hover:-translate-y-1 hover:border-tan hover:shadow-[var(--shadow-soft)]" style={d(i * 100)}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sand"><Icon className="h-5 w-5" aria-hidden="true" /></div>
                <p className="mt-6 font-accent text-lg italic text-muted-foreground">{r.no}</p>
                <h3 className="text-xl font-semibold">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="our-process" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Our Process" title="Four steps from idea to published" />
        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute top-7 left-7 bottom-7 w-px bg-tan/60 lg:top-7 lg:right-[12%] lg:bottom-auto lg:left-[12%] lg:h-px lg:w-auto" />
          {STEPS.map((s, i) => (
            <li key={s.no} className="reveal relative flex gap-6 lg:flex-col lg:items-center lg:text-center" style={d(i * 150)}>
              <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-tan bg-ivory font-display text-lg">{s.no}</span>
              <div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Hidden until genuine testimonials are added to TESTIMONIALS. */
export function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;
  return (
    <section id="results" className="bg-cream px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Results & Testimonials" title="In our clients' words" />
        <div className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="reveal rounded-2xl bg-ivory p-8">
              <blockquote className="font-accent text-2xl italic">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-muted-foreground">{t.name} · {t.role}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-cream px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <Heading eyebrow="FAQ" title="Frequently asked questions" />
        <Accordion type="single" collapsible className="reveal rounded-2xl border border-tan/40 bg-ivory px-6 sm:px-8">
          {FAQS.map(([q, a], i) => (
            <AccordionItem key={q} value={`q${i}`} className="border-tan/40">
              <AccordionTrigger className="py-5 text-left font-display text-lg hover:no-underline">
                <span><span className="mr-3 font-accent italic text-muted-foreground">{String(i + 1).padStart(2, "0")}.</span>{q}</span>
              </AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function Contact({ onBook }: { onBook: () => void }) {
  const card = "reveal group flex flex-col items-center rounded-2xl border border-tan/40 bg-sand/50 p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]";
  const btn = "mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors group-hover:bg-tan";
  return (
    <section id="contact" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Contact" title="Let's Work Together." intro="Have a project in mind? Let's create something meaningful together." />
        <div className="grid gap-6 md:grid-cols-3">
          <div className={card}>
            <Mail className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold">Email Us</h3>
            <p className="mt-2 break-all text-sm text-muted-foreground">{EMAIL}</p>
            <a href={`mailto:${EMAIL}`} className={btn}>Send an Email</a>
          </div>
          <div className={card} style={d(100)}>
            <Instagram className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold">Instagram DM</h3>
            <p className="mt-2 text-sm text-muted-foreground">{INSTAGRAM_HANDLE}</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={btn}>Message on Instagram</a>
          </div>
          <div className={card} style={d(200)}>
            <CalendarPlus className="h-7 w-7" aria-hidden="true" />
            <h3 className="mt-4 text-2xl font-semibold">Book a Project</h3>
            <p className="mt-2 text-sm text-muted-foreground">Share your brand and requirements.</p>
            <button onClick={onBook} className={btn}>Book a Project</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function OurWork({ onBook }: { onBook: () => void }) {
  return (
    <section id="our-work" className="bg-cream px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Heading eyebrow="Our Work" title="Selected projects" />
        {PROJECTS.length === 0 ? (
          <div className="reveal mx-auto max-w-xl rounded-3xl border border-dashed border-tan bg-ivory p-10 text-center sm:p-14">
            <FolderOpen className="mx-auto h-9 w-9 text-tan" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-semibold">Our portfolio is being curated</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">We're preparing a selection of our work to share here. In the meantime, follow along on Instagram or start your own project with us.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-tan px-6 py-3 text-sm font-medium transition-colors hover:bg-cream">View Instagram</a>
              <button onClick={onBook} className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-tan">Book a Project</button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
              <article key={p.title} className="reveal overflow-hidden rounded-2xl bg-ivory">
                <img src={p.thumbnail} alt={p.title} loading="lazy" className="aspect-[4/5] w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                  {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-sm">View project</a>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-tan/40 px-5 py-14 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Logo className="mb-4 w-40 rounded-xl" />
          <p className="font-display text-lg">Creative Editing Agency</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">Creative content ideas, professional editing and consistent publishing for brands that want to grow.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="link-underline text-muted-foreground hover:text-foreground">{n.label}</a></li>)}
          </ul>
        </nav>
        <div className="space-y-2 text-sm">
          <a href={`mailto:${EMAIL}`} className="link-underline block break-all">{EMAIL}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link-underline block">{INSTAGRAM_HANDLE}</a>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl text-xs text-muted-foreground">© {new Date().getFullYear()} Creative Editing Agency. All rights reserved.</p>
    </footer>
  );
}
