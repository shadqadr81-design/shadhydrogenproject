import { useMemo } from "react";
import * as THREE from "three";

type V3 = [number, number, number];

export function Bond({ a, b, r = 0.04, color = "#e2e8f0" }: { a: V3; b: V3; r?: number; color?: string }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const len = dir.length();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const pos = va.clone().add(vb).multiplyScalar(0.5);
    return { pos, quat, len };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 14]} />
      <meshStandardMaterial color={color} metalness={0.4} roughness={0.35} />
    </mesh>
  );
}

function Atom({ position, r, color, emissive = "#000000" }: { position: V3; r: number; color: string; emissive?: string }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[r, 32, 32]} />
      <meshPhysicalMaterial color={color} emissive={emissive} emissiveIntensity={0.35} roughness={0.2} metalness={0.1} clearcoat={1} clearcoatRoughness={0.1} />
    </mesh>
  );
}

const H2_A: V3 = [-0.17, 0, 0];
const H2_B: V3 = [0.17, 0, 0];
const O2_A: V3 = [-0.22, 0, 0];
const O2_B: V3 = [0.22, 0, 0];
const O2_A1: V3 = [-0.22, 0, 0.06];
const O2_B1: V3 = [0.22, 0, 0.06];
const O2_A2: V3 = [-0.22, 0, -0.06];
const O2_B2: V3 = [0.22, 0, -0.06];
const W_O: V3 = [0, 0, 0];
const W_H1: V3 = [0.33, 0.26, 0];
const W_H2: V3 = [-0.33, 0.26, 0];

export function Molecule({ kind, scale = 1 }: { kind: "H2" | "O2" | "H2O"; scale?: number }) {
  return (
    <group scale={scale}>
      {kind === "H2" && (
        <>
          <Bond a={H2_A} b={H2_B} r={0.05} />
          <Atom position={H2_A} r={0.16} color="#67e8f9" emissive="#06b6d4" />
          <Atom position={H2_B} r={0.16} color="#67e8f9" emissive="#06b6d4" />
        </>
      )}
      {kind === "O2" && (
        <>
          <Bond a={O2_A1} b={O2_B1} r={0.03} />
          <Bond a={O2_A2} b={O2_B2} r={0.03} />
          <Atom position={O2_A} r={0.24} color="#f87171" emissive="#dc2626" />
          <Atom position={O2_B} r={0.24} color="#f87171" emissive="#dc2626" />
        </>
      )}
      {kind === "H2O" && (
        <>
          <Bond a={W_O} b={W_H1} />
          <Bond a={W_O} b={W_H2} />
          <Atom position={W_O} r={0.25} color="#f87171" emissive="#dc2626" />
          <Atom position={W_H1} r={0.14} color="#f8fafc" />
          <Atom position={W_H2} r={0.14} color="#f8fafc" />
        </>
      )}
    </group>
  );
}
