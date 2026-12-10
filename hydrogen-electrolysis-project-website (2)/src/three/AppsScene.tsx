import { useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { ContactShadows, Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Studio } from "./Studio";

export type AppMode = "home" | "car" | "rocket";

/* ---------- helpers ---------- */
function PopIn({ children }: { children: ReactNode }) {
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    ref.current.scale.setScalar(THREE.MathUtils.damp(ref.current.scale.x, 1, 6, Math.min(dt, 0.05)));
  });
  return (
    <group ref={ref} scale={0.01}>
      {children}
    </group>
  );
}

function Steam({
  count = 30,
  origin = [0, 0, 0],
  dir = [0, 1, 0],
  length = 1.5,
  spread = 0.3,
  speed = 0.35,
  size = 0.18,
  opacity = 0.2,
}: {
  count?: number;
  origin?: [number, number, number];
  dir?: [number, number, number];
  length?: number;
  spread?: number;
  speed?: number;
  size?: number;
  opacity?: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () => Array.from({ length: count }, () => ({ p: Math.random(), a: Math.random() * 6.28, r: Math.random(), s: 0.7 + Math.random() * 0.6 })),
    [count]
  );
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    for (let i = 0; i < count; i++) {
      const sd = seeds[i];
      const p = (t * speed * sd.s + sd.p) % 1;
      const fade = p < 0.1 ? p / 0.1 : p > 0.7 ? Math.max(0, (1 - p) / 0.3) : 1;
      dummy.position.set(
        origin[0] + dir[0] * p * length + Math.cos(sd.a) * sd.r * spread * p,
        origin[1] + dir[1] * p * length + Math.sin(t + sd.a) * 0.04,
        origin[2] + dir[2] * p * length + Math.sin(sd.a) * sd.r * spread * p
      );
      dummy.scale.setScalar(size * (0.4 + p * 1.6) * fade);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 14, 14]} />
      <meshStandardMaterial color="#ffffff" transparent opacity={opacity} roughness={1} depthWrite={false} />
    </instancedMesh>
  );
}

function Tag({ position, children, color = "cyan" }: { position: [number, number, number]; children: ReactNode; color?: "cyan" | "violet" | "amber" }) {
  const cls = {
    cyan: "border-cyan-300/50 text-cyan-200",
    violet: "border-violet-300/50 text-violet-200",
    amber: "border-amber-300/50 text-amber-200",
  }[color];
  return (
    <Html position={position} center style={{ pointerEvents: "none" }} zIndexRange={[5, 0]}>
      <div className={`whitespace-nowrap rounded-full border bg-slate-950/75 px-3 py-1 font-display text-xs font-semibold backdrop-blur ${cls}`}>{children}</div>
    </Html>
  );
}

/* ---------- HOME: hydrogen stove replacing LPG ---------- */
function Flames() {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const N = 18;
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const f = 0.85 + Math.sin(t * 14 + i * 1.7) * 0.15 + Math.sin(t * 23 + i) * 0.08;
      m.scale.set(1, f, 1);
    });
  });
  return (
    <group position={[0, 0.34, 0]}>
      {Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2;
        return (
          <mesh key={i} ref={(el) => { refs.current[i] = el; }} position={[Math.cos(a) * 0.55, 0.12, Math.sin(a) * 0.55]}>
            <coneGeometry args={[0.07, 0.32, 12]} />
            <meshBasicMaterial color="#7dd3fc" transparent opacity={0.9} toneMapped={false} />
          </mesh>
        );
      })}
      <pointLight color="#7dd3fc" intensity={8} distance={4} position={[0, 0.3, 0]} />
    </group>
  );
}

function HomeModel() {
  return (
    <group position={[0.4, -0.9, 0]}>
      {/* counter */}
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[6.4, 0.3, 3.4]} />
        <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.005, 0]}>
        <boxGeometry args={[6.4, 0.02, 3.4]} />
        <meshStandardMaterial color="#1f2937" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* burner */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.8, 0.85, 0.2, 48]} />
        <meshStandardMaterial color="#0b0f19" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.07, 16, 48]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.3} />
      </mesh>
      <Flames />
      {/* pot */}
      <group position={[0, 0.98, 0]}>
        <mesh>
          <cylinderGeometry args={[1.05, 0.95, 0.85, 56, 1, true]} />
          <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.18} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -0.42, 0]}>
          <cylinderGeometry args={[0.95, 0.95, 0.04, 56]} />
          <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.0, 48]} />
          <meshPhysicalMaterial color="#38bdf8" roughness={0.05} clearcoat={1} transparent opacity={0.85} />
        </mesh>
        <mesh position={[1.3, 0.2, 0]}>
          <boxGeometry args={[0.6, 0.1, 0.14]} />
          <meshStandardMaterial color="#111827" metalness={0.5} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.43, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.03, 12, 56]} />
          <meshStandardMaterial color="#e2e8f0" metalness={1} roughness={0.2} />
        </mesh>
      </group>
      <Steam origin={[0, 1.4, 0]} length={2.2} spread={0.9} size={0.28} count={34} opacity={0.2} />

      {/* hydrogen cylinder */}
      <group position={[-2.5, 1.0, 0.2]}>
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 1.1, 40]} />
          <meshPhysicalMaterial color="#06b6d4" metalness={0.7} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <sphereGeometry args={[0.5, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#06b6d4" metalness={0.7} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, -0.55, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[0.5, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#06b6d4" metalness={0.7} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.2, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.2} />
        </mesh>
        <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 0.4, 16]} />
          <meshStandardMaterial color="#ef4444" roughness={0.4} />
        </mesh>
        <Tag position={[0, 0.0, 0.55]}>
          <span className="text-sm font-bold">H₂</span>
        </Tag>
      </group>
      {/* pipe */}
      <mesh position={[-1.55, 0.18, 0.2]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 1.5, 16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[-0.82, 0.18, 0.2]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#e2e8f0" metalness={1} roughness={0.2} />
      </mesh>
      <Tag position={[0.2, 3.1, 0]} color="amber">
        Burns to H₂O – no CO₂
      </Tag>
    </group>
  );
}

