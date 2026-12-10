import { useEffect, useRef, useState } from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";

/** R3F canvas that stops rendering while it is off-screen. */
export function LazyCanvas({
  className = "",
  children,
  ...props
}: CanvasProps & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.75]} {...props}>
        {children}
      </Canvas>
    </div>
  );
}
