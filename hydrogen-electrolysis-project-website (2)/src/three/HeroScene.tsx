import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Edges, Float, Html, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Studio } from "./Studio";
import { Molecule } from "./Molecules";

function Bolt() {
  const { outer, inner } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0.2, 1.6);
    s.lineTo(0.7, 1.6);
    s.lineTo(0.25, 0.35);
    s.lineTo(0.65, 0.35);
    s.lineTo(-0.4, -1.6);
    s.lineTo(-0.1, -0.15);
    s.lineTo(-0.55, -0.15);
    s.closePath();
    const opts = { depth: 0.28, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3 };
    const g = new THREE.ExtrudeGeometry(s, opts);
    g.center();
    const g2 = new THREE.ExtrudeGeometry(s, opts);
    g2.center();
    return { outer: g2, inner: g };
  }, []);
  return (
    <group position={[0, 0, 0.9]} scale={0.95}>
      <mesh geometry={outer} scale={[1.14, 1.07, 0.75]}>
        <meshStandardMaterial color="#7a4dff" emissive="#6d3dff" emissiveIntensity={0.7} metalness={0.3} roughness={0.35} />
      </mesh>
      <mesh geometry={inner}>
        <meshStandardMaterial color="#f4f52a" emissive="#eef51a" emissiveIntensity={0.9} metalness={0.2} roughness={0.3} toneMapped={false} />
      </mesh>
      <pointLight color="#f4f52a" intensity={10} distance={6} />
    </group>
  );
}

function WaterCore() {
  const ring1 = useRef<THREE.Mesh>(null!);
  const ring2 = useRef<THREE.Mesh>(null!);
  const core = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => {
    ring1.current.rotation.z += dt * 0.4;
    ring2.current.rotation.z -= dt * 0.28;
    core.current.rotation.y += dt * 0.5;
    core.current.rotation.x += dt * 0.2;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.7}>
      <mesh>
        <sphereGeometry args={[1.3, 96, 96]} />
        <MeshDistortMaterial
          color="#8be0ff"
          distort={0.2}
          speed={1.8}
          roughness={0.02}
          metalness={0.05}
          transparent
          opacity={0.55}
          envMapIntensity={2.2}
        />
      </mesh>
      <mesh ref={core} scale={0.62}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color="#0ea5e9" emissive="#22d3ee" emissiveIntensity={1.4} wireframe toneMapped={false} />
      </mesh>
      <mesh ref={ring1} rotation={[Math.PI / 2.4, 0.3, 0]}>
        <torusGeometry args={[1.75, 0.012, 12, 160]} />
        <meshBasicMaterial color="#22d3ee" toneMapped={false} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 1.9, -0.5, 0]}>
        <torusGeometry args={[2.05, 0.012, 12, 160]} />
        <meshBasicMaterial color="#a78bfa" toneMapped={false} />
      </mesh>
      <Bolt />
    </Float>
  );
}

type OrbitItem = { kind: "H2" | "O2" | "H2O"; r: number; speed: number; tilt: number; phase: number };
const ORBITERS: OrbitItem[] = [
  { kind: "H2", r: 2.35, speed: 0.5, tilt: 0.3, phase: 0 },
  { kind: "O2", r: 2.75, speed: -0.4, tilt: -0.5, phase: 2 },
  { kind: "H2O", r: 2.05, speed: 0.65, tilt: 0.9, phase: 4 },
  { kind: "H2", r: 3.1, speed: 0.3, tilt: -0.2, phase: 1 },
  { kind: "H2", r: 2.55, speed: -0.55, tilt: 0.7, phase: 3.3 },
  { kind: "O2", r: 3.3, speed: 0.35, tilt: 0.2, phase: 5 },
  { kind: "H2O", r: 3.5, speed: -0.3, tilt: -0.8, phase: 0.6 },
];

