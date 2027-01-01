import { useCallback, useEffect, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer } from "lucide-react";
import { SLIDES } from "./data/presentationData";
import { SlideBodyContent } from "./components/SlideContent";
import { AnimatedBackdrop } from "./components/AnimatedBackdrop";

export function App() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [navDir, setNavDir] = useState<"next" | "prev">("next");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = SLIDES.length;
  const slide = SLIDES[slideIdx];

  const goPrev = useCallback(() => {
    setNavDir("prev");
    setMenuOpen(false);
    setSlideIdx((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setNavDir("next");
    setMenuOpen(false);
    setSlideIdx((i) => Math.min(total - 1, i + 1));
  }, [total]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const computeScale = () => {
      const availW = window.innerWidth - 48;
      const availH = window.innerHeight - 84;
      const next = Math.min(availW / 1280, availH / 720, 1.35);
      setScale(Math.max(0.35, next));
    };
    computeScale();
    window.addEventListener("resize", computeScale);
    return () => window.removeEventListener("resize", computeScale);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      } else if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, toggleFullscreen]);

  return (
    <div className="ppt-shell">
      <AnimatedBackdrop />
      <div className="ppt-stage" onClick={() => menuOpen && setMenuOpen(false)}>
        <div
          className="ppt-scaler"
          style={{
            width: `${Math.round(1280 * scale)}px`,
            height: `${Math.round(720 * scale)}px`,
          }}
        >
          <div className="ppt-slide" style={{ transform: `scale(${scale})` }}>
            {/* Minimal Executive Header */}
            <header className="ppt-header">
              <div className="ppt-header-title">
                COA Topic #4 — 4-Bit Register Transfer, Common Bus &amp; ALU System
              </div>
              <div className="ppt-header-meta">
                LG-1 &nbsp;|&nbsp; {String(slide.id).padStart(2, "0")} / {total}
              </div>
            </header>

            {/* Slide Content with Directional Transition */}
            <main key={slide.id} className={`ppt-body ${navDir === "next" ? "dir-next" : "dir-prev"}`}>
              {slideIdx > 0 && (
                <div className="ppt-slide-heading">
                  <h1>{slide.title}</h1>
                  <span>{slide.section}</span>
                </div>
              )}

              <div className="ppt-content">
                <SlideBodyContent slideIndex={slideIdx} />
              </div>
            </main>

            {/* Footer */}
            <footer className="ppt-footer">
              <span>Computer Organization and Architecture (COA) • CircuitVerse Project</span>
              <span>LG-1 • LOKESH • SHISHIRA • CHATHWIK SRI SAI • MANIKANTA • ANILKUMAR</span>
              <div className="ppt-progress-track">
                <div className="ppt-progress-fill" style={{ width: `${((slideIdx + 1) / total) * 100}%` }} />
              </div>
            </footer>
          </div>
        </div>
      </div>

      {/* Minimal Floating White Control Pill */}
      <nav className="ppt-pill-dock" aria-label="Slide Controls">
        <button className="pill-ctrl-btn" onClick={goPrev} disabled={slideIdx === 0} title="Previous Slide (←)">
          <ChevronLeft size={16} /> Prev
        </button>

        <div className="slide-menu-wrap">
          <button
            className="pill-ctrl-btn"
            onClick={() => setMenuOpen((o) => !o)}
            title="Jump to Slide"
          >
            {String(slide.id).padStart(2, "0")} / {total} <ChevronDown size={14} />
          </button>

          {menuOpen && (
            <div className="slide-menu-popover">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  className={`slide-menu-item ${idx === slideIdx ? "active" : ""}`}
                  onClick={() => {
                    setNavDir(idx >= slideIdx ? "next" : "prev");
                    setSlideIdx(idx);
                    setMenuOpen(false);
                  }}
                >
                  <span style={{ opacity: 0.7 }}>{String(s.id).padStart(2, "0")}</span>
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="pill-ctrl-btn solid" onClick={goNext} disabled={slideIdx === total - 1} title="Next Slide (→ / Space)">
          Next <ChevronRight size={16} />
        </button>

        <div className="dock-sep" />

        <button className="pill-ctrl-btn" onClick={() => window.print()} title="Print or Save as PDF">
          <Printer size={15} />
        </button>

        <button className="pill-ctrl-btn" onClick={toggleFullscreen} title="Toggle Fullscreen (F)">
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>
      </nav>
    </div>
  );
}

export default App;
