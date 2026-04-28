import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

interface Node3D {
  project: Project;
  x: number;
  y: number;
  z: number;
  id: string;
  connections: string[];
}

export default function ProjectHologram({ projects }: Props) {
  const { reduced } = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  // Generate 3D node positions with strategic connections
  const nodes: Node3D[] = useMemo(() => {
    const nodeCount = projects.length;
    const radius = 180;
    const heightRange = 120;
    
    return projects.map((project, i) => {
      const angle = (i / nodeCount) * Math.PI * 2;
      const heightOffset = Math.sin(i * 0.7) * heightRange;
      
      return {
        project,
        x: Math.cos(angle) * radius,
        y: heightOffset,
        z: Math.sin(angle) * radius,
        id: `node-${i}`,
        connections: i > 0 ? [`node-${i - 1}`] : []
      };
    });
  }, [projects]);

  // Auto-rotation animation
  useEffect(() => {
    if (reduced) return;
    
    const animate = () => {
      setRotation(prev => ({
        x: prev.x,
        y: prev.y + 0.3
      }));
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [reduced]);

  // Mouse interaction
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || hoverIndex !== null) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [hoverIndex]);

  // Auto-cycle through projects
  useEffect(() => {
    if (reduced || hoverIndex !== null) return;
    
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % projects.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [reduced, hoverIndex, projects.length]);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = projects[focusedIndex];

  // 3D projection calculations
  const project3D = (node: Node3D) => {
    const rotY = (rotation.y * Math.PI) / 180;
    const rotX = (mousePos.y * 15 * Math.PI) / 180;
    const rotZ = (mousePos.x * 15 * Math.PI) / 180;
    
    // Apply rotations
    let x = node.x;
    let y = node.y;
    let z = node.z;
    
    // Y rotation
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const tempX = x * cosY - z * sinY;
    const tempZ = x * sinY + z * cosY;
    x = tempX;
    z = tempZ;
    
    // X rotation
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const tempY = y * cosX - z * sinX;
    z = y * sinX + z * cosX;
    y = tempY;
    
    // Z rotation
    const cosZ = Math.cos(rotZ);
    const sinZ = Math.sin(rotZ);
    const tempX2 = x * cosZ - y * sinZ;
    y = x * sinZ + y * cosZ;
    x = tempX2;
    
    // Perspective projection
    const perspective = 400;
    const scale = perspective / (perspective + z);
    
    return {
      x: x * scale,
      y: y * scale,
      scale,
      opacity: Math.max(0.3, Math.min(1, (z + 200) / 400))
    };
  };

  // Calculate connection lines
  const getConnectionPath = (fromNode: Node3D, toNode: Node3D) => {
    const from = project3D(fromNode);
    const to = project3D(toNode);
    
    return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
  };

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03A — NEXUS</p>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.94] max-w-3xl">
            Neural architecture.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            A quantum-inspired 3D visualization network. Interact with the matrix to explore project connections.
          </p>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end">
          <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground space-y-1 md:text-right">
            <div className="flex md:justify-end gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent)/0.8)]" />
              <span>Matrix active</span>
            </div>
            <div>QUANTUM LINK</div>
            <div>{projects.length} NODES</div>
          </div>
        </div>
      </div>

      {/* 3D Holographic Display */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* 3D Visualization */}
          <div className="col-span-12 lg:col-span-8">
            <div
              ref={containerRef}
              className="relative aspect-[4/3] w-full mx-auto max-w-[800px] bg-gradient-to-br from-background/80 via-background/40 to-background/80 rounded-2xl border hairline overflow-hidden backdrop-blur-md"
              style={{
                background: `
                  radial-gradient(circle at 30% 40%, hsl(var(--accent) / 0.08), transparent 50%),
                  radial-gradient(circle at 70% 60%, hsl(var(--foreground) / 0.05), transparent 50%),
                  linear-gradient(135deg, hsl(var(--background) / 0.9), hsl(var(--background) / 0.6))
                `
              }}
            >
              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-20">
                <svg className="w-full h-full">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(var(--accent) / 0.3)" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* 3D Scene */}
              <svg className="absolute inset-0 w-full h-full" viewBox="-300 -200 600 400">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--accent))" />
                    <stop offset="100%" stopColor="hsl(var(--foreground))" />
                  </linearGradient>
                </defs>

                {/* Connection lines */}
                <g className="connections" opacity="0.3">
                  {nodes.map((node, i) => 
                    node.connections.map(connId => {
                      const targetNode = nodes.find(n => n.id === connId);
                      if (!targetNode) return null;
                      
                      return (
                        <path
                          key={`${node.id}-${connId}`}
                          d={getConnectionPath(node, targetNode)}
                          stroke="hsl(var(--accent))"
                          strokeWidth="1"
                          fill="none"
                          strokeDasharray="5,5"
                          className={reduced ? "" : "animate-pulse"}
                        />
                      );
                    })
                  )}
                </g>

                {/* 3D Nodes */}
                {nodes.map((node, i) => {
                  const projected = project3D(node);
                  const isActive = i === focusedIndex;
                  const nodeSize = 8 + (isActive ? 12 : 0) * projected.scale;
                  
                  return (
                    <g key={node.id} transform={`translate(${projected.x}, ${projected.y})`}>
                      {/* Outer glow for active node */}
                      {isActive && !reduced && (
                        <>
                          <circle
                            r={nodeSize + 8}
                            fill="none"
                            stroke="hsl(var(--accent))"
                            strokeWidth="2"
                            opacity="0.6"
                            className="animate-pulse"
                          />
                          <circle
                            r={nodeSize + 15}
                            fill="none"
                            stroke="hsl(var(--accent))"
                            strokeWidth="1"
                            opacity="0.3"
                            className="animate-pulse"
                            style={{ animationDelay: '0.5s' }}
                          />
                        </>
                      )}
                      
                      {/* Main node */}
                      <circle
                        r={nodeSize}
                        fill={isActive ? "hsl(var(--accent))" : "url(#nodeGradient)"}
                        opacity={projected.opacity}
                        filter={isActive ? "url(#glow)" : undefined}
                        className="cursor-pointer transition-all duration-300"
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                        onClick={() => setActiveIndex(i)}
                      />
                      
                      {/* Node label */}
                      {isActive && (
                        <text
                          y={nodeSize + 20}
                          textAnchor="middle"
                          fill="hsl(var(--foreground))"
                          fontSize="10"
                          fontFamily="'JetBrains Mono', monospace"
                          className="pointer-events-none"
                        >
                          {node.project.title.slice(0, 20)}...
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Floating particles */}
              {!reduced && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 bg-accent rounded-full opacity-40"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animation: `float ${10 + Math.random() * 20}s linear infinite`,
                        animationDelay: `${Math.random() * 10}s`
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Project Details Panel */}
          <div className="col-span-12 lg:col-span-4">
            <div className="hud-panel h-full flex flex-col">
              <div className="hud-panel-header">
                <span className="label-mono text-accent">/ Active node</span>
                <span className="label-mono text-muted-foreground">
                  NODE-{String(focusedIndex + 1).padStart(2, "0")}
                </span>
              </div>
              
              <div className="flex-1 p-6 space-y-6">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    <span>{focused.year}</span>
                    <span className="opacity-40">/</span>
                    <span>{focused.client}</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl leading-[0.96] mb-4">
                    {focused.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {focused.summary}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {focused.metrics.slice(0, 4).map((m) => (
                    <div
                      key={m.label}
                      className="border hairline p-3 bg-background/40 backdrop-blur-sm"
                    >
                      <div className="font-display text-xl leading-none">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[9px] font-mono-ui uppercase tracking-[0.18em] text-muted-foreground leading-tight">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="label-mono mb-3">/ Tech stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {focused.stack.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-[10px] font-mono-ui border hairline bg-accent/10 text-accent"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/work/${focused.slug}`}
                  className="block w-full text-center px-4 py-3 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors"
                >
                  Enter project →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom status bar */}
        <div className="hidden md:grid grid-cols-4 gap-6 mt-6 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.8)]" />
            <span className="text-muted-foreground">Status</span>
            <span className="ml-auto text-foreground">ACTIVE</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Nodes</span>
            <span className="ml-auto text-foreground">{projects.length}</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Rotation</span>
            <span className="ml-auto text-foreground">{Math.round(rotation.y)}°</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Mode</span>
            <span className="ml-auto text-accent">QUANTUM</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(0) translateX(20px);
          }
          75% {
            transform: translateY(20px) translateX(10px);
          }
          100% {
            transform: translateY(0) translateX(0);
          }
        }
      `}</style>
    </section>
  );
}
