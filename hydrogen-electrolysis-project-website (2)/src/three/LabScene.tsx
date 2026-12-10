import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Studio } from "./Studio";

/* ---------------- constants & shared types ---------------- */
export const V_DEC = 1.7; // practical decomposition voltage (V)
export const V_MAX = 6;
const TUBE_X = 1.35;
const TOP = 3.85; // water level when tubes are full
const TRAVEL = 2.6; // how far the water level falls when tube is 100% gas
const TUBE_ML = 50;

export type Sim = {
  voltage: number;
  on: boolean;
  h2: number; // 0..1 fraction of the H2 tube filled with gas
  current: number;
  active: boolean;
  intensity: number;
};
export type Readout = { h2: number; o2: number; current: number; active: boolean; full: boolean };
export type TestFx = { kind: "pop" | "splint"; t0: number } | null;

const levelOf = (g: number) => TOP - g * TRAVEL;

/* ---------------- simulation ---------------- */
function Simulation({ sim, onReadout }: { sim: MutableRefObject<Sim>; onReadout: (r: Readout) => void }) {
  const acc = useRef(0);
  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const s = sim.current;
    s.current = !s.on ? 0 : s.voltage < V_DEC ? s.voltage * 0.004 : 0.02 + (s.voltage - V_DEC) * 0.16;
    s.active = s.on && s.voltage >= V_DEC && s.h2 < 1;
    if (s.active) s.h2 = Math.min(1, s.h2 + dt * s.current * 0.1);
    s.intensity = s.active ? THREE.MathUtils.clamp(s.current / 0.7, 0.15, 1) : 0;
    acc.current += dt;
    if (acc.current > 0.1) {
      acc.current = 0;
      onReadout({
        h2: s.h2 * TUBE_ML,
        o2: (s.h2 / 2) * TUBE_ML,
        current: s.current,
        active: s.active,
        full: s.h2 >= 1,
      });
    }
  });
  return null;
}

/* ---------------- materials ---------------- */
function GlassMat({ opacity = 0.14 }: { opacity?: number }) {
  return (
    <meshPhysicalMaterial
      color="#e8fbff"
      transparent
      opacity={opacity}
      roughness={0}
      metalness={0}
      clearcoat={1}
      clearcoatRoughness={0}
      envMapIntensity={2.4}
      side={THREE.DoubleSide}
      depthWrite={false}
    />
  );
}
function WaterMat() {
  return <meshPhysicalMaterial color="#5ab8f5" transparent opacity={0.55} roughness={0.05} metalness={0} clearcoat={1} envMapIntensity={1.6} depthWrite={false} />;
}

/* ---------------- water + gas column ---------------- */
function Column({ x, gas, sim, tint }: { x: number; gas: "h2" | "o2"; sim: MutableRefObject<Sim>; tint: string }) {
  const water = useRef<THREE.Mesh>(null!);
  const gasMesh = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    const g = gas === "h2" ? sim.current.h2 : sim.current.h2 / 2;
    const level = levelOf(g);
    const y0 = -0.1;
    water.current.scale.y = level - y0;
    water.current.position.y = y0 + (level - y0) / 2;
    const gh = 3.97 - level;
    gasMesh.current.visible = gh > 0.16;
    gasMesh.current.scale.y = Math.max(gh, 0.001);
    gasMesh.current.position.y = level + gh / 2;
  });
  return (
    <group position={[x, 0, 0]}>
      <mesh ref={water}>
        <cylinderGeometry args={[0.3, 0.3, 1, 40]} />
        <WaterMat />
      </mesh>
      <mesh ref={gasMesh}>
        <cylinderGeometry args={[0.3, 0.3, 1, 40]} />
        <meshBasicMaterial color={tint} transparent opacity={0.16} depthWrite={false} />
      </mesh>
      {/* glass tube */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 4, 48, 1, true]} />
        <GlassMat />
      </mesh>
      <mesh position={[0, 4, 0]}>
        <sphereGeometry args={[0.34, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <GlassMat />
      </mesh>
      {/* stopcock */}
      <mesh position={[0, 4.28, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.3, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 4.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.42, 20]} />
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0.26, 4.42, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#ef4444" roughness={0.3} />
      </mesh>
      <mesh position={[-0.26, 4.42, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial color="#ef4444" roughness={0.3} />
      </mesh>
    </group>
  );
}

function Electrode({ x, color, sim }: { x: number; color: string; sim: MutableRefObject<Sim> }) {
  const mat = useRef<THREE.MeshStandardMaterial>(null!);
  useFrame(() => {
    mat.current.emissiveIntensity = THREE.MathUtils.lerp(mat.current.emissiveIntensity, sim.current.active ? 1.2 : 0, 0.1);
  });
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 1.0, 16]} />
        <meshStandardMaterial ref={mat} color="#dfe5ec" metalness={1} roughness={0.18} emissive={color} emissiveIntensity={0} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <boxGeometry args={[0.2, 0.55, 0.012]} />
        <meshStandardMaterial color="#e5e7eb" metalness={1} roughness={0.2} emissive={color} emissiveIntensity={0.0} />
      </mesh>
    </group>
  );
}

