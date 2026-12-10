import { useEffect, useRef, useState } from "react";
import { LazyCanvas } from "../components/LazyCanvas";
import { StirlingLogo, USCollegesLogo, VeloFlowLogo, VeloMark } from "../components/Logos";
import { Tilt } from "../components/Tilt";
import { HeroScene } from "../three/HeroScene";

/* ------------------------------ NAV ------------------------------ */
export function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 30);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const links = [
    ["Lab", "#lab"],
    ["Process", "#process"],
    ["Applications", "#applications"],
    ["Advantages", "#advantages"],
    ["Challenges", "#challenges"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        solid ? "border-b border-white/10 bg-slate-950/75 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <VeloMark className="h-11 w-11" />
          <span className="font-display text-2xl font-bold tracking-tight text-white">
            Velo<span className="text-grad">Flow</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 lg:flex">
          {links.map(([l, h]) => (
            <a key={h} href={h} className="transition hover:text-cyan-300">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex h-11 items-center rounded-xl bg-white px-3 shadow-lg">
            <StirlingLogo className="h-7 w-auto sm:h-8" />
          </div>
          <USCollegesLogo className="h-11 w-11 rounded-xl shadow-lg" />
        </div>
      </div>
    </header>
  );
}

/* ------------------------------ HERO ------------------------------ */
export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(34,211,238,0.22),transparent_55%),radial-gradient(ellipse_at_15%_90%,rgba(139,92,246,0.22),transparent_50%)]" />
      <div className="grid-bg absolute inset-0" />
      <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0, 9], fov: 40 }}>
        <HeroScene />
      </LazyCanvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent lg:from-slate-950/60 lg:via-transparent" />

      <div className="pointer-events-none relative mx-auto w-full max-w-7xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <div className="pill-border fade-up pointer-events-auto mb-6 inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
            INPO Project Submission
          </div>

          <div className="fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="floaty">
              <VeloFlowLogo className="h-auto w-full max-w-[560px] drop-shadow-[0_10px_40px_rgba(34,211,238,0.35)]" />
            </div>
          </div>

          <h1 className="fade-up mt-6 font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl" style={{ animationDelay: "0.2s" }}>
            Zero-Carbon <br />
            <span className="text-grad">Clean Hydrogen</span> Production
          </h1>

          <p className="fade-up mt-6 max-w-xl text-lg text-slate-300" style={{ animationDelay: "0.3s" }}>
            VeloFlow splits water with electricity — <b className="text-white">2 H₂O → 2 H₂ + O₂</b> — to make hydrogen that can
            replace <b className="text-white">LPG in our kitchens</b>, <b className="text-white">petrol in our cars</b> and even{" "}
            <b className="text-white">kerosene in rockets</b>.
          </p>

          <div className="fade-up pointer-events-auto mt-8 flex flex-wrap gap-4" style={{ animationDelay: "0.4s" }}>
            <a
              href="#lab"
              className="pulse-ring rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3.5 font-display text-base font-bold text-slate-950 shadow-[0_0_40px_rgba(99,102,241,0.55)] transition hover:scale-105"
            >
              ⚡ Launch the 3D lab
            </a>
            <a href="#applications" className="glass rounded-full px-7 py-3.5 font-display text-base font-semibold text-white transition hover:bg-white/15">
              See applications →
            </a>
          </div>

          <div className="fade-up pointer-events-auto mt-10 flex flex-wrap items-center gap-4" style={{ animationDelay: "0.5s" }}>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Presented by</span>
            <div className="flex h-14 items-center rounded-2xl bg-white px-4 shadow-xl">
              <StirlingLogo className="h-9 w-auto" />
            </div>
            <USCollegesLogo className="h-14 w-14 rounded-2xl shadow-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- SCHOOLS ---------------------------- */
