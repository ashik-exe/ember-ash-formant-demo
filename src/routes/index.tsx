import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/roulette_inferno.jpg";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ember & Ash — Play the odds, chase the win" },
      { name: "description", content: "A free-to-play social casino with live roulette, high-stakes card rooms and weekly tournaments. No real money, all the fire." },
      { property: "og:title", content: "Ember & Ash — Play the odds, chase the win" },
      { property: "og:description", content: "Free-to-play roulette, cards and slots with weekly tournaments." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Games", "#games"],
  ["Tournaments", "#tournaments"],
  ["Club", "#club"],
  ["FAQ", "#faq"],
] as const;

const sparks = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 0.73) % 7,
  dur: 6 + ((i * 1.3) % 6),
  dx: `${((i % 5) - 2) * 30}px`,
  size: 2 + (i % 3),
}));

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section ref={ref} className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background">
      {/* glow behind */}
      <div
        className="animate-flicker absolute left-1/2 top-[62%] -z-10 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full bg-ember/30 blur-[120px]"
        aria-hidden
      />
      <img
        src={heroImg}
        alt="A roulette wheel engulfed in coral flames and violet smoke, with chips, dice and emeralds flying"
        fetchPriority="high"
        className="absolute inset-x-0 bottom-0 -z-10 h-[52%] w-full object-cover object-[center_30%] transition-transform duration-700 ease-out will-change-transform sm:h-[60%]"
        style={{ transform: `translate3d(${p.x * -24}px, ${p.y * -14}px, 0) scale(1.06)` }}
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-[52%] bg-linear-to-b from-background via-background/80 to-transparent" aria-hidden />
      {sparks.map((s, i) => (
        <span
          key={i}
          aria-hidden
          className="animate-spark absolute bottom-0 -z-10 rounded-full bg-ember"
          style={{
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
            ["--dx" as string]: s.dx,
            boxShadow: "0 0 8px var(--ember)",
          }}
        />
      ))}

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <a href="#" className="flex items-center gap-2 font-display text-lg font-semibold">
          <Logo className="h-6 w-6" /> Ember &amp; Ash
        </a>
        <nav className="hidden gap-8 text-sm text-foreground/80 md:flex">
          {nav.map(([l, h]) => (
            <a key={l} href={h} className="transition-colors hover:text-ember">{l}</a>
          ))}
        </nav>
        <div className="flex gap-2">
          <a href="#club" className="hidden rounded-lg border border-border px-4 py-2 text-sm transition-colors hover:border-foreground/40 sm:inline-flex">Sign in</a>
          <a href="#join" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">Get 50k chips</a>
        </div>
      </header>

      <div
        className="mx-auto mt-[7vh] flex max-w-3xl flex-col items-center px-5 text-center transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${p.x * 10}px, ${p.y * 6}px, 0)` }}
      >
        <a href="#tournaments" className="animate-rise inline-flex items-center gap-2 rounded-full border border-border bg-card/60 py-1 pl-1 pr-3 text-xs backdrop-blur">
          <span className="rounded-full bg-primary px-2 py-0.5 font-medium text-primary-foreground">New</span>
          Inferno Cup starts Friday →
        </a>
        <h1 className="animate-rise mt-6 font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.045em] [animation-delay:120ms]">
          Play the odds.
          <br />
          <span className="bg-linear-to-r from-foreground via-ember to-foreground bg-clip-text text-transparent">Chase the win.</span>
        </h1>
        <p className="animate-rise mt-6 max-w-md text-balance text-muted-foreground [animation-delay:240ms]">
          Roulette, card rooms and slots with real stakes in bragging rights — and zero real money on the line.
        </p>
        <div className="animate-rise mt-8 flex gap-3 [animation-delay:360ms]">
          <a href="#join" className="rounded-lg border border-border bg-background/40 px-5 py-2.5 text-sm backdrop-blur transition-colors hover:border-ember">Play for free</a>
          <a href="#games" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_40px_-6px_var(--ember)] transition-transform hover:-translate-y-0.5">Explore tables</a>
        </div>
      </div>

      <div className="mt-auto flex justify-between px-5 pb-5 text-[11px] uppercase tracking-[0.25em] text-foreground/60">
        <span>Est. 2026 · Social play only</span>
        <span className="hidden sm:inline">Scroll to enter ↓</span>
      </div>
    </section>
  );
}

const games = [
  { name: "Inferno Roulette", tag: "Live table", desc: "European wheel, real croupiers streaming 24/7, side bets that pay in flames.", c: "from-ember/40" },
  { name: "Ashen Blackjack", tag: "Card room", desc: "Six-deck shoe, split to four hands, and a dealer who never blinks.", c: "from-violet/50" },
  { name: "Emerald Slots", tag: "120 machines", desc: "Hand-illustrated reels with cascading wins and a progressive jade jackpot.", c: "from-jade/40" },
  { name: "Smoke Poker", tag: "Tournament", desc: "Texas Hold'em sit-and-gos every eleven minutes, ranked by season.", c: "from-ember/30" },
];

