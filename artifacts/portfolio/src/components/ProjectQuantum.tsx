import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { Project } from "@/data/portfolio";
import { useReducedMotion } from "./MotionProvider";

type Props = {
  projects: Project[];
};

interface QuantumState {
  project: Project;
  amplitude: number;
  phase: number;
  frequency: number;
  entanglement: string[];
}

export default function ProjectQuantum({ projects }: Props) {
  const { reduced } = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [time, setTime] = useState(0);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);

  // Initialize quantum states
  const quantumStates: QuantumState[] = useMemo(() => {
    return projects.map((project, i) => ({
      project,
      amplitude: Math.random() * 0.5 + 0.5,
      phase: (i / projects.length) * Math.PI * 2,
      frequency: 0.5 + Math.random() * 2,
      entanglement: i > 0 ? [`state-${i - 1}`] : []
    }));
  }, [projects]);

  // Quantum simulation animation
  useEffect(() => {
    if (reduced) return;
    
    const animate = () => {
      setTime(prev => prev + 0.016);
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [reduced]);

  // Canvas rendering for quantum field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      
      // Clear canvas
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, width, height);
      
      // Draw quantum field
      for (let x = 0; x < width; x += 20) {
        for (let y = 0; y < height; y += 20) {
          const distance = Math.sqrt(Math.pow(x - width/2, 2) + Math.pow(y - height/2, 2));
          const wave = Math.sin(distance * 0.02 - time * 2) * Math.cos(time);
          const intensity = Math.abs(wave) * 0.3;
          
          ctx.fillStyle = `hsla(${180 + wave * 60}, 70%, ${50 + intensity * 30}%, ${intensity})`;
          ctx.fillRect(x, y, 2, 2);
        }
      }
      
      // Draw entanglement lines
      ctx.strokeStyle = 'hsla(280, 70%, 60%, 0.3)';
      ctx.lineWidth = 1;
      
      quantumStates.forEach((state, i) => {
        const x = (Math.cos(state.phase + time * state.frequency) * 150 + width/2);
        const y = (Math.sin(state.phase + time * state.frequency) * 100 + height/2);
        
        state.entanglement.forEach(targetId => {
          const targetIndex = parseInt(targetId.split('-')[1]);
          if (targetIndex >= 0 && targetIndex < quantumStates.length) {
            const target = quantumStates[targetIndex];
            const tx = (Math.cos(target.phase + time * target.frequency) * 150 + width/2);
            const ty = (Math.sin(target.phase + time * target.frequency) * 100 + height/2);
            
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(tx, ty);
            ctx.stroke();
          }
        });
      });
      
      if (!reduced) {
        requestAnimationFrame(render);
      }
    };
    
    render();
  }, [time, quantumStates, reduced]);

  // Auto-cycle through projects
  useEffect(() => {
    if (reduced || hoverIndex !== null) return;
    
    const interval = setInterval(() => {
      setActiveIndex(prev => (prev + 1) % projects.length);
    }, 3500);
    
    return () => clearInterval(interval);
  }, [reduced, hoverIndex, projects.length]);

  const focusedIndex = hoverIndex ?? activeIndex;
  const focused = projects[focusedIndex];

  // Calculate quantum positions
  const getQuantumPosition = (state: QuantumState, index: number) => {
    const angle = state.phase + time * state.frequency;
    const radius = 120 + Math.sin(time * 0.5 + index) * 30;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const z = Math.sin(time * state.frequency * 2) * 50;
    return { x, y, z, scale: 1 + z / 200 };
  };

  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32 border-t hairline overflow-hidden">
      {/* Section header */}
      <div className="grid grid-cols-12 gap-6 mb-12 md:mb-16 relative z-10">
        <p className="label-mono col-span-12 md:col-span-2">/ 03A — QUANTUM</p>
        <div className="col-span-12 md:col-span-8 space-y-4">
          <h2 className="font-display text-5xl md:text-7xl leading-[0.94] max-w-3xl">
            Quantum entanglement.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Projects exist in superposition until observed. Navigate the quantum field to collapse wave functions.
          </p>
        </div>
        <div className="col-span-12 md:col-span-2 flex md:justify-end">
          <div className="text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground space-y-1 md:text-right">
            <div className="flex md:justify-end gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_hsl(var(--accent)/0.8)] animate-pulse" />
              <span>Quantum active</span>
            </div>
            <div>WAVE FUNCTION</div>
            <div>{Math.round(time * 60)}° PHASE</div>
          </div>
        </div>
      </div>

      {/* Quantum Visualization */}
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* Quantum Field Display */}
          <div className="col-span-12 lg:col-span-8">
            <div className="relative aspect-[4/3] w-full mx-auto max-w-[800px] bg-gradient-to-br from-background via-background/50 to-background rounded-2xl border hairline overflow-hidden backdrop-blur-md">
              {/* Quantum Field Canvas */}
              <canvas
                ref={canvasRef}
                width={800}
                height={600}
                className="absolute inset-0 w-full h-full"
              />
              
              {/* Quantum States Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full">
                  {quantumStates.map((state, i) => {
                    const pos = getQuantumPosition(state, i);
                    const isActive = i === focusedIndex;
                    const probability = state.amplitude * state.amplitude;
                    
                    return (
                      <div
                        key={state.project.slug}
                        className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer"
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(${pos.x}px, ${pos.y}px) scale(${pos.scale})`,
                          opacity: 0.7 + probability * 0.3
                        }}
                        onMouseEnter={() => setHoverIndex(i)}
                        onMouseLeave={() => setHoverIndex(null)}
                        onClick={() => setActiveIndex(i)}
                      >
                        {/* Quantum probability cloud */}
                        <div
                          className={`absolute -inset-4 rounded-full blur-xl transition-all duration-500 ${
                            isActive 
                              ? 'bg-accent/30 animate-pulse' 
                              : 'bg-foreground/10'
                          }`}
                          style={{
                            transform: `scale(${1 + Math.sin(time * state.frequency * 3) * 0.2})`
                          }}
                        />
                        
                        {/* Core particle */}
                        <div
                          className={`relative w-4 h-4 rounded-full transition-all duration-300 ${
                            isActive 
                              ? 'bg-accent shadow-[0_0_20px_hsl(var(--accent)/0.8)]' 
                              : 'bg-foreground/80'
                          }`}
                        >
                          {/* Orbital rings */}
                          {!reduced && (
                            <>
                              <div 
                                className="absolute inset-0 border border-accent/30 rounded-full animate-spin"
                                style={{ animationDuration: `${3 / state.frequency}s` }}
                              />
                              <div 
                                className="absolute inset-2 border border-foreground/20 rounded-full animate-spin"
                                style={{ animationDuration: `${5 / state.frequency}s`, animationDirection: 'reverse' }}
                              />
                            </>
                          )}
                        </div>
                        
                        {/* State label */}
                        {isActive && (
                          <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono-ui uppercase tracking-[0.18em] text-accent whitespace-nowrap">
                            ψ{state.project.title.slice(0, 15)}...
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quantum field overlay effects */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-background/30" />
                <div 
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: `radial-gradient(circle at ${50 + Math.sin(time) * 20}% ${50 + Math.cos(time) * 20}%, transparent, hsl(var(--background)) 70%)`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Quantum State Analyzer */}
          <div className="col-span-12 lg:col-span-4">
            <div className="hud-panel h-full flex flex-col">
              <div className="hud-panel-header">
                <span className="label-mono text-accent">/ State analyzer</span>
                <span className="label-mono text-muted-foreground">
                  |ψ⟩{String(focusedIndex + 1).padStart(2, "0")}
                </span>
              </div>
              
              <div className="flex-1 p-6 space-y-6">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground mb-3">
                    <span>{focused.year}</span>
                    <span className="opacity-40">/</span>
                    <span>{focused.client}</span>
                    <span className="opacity-40">/</span>
                    <span className="text-accent">SUPERPOSITION</span>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl leading-[0.96] mb-4">
                    {focused.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {focused.summary}
                  </p>
                </div>

                {/* Quantum Properties */}
                <div>
                  <h4 className="label-mono mb-3">/ Quantum properties</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-mono-ui">
                      <span>Amplitude</span>
                      <span className="text-accent">
                        {(quantumStates[focusedIndex]?.amplitude || 0).toFixed(3)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono-ui">
                      <span>Phase</span>
                      <span className="text-accent">
                        {((quantumStates[focusedIndex]?.phase || 0) * 180 / Math.PI % 360).toFixed(1)}°
                      </span>
                    </div>
                    <div className="flex justify-between text-[10px] font-mono-ui">
                      <span>Probability</span>
                      <span className="text-accent">
                        {((quantumStates[focusedIndex]?.amplitude || 0) ** 2 * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Metrics Display */}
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

                {/* Wave Function Collapse Button */}
                <Link
                  to={`/work/${focused.slug}`}
                  className="block w-full text-center px-4 py-3 border hairline text-[11px] font-mono-ui uppercase tracking-[0.22em] hover:bg-accent hover:text-accent-foreground hover:border-accent transition-all duration-300 relative overflow-hidden group"
                >
                  <span className="relative z-10">Collapse wave function →</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Quantum Status Bar */}
        <div className="hidden md:grid grid-cols-4 gap-6 mt-6 text-[10px] font-mono-ui uppercase tracking-[0.22em] text-muted-foreground">
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent)/0.8)] animate-pulse" />
            <span className="text-muted-foreground">Coherence</span>
            <span className="ml-auto text-foreground">{(95 + Math.sin(time) * 5).toFixed(1)}%</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">States</span>
            <span className="ml-auto text-foreground">{quantumStates.length}</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Entanglement</span>
            <span className="ml-auto text-accent">ACTIVE</span>
          </div>
          <div className="flex items-center gap-3 border hairline px-3 py-2 bg-background/30 backdrop-blur-sm">
            <span className="text-muted-foreground">Observer</span>
            <span className="ml-auto text-foreground">DB-001</span>
          </div>
        </div>
      </div>
    </section>
  );
}