/* ---------------- bubbles ---------------- */
function Bubbles({ x, count, gas, sim }: { x: number; count: number; gas: "h2" | "o2"; sim: MutableRefObject<Sim> }) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        p: Math.random(),
        s: 0.6 + Math.random() * 0.9,
        a: Math.random() * Math.PI * 2,
        r: 0.06 + Math.random() * 0.16,
        size: 0.022 + Math.random() * 0.032,
      })),
    [count]
  );
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const s = sim.current;
    const g = gas === "h2" ? s.h2 : s.h2 / 2;
    const level = levelOf(g);
    for (let i = 0; i < count; i++) {
      const sd = seeds[i];
      const show = s.active && i < Math.ceil(count * s.intensity);
      if (!show) {
        dummy.scale.setScalar(0);
        dummy.position.set(x, 0, 0);
      } else {
        const prog = (t * 0.32 * sd.s * (0.55 + s.intensity) + sd.p) % 1;
        const y0 = 0.35;
        const y = y0 + prog * Math.max(0.05, level - y0);
        const wob = 0.4 + prog * 0.6;
        dummy.position.set(x + Math.cos(sd.a + t * 2.2) * sd.r * wob, y, Math.sin(sd.a + t * 2.2) * sd.r * wob);
        dummy.scale.setScalar(sd.size * (0.7 + prog * 0.7));
      }
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshPhysicalMaterial color="#f0fbff" transparent opacity={0.8} roughness={0} clearcoat={1} envMapIntensity={2} />
    </instancedMesh>
  );
}

/* ---------------- wires + electrons ---------------- */
function Wire({ curve, color }: { curve: THREE.CatmullRomCurve3; color: string }) {
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 80, 0.035, 10, false), [curve]);
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
    </mesh>
  );
}

function Electrons({ curve, reverse, sim, color }: { curve: THREE.CatmullRomCurve3; reverse: boolean; sim: MutableRefObject<Sim>; color: string }) {
  const N = 14;
  const ref = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const phase = useRef(0);
  useFrame((_, dt) => {
    const s = sim.current;
    phase.current = (phase.current + Math.min(dt, 0.05) * (0.12 + s.intensity * 0.5)) % 1;
    for (let i = 0; i < N; i++) {
      let u = (i / N + phase.current) % 1;
      if (reverse) u = 1 - u;
      if (!s.active) {
        dummy.scale.setScalar(0);
      } else {
        dummy.position.copy(curve.getPointAt(u));
        dummy.scale.setScalar(0.06);
      }
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false}>
      <sphereGeometry args={[1, 12, 12]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  );
}

/* ---------------- power supply ---------------- */
function useCanvasTex(w: number, h: number) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [w, h]);
}

function PanelLabels() {
  const tex = useCanvasTex(1024, 256);
  useEffect(() => {
    const c = tex.image as HTMLCanvasElement;
    const g = c.getContext("2d")!;
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "#cbd5e1";
    g.font = "600 26px Inter, Arial, sans-serif";
    g.textAlign = "center";
    g.fillText("VOLTAGE", 190, 238);
    g.fillText("POWER", 929, 238);
    g.fillStyle = "#22d3ee";
    g.font = "700 28px 'Space Grotesk', Inter, Arial, sans-serif";
    g.fillText("VELOFLOW · DC SUPPLY 0–6 V", 640, 40);
    g.strokeStyle = "rgba(255,255,255,.18)";
    g.lineWidth = 2;
    // tick marks around knob
    for (let i = 0; i <= 12; i++) {
      const a = THREE.MathUtils.degToRad(135 - (i / 12) * 270);
      const cx = 190,
        cy = 105,
        r1 = 94,
        r2 = i % 2 === 0 ? 110 : 103;
      g.beginPath();
      g.moveTo(cx - Math.sin(a) * r1, cy - Math.cos(a) * r1);
      g.lineTo(cx - Math.sin(a) * r2, cy - Math.cos(a) * r2);
      g.stroke();
    }
    tex.needsUpdate = true;
  }, [tex]);
  return (
    <mesh position={[0, 0.4, 0.552]}>
      <planeGeometry args={[2.7, 0.675]} />
      <meshBasicMaterial map={tex} transparent toneMapped={false} />
    </mesh>
  );
}