export function Schools() {
  return (
    <section className="relative px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Our schools</p>
          <h2 className="font-display text-3xl font-bold text-white sm:text-5xl">
            Built by students of <span className="text-grad">Stirling Schools</span> &amp;{" "}
            <span className="text-grad">United Science Colleges</span>
          </h2>
        </div>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Tilt className="rounded-3xl">
            <div
              className="flex h-[300px] items-center justify-center rounded-3xl bg-white p-10 shadow-[0_30px_80px_-20px_rgba(34,211,238,0.35)]"
              style={{ transform: "translateZ(0)" }}
            >
              <StirlingLogo className="w-full max-w-[460px]" />
            </div>
          </Tilt>
          <Tilt className="rounded-3xl">
            <div className="flex h-[300px] items-center justify-center overflow-hidden rounded-3xl bg-[#1d3689] shadow-[0_30px_80px_-20px_rgba(99,102,241,0.55)]">
              <USCollegesLogo className="h-full w-auto" rounded={false} />
            </div>
          </Tilt>
        </div>
        <div className="mt-12 flex justify-center">
          <Tilt className="w-full max-w-3xl">
            <div className="glass rounded-3xl p-8 text-center">
              <div style={{ transform: "translateZ(50px)" }}>
                <VeloFlowLogo className="mx-auto h-auto w-full max-w-[420px]" />
                <p className="mt-4 text-slate-300">
                  The VeloFlow project brings both schools together to show how clean hydrogen can power a zero-carbon future.
                </p>
              </div>
            </div>
          </Tilt>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- PROCESS ---------------------------- */
const STEPS = [
  { n: "01", icon: "💧", t: "Water in", d: "Pure water with a little electrolyte (such as sodium sulfate) is poured into the cell. The electrolyte lets current flow." },
  { n: "02", icon: "⚡", t: "Electricity splits it", d: "A DC voltage above ≈ 1.23 V in theory (about 1.7–2 V in practice) pushes electrons through the electrodes and breaks water apart." },
  { n: "03", icon: "🫧", t: "H₂ and O₂ separate", d: "Hydrogen bubbles form at the negative cathode, oxygen at the positive anode – always in a 2 : 1 volume ratio." },
  { n: "04", icon: "🔋", t: "Use the hydrogen", d: "Burn it or feed a fuel cell: H₂ + ½ O₂ → H₂O. The water returns to nature and the cycle closes." },
];

export function Process() {
  return (
    <section id="process" className="relative px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">How VeloFlow works</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            From water to <span className="text-grad">clean energy</span> in four steps
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <Tilt key={s.n} className="h-full" max={10}>
              <div className="glass relative h-full overflow-hidden rounded-3xl p-6">
                <div className="absolute -right-3 -top-4 font-display text-8xl font-bold text-white/5">{s.n}</div>
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/30 to-violet-500/30 text-3xl" style={{ transform: "translateZ(40px)" }}>
                  {s.icon}
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-white" style={{ transform: "translateZ(25px)" }}>
                  {s.t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.d}</p>
              </div>
            </Tilt>
          ))}
        </div>

        {/* closed loop */}
        <div className="glass mt-8 flex flex-col items-center justify-between gap-6 rounded-3xl p-8 text-center md:flex-row">
          <LoopNode a="H₂O" b="Water" c="from tap, rain or sea (purified)" />
          <Arrow label="electrolysis" />
          <LoopNode a="H₂" b="Hydrogen" c="stored as clean fuel" glow />
          <Arrow label="combustion / fuel cell" />
          <LoopNode a="H₂O" b="Water again" c="the only emission" />
        </div>
      </div>
    </section>
  );
}

function LoopNode({ a, b, c, glow }: { a: string; b: string; c: string; glow?: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={`flex h-24 w-24 items-center justify-center rounded-full font-display text-3xl font-bold text-white ${
          glow ? "bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_0_50px_rgba(99,102,241,0.7)]" : "bg-gradient-to-br from-sky-500 to-blue-700 shadow-[0_0_30px_rgba(14,165,233,0.45)]"
        }`}
      >
        {a}
      </div>
      <div className="mt-3 font-display font-bold text-white">{b}</div>
      <div className="text-xs text-slate-400">{c}</div>
    </div>
  );
}
function Arrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center text-xs font-semibold uppercase tracking-wider text-cyan-300">
      <span>{label}</span>
      <span className="text-3xl leading-none md:hidden">↓</span>
      <span className="hidden text-3xl leading-none md:block">→</span>
    </div>
  );
}

/* --------------------------- ADVANTAGES --------------------------- */
const ADV = [
  { i: "🌍", t: "Zero carbon at the point of use", d: "Hydrogen burns or reacts in a fuel cell to form only water: no CO₂, no soot, no sulfur." },
  { i: "💧", t: "Made from water", d: "Water is abundant. In theory 9 kg of water gives 1 kg of hydrogen – plus useful oxygen." },
  { i: "⚡", t: "Huge energy per kilogram", d: "≈ 120 MJ/kg – about 2.6× LPG and almost 3× petrol, which is why rockets love it." },
  { i: "☀️", t: "Stores renewable energy", d: "Surplus solar and wind power can be turned into hydrogen and used later, day or night." },
  { i: "⛽", t: "Fast refuelling", d: "Fuel-cell cars refill in minutes and keep full range – no long charging stops." },
  { i: "🏠", t: "One fuel, many jobs", d: "Cooking, heating, transport, industry and spaceflight can all run on the same clean fuel." },
  { i: "🌬️", t: "Cleaner air", d: "No particulates or carbon monoxide from fuel cells and hydrogen stoves – healthier homes and cities." },
  { i: "🔐", t: "Energy independence", d: "Countries and communities can make their own fuel from local water and electricity." },
];

const BARS = [
  { n: "Hydrogen", v: 120, c: "from-cyan-300 to-violet-500" },
  { n: "Natural gas (methane)", v: 50, c: "from-slate-400 to-slate-500" },
  { n: "LPG (propane)", v: 46, c: "from-slate-400 to-slate-500" },
  { n: "Petrol", v: 44, c: "from-slate-400 to-slate-500" },
  { n: "Kerosene", v: 43, c: "from-slate-400 to-slate-500" },
];

