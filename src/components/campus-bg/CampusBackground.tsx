import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import "./campus-background.css";

/**
 * Kinetic Campus Universe — purely decorative, fixed background layer.
 *
 * - Rendered once in App.tsx (replaces the old static `.premium-bg` markup).
 * - `pointer-events: none` + `aria-hidden` on the root: it can never block UI.
 * - Reads the page (scroll position, hero / calendar landmarks) but never
 *   writes to it, so no app logic or component is touched.
 * - Only animates transform / opacity; pauses when the tab is hidden and
 *   switches off entirely under `prefers-reduced-motion`.
 */

type Zone = "hero" | "events" | "calendar" | "footer";

/* ── Campus pathways (viewBox 1440 × 900) ─────────────────────────────── */
const PATHS: { d: string; tone: string; delay: number; travel?: number }[] = [
  { d: "M -40 640 C 180 560, 260 380, 470 400 S 760 560, 940 470 S 1220 250, 1480 300", tone: "cobalt", delay: 0.2, travel: 16 },
  { d: "M 120 -30 C 160 160, 330 220, 470 400 S 560 700, 760 780 S 1100 840, 1300 960", tone: "coral", delay: 0.8, travel: 19 },
  { d: "M 1480 110 C 1300 150, 1160 120, 1050 230 S 900 420, 940 470", tone: "mint", delay: 1.4, travel: 11 },
  { d: "M -40 210 C 120 240, 210 160, 300 130 S 520 90, 640 170 S 760 300, 1050 230", tone: "lavender", delay: 2.0 },
  { d: "M 760 780 C 900 700, 1040 640, 1180 660 S 1400 760, 1500 700", tone: "sun", delay: 2.6, travel: 13 },
];

const NODES: { x: number; y: number; tone: string; label: string; lx: number; ly: number }[] = [
  { x: 470, y: 400, tone: "cobalt", label: "HACKATHON", lx: 16, ly: -14 },
  { x: 940, y: 470, tone: "coral", label: "OPEN MIC", lx: 16, ly: 22 },
  { x: 760, y: 780, tone: "sun", label: "SPORTS DAY", lx: -96, ly: -16 },
  { x: 1050, y: 230, tone: "mint", label: "ROBOTICS LAB", lx: 16, ly: -14 },
  { x: 300, y: 130, tone: "lavender", label: "DEBATE CLUB", lx: -40, ly: 30 },
  { x: 640, y: 170, tone: "cobalt", label: "FILM NIGHT", lx: 16, ly: -14 },
  { x: 1180, y: 660, tone: "coral", label: "ART WALK", lx: 16, ly: 24 },
];

/* ── Footer waves: periodic over 1440 units so a −50% translate loops ── */
const wave = (y: number, amp: number, wl: number) => {
  const half = wl / 2;
  let d = `M 0 ${y}`;
  for (let i = 0, x = 0; x < 2880; i++, x += half) {
    d += ` Q ${x + half / 2} ${y + (i % 2 ? amp : -amp)} ${x + half} ${y}`;
  }
  return `${d} L 2880 320 L 0 320 Z`;
};
const WAVES = [
  { d: wave(170, 34, 720), cls: "cb-wave cb-wave--lavender", dur: 46 },
  { d: wave(205, 26, 480), cls: "cb-wave cb-wave--mint", dur: 34 },
  { d: wave(240, 22, 360), cls: "cb-wave cb-wave--cobalt", dur: 26 },
];

