import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer } from "lucide-react";
import { SLIDES } from "./data/presentationData";
import { SlideBodyContent } from "./components/SlideContent";

export function App() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [navDir, setNavDir] = useState<"next" | "prev">("next");
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const total = SLIDES.length;
  const slide = SLIDES[slideIdx];

  const goPrev = useCallback(() => {
    setNavDir("prev");
    setSlideIdx((i) => Math.max(0, i - 1));
  }, []);
  const goNext = useCallback(() => {
    setNavDir("next");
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
      const availH = window.innerHeight - 86;
      const next = Math.min(availW / 1280, availH / 720, 1.35);
      setScale(Math.max(0.35, next));
    };
    computeScale();
    window.addEventListener("resize", computeScale);
    return () => window.removeEventListener("resize", computeScale);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key.toLowerCase() === "f") {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, toggleFullscreen]);

  return (
    <div className="ppt-shell">
      <div className="ppt-stage">
        <div
          className="ppt-scaler"
          style={{
            width: `${Math.round(1280 * scale)}px`,
            height: `${Math.round(720 * scale)}px`,
          }}
        >
          <div className="ppt-slide" style={{ transform: `scale(${scale})` }}>
            {/* Top Navy Header */}
            <header className="ppt-header">
              <div className="ppt-header-title">
                COA Topic #4: 4-Bit Register Transfer, Common Bus &amp; ALU System
              </div>
              <div className="ppt-header-meta">
                Learning Group 1 (LG-1) &nbsp;|&nbsp; Slide {String(slide.id).padStart(2, "0")} of {total}
              </div>
            </header>

            {/* Slide Content */}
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

      {/* Simple Bottom Navigation Bar */}
      <nav className="ppt-navbar" aria-label="Slide Navigation">
        <div className="ppt-nav-group">
          <button className="nav-btn" onClick={goPrev} disabled={slideIdx === 0}>
            <ChevronLeft size={16} /> Previous
          </button>

          <select
            className="slide-select"
            value={slideIdx}
            onChange={(e) => {
              const target = Number(e.target.value);
              setNavDir(target >= slideIdx ? "next" : "prev");
              setSlideIdx(target);
            }}
            aria-label="Select Slide"
          >
            {SLIDES.map((s, idx) => (
              <option key={s.id} value={idx}>
                {String(s.id).padStart(2, "0")}. {s.title}
              </option>
            ))}
          </select>

          <button className="nav-btn primary" onClick={goNext} disabled={slideIdx === total - 1}>
            Next <ChevronRight size={16} />
          </button>
        </div>

        <div className="ppt-nav-group">
          <button className="nav-btn" onClick={() => window.print()} title="Print or Save Slide as PDF">
            <Printer size={15} /> Print / PDF
          </button>
          <button className="nav-btn" onClick={toggleFullscreen} title="Toggle Fullscreen (F)">
            {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
            {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