export function Advantages() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="advantages" className="relative px-4 py-24 sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(34,211,238,0.12),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Advantages</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            Why <span className="text-grad">hydrogen</span> beats the fuels we use today
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ADV.map((a) => (
            <Tilt key={a.t} className="h-full" max={14}>
              <div className="glass h-full rounded-3xl p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-3xl shadow-[0_10px_30px_-8px_rgba(34,211,238,0.6)]" style={{ transform: "translateZ(45px)" }}>
                  {a.i}
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white" style={{ transform: "translateZ(28px)" }}>
                  {a.t}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{a.d}</p>
              </div>
            </Tilt>
          ))}
        </div>

        {/* energy comparison */}
        <div ref={ref} className="glass mt-10 rounded-3xl p-6 sm:p-10">
          <h3 className="font-display text-2xl font-bold text-white">Energy released per kilogram of fuel</h3>
          <p className="mt-1 text-sm text-slate-400">Lower heating value, MJ/kg (approximate)</p>
          <div className="mt-8 space-y-5">
            {BARS.map((b, i) => (
              <div key={b.n}>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <span className={i === 0 ? "font-bold text-white" : "text-slate-300"}>{b.n}</span>
                  <span className="font-mono font-bold text-white">{b.v} MJ/kg</span>
                </div>
                <div className="h-4 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${b.c} transition-[width] duration-1000 ease-out`}
                    style={{ width: seen ? `${(b.v / 120) * 100}%` : "0%", transitionDelay: `${i * 120}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Big v="0 g" l="CO₂ released when hydrogen is used" />
            <Big v="2.6×" l="more energy per kg than LPG" />
            <Big v="2 : 1" l="H₂ to O₂ volume from electrolysis" />
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Hydrogen is very light, so per litre it holds far less energy than LPG or petrol – it must be stored compressed or liquefied. That is
            the engineering challenge below.
          </p>
        </div>
      </div>
    </section>
  );
}
function Big({ v, l }: { v: string; l: string }) {
  return (
    <div className="rounded-2xl bg-slate-950/60 p-5 text-center">
      <div className="font-display text-4xl font-bold text-grad">{v}</div>
      <div className="mt-1 text-sm text-slate-300">{l}</div>
    </div>
  );
}

/* --------------------------- CHALLENGES --------------------------- */
const CH = [
  { t: "Needs clean electricity", d: "Hydrogen is only “green” when the power comes from solar, wind or hydro. Today's electrolysers turn roughly 60–80 % of the electricity into hydrogen energy." },
  { t: "Storage", d: "It is very light: store it at up to 700 bar in strong tanks, or as a liquid at −253 °C. Research on better tanks and materials is active." },
  { t: "Infrastructure", d: "Stations, pipelines and appliances must be built. Producing hydrogen close to where it is used reduces transport needs." },
  { t: "Safety", d: "Hydrogen ignites over a wide range (about 4–75 % in air) and its flame is almost invisible – so sensors, ventilation and good design are essential." },
];

export function Challenges() {
  return (
    <section id="challenges" className="relative px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-amber-300">Being honest</p>
          <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">
            What we still have to <span className="text-grad">solve</span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">Great engineering means looking at the limits too. These are the questions that decide how fast hydrogen grows.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {CH.map((c, i) => (
            <div key={c.t} className="glass flex gap-5 rounded-3xl p-6">
              <div className="font-display text-5xl font-bold text-white/15">0{i + 1}</div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{c.d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="relative mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-br from-cyan-500/20 via-indigo-500/20 to-violet-600/30 p-10 text-center ring-1 ring-white/15 sm:p-16">
          <VeloFlowLogo className="mx-auto h-auto w-full max-w-[460px]" />
          <h3 className="mt-6 font-display text-3xl font-bold text-white sm:text-4xl">Water in. Clean energy out.</h3>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            2 H₂O → 2 H₂ + O₂ — the simplest reaction in chemistry might power our homes, our roads and our rockets.
          </p>
          <a href="#lab" className="mt-8 inline-block rounded-full bg-white px-8 py-3.5 font-display font-bold text-slate-900 transition hover:scale-105">
            Back to the 3D lab ↑
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ FOOTER ---------------------------- */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-12 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex flex-col items-center gap-3 md:items-start">
          <VeloFlowLogo className="h-auto w-[260px]" tagline={false} />
          <p className="text-sm text-slate-400">INPO Project Submission · Zero-Carbon Clean Hydrogen Production</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex h-16 items-center rounded-2xl bg-white px-4">
            <StirlingLogo className="h-10 w-auto" />
          </div>
          <USCollegesLogo className="h-16 w-16 rounded-2xl" />
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-7xl text-center text-xs text-slate-500 md:text-left">
        © {new Date().getFullYear()} VeloFlow · Stirling Schools · United Science Colleges. Figures are approximate and for education.
      </p>
    </footer>
  );
}
