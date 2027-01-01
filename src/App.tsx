import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  EyeOff,
  FileText,
  Grid3X3,
  Maximize2,
  Minimize2,
  PlayCircle,
  Timer,
} from "lucide-react";
import { SLIDES } from "./data/presentationData";
import { AmbientParticles } from "./components/AmbientParticles";
import { SlideBodyContent } from "./components/SlideContent";
import { JumpModal, LiveSimModal, NotesDrawer, TimerPill } from "./components/Overlays";

export function App() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [scale, setScale] = useState(1);
  const [notesOpen, setNotesOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const [simOpen, setSimOpen] = useState(false);
  const [dockHidden, setDockHidden] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timerOpen, setTimerOpen] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const total = SLIDES.length;
  const slide = SLIDES[slideIdx];

  const goPrev = useCallback(() => setSlideIdx((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(() => setSlideIdx((i) => Math.min(total - 1, i + 1)), [total]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  // Scale 1280x720 virtual stage cleanly to fit viewport
  useEffect(() => {
    const computeScale = () => {
      const availW = window.innerWidth - (notesOpen ? 376 : 36);
      const availH = window.innerHeight - (dockHidden ? 24 : 92);
      const next = Math.min(availW / 1280, availH / 720, 1.35);
      setScale(Math.max(0.35, next));
    };
    computeScale();
    window.addEventListener("resize", computeScale);
    return () => window.removeEventListener("resize", computeScale);
  }, [notesOpen, dockHidden]);

  // Timer tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setTimerSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  // Keyboard shortcuts matching reference deck
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === "g") {
        setJumpOpen((v) => !v);
      } else if (e.key.toLowerCase() === "n") {
        setNotesOpen((v) => !v);
      } else if (e.key.toLowerCase() === "t") {
        setTimerOpen((v) => !v);
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      } else if (e.key.toLowerCase() === "h") {
        setDockHidden((v) => !v);
      } else if (e.key === "Escape") {
        setJumpOpen(false);
        setSimOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, toggleFullscreen]);

  const progressPct = ((slideIdx + 1) / total) * 100;

  return (
    <div className="app-root">
      <AmbientParticles />

      <div className={`app-stage-row ${notesOpen ? "notes-open" : ""}`}>
        <div
          className="stage-scaler"
          style={{
            width: `${Math.round(1280 * scale)}px`,
            height: `${Math.round(720 * scale)}px`,
          }}
        >
          <div
            className="slide-frame"
            style={{ transform: `scale(${scale})` }}
          >
            {/* Top Header */}
            <header className="slide-header">
              <div className="brand-group">
                <div className="brand-badge">
                  <Cpu size={17} />
                </div>
                <div>
                  <div className="brand-title">COA Topic 4 • Common Bus & ALU</div>
                  <div className="brand-sub">4-Bit Register Transfer System • CircuitVerse + Verilog</div>
                </div>
              </div>

              <div className="header-right">
                <span className="presenter-pill">{slide.presenter}</span>
                <span className="slide-meta-pill">LG-1</span>
                <span className="slide-counter-badge">
                  {String(slide.id).padStart(2, "0")} / {total}
                </span>
              </div>
            </header>

            {/* Main Body */}
            <main className="slide-body">
              <div key={slide.id} className="slide-transition-layer">
                {slideIdx > 0 && (
                  <div className="slide-title-block">
                    <div className="slide-eyebrow">{slide.eyebrow}</div>
                    <h1 className="slide-title">{slide.title}</h1>
                    <p className="slide-subtitle">{slide.subtitle}</p>
                  </div>
                )}

                <div className="slide-content">
                  <SlideBodyContent slideIndex={slideIdx} />
                </div>
              </div>

              <div className="slide-strip">
                <span>{slide.syllabusTag}</span>
                <span>{slide.alignmentTag}</span>
              </div>
            </main>

            {/* Footer */}
            <footer className="slide-footer">
              <span>Register Transfer & Common Bus System • LG-1 (5 Members)</span>
              <span>
                {slide.presenter} • {slide.window} • #slide-{slide.id}
              </span>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </footer>
          </div>
        </div>
      </div>

      {/* Floating Control Dock */}
      {!dockHidden ? (
        <nav className="control-dock" aria-label="Presentation Controls">
          <button className="bar-btn" onClick={goPrev} disabled={slideIdx === 0} title="Previous (←)">
            <ChevronLeft size={16} />
          </button>
          <button className="bar-btn mono-btn" onClick={() => setJumpOpen(true)} title="Jump to Slide (G)">
            <Grid3X3 size={14} /> {slide.id}/{total}
          </button>
          <button className="bar-btn" onClick={goNext} disabled={slideIdx === total - 1} title="Next (→ / Space)">
            <ChevronRight size={16} />
          </button>

          <div className="dock-divider" />

          <button className={`bar-btn ${simOpen ? "active" : ""}`} onClick={() => setSimOpen(true)} title="Open Live Simulator">
            <PlayCircle size={15} /> Bus Simulator
          </button>

          <div className="dock-divider" />

          <button className={`bar-btn ${notesOpen ? "active" : ""}`} onClick={() => setNotesOpen((v) => !v)} title="Speaker Notes (N)">
            <FileText size={14} /> Notes
          </button>
          <button className={`bar-btn ${timerOpen ? "active" : ""}`} onClick={() => setTimerOpen((v) => !v)} title="Timer (T)">
            <Timer size={14} /> Timer
          </button>
          <button className="bar-btn" onClick={toggleFullscreen} title="Fullscreen (F)">
            {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
          <button className="bar-btn" onClick={() => setDockHidden(true)} title="Hide Toolbar (H)">
            <EyeOff size={14} />
          </button>
        </nav>
      ) : (
        <button className="show-dock-fab" onClick={() => setDockHidden(false)}>
          Show Controls (H)
        </button>
      )}

      <NotesDrawer open={notesOpen} slide={slide} onClose={() => setNotesOpen(false)} />
      <JumpModal open={jumpOpen} current={slideIdx} onSelect={setSlideIdx} onClose={() => setJumpOpen(false)} />
      <LiveSimModal open={simOpen} onClose={() => setSimOpen(false)} />
      <TimerPill
        open={timerOpen}
        seconds={timerSeconds}
        running={timerRunning}
        onToggle={() => setTimerRunning((r) => !r)}
        onReset={() => {
          setTimerRunning(false);
          setTimerSeconds(0);
        }}
        onClose={() => setTimerOpen(false)}
      />
    </div>
  );
}

export default App;
