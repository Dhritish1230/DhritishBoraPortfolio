import { useRef, ReactNode, MouseEvent } from "react";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees */
  max?: number;
  /** Lift in pixels on Z */
  lift?: number;
};

/**
 * Mouse-tracking 3D tilt wrapper.
 * - Disabled when reduced motion is on
 * - Smoothly resets on mouse leave
 */
export default function Tilt3D({
  children,
  className = "",
  max = 8,
  lift = 30,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduced } = useReducedMotion();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    const ry = px * max;
    const rx = -py * max;
    ref.current.style.transform = `perspective(1200px) translateZ(${lift}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform =
      "perspective(1200px) translateZ(0) rotateX(0) rotateY(0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}