function Display({ voltage, current }: { voltage: number; current: number }) {
  const tex = useCanvasTex(512, 160);
  useEffect(() => {
    const c = tex.image as HTMLCanvasElement;
    const g = c.getContext("2d")!;
    g.fillStyle = "#03140c";
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = "#4ade80";
    g.shadowColor = "#22c55e";
    g.shadowBlur = 14;
    g.font = "700 62px 'Courier New', monospace";
    g.textAlign = "right";
    g.fillText(`${voltage.toFixed(2)} V`, 480, 66);
    g.fillText(`${current.toFixed(3)} A`, 480, 138);
    tex.needsUpdate = true;
  }, [tex, voltage, current]);
  return (
    <mesh position={[0.4, 0.46, 0.565]}>
      <planeGeometry args={[1.12, 0.35]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

function PowerSupply({ sim, voltage, current, onToggle }: { sim: MutableRefObject<Sim>; voltage: number; current: number; onToggle: () => void }) {
  const knob = useRef<THREE.Group>(null!);
  const led = useRef<THREE.MeshStandardMaterial>(null!);
  useFrame(() => {
    const target = THREE.MathUtils.degToRad(135 - (sim.current.voltage / V_MAX) * 270);
    knob.current.rotation.z = THREE.MathUtils.lerp(knob.current.rotation.z, target, 0.18);
    led.current.emissiveIntensity = THREE.MathUtils.lerp(led.current.emissiveIntensity, sim.current.on ? 2.4 : 0.15, 0.2);
    led.current.color.set(sim.current.on ? "#22c55e" : "#7f1d1d");
    led.current.emissive.set(sim.current.on ? "#22c55e" : "#ef4444");
  });
  return (
    <group position={[0, -0.5, 2.4]}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[2.9, 0.8, 1.1]} />
        <meshStandardMaterial color="#1f2937" metalness={0.6} roughness={0.35} />
      </mesh>
      {/* front face plate */}
      <mesh position={[0, 0.4, 0.551]}>
        <planeGeometry args={[2.8, 0.7]} />
        <meshStandardMaterial color="#0f172a" metalness={0.4} roughness={0.5} />
      </mesh>
      <PanelLabels />
      <Display voltage={voltage} current={current} />
      {/* knob */}
      <group ref={knob} position={[-0.85, 0.46, 0.6]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.22, 0.14, 40]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.11, 0.08]}>
          <boxGeometry args={[0.04, 0.17, 0.03]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.6} toneMapped={false} />
        </mesh>
      </group>
      {/* power button */}
      <group
        position={[1.1, 0.46, 0.6]}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "auto")}
      >
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.16, 0.17, 0.1, 32]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.03, 32]} />
          <meshStandardMaterial ref={led} color="#7f1d1d" emissive="#ef4444" emissiveIntensity={0.15} toneMapped={false} />
        </mesh>
      </group>
      {/* terminals */}
      <mesh position={[-0.6, 0.83, -0.35]}>
        <cylinderGeometry args={[0.09, 0.09, 0.1, 20]} />
        <meshStandardMaterial color="#111827" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.6, 0.83, -0.35]}>
        <cylinderGeometry args={[0.09, 0.09, 0.1, 20]} />
        <meshStandardMaterial color="#dc2626" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ---------------- gas tests (pop / glowing splint) ---------------- */