/* ── Calendar-zone date grid ──────────────────────────────────────────── */
const DATE_MARKS: Record<number, string> = { 3: "coral", 9: "sun", 14: "cobalt", 18: "mint", 22: "coral", 27: "lavender" };
const DATE_CELLS = Array.from({ length: 35 }, (_, i) => i - 2); // starts mid-week

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const CampusBackground = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathsRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineMQ = window.matchMedia("(hover: hover) and (pointer: fine)");

    // pointer target / current (−1 … 1), light position (px), scroll (px)
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let tlx = window.innerWidth * 0.5, tly = window.innerHeight * 0.3;
    let clx = tlx, cly = tly;
    let tsy = Math.min(window.scrollY, 2200), csy = tsy;
    let raf = 0;
    let running = false;
    let zoneQueued = false;
    let zone: Zone | "" = "";

    const write = () => {
      const s = root.style;
      s.setProperty("--mx", cx.toFixed(4));
      s.setProperty("--my", cy.toFixed(4));
      s.setProperty("--lx", `${clx.toFixed(1)}px`);
      s.setProperty("--ly", `${cly.toFixed(1)}px`);
      s.setProperty("--sy", csy.toFixed(1));
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      clx += (tlx - clx) * 0.14;
      cly += (tly - cly) * 0.14;
      csy += (tsy - csy) * 0.12;
      write();
      const settled =
        Math.abs(tx - cx) < 0.001 && Math.abs(ty - cy) < 0.001 &&
        Math.abs(tlx - clx) < 0.5 && Math.abs(tly - cly) < 0.5 &&
        Math.abs(tsy - csy) < 0.5;
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (reduceMQ.matches || document.hidden || running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const detectZone = (): Zone => {
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const nearBottom = window.scrollY + vh >= doc.scrollHeight - 140;
      if (nearBottom && doc.scrollHeight > vh * 1.5) return "footer";

      const hero = document.querySelector("[data-campus-hero]");
      if (hero) {
        const r = hero.getBoundingClientRect();
        if (r.bottom > vh * 0.42) return "hero";
      }
      const cal = document.querySelector(".rdp, table[role='grid']");
      if (cal) {
        const r = cal.getBoundingClientRect();
        if (r.top < vh * 0.7 && r.bottom > vh * 0.3) return "calendar";
      }
      return "events";
    };

    const updateZone = () => {
      zoneQueued = false;
      const next = detectZone();
      if (next !== zone) {
        zone = next;
        root.dataset.zone = next;
      }
    };
    const queueZone = () => {
      if (zoneQueued) return;
      zoneQueued = true;
      requestAnimationFrame(updateZone);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fineMQ.matches) return;
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      tlx = e.clientX;
      tly = e.clientY;
      root.dataset.pointer = "on";
      kick();
    };
    const onPointerLeave = () => {
      tx = 0;
      ty = 0;
      root.dataset.pointer = "off";
      kick();
    };
    const onScroll = () => {
      tsy = Math.min(window.scrollY, 2200);
      kick();
      queueZone();
    };
    // SMIL travellers are not governed by CSS, so pause/resume them explicitly.
    const syncSmil = () => {
      const svg = pathsRef.current;
      if (!svg || typeof svg.pauseAnimations !== "function") return;
      if (document.hidden || reduceMQ.matches) svg.pauseAnimations();
      else svg.unpauseAnimations();
    };
    const onVisibility = () => {
      root.dataset.paused = document.hidden ? "true" : "false";
      syncSmil();
    };
    const onMotionPref = () => {
      root.dataset.motion = reduceMQ.matches ? "reduce" : "full";
      syncSmil();
      if (reduceMQ.matches) {
        cancelAnimationFrame(raf);
        running = false;
        cx = cy = tx = ty = 0;
        write();
      }
    };

    onMotionPref();
    onVisibility();
    write();
    updateZone();

    // Route changes swap page content → body size changes → re-evaluate zone.
    const ro = new ResizeObserver(queueZone);
    ro.observe(document.body);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", queueZone, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduceMQ.addEventListener("change", onMotionPref);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", queueZone);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMQ.removeEventListener("change", onMotionPref);
    };
  }, []);

  return (
    <div ref={rootRef} className="premium-bg" aria-hidden="true" data-zone="hero">
      {/* Ambient light & paper texture */}
      <div className="cb-glow cb-glow--sun" />
      <div className="cb-glow cb-glow--coral" />
      <div className="cb-glow cb-glow--mint" />
      <div className="cb-grain" />
      <div className="cb-grid" />

      {/* C. Kinetic paper ribbons */}
      <div className="cb-px cb-layer-full cb-ribbons" style={v({ "--d": 0.35 })}>
        <div className="cb-ribbons__sway">
        <svg className="cb-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="cb-rib-warm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFD45C" />
              <stop offset="0.55" stopColor="#FF8A5B" />
              <stop offset="1" stopColor="#FF6B4A" />
            </linearGradient>
            <linearGradient id="cb-rib-cool" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#3A5BEA" />
              <stop offset="1" stopColor="#B9A6F2" />
            </linearGradient>
            <linearGradient id="cb-rib-mint" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#A6EBD5" />
              <stop offset="1" stopColor="#4CC39E" />
            </linearGradient>
          </defs>

          <g className="cb-ribbon cb-ribbon--a">
            <path className="cb-ribbon__shadow" d="M 990 -30 C 1090 70, 1210 50, 1300 150 S 1430 270, 1510 240 L 1510 312 C 1420 342, 1340 262, 1260 212 S 1070 132, 970 22 Z" />
            <path fill="url(#cb-rib-warm)" d="M 980 -40 C 1080 60, 1200 40, 1290 140 S 1420 260, 1500 230 L 1500 300 C 1410 330, 1330 250, 1250 200 S 1060 120, 960 10 Z" />
            <path className="cb-ribbon__fold" d="M 980 -40 C 1080 60, 1200 40, 1290 140 S 1420 260, 1500 230" />
          </g>

          <g className="cb-ribbon cb-ribbon--b">
            <path className="cb-ribbon__shadow" d="M -50 772 C 70 712, 170 792, 270 752 S 430 652, 530 702 L 540 747 C 440 712, 340 812, 250 817 S 70 772, -50 842 Z" />
            <path fill="url(#cb-rib-cool)" opacity="0.85" d="M -60 760 C 60 700, 160 780, 260 740 S 420 640, 520 690 L 530 735 C 430 700, 330 800, 240 805 S 60 760, -60 830 Z" />
            <path className="cb-ribbon__fold" d="M -60 760 C 60 700, 160 780, 260 740 S 420 640, 520 690" />
          </g>

          <g className="cb-ribbon cb-ribbon--c">
            <path className="cb-ribbon__shadow" d="M 88 388 C 148 338, 228 358, 258 418 S 338 498, 398 458 L 404 482 C 344 528, 268 498, 238 446 S 158 380, 98 414 Z" />
            <path fill="url(#cb-rib-mint)" opacity="0.8" d="M 80 380 C 140 330, 220 350, 250 410 S 330 490, 390 450 L 396 474 C 336 520, 260 490, 230 438 S 150 372, 90 406 Z" />
          </g>
        </svg>
        </div>
      </div>

      {/* B. Animated campus pathways */}
      <div className="cb-px cb-layer-full cb-paths" style={v({ "--d": 0.55 })}>
        <svg ref={pathsRef} className="cb-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {PATHS.map((p, i) => (
            <g key={i} className={`cb-route cb-tone--${p.tone}`}>
              <path className="cb-route__base" d={p.d} pathLength={1} style={v({ "--delay": `${p.delay}s` })} />
              <path className="cb-route__dots" d={p.d} />
            </g>
          ))}
          {PATHS.filter((p) => p.travel).map((p, i) => (
            <g key={`t${i}`} className={`cb-traveller cb-tone--${p.tone}`}>
              <circle className="cb-traveller__glow" r={10} />
              <circle className="cb-traveller__core" r={4} />
              <animateMotion
                path={p.d}
                dur={`${p.travel}s`}
                begin={`${(p.delay + 3).toFixed(1)}s`}
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;1"
                keySplines="0.45 0 0.55 1"
              />
            </g>
          ))}
          {NODES.map((n, i) => (
            <g key={i} className={`cb-node cb-tone--${n.tone}`} style={v({ "--delay": `${0.9 + i * 0.35}s` })}>
              <circle className="cb-node__pulse" cx={n.x} cy={n.y} r={16} />
              <circle className="cb-node__halo" cx={n.x} cy={n.y} r={11} />
              <circle className="cb-node__core" cx={n.x} cy={n.y} r={5.5} />
              <text className="cb-node__label" x={n.x + n.lx} y={n.y + n.ly}>
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* A. Floating 3D geometric objects */}
      <div className="cb-objects">
        {/* gyroscope rings */}
        <div className="cb-px cb-pos-ring-a" style={v({ "--d": 0.7, left: "6%", top: "16%" })}>
          <div className="cb-tilt">
            <div className="cb-ring cb-ring--cobalt" style={v({ "--s": "clamp(110px, 14vw, 190px)" })} />
            <div className="cb-ring cb-ring--inner cb-ring--sun" style={v({ "--s": "clamp(78px, 10vw, 136px)" })} />
          </div>
          <div className="cb-floor-shadow" />
        </div>

        <div className="cb-px cb-hide-sm" style={v({ "--d": 1.05, right: "7%", bottom: "12%" })}>
          <div className="cb-tilt">
            <div className="cb-ring cb-ring--coral cb-ring--thick" style={v({ "--s": "clamp(150px, 18vw, 250px)" })} />
          </div>
          <div className="cb-floor-shadow" />
        </div>

        {/* spheres */}
        <div className="cb-px" style={v({ "--d": 1.25, right: "21%", top: "13%" })}>
          <div className="cb-sphere cb-sphere--sun" style={v({ "--s": "clamp(40px, 5vw, 70px)", "--fd": "9s" })} />
        </div>
        <div className="cb-px" style={v({ "--d": 0.85, left: "17%", bottom: "20%" })}>
          <div className="cb-sphere cb-sphere--cobalt" style={v({ "--s": "clamp(30px, 3.4vw, 48px)", "--fd": "11s" })} />
        </div>
        <div className="cb-px cb-hide-sm" style={v({ "--d": 1.5, left: "44%", top: "8%" })}>
          <div className="cb-sphere cb-sphere--coral" style={v({ "--s": "24px", "--fd": "7s" })} />
        </div>
        <div className="cb-px cb-hide-sm" style={v({ "--d": 1.1, right: "36%", bottom: "9%" })}>
          <div className="cb-sphere cb-sphere--mint" style={v({ "--s": "34px", "--fd": "10s" })} />
        </div>

        {/* organic blobs */}
        <div className="cb-px" style={v({ "--d": 0.25, left: "-5%", top: "44%" })}>
          <div className="cb-blob cb-blob--mint" style={v({ "--s": "clamp(180px, 22vw, 300px)" })} />
        </div>
        <div className="cb-px" style={v({ "--d": 0.2, right: "-4%", top: "30%" })}>
          <div className="cb-blob cb-blob--lavender" style={v({ "--s": "clamp(200px, 26vw, 340px)" })} />
        </div>

        {/* layered geometric structure */}
        <div className="cb-px cb-hide-sm" style={v({ "--d": 0.9, right: "33%", top: "60%" })}>
          <div className="cb-tilt">
            <div className="cb-stack">
              <i style={v({ "--k": 0 })} />
              <i style={v({ "--k": 1 })} />
              <i style={v({ "--k": 2 })} />
            </div>
          </div>
        </div>

        {/* dotted tile + small rotating decorations */}
        <div className="cb-px cb-hide-sm" style={v({ "--d": 0.45, left: "4%", top: "68%" })}>
          <div className="cb-dots" />
        </div>
        <div className="cb-px" style={v({ "--d": 1.3, left: "30%", top: "20%" })}>
          <svg className="cb-deco cb-deco--spin" width="34" height="34" viewBox="0 0 34 34">
            <path d="M17 3v28M3 17h28" stroke="#F2B517" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
        <div className="cb-px" style={v({ "--d": 1.15, right: "12%", top: "48%" })}>
          <svg className="cb-deco cb-deco--wiggle" width="78" height="26" viewBox="0 0 78 26">
            <path d="M3 13c6-10 12-10 18 0s12 10 18 0 12-10 18 0 12 10 18 0" fill="none" stroke="#FF6B4A" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
        <div className="cb-px cb-hide-sm" style={v({ "--d": 0.95, left: "54%", bottom: "18%" })}>
          <svg className="cb-deco cb-deco--spin-rev" width="44" height="40" viewBox="0 0 44 40">
            <path d="M22 4 40 36H4Z" fill="none" stroke="#2F4FE0" strokeWidth="3.5" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="cb-px cb-hide-sm" style={v({ "--d": 1.35, left: "12%", top: "38%" })}>
          <div className="cb-halfmoon" />
        </div>
      </div>

      {/* Calendar zone: date-inspired pattern */}
      <div className="cb-dates">
        <div className="cb-dates__head">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className="cb-dates__grid">
          {DATE_CELLS.map((n, i) => (
            <span key={i} className={n > 0 && n <= 31 && DATE_MARKS[n] ? `is-mark cb-tone--${DATE_MARKS[n]}` : undefined}>
              {n > 0 && n <= 31 ? n : ""}
            </span>
          ))}
        </div>
      </div>
      <div className="cb-tab cb-tab--1" />
      <div className="cb-tab cb-tab--2" />

      {/* Footer zone: flowing shapes */}
      <div className="cb-waves">
        {WAVES.map((w, i) => (
          <svg key={i} className="cb-waves__svg" viewBox="0 0 2880 320" preserveAspectRatio="none" style={v({ "--wd": `${w.dur}s` })}>
            <path className={w.cls} d={w.d} />
          </svg>
        ))}
      </div>

      {/* D. Cursor-following light */}
      <div className="cb-light" />
    </div>
  );
};

export default CampusBackground;