/* ---------- CAR ---------- */
function Wheel({ position, speed }: { position: [number, number, number]; speed: number }) {
  const g = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    g.current.rotation.z -= dt * speed;
  });
  return (
    <group position={position}>
      <group ref={g}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 0.3, 40]} />
          <meshStandardMaterial color="#0b0f19" roughness={0.8} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.0]}>
          <cylinderGeometry args={[0.27, 0.27, 0.32, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.2} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={i} rotation={[0, 0, (i / 5) * Math.PI * 2]} position={[0, 0, 0.17]}>
            <boxGeometry args={[0.06, 0.5, 0.02]} />
            <meshStandardMaterial color="#334155" metalness={1} roughness={0.3} />
          </mesh>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh key={"b" + i} rotation={[0, 0, (i / 5) * Math.PI * 2]} position={[0, 0, -0.17]}>
            <boxGeometry args={[0.06, 0.5, 0.02]} />
            <meshStandardMaterial color="#334155" metalness={1} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CarModel() {
  const turntable = useRef<THREE.Group>(null!);
  useFrame((_, dt) => {
    turntable.current.rotation.y += dt * 0.25;
  });
  const { body, cabin } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-2, 0.3);
    s.lineTo(-2, 0.75);
    s.quadraticCurveTo(-1.95, 0.95, -1.6, 1.0);
    s.lineTo(-0.95, 1.05);
    s.quadraticCurveTo(-0.7, 1.5, -0.35, 1.6);
    s.lineTo(0.55, 1.6);
    s.quadraticCurveTo(0.95, 1.5, 1.3, 1.05);
    s.lineTo(1.85, 0.92);
    s.quadraticCurveTo(2.05, 0.85, 2.05, 0.6);
    s.lineTo(2.05, 0.3);
    s.closePath();
    const body = new THREE.ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 5, curveSegments: 24 });
    body.translate(0, 0, -0.55);
    const c = new THREE.Shape();
    c.moveTo(-0.85, 1.07);
    c.quadraticCurveTo(-0.62, 1.47, -0.32, 1.54);
    c.lineTo(0.52, 1.54);
    c.quadraticCurveTo(0.88, 1.45, 1.2, 1.07);
    c.closePath();
    const cabin = new THREE.ExtrudeGeometry(c, { depth: 1.34, bevelEnabled: false, curveSegments: 24 });
    cabin.translate(0, 0, -0.67);
    return { body, cabin };
  }, []);

  return (
    <group position={[0, -0.9, 0]}>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[3.3, 3.4, 0.14, 80]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.1, 3.2, 80]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <group ref={turntable} position={[0, 0.02, 0]} scale={0.9}>
        <mesh geometry={body}>
          <meshPhysicalMaterial color="#f8fafc" metalness={0.5} roughness={0.15} clearcoat={1} clearcoatRoughness={0.05} />
        </mesh>
        <mesh geometry={cabin}>
          <meshPhysicalMaterial color="#0b1b33" metalness={0.9} roughness={0.05} clearcoat={1} />
        </mesh>
        {/* cyan accent stripe */}
        <mesh position={[0, 0.62, 0.66]}>
          <boxGeometry args={[3.9, 0.05, 0.02]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.62, -0.66]}>
          <boxGeometry args={[3.9, 0.05, 0.02]} />
          <meshBasicMaterial color="#22d3ee" toneMapped={false} />
        </mesh>
        {/* lights */}
        {[-0.38, 0.38].map((z) => (
          <group key={z}>
            <mesh position={[2.16, 0.62, z]}>
              <sphereGeometry args={[0.1, 20, 20]} />
              <meshBasicMaterial color="#e0f2fe" toneMapped={false} />
            </mesh>
            <mesh position={[-2.12, 0.65, z]}>
              <boxGeometry args={[0.04, 0.1, 0.3]} />
              <meshBasicMaterial color="#ef4444" toneMapped={false} />
            </mesh>
          </group>
        ))}
        {/* wheels */}
        <Wheel position={[1.3, 0.4, 0.58]} speed={6} />
        <Wheel position={[1.3, 0.4, -0.58]} speed={6} />
        <Wheel position={[-1.25, 0.4, 0.58]} speed={6} />
        <Wheel position={[-1.25, 0.4, -0.58]} speed={6} />
        {/* exhaust: water only */}
        <Steam origin={[-2.2, 0.35, 0]} dir={[-1, 0.5, 0]} length={1.6} spread={0.5} size={0.12} count={22} opacity={0.35} speed={0.45} />
      </group>
      <Tag position={[0, 2.6, 0]} color="cyan">
        Fuel cell: H₂ + O₂ → electricity + H₂O
      </Tag>
    </group>
  );
}