function TestEffect({ fx }: { fx: TestFx }) {
  const g = useRef<THREE.Group>(null!);
  const burst = useRef<THREE.Mesh>(null!);
  const flame = useRef<THREE.Mesh>(null!);
  const ember = useRef<THREE.MeshStandardMaterial>(null!);
  const light = useRef<THREE.PointLight>(null!);

  useFrame(() => {
    if (!fx) {
      g.current.visible = false;
      return;
    }
    const e = (performance.now() - fx.t0) / 1000;
    if (e > 2.8) {
      g.current.visible = false;
      return;
    }
    g.current.visible = true;
    const x = fx.kind === "pop" ? -TUBE_X : TUBE_X;
    const k = THREE.MathUtils.smoothstep(e, 0, 1);
    g.current.position.set(x + 0.9 * (1 - k), 4.75 + 1.1 * (1 - k), 0.2);
    const m = burst.current.material as THREE.MeshBasicMaterial;
    const after = Math.max(0, e - 1);
    if (fx.kind === "pop") {
      flame.current.visible = e < 1.05;
      flame.current.scale.setScalar(1 + Math.sin(e * 40) * 0.12);
      burst.current.visible = after > 0 && after < 0.7;
      burst.current.scale.setScalar(0.25 + after * 5);
      m.opacity = Math.max(0, 0.9 - after * 1.4);
      light.current.intensity = after > 0 ? 90 * Math.max(0, 1 - after * 3) : 4;
    } else {
      burst.current.visible = false;
      flame.current.visible = after > 0.05 && after < 1.6;
      flame.current.scale.setScalar(0.6 + Math.min(after, 0.4) * 2 + Math.sin(e * 35) * 0.1);
      ember.current.emissiveIntensity = after > 0 ? 3.5 : 1.0 + k;
      light.current.intensity = after > 0 ? 14 : 2;
    }
  });

  return (
    <group ref={g} visible={false}>
      <group rotation={[0, 0, -0.55]}>
        <mesh position={[0, 0.7, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
          <meshStandardMaterial color="#d6b98c" roughness={0.8} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial ref={ember} color="#f97316" emissive="#fb923c" emissiveIntensity={1} toneMapped={false} />
        </mesh>
        <mesh ref={flame} position={[0, 0.14, 0]}>
          <coneGeometry args={[0.1, 0.34, 16]} />
          <meshBasicMaterial color="#fde047" toneMapped={false} />
        </mesh>
      </group>
      <mesh ref={burst} visible={false}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshBasicMaterial color="#e0f2fe" transparent opacity={0.9} toneMapped={false} depthWrite={false} />
      </mesh>
      <pointLight ref={light} color="#fde68a" intensity={0} distance={9} />
    </group>
  );
}

/* ---------------- camera fit ---------------- */
function FitCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    const d = Math.max(13, 7.4 / (2 * Math.tan(THREE.MathUtils.degToRad(19)) * aspect));
    camera.position.set(0, 3.6, d);
  }, [camera, size]);
  return null;
}

