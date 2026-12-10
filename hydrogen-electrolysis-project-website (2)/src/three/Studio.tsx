import { Environment, Lightformer } from "@react-three/drei";

/** Offline studio lighting + procedural reflections (no network HDRs). */
export function Studio({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.45 * intensity} />
      <directionalLight position={[5, 8, 6]} intensity={2.2 * intensity} />
      <pointLight position={[-6, 3, 4]} intensity={40 * intensity} color="#22d3ee" />
      <pointLight position={[6, 2, -3]} intensity={30 * intensity} color="#8b5cf6" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={4} position={[0, 5, -5]} scale={[12, 4, 1]} />
        <Lightformer
          form="rect"
          intensity={3}
          position={[-6, 1, 2]}
          rotation-y={Math.PI / 2}
          scale={[8, 5, 1]}
          color="#a5f3fc"
        />
        <Lightformer
          form="rect"
          intensity={3}
          position={[6, 1, 2]}
          rotation-y={-Math.PI / 2}
          scale={[8, 5, 1]}
          color="#c4b5fd"
        />
        <Lightformer form="ring" intensity={2} position={[0, 0, 7]} scale={6} />
        <Lightformer form="rect" intensity={1.5} position={[0, -4, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} color="#38bdf8" />
      </Environment>
    </>
  );
}