/* ---------- ROCKET ---------- */
function RocketModel() {
  const rocket = useRef<THREE.Group>(null!);
  const outer = useRef<THREE.Mesh>(null!);
  const inner = useRef<THREE.Mesh>(null!);
  const fl = useRef<THREE.PointLight>(null!);

  const fin = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.5);
    s.lineTo(0.75, -0.45);
    s.lineTo(0.75, -0.95);
    s.lineTo(0, -0.95);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false });
    g.translate(0, 0, -0.035);
    return g;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    rocket.current.position.y = Math.sin(t * 1.6) * 0.1;
    rocket.current.rotation.z = -0.28 + Math.sin(t * 30) * 0.004;
    rocket.current.rotation.y = t * 0.35;
    const f = 1 + Math.sin(t * 38) * 0.08 + Math.sin(t * 17) * 0.06;
    outer.current.scale.set(1, f, 1);
    inner.current.scale.set(1, f * 0.95, 1);
    fl.current.intensity = 25 + Math.sin(t * 30) * 5;
  });

  return (
    <group position={[0.1, 0.1, 0]} scale={0.72}>
      <group ref={rocket}>
        {/* body */}
        <mesh>
          <cylinderGeometry args={[0.5, 0.5, 2.6, 56]} />
          <meshPhysicalMaterial color="#f8fafc" metalness={0.5} roughness={0.2} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.505, 0.505, 0.22, 56]} />
          <meshStandardMaterial color="#1d4ed8" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.7, 0]}>
          <cylinderGeometry args={[0.505, 0.505, 0.22, 56]} />
          <meshStandardMaterial color="#1d4ed8" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.3 + 0.55, 0]}>
          <coneGeometry args={[0.5, 1.1, 56]} />
          <meshPhysicalMaterial color="#ef4444" metalness={0.4} roughness={0.2} clearcoat={1} />
        </mesh>
        {/* window */}
        <mesh position={[0, 0.95, 0.46]}>
          <sphereGeometry args={[0.21, 32, 32]} />
          <meshPhysicalMaterial color="#0e2a4d" metalness={0.9} roughness={0.05} clearcoat={1} />
        </mesh>
        <mesh position={[0, 0.95, 0.44]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.22, 0.04, 16, 40]} />
          <meshStandardMaterial color="#cbd5e1" metalness={1} roughness={0.2} />
        </mesh>
        {/* fins */}
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[0, (i / 3) * Math.PI * 2, 0]}>
            <mesh geometry={fin} position={[0.42, -0.35, 0]}>
              <meshStandardMaterial color="#ef4444" metalness={0.4} roughness={0.35} />
            </mesh>
          </group>
        ))}
        {/* nozzle */}
        <mesh position={[0, -1.55, 0]}>
          <cylinderGeometry args={[0.22, 0.38, 0.5, 40, 1, true]} />
          <meshStandardMaterial color="#334155" metalness={1} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
        {/* flame (hydrogen burns pale-blue, hot) */}
        <group position={[0, -1.8, 0]}>
          <mesh ref={outer} position={[0, -0.9, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.34, 1.8, 32]} />
            <meshBasicMaterial color="#60a5fa" transparent opacity={0.65} toneMapped={false} depthWrite={false} />
          </mesh>
          <mesh ref={inner} position={[0, -0.6, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.2, 1.2, 32]} />
            <meshBasicMaterial color="#e0f2fe" toneMapped={false} />
          </mesh>
          <pointLight ref={fl} color="#7dd3fc" intensity={25} distance={7} position={[0, -0.6, 0]} />
        </group>
        <Steam origin={[0, -2.2, 0]} dir={[0, -1, 0]} length={2.6} spread={1.4} size={0.3} count={44} opacity={0.22} speed={0.6} />
      </group>
      <Tag position={[1.9, 1.6, 0]} color="violet">
        LH₂ + LOX → H₂O
      </Tag>
    </group>
  );
}

/* ---------- scene ---------- */
export function AppsScene({ mode }: { mode: AppMode }) {
  return (
    <>
      <Studio />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={0.9} maxPolarAngle={1.75} target={[0, 0.4, 0]} />
      {mode !== "rocket" && <ContactShadows position={[0, -1.78, 0]} opacity={0.5} scale={12} blur={2.6} far={4} />}
      <group key={mode}>
        <PopIn>
          {mode === "home" && <HomeModel />}
          {mode === "car" && <CarModel />}
          {mode === "rocket" && <RocketModel />}
        </PopIn>
      </group>
    </>
  );
}