function Games() {
  return (
    <section id="games" className="mx-auto max-w-6xl px-5 py-28">
      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Four rooms.<br /><span className="text-muted-foreground">One house rule: have fun.</span></h2>
        <p className="max-w-xs text-sm text-muted-foreground">Every game is built in-house, tuned for fair odds you can read before you play.</p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {games.map((g, i) => (
          <article key={g.name} className={`group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-foreground/30 ${i === 0 ? "md:row-span-2 md:min-h-[26rem]" : ""}`}>
            <div className={`absolute inset-0 bg-radial-[at_80%_10%] ${g.c} to-transparent to-60% opacity-60 transition-opacity duration-500 group-hover:opacity-100`} aria-hidden />
            <div className="relative flex h-full flex-col">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{String(i + 1).padStart(2, "0")} · {g.tag}</span>
              <h3 className="mt-auto pt-16 font-display text-3xl font-semibold tracking-tight">{g.name}</h3>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">{g.desc}</p>
              <span className="mt-6 text-sm text-ember transition-transform group-hover:translate-x-1">Take a seat →</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["2.4M players", "Fair-odds certified", "18,000 tables nightly", "No real money", "Weekly tournaments", "Hand-drawn games"];
  return (
    <div className="overflow-hidden border-y border-border py-6">
      <div className="animate-marquee flex w-max gap-12 font-display text-2xl font-semibold text-foreground/70 md:text-4xl">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12">{t}<span className="text-ember">✦</span></span>
        ))}
      </div>
    </div>
  );
}

function Tournaments() {
  const rows = [
    ["Inferno Cup", "Roulette", "Fri 20:00 UTC", "5M chips"],
    ["Ash Open", "Hold'em", "Sat 18:00 UTC", "3M chips"],
    ["Jade Rush", "Slots", "Daily 12:00 UTC", "750k chips"],
    ["Midnight Shoe", "Blackjack", "Sun 23:00 UTC", "2M chips"],
  ];
  return (
    <section id="tournaments" className="mx-auto grid max-w-6xl gap-16 px-5 py-28 md:grid-cols-[0.9fr_1.1fr]">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-ember">This week</span>
        <h2 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-5xl">Climb the ladder. Light up the board.</h2>
        <p className="mt-5 text-muted-foreground">Seasonal leaderboards reset every month. Finish top 100 and your name burns on the Hall of Embers for good.</p>
      </div>
      <ul className="divide-y divide-border border-y border-border">
        {rows.map(([n, g, t, prize]) => (
          <li key={n} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-6 transition-colors hover:bg-card/50 sm:grid-cols-[minmax(0,1fr)_8rem_auto]">
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-semibold">{n}</p>
              <p className="text-sm text-muted-foreground">{g} · {t}</p>
            </div>
            <span className="hidden text-sm text-muted-foreground sm:block">{prize}</span>
            <a href="#join" className="shrink-0 rounded-lg border border-border px-4 py-2 text-sm transition-colors group-hover:border-ember group-hover:text-ember">Enter</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Club() {
  const tiers = [
    { n: "Spark", p: "Free", f: ["50,000 welcome chips", "Daily wheel spin", "All four rooms"] },
    { n: "Flame", p: "$4.99/mo", f: ["Everything in Spark", "2× daily chips", "Private tables with friends", "Ad-free"], hot: true },
    { n: "Inferno", p: "$12.99/mo", f: ["Everything in Flame", "Exclusive tournaments", "Custom card backs", "Priority seating"] },
  ];
  return (
    <section id="club" className="relative mx-auto max-w-6xl px-5 py-28">
      <h2 className="text-center font-display text-4xl font-bold tracking-tight md:text-6xl">Join the club</h2>
      <p className="mx-auto mt-4 max-w-md text-center text-muted-foreground">Memberships unlock perks, never better odds. Chips can't be cashed out.</p>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.n} className={`relative rounded-2xl border p-8 ${t.hot ? "border-ember bg-card shadow-[0_30px_80px_-30px_var(--ember)]" : "border-border bg-card/50"}`}>
            {t.hot && <span className="absolute -top-3 left-8 rounded-full bg-ember px-3 py-1 text-xs font-medium text-primary-foreground">Most played</span>}
            <h3 className="font-display text-2xl font-semibold">{t.n}</h3>
            <p className="mt-2 font-display text-4xl font-bold">{t.p}</p>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {t.f.map((x) => <li key={x} className="flex gap-2"><span className="text-ember">✦</span>{x}</li>)}
            </ul>
            <a href="#join" className={`mt-8 block rounded-lg py-2.5 text-center text-sm font-medium ${t.hot ? "bg-primary text-primary-foreground" : "border border-border"}`}>Choose {t.n}</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const q = [
    ["Can I win real money?", "No. Ember & Ash is a social casino. Chips have no cash value and can't be withdrawn or exchanged."],
    ["Who can play?", "Players aged 18 and over. We offer session reminders and self-set play limits in every account."],
    ["Are the odds fair?", "Every game publishes its return-to-player rate, and our random number generator is independently audited each quarter."],
    ["Which devices are supported?", "Any modern browser on desktop, tablet or phone. Your chips and progress follow you."],
  ];
  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-28">
      <h2 className="font-display text-4xl font-bold tracking-tight">Questions, answered</h2>
      <div className="mt-10 divide-y divide-border border-y border-border">
        {q.map(([a, b]) => (
          <details key={a} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between font-display text-lg font-medium">
              {a}<span className="text-ember transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-muted-foreground">{b}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Join() {
  return (
    <section id="join" className="grain relative mx-5 mb-5 overflow-hidden rounded-3xl border border-border">
      <img src={heroImg} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-50" />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/20" aria-hidden />
      <div className="relative flex flex-col items-center px-5 py-32 text-center">
        <h2 className="font-display text-5xl font-bold tracking-[-0.04em] md:text-7xl">Your seat is warm.</h2>
        <p className="mt-4 max-w-md text-muted-foreground">Sign up in thirty seconds and start with 50,000 chips on the house.</p>
        <a href="#club" className="mt-8 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[0_0_50px_-6px_var(--ember)]">Claim 50k chips</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:justify-between">
      <span className="flex items-center gap-2 text-foreground"><Logo className="h-5 w-5" /> Ember &amp; Ash</span>
      <span>18+ · Social play only · No real-money gambling · © 2026</span>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <Marquee />
      <Games />
      <Tournaments />
      <Club />
      <Faq />
      <Join />
      <Footer />
    </main>
  );
}
