import { X, Clock, Play, Pause, RotateCcw } from "lucide-react";
import { SLIDES, SlideMeta } from "../data/presentationData";
import { BusSimulator } from "./BusSimulator";

interface JumpModalProps {
  open: boolean;
  current: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function JumpModal({ open, current, onSelect, onClose }: JumpModalProps) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="slide-eyebrow" style={{ marginBottom: 2 }}>SLIDE NAVIGATOR (G)</div>
            <h2 style={{ fontSize: 17 }}>Jump to Any Slide ({SLIDES.length} Total)</h2>
          </div>
          <button className="bar-btn" onClick={onClose}>
            <X size={16} /> Close
          </button>
        </div>
        <div className="modal-body">
          <div className="jump-grid">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                className={`jump-card ${idx === current ? "active" : ""}`}
                onClick={() => {
                  onSelect(idx);
                  onClose();
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, fontWeight: 700, color: "var(--color-accent)" }}>
                    SLIDE {String(s.id).padStart(2, "0")}
                  </span>
                  <span className="slide-meta-pill" style={{ padding: "2px 6px", fontSize: 9.5 }}>
                    {s.window}
                  </span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--color-text-primary)" }}>{s.title}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--color-text-secondary)" }}>
                  {s.presenter}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface NotesDrawerProps {
  open: boolean;
  slide: SlideMeta;
  onClose: () => void;
}

export function NotesDrawer({ open, slide, onClose }: NotesDrawerProps) {
  if (!open) return null;
  return (
    <aside className="notes-drawer" aria-label="Speaker Notes">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="slide-eyebrow" style={{ marginBottom: 1 }}>SPEAKER NOTES (N)</div>
          <h2 style={{ fontSize: 16 }}>Presenter Cue Card</h2>
        </div>
        <button className="bar-btn" onClick={onClose}>
          <X size={15} />
        </button>
      </div>

      <div className="notes-stat-grid">
        <div className="notes-stat">
          <div className="notes-stat-label">SLIDE</div>
          <div className="notes-stat-val">{String(slide.id).padStart(2, "0")} / {SLIDES.length}</div>
        </div>
        <div className="notes-stat">
          <div className="notes-stat-label">DURATION</div>
          <div className="notes-stat-val">{slide.duration}</div>
        </div>
        <div className="notes-stat">
          <div className="notes-stat-label">WINDOW</div>
          <div className="notes-stat-val" style={{ fontSize: 10.5 }}>{slide.window}</div>
        </div>
      </div>

      <div className="callout-box">
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, fontWeight: 700, color: "var(--color-accent)", marginBottom: 4 }}>
          PRESENTER: {slide.presenter}
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.5 }}>{slide.script}</p>
      </div>

      {slide.vivaQA.length > 0 && (
        <div className="md-card" style={{ padding: 12 }}>
          <h3>Expected Viva Q&A</h3>
          {slide.vivaQA.map((item, idx) => (
            <div key={idx} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700 }}>Q: {item.q}</div>
              <div style={{ fontSize: 12.5, color: "var(--color-text-secondary)", lineHeight: 1.45 }}>
                A: {item.a}
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: "auto", fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--color-text-muted)" }}>
        Shortcuts: ← / → Slides • G Grid • N Notes • T Timer • F Fullscreen • H Hide Dock
      </div>
    </aside>
  );
}

interface LiveSimModalProps {
  open: boolean;
  onClose: () => void;
}

export function LiveSimModal({ open, onClose }: LiveSimModalProps) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 960 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="slide-eyebrow" style={{ marginBottom: 2 }}>INTERACTIVE SIMULATOR</div>
            <h2 style={{ fontSize: 17 }}>4-Bit Common Bus & ALU Live Verification</h2>
          </div>
          <button className="bar-btn" onClick={onClose}>
            <X size={16} /> Close
          </button>
        </div>
        <div className="modal-body">
          <BusSimulator />
        </div>
      </div>
    </div>
  );
}

interface TimerModalProps {
  open: boolean;
  seconds: number;
  running: boolean;
  onToggle: () => void;
  onReset: () => void;
  onClose: () => void;
}

export function TimerPill({ open, seconds, running, onToggle, onReset, onClose }: TimerModalProps) {
  if (!open) return null;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <div
      style={{
        position: "fixed",
        top: 14,
        right: 18,
        zIndex: 40,
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        boxShadow: "var(--shadow-floating)",
        borderRadius: 10,
        padding: "8px 12px",
        display: "flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      <Clock size={14} color="#1D4ED8" />
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 15, fontWeight: 700 }}>
        {mm}:{ss}
      </span>
      <button className="bar-btn" style={{ height: 28, padding: "0 8px" }} onClick={onToggle}>
        {running ? <Pause size={13} /> : <Play size={13} />}
      </button>
      <button className="bar-btn" style={{ height: 28, padding: "0 8px" }} onClick={onReset}>
        <RotateCcw size={13} />
      </button>
      <button className="bar-btn" style={{ height: 28, padding: "0 6px" }} onClick={onClose}>
        <X size={13} />
      </button>
    </div>
  );
}
