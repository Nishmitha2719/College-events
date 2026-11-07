import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import type { CSSProperties } from "react";
import "./hero-kinetic.css";

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onFilterClick: () => void;
}

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

/* Decorative only — hidden from assistive tech and from the pointer. */
const HeroDecor = () => (
  <div className="hero-kinetic__decor" aria-hidden="true">
    <div className="hero-kinetic__spot hero-kinetic__spot--a" />
    <div className="hero-kinetic__spot hero-kinetic__spot--b" />

    {/* curved editorial lines that draw themselves */}
    <svg className="hero-kinetic__lines" viewBox="0 0 1200 420" preserveAspectRatio="none">
      <path className="hk-line hk-line--cobalt" pathLength={1} d="M -20 330 C 180 250, 300 380, 470 300 S 760 120, 930 210 S 1140 300, 1220 240" />
      <path className="hk-line hk-line--coral" pathLength={1} d="M -20 120 C 140 60, 260 170, 380 110 S 560 30, 640 80" />
      <path className="hk-line hk-line--mint" pathLength={1} d="M 820 400 C 900 330, 1000 360, 1060 300 S 1160 220, 1230 250" />
    </svg>

    {/* floating geometry */}
    <span className="hk-shape hk-shape--semi" />
    <span className="hk-shape hk-shape--tri" />
    <span className="hk-shape hk-shape--pill" />
    <span className="hk-shape hk-shape--dots" />
    <span className="hk-shape hk-shape--ring" />
    <span className="hk-shape hk-shape--spark" />

    {/* rotating type badge */}
    <div className="hero-kinetic__badge">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="hk-badge-circle" d="M 60 60 m -46 0 a 46 46 0 1 1 92 0 a 46 46 0 1 1 -92 0" />
        </defs>
        <text>
          <textPath href="#hk-badge-circle" textLength={286} lengthAdjust="spacing">
            RSVP • CREATE • CONNECT • REPEAT •
          </textPath>
        </text>
      </svg>
      <span className="hero-kinetic__badge-core" />
    </div>
  </div>
);

const Hero = ({ searchQuery, setSearchQuery, onFilterClick }: HeroProps) => {
  return (
    <section data-campus-hero className="hero-kinetic relative isolate overflow-hidden border-b bg-white">
      <HeroDecor />

      <div className="container relative mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          {/* campus-activity indicator */}
          <div className="hero-kinetic__live hk-enter" style={idx(0)} aria-hidden="true">
            <span className="hero-kinetic__pulse" />
            <span className="hero-kinetic__eq">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>Happening on campus</span>
          </div>

          <h1 className="hero-kinetic__title text-foreground">
            <span className="sr-only">Campus Events</span>
            <span className="hero-kinetic__word" aria-hidden="true">
              {"Campus".split("").map((ch, i) => (
                <span key={i} className="hero-kinetic__letter" style={idx(i)}>
                  {ch}
                </span>
              ))}
            </span>{" "}
            <span className="hero-kinetic__word hero-kinetic__word--accent" aria-hidden="true">
              <span className="hero-kinetic__letter" style={idx(6)}>
                Events
              </span>
              <svg className="hero-kinetic__squiggle" viewBox="0 0 220 24" preserveAspectRatio="none">
                <path pathLength={1} d="M4 16 C 30 4, 52 22, 78 12 S 128 4, 152 14 S 196 20, 216 8" />
              </svg>
            </span>
          </h1>

          <p className="text-muted-foreground hk-enter md:text-lg" style={idx(4)}>
            Browse college events, RSVP, and submit your own.
          </p>

          <div className="max-w-xl mx-auto mt-6 hk-enter" style={idx(5)}>
            <div className="hero-kinetic__search flex gap-2 border rounded-md p-1 bg-white">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search by title, description, or organizer..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 border-0 focus-visible:ring-0 shadow-none"
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={onFilterClick}
                className="lg:hidden shrink-0"
              >
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-center pt-2 hk-enter" style={idx(6)}>
            <Link to="/my-events">
              <Button variant="outline" size="sm" className="hero-kinetic__chip hero-kinetic__chip--cobalt">
                My Events
              </Button>
            </Link>
            <Link to="/submit-event">
              <Button variant="outline" size="sm" className="hero-kinetic__chip hero-kinetic__chip--coral">
                Submit Event
              </Button>
            </Link>
            <Link to="/leaderboard">
              <Button variant="outline" size="sm" className="hero-kinetic__chip hero-kinetic__chip--mint">
                Club Rankings
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
