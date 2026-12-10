import { useCallback, useEffect, useRef, useState } from "react";
import { LazyCanvas } from "../components/LazyCanvas";
import { LabScene, V_DEC, V_MAX, type Readout, type Sim, type TestFx } from "../three/LabScene";

const EMPTY: Readout = { h2: 0, o2: 0, current: 0, active: false, full: false };

export function Lab() {
  const [voltage, setVoltage] = useState(4.5);
  const [on, setOn] = useState(false);
  const [readout, setReadout] = useState<Readout>(EMPTY);
  const [fx, setFx] = useState<TestFx>(null);
  const [msg, setMsg] = useState<{ title: string; body: string; ok: boolean } | null>(null);
  const msgTimer = useRef<number | undefined>(undefined);

  const sim = useRef<Sim>({ voltage: 4.5, on: false, h2: 0, current: 0, active: false, intensity: 0 });
  sim.current.voltage = voltage;
  sim.current.on = on;

  const toggle = useCallback(() => setOn((o) => !o), []);

  // when the H2 tube is full the current switches itself off
  useEffect(() => {
    if (readout.full && on) {
      setOn(false);
      flash({ title: "Tube full", body: "The H₂ limb is full – the current switched off automatically. Press Reset for a fresh start.", ok: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readout.full]);

  const flash = (m: { title: string; body: string; ok: boolean }) => {
    setMsg(m);
    window.clearTimeout(msgTimer.current);
    msgTimer.current = window.setTimeout(() => setMsg(null), 6500);
  };

  const reset = () => {
    sim.current.h2 = 0;
    setOn(false);
    setFx(null);
    setReadout(EMPTY);
    setMsg(null);
  };

  const runTest = (kind: "pop" | "splint") => {
    if (sim.current.h2 * 50 < 4) {
      flash({
        title: "Not enough gas yet",
        body: "Run the electrolysis for a few seconds so some gas collects in the tubes first.",
        ok: false,
      });
      return;
    }
    setFx({ kind, t0: performance.now() });
    window.setTimeout(() => {
      if (kind === "pop")
        flash({
          title: "Squeaky pop! 💥",
          body: "A burning splint at the H₂ tube gives a squeaky pop: hydrogen burns rapidly with oxygen from the air → 2 H₂ + O₂ → 2 H₂O.",
          ok: true,
        });
      else
        flash({
          title: "The splint re-ignites! 🔥",
          body: "A glowing splint bursts into flame in the O₂ tube: oxygen supports combustion.",
          ok: true,
        });
    }, 1000);
  };

  const status = !on
    ? "Power is off. Set a voltage and switch the current on."
    : voltage < V_DEC
      ? `Below the decomposition voltage (≈ ${V_DEC} V) – practically no gas forms.`
      : readout.full
        ? "Tube full."
        : "Electrolysis running – H₂ forms at the cathode, O₂ at the anode.";

  const ratio = readout.o2 > 0.05 ? (readout.h2 / readout.o2).toFixed(1) : "–";

  return (
    <section id="lab" className="relative px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Interactive 3D lab</p>
          <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Split water yourself in a <span className="text-grad">Hofmann voltameter</span>
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Turn the voltage up, press the power button on the supply (or the switch below) and watch hydrogen and oxygen
            collect in a perfect <strong className="text-white">2 : 1</strong> ratio. Drag to orbit, scroll to zoom.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          {/* 3D stage */}
          <div className="glass relative overflow-hidden rounded-3xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(34,211,238,0.18),transparent_60%)]" />
            <LazyCanvas className="h-[560px] w-full cursor-grab active:cursor-grabbing sm:h-[680px]" camera={{ position: [0, 3.6, 13], fov: 38 }}>
              <LabScene sim={sim} readout={readout} voltage={voltage} fx={fx} onReadout={setReadout} onToggle={toggle} />
            </LazyCanvas>

            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1.5 text-xs text-slate-300 backdrop-blur">
              <span className={`h-2 w-2 rounded-full ${readout.active ? "animate-pulse bg-emerald-400" : "bg-slate-500"}`} />
              {status}
            </div>

            {msg && (
              <div
                className={`absolute inset-x-4 bottom-4 rounded-2xl border p-4 backdrop-blur-md fade-up ${
                  msg.ok ? "border-emerald-300/40 bg-emerald-950/70" : "border-amber-300/40 bg-amber-950/70"
                }`}
              >
                <div className="font-display font-semibold text-white">{msg.title}</div>
                <div className="mt-1 text-sm text-slate-200">{msg.body}</div>
              </div>
            )}
          </div>

          {/* panels */}
          <div className="flex flex-col gap-5">
            <div className="glass rounded-3xl p-5">
              <h3 className="font-display text-lg font-semibold text-white">Power supply</h3>
              <div className="mt-4 flex items-center justify-between text-sm text-slate-300">
                <span>Voltage</span>
                <span className="font-mono text-lg font-bold text-cyan-300">{voltage.toFixed(1)} V</span>
              </div>
              <input
                type="range"
                min={0}
                max={V_MAX}
                step={0.1}
                value={voltage}
                onChange={(e) => setVoltage(parseFloat(e.target.value))}
                className="range-cyan mt-3 w-full"
                aria-label="Voltage"
              />
              <div className="relative mt-1 h-5 text-[11px] text-slate-400">
                <span className="absolute left-0">0</span>
                <span className="absolute -translate-x-1/2 text-amber-300" style={{ left: `${(V_DEC / V_MAX) * 100}%` }}>
                  ▲ {V_DEC} V
                </span>
                <span className="absolute right-0">{V_MAX}</span>
              </div>

              <button
                onClick={toggle}
                className={`mt-4 flex w-full items-center justify-center gap-3 rounded-2xl px-4 py-3.5 font-display text-base font-bold transition ${
                  on
                    ? "bg-emerald-500 text-emerald-950 shadow-[0_0_30px_rgba(16,185,129,0.55)]"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <span className={`h-3 w-3 rounded-full ${on ? "bg-emerald-950" : "bg-rose-400"}`} />
                {on ? "Current ON – tap to switch off" : "Switch current ON"}
              </button>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <button onClick={() => runTest("pop")} className="rounded-xl border border-cyan-300/30 bg-cyan-400/10 px-3 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-400/20">
                  🔥 Pop test (H₂)
                </button>
                <button onClick={() => runTest("splint")} className="rounded-xl border border-rose-300/30 bg-rose-400/10 px-3 py-2.5 text-sm font-semibold text-rose-100 transition hover:bg-rose-400/20">
                  ✨ Splint test (O₂)
                </button>
              </div>
              <button onClick={reset} className="mt-3 w-full rounded-xl border border-white/15 px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/10">
                ↺ Reset
              </button>
            </div>

            <div className="glass rounded-3xl p-5">
              <h3 className="font-display text-lg font-semibold text-white">Live data</h3>
              <dl className="mt-3 grid grid-cols-2 gap-3">
                <Stat label="Voltage" value={`${voltage.toFixed(1)} V`} />
                <Stat label="Current" value={`${readout.current.toFixed(3)} A`} />
                <Stat label="H₂ volume" value={`${readout.h2.toFixed(1)} mL`} color="text-cyan-300" />
                <Stat label="O₂ volume" value={`${readout.o2.toFixed(1)} mL`} color="text-rose-300" />
              </dl>
              <div className="mt-4 rounded-2xl bg-slate-950/60 p-4 text-center">
                <div className="text-xs uppercase tracking-widest text-slate-400">H₂ : O₂ volume ratio</div>
                <div className="font-display text-4xl font-bold text-white">
                  {ratio} <span className="text-slate-500">:</span> 1
                </div>
              </div>
              <div className="mt-4 space-y-2">
                <Bar label="H₂" pct={(readout.h2 / 50) * 100} color="from-cyan-400 to-sky-500" />
                <Bar label="O₂" pct={(readout.o2 / 50) * 100} color="from-rose-400 to-orange-400" />
              </div>
            </div>

            <div className="glass rounded-3xl p-5 text-sm">
              <h3 className="font-display text-lg font-semibold text-white">Reactions</h3>
              <div className="mt-3 space-y-2.5 font-mono text-[13px] leading-relaxed">
                <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-100">
                  <b className="font-sans text-xs uppercase tracking-wider text-cyan-300">Cathode (−) · reduction</b>
                  <br />4 H₂O + 4 e⁻ → 2 H₂ + 4 OH⁻
                </div>
                <div className="rounded-xl bg-rose-400/10 p-3 text-rose-100">
                  <b className="font-sans text-xs uppercase tracking-wider text-rose-300">Anode (+) · oxidation</b>
                  <br />6 H₂O → O₂ + 4 H₃O⁺ + 4 e⁻
                </div>
                <div className="rounded-xl bg-white/10 p-3 text-white">
                  <b className="font-sans text-xs uppercase tracking-wider text-slate-300">Overall</b>
                  <br />2 H₂O → 2 H₂ + O₂
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, color = "text-white" }: { label: string; value: string; color?: string }) {
  return (
    <div className="rounded-2xl bg-slate-950/50 p-3">
      <dt className="text-[11px] uppercase tracking-wider text-slate-400">{label}</dt>
      <dd className={`mt-0.5 font-mono text-lg font-bold ${color}`}>{value}</dd>
    </div>
  );
}

function Bar({ label, pct, color }: { label: string; pct: number; color: string }) {
  return (
    <div className="flex items-center gap-3 text-xs text-slate-300">
      <span className="w-6 font-semibold">{label}</span>
      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-800">
        <div className={`h-full rounded-full bg-gradient-to-r ${color} transition-[width] duration-200`} style={{ width: `${Math.min(100, pct)}%` }} />
      </div>
    </div>
  );
}