/* ---------------- scene ---------------- */
export function LabScene({
  sim,
  readout,
  voltage,
  fx,
  onReadout,
  onToggle,
}: {
  sim: MutableRefObject<Sim>;
  readout: Readout;
  voltage: number;
  fx: TestFx;
  onReadout: (r: Readout) => void;
  onToggle: () => void;
}) {
  const curves = useMemo(() => {
    const cathode = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-TUBE_X, -0.28, 0.74),
      new THREE.Vector3(-1.62, -0.36, 1.4),
      new THREE.Vector3(-1.1, 0.12, 2.0),
      new THREE.Vector3(-0.6, 0.45, 2.05),
    ]);
    const anode = new THREE.CatmullRomCurve3([
      new THREE.Vector3(TUBE_X, -0.28, 0.74),
      new THREE.Vector3(1.62, -0.36, 1.4),
      new THREE.Vector3(1.1, 0.12, 2.0),
      new THREE.Vector3(0.6, 0.45, 2.05),
    ]);
    return { cathode, anode };
  }, []);

  const centerWater = useRef<THREE.Mesh>(null!);
  useFrame(() => {
    const lvl = 4.1 + sim.current.h2 * 1.5 * 0.35;
    centerWater.current.scale.y = lvl + 0.1;
    centerWater.current.position.y = -0.1 + (lvl + 0.1) / 2;
  });

  return (
    <>
      <Studio />
      <FitCamera />
      <Simulation sim={sim} onReadout={onReadout} />
      <OrbitControls
        makeDefault
        enablePan={false}
        target={[0, 2.3, 0.8]}
        minDistance={7}
        maxDistance={22}
        minPolarAngle={0.5}
        maxPolarAngle={1.65}
        enableDamping
      />

      {/* bench */}
      <mesh position={[0, -0.65, 0.5]}>
        <boxGeometry args={[18, 0.3, 9]} />
        <meshStandardMaterial color="#0b1424" metalness={0.7} roughness={0.28} envMapIntensity={1.4} />
      </mesh>
      <mesh position={[0, -0.5, 5]}>
        <boxGeometry args={[18, 0.02, 0.05]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <ContactShadows position={[0, -0.49, 0.8]} opacity={0.65} scale={14} blur={2.4} far={5} />

      {/* stand */}
      <mesh position={[0, -0.28, 0]}>
        <boxGeometry args={[4.7, 0.4, 1.3]} />
        <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, 2.7, -0.82]}>
        <cylinderGeometry args={[0.05, 0.05, 6.4, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 3.2, -0.55]}>
        <boxGeometry args={[0.1, 0.1, 0.55]} />
        <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 3.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.34, 0.05, 12, 40]} />
        <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.2} />
      </mesh>

      {/* terminal posts on the front of the stand */}
      {[-TUBE_X, TUBE_X].map((x) => (
        <mesh key={x} position={[x, -0.28, 0.68]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.1, 20]} />
          <meshStandardMaterial color={x < 0 ? "#111827" : "#dc2626"} metalness={0.7} roughness={0.3} />
        </mesh>
      ))}

      {/* manifold */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.2, 0.2, 2.7, 40, 1, true]} />
        <GlassMat />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.16, 0.16, 2.7, 32]} />
        <WaterMat />
      </mesh>

      {/* centre reservoir */}
      <mesh ref={centerWater}>
        <cylinderGeometry args={[0.26, 0.26, 1, 40]} />
        <WaterMat />
      </mesh>
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 5.2, 48, 1, true]} />
        <GlassMat />
      </mesh>
      <mesh position={[0, 5.425, 0]}>
        <cylinderGeometry args={[0.78, 0.3, 0.45, 48, 1, true]} />
        <GlassMat opacity={0.18} />
      </mesh>

      {/* side tubes */}
      <Column x={-TUBE_X} gas="h2" sim={sim} tint="#67e8f9" />
      <Column x={TUBE_X} gas="o2" sim={sim} tint="#fca5a5" />

      <Electrode x={-TUBE_X} color="#22d3ee" sim={sim} />
      <Electrode x={TUBE_X} color="#fb923c" sim={sim} />

      <Bubbles x={-TUBE_X} count={80} gas="h2" sim={sim} />
      <Bubbles x={TUBE_X} count={40} gas="o2" sim={sim} />

      {/* wires & electrons */}
      <Wire curve={curves.cathode} color="#0b0f19" />
      <Wire curve={curves.anode} color="#ef4444" />
      {/* electrons: supply → cathode ; anode → supply */}
      <Electrons curve={curves.cathode} reverse sim={sim} color="#7dd3fc" />
      <Electrons curve={curves.anode} reverse={false} sim={sim} color="#7dd3fc" />

      <PowerSupply sim={sim} voltage={voltage} current={readout.current} onToggle={onToggle} />
      <TestEffect fx={fx} />

      {/* labels */}
      <Html position={[-TUBE_X, 4.95, 0]} center style={{ pointerEvents: "none" }} zIndexRange={[5, 0]}>
        <div className="whitespace-nowrap rounded-xl border border-cyan-300/40 bg-slate-900/80 px-3 py-1.5 text-center backdrop-blur">
          <div className="font-display text-sm font-bold text-cyan-300">H₂ · Cathode (−)</div>
          <div className="font-mono text-xs text-slate-200">{readout.h2.toFixed(1)} mL</div>
        </div>
      </Html>
      <Html position={[TUBE_X, 4.95, 0]} center style={{ pointerEvents: "none" }} zIndexRange={[5, 0]}>
        <div className="whitespace-nowrap rounded-xl border border-rose-300/40 bg-slate-900/80 px-3 py-1.5 text-center backdrop-blur">
          <div className="font-display text-sm font-bold text-rose-300">O₂ · Anode (+)</div>
          <div className="font-mono text-xs text-slate-200">{readout.o2.toFixed(1)} mL</div>
        </div>
      </Html>
    </>
  );
}
