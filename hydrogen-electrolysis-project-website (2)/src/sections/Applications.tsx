import { useState } from "react";
import { LazyCanvas } from "../components/LazyCanvas";
import { AppsScene, type AppMode } from "../three/AppsScene";

const TABS: {
  id: AppMode;
  icon: string;
  label: string;
  title: string;
  lead: string;
  points: string[];
  stats: { k: string; v: string }[];
}[] = [
  {
    id: "home",
    icon: "🔥",
    label: "Home & cooking",
    title: "Hydrogen instead of LPG",
    lead: "LPG (propane/butane) gives us clean-looking heat, but it burns to CO₂. Hydrogen burns to nothing but water vapour.",
    points: [
      "H₂ + ½ O₂ → H₂O: no CO₂, no carbon monoxide, no soot in the kitchen.",
      "About 120 MJ of energy per kilogram – roughly 2.6× more than LPG (≈ 46 MJ/kg).",
      "Stoves, boilers and heaters can be built or adapted to burn hydrogen; it can also be blended into gas networks.",
      "Made at home or locally from water and renewable electricity – no imported fuel.",
    ],
    stats: [
      { k: "CO₂ when burned", v: "0 g" },
      { k: "Energy per kg", v: "120 MJ" },
      { k: "Exhaust", v: "H₂O" },
    ],
  },
  {
    id: "car",
    icon: "🚗",
    label: "Cars",
    title: "Hydrogen for car fuel",
    lead: "In a fuel-cell electric car, hydrogen and oxygen react to make electricity for the motor – the only tailpipe emission is water.",
    points: [
      "Refuel in about 5 minutes and drive several hundred kilometres (production fuel-cell cars reach roughly 500–650 km).",
      "Fuel cells convert 40–60 % of the fuel's energy into motion, versus ~20–30 % for a petrol engine.",
      "No tailpipe CO₂, NOₓ or particulates – cleaner air in our cities.",
      "Quiet, smooth electric drive with a light tank instead of a very heavy battery pack.",
    ],
    stats: [
      { k: "Refuel time", v: "≈ 5 min" },
      { k: "Tailpipe CO₂", v: "0 g/km" },
      { k: "Fuel-cell efficiency", v: "40–60 %" },
    ],
  },
  {
    id: "rocket",
    icon: "🚀",
    label: "Rockets",
    title: "Hydrogen for rocket fuel",
    lead: "Liquid hydrogen with liquid oxygen is one of the most efficient chemical rocket propellants ever flown – and electrolysis makes both of them.",
    points: [
      "Specific impulse of about 450 s – higher than kerosene/oxygen engines (≈ 300–350 s).",
      "Powered the Space Shuttle main engines, Saturn V upper stages, Ariane 5 and NASA's SLS core stage.",
      "Electrolysis of water gives you the fuel (H₂) and the oxidiser (O₂) in one step – ideal for future bases using water ice on the Moon or Mars.",
      "The exhaust is water vapour, not soot or CO₂.",
    ],
    stats: [
      { k: "Specific impulse", v: "≈ 450 s" },
      { k: "Propellants from", v: "water" },
      { k: "Exhaust", v: "H₂O" },
    ],
  },
];

export function Applications() {
  const [mode, setMode] = useState<AppMode>("home");
  const tab = TABS.find((t) => t.id === mode)!;

  return (
    <section id="applications" className="relative px-4 py-24 sm:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(139,92,246,0.15),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-violet-300">Where the hydrogen goes</p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            One molecule, <span className="text-grad">three revolutions</span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            The hydrogen VeloFlow produces can replace LPG in our homes, petrol in our cars and even kerosene in rockets.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setMode(t.id)}
              className={`flex items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-semibold transition ${
                mode === t.id
                  ? "bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 shadow-[0_0_30px_rgba(99,102,241,0.5)]"
                  : "glass text-slate-200 hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="glass relative overflow-hidden rounded-3xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(56,189,248,0.2),transparent_65%)]" />
            <LazyCanvas className="h-[440px] w-full cursor-grab active:cursor-grabbing sm:h-[560px]" camera={{ position: [0, 1.6, 8.2], fov: 40 }}>
              <AppsScene mode={mode} />
            </LazyCanvas>
            <div className="pointer-events-none absolute bottom-3 left-4 text-xs text-slate-400">Drag to rotate</div>
          </div>

          <div key={tab.id} className="glass fade-up flex flex-col rounded-3xl p-7">
            <div className="text-4xl">{tab.icon}</div>
            <h3 className="mt-3 font-display text-3xl font-bold text-white">{tab.title}</h3>
            <p className="mt-3 text-slate-300">{tab.lead}</p>
            <ul className="mt-5 space-y-3">
              {tab.points.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-slate-200">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto grid grid-cols-3 gap-3 pt-6">
              {tab.stats.map((s) => (
                <div key={s.k} className="rounded-2xl bg-slate-950/60 p-3 text-center">
                  <div className="font-display text-xl font-bold text-grad">{s.v}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">{s.k}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