function Orbiter({ item }: { item: OrbitItem }) {
  const orbit = useRef<THREE.Group>(null!);
  const spin = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    orbit.current.rotation.y = t * item.speed + item.phase;
    spin.current.rotation.x = t * 0.9 + item.phase;
    spin.current.rotation.z = t * 0.6;
  });
  return (
    <group rotation={[item.tilt, 0, item.tilt * 0.4]}>
      <group ref={orbit}>
        <group position={[item.r, 0, 0]}>
          <group ref={spin}>
            <Molecule kind={item.kind} scale={1.25} />
          </group>
        </group>
      </group>
    </group>
  );
}

const HEXES: { p: [number, number, number]; label?: string; c: string }[] = [
  { p: [-3.9, -1.3, -0.6], label: "H₂", c: "#3b82f6" },
  { p: [-3.15, -2.15, 0.1], c: "#22d3ee" },
  { p: [-4.4, -2.3, -1.1], c: "#3b82f6" },
  { p: [3.9, 1.2, -0.6], label: "O₂", c: "#22d3ee" },
  { p: [3.2, 2.1, 0.2], c: "#3b82f6" },
  { p: [4.5, 2.4, -1.0], c: "#22d3ee" },
  { p: [3.6, -1.9, -0.8], c: "#8b5cf6" },
  { p: [-3.4, 1.9, -0.8], c: "#8b5cf6" },
];

function Hexes() {
  return (
    <>
      {HEXES.map((h, i) => (
        <Float key={i} speed={1 + (i % 3) * 0.4} rotationIntensity={0.4} floatIntensity={0.9}>
          <group position={h.p} rotation={[0.2 * (i % 2 ? 1 : -1), 0.3, 0]}>
            <mesh rotation={[Math.PI / 2, 0, Math.PI / 6]}>
              <cylinderGeometry args={[0.6, 0.6, 0.1, 6]} />
              <meshPhysicalMaterial color={h.c} transparent opacity={0.28} roughness={0.15} metalness={0.2} clearcoat={1} />
              <Edges color={h.c === "#8b5cf6" ? "#c4b5fd" : "#67e8f9"} />
            </mesh>
            {h.label && (
              <Html center position={[0, 0, 0.12]} style={{ pointerEvents: "none" }}>
                <span className="font-display text-lg font-bold text-cyan-100 drop-shadow-[0_0_8px_rgba(34,211,238,.9)]">
                  {h.label}
                </span>
              </Html>
            )}
          </group>
        </Float>
      ))}
    </>
  );
}

function Rig({ children }: { children: ReactNode }) {
  const g = useRef<THREE.Group>(null!);
  const ptr = useRef({ x: 0, y: 0 });
  const { size, viewport } = useThree();

  useEffect(() => {
    const f = (e: PointerEvent) => {
      ptr.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      ptr.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", f);
    return () => window.removeEventListener("pointermove", f);
  }, []);

  useFrame((_, dt) => {
    const wide = size.width >= 1024;
    const s = wide ? Math.min(1.35, viewport.height / 5.6) : Math.min(0.78, viewport.width / 8);
    const tx = wide ? viewport.width * 0.22 : 0;
    const ty = wide ? 0 : -viewport.height * 0.12;
    const m = THREE.MathUtils;
    g.current.position.x = m.damp(g.current.position.x, tx, 4, dt);
    g.current.position.y = m.damp(g.current.position.y, ty, 4, dt);
    g.current.scale.setScalar(m.damp(g.current.scale.x, s, 4, dt));
    g.current.rotation.y = m.damp(g.current.rotation.y, ptr.current.x * 0.45, 3, dt);
    g.current.rotation.x = m.damp(g.current.rotation.x, -ptr.current.y * 0.22, 3, dt);
  });

  return (
    <group ref={g} scale={0.01}>
      {children}
    </group>
  );
}

export function HeroScene() {
  return (
    <>
      <Studio />
      <Rig>
        <WaterCore />
        {ORBITERS.map((o, i) => (
          <Orbiter key={i} item={o} />
        ))}
        <Hexes />
      </Rig>
      <Sparkles count={90} scale={[14, 8, 5]} size={3.5} speed={0.35} color="#67e8f9" opacity={0.8} />
    </>
  );
}
