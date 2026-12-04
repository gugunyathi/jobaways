import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CarFront,
  Check,
  ChevronLeft,
  ChevronRight,
  FileDown,
  Grid2X2,
  HeartHandshake,
  Maximize,
  MessageCircle,
  PlugZap,
  ShieldCheck,
  Store,
  Sun,
  Wallet,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { JOBAWAYS_TERMS, jobawaysImages, jobawaysSlides, type JobawaysSlideId } from "./jobaways-model";

type JobawaysDeckProps = {
  activeIndex: number;
  printMode: boolean;
};

const slideCount = jobawaysSlides.length;

function SiteStamp({ children }: { children: ReactNode }) {
  return <span className="jwa-site-stamp">{children}</span>;
}

function WorkIcon({ children }: { children: ReactNode }) {
  return <span className="jwa-work-icon">{children}</span>;
}

function SlideArtwork({ id, index }: { id: JobawaysSlideId; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const page = `${number} / ${String(slideCount).padStart(2, "0")}`;

  switch (id) {
    case "proposition":
      return (
        <article className="jwa-slide jwa-slide--cover">
          <img className="jwa-cover-photo" src={jobawaysImages.concept} alt="Jobaways solar-canopy waiting station concept" />
          <div className="jwa-cover-scrim" />
          <div className="jwa-cover-copy">
            <div className="jwa-wordmark">
              <span className="jwa-wordmark__symbol"><Sun aria-hidden="true" /></span>
              <span>Jobaways</span>
            </div>
            <p className="jwa-cover-kicker">A job takeaway for day labour</p>
            <h1 className="jwa-cover-title">Work, ready<br />for pickup.</h1>
            <p className="jwa-cover-body">
              A safer meeting point for day workers, employers and the everyday services around them.
            </p>
            <div className="jwa-cover-tags">
              <span>INVESTOR + PARTNER BRIEF</span>
              <span>FIRST-SITE PILOT CONCEPT</span>
            </div>
          </div>
          <div className="jwa-cover-foot">DAY WORK · SAFE WAITING · SHARED INFRASTRUCTURE</div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "need":
      return (
        <article className="jwa-slide jwa-slide--need">
          <div className="jwa-need-copy">
            <p className="jwa-eyebrow">THE NEED</p>
            <h1 className="jwa-title jwa-title--large">Day work starts with a wait that has nowhere to go.</h1>
            <p className="jwa-deck-lede">
              Workers and employers meet in a parking lot—but the waiting, matching and basic services rarely meet in one place.
            </p>
            <div className="jwa-need-points">
              <div className="jwa-need-point">
                <span className="jwa-number">01</span>
                <div><strong>Wait in the open</strong><p>Shade, seating and a place to recharge are missing from the workday.</p></div>
              </div>
              <div className="jwa-need-point">
                <span className="jwa-number">02</span>
                <div><strong>Match by chance</strong><p>Employers need a clearer way to find and pay for day labour.</p></div>
              </div>
              <div className="jwa-need-point">
                <span className="jwa-number">03</span>
                <div><strong>Facilities are far away</strong><p>Workers and drivers need safer access to everyday amenities.</p></div>
              </div>
            </div>
          </div>
          <div className="jwa-need-visual">
            <div className="jwa-need-photo-wrap">
              <img src={jobawaysImages.workers} alt="Day workers seated together while waiting for work" />
            </div>
            <div className="jwa-need-caption"><span>THE GAP</span><span>WAIT → MATCH → PICKUP</span></div>
            <div className="jwa-need-side-note">Make the waiting point part of the solution.</div>
          </div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "station":
      return (
        <article className="jwa-slide jwa-slide--station">
          <div className="jwa-station-copy">
            <p className="jwa-eyebrow">THE PLACE</p>
            <h1 className="jwa-title">A mall-side station, built around the working day.</h1>
            <p className="jwa-deck-lede">A defined pickup corner that treats day labour as part of the local transport and service network.</p>
            <div className="jwa-service-list">
              <div><WorkIcon><Sun aria-hidden="true" /></WorkIcon><span>Solar-panel roof + shade</span></div>
              <div><WorkIcon><Wifi aria-hidden="true" /></WorkIcon><span>Wi-Fi, air-con + phone charging</span></div>
              <div><WorkIcon><ShieldCheck aria-hidden="true" /></WorkIcon><span>Controlled R5 ablution access</span></div>
              <div><WorkIcon><CarFront aria-hidden="true" /></WorkIcon><span>Safe pickup + EV charging bays</span></div>
              <div><WorkIcon><Store aria-hidden="true" /></WorkIcon><span>Cashier + essentials spaza shop</span></div>
            </div>
          </div>
          <div className="jwa-station-visual">
            <img className="jwa-station-photo" src={jobawaysImages.station} alt="Solar-canopy charging bays as the anchor for a Jobaways station" />
            <div className="jwa-station-overlay">
              <span><Sun aria-hidden="true" /> GENERATE</span>
              <ArrowRight aria-hidden="true" />
              <span><PlugZap aria-hidden="true" /> CHARGE</span>
              <ArrowRight aria-hidden="true" />
              <span><BriefcaseBusiness aria-hidden="true" /> CONNECT</span>
            </div>
            <div className="jwa-station-ribbon">WAITING STATION · MALL PARKING LOT</div>
          </div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "marketplace":
      return (
        <article className="jwa-slide jwa-slide--marketplace">
          <div className="jwa-market-copy">
            <p className="jwa-eyebrow">THE MARKETPLACE</p>
            <h1 className="jwa-title jwa-title--large">Find.<br />Prepay.<br /><span>Pick up.</span></h1>
            <p className="jwa-deck-lede">One matching flow for day workers and day employers—on the channels people already use.</p>
            <div className="jwa-channel-row">
              <span><MessageCircle aria-hidden="true" /> WhatsApp</span>
              <span><Zap aria-hidden="true" /> Telegram mini app</span>
              <span><Building2 aria-hidden="true" /> Progressive web app</span>
            </div>
          </div>
          <div className="jwa-market-visual">
            <div className="jwa-market-photo">
              <img src={jobawaysImages.kiosk} alt="Self-service kiosk concept for Jobaways workers" />
              <div className="jwa-market-photo-label">A DIGITAL FRONT DOOR<br />WITH A WALK-UP OPTION</div>
            </div>
            <div className="jwa-flow-list">
              <div><span className="jwa-flow-step">01</span><div><strong>Worker lists a skill</strong><p>Cleaners · gardeners · plumbers · electricians</p></div></div>
              <div><span className="jwa-flow-step">02</span><div><strong>Employer books and prepays</strong><p>Job terms agreed before pickup</p></div></div>
              <div><span className="jwa-flow-step">03</span><div><strong>Worker is collected safely</strong><p>At a clear, known station location</p></div></div>
            </div>
          </div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "model":
      return (
        <article className="jwa-slide jwa-slide--model">
          <div className="jwa-model-heading">
            <p className="jwa-eyebrow">THE REVENUE LOGIC</p>
            <h1 className="jwa-title">A simple take-rate. Daily utility.</h1>
            <p className="jwa-deck-lede">Three clear payment moments create a starting point for the station business model.</p>
          </div>
          <div className="jwa-model-grid">
            <div className="jwa-model-take-rate">
              <p>PLATFORM SHARE OF LABOUR COST</p>
              <strong>{Math.round(JOBAWAYS_TERMS.labourTakeRate * 100)}<span>%</span></strong>
              <div className="jwa-model-payment"><Banknote aria-hidden="true" /><span>Employer pays before pickup</span><Check aria-hidden="true" /></div>
              <p className="jwa-model-note">Earned on a completed labour booking. No transaction forecast shown.</p>
            </div>
            <div className="jwa-model-utilities">
              <div className="jwa-model-toilet">
                <span className="jwa-eyebrow">CONTROLLED ABLUTIONS</span>
                <strong>R{JOBAWAYS_TERMS.toiletAccessFeeZar}</strong>
                <p>Turnstile access fee</p>
              </div>
              <div className="jwa-model-retail">
                <div><Store aria-hidden="true" /><span>ESSENTIALS RETAIL</span></div>
                <p>Cashier-led spaza: airtime, vetkoeks, cigarettes and basics.</p>
                <img src={jobawaysImages.jobMenu} alt="Concept menu board showing sample day-labour categories and pricing" />
              </div>
            </div>
          </div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "services":
      return (
        <article className="jwa-slide jwa-slide--services">
          <div className="jwa-services-visual">
            <img src={jobawaysImages.workers} alt="Workers waiting together at a shared station" />
            <div className="jwa-services-caption">FROM A DAY'S WORK<br />TO A MORE FORMAL WORK LIFE</div>
            <div className="jwa-service-seal"><HeartHandshake aria-hidden="true" /><span>WORKER<br />SERVICES</span></div>
          </div>
          <div className="jwa-services-copy">
            <p className="jwa-eyebrow">SERVICE EXTENSIONS</p>
            <h1 className="jwa-title">One work journey. More services around it.</h1>
            <p className="jwa-deck-lede">Jobaways can become a practical doorway to support that is usually hard to access between jobs.</p>
            <div className="jwa-services-grid">
              <div><ShieldCheck aria-hidden="true" /><strong>Protection</strong><span>Work insurance · funeral cover</span></div>
              <div><BriefcaseBusiness aria-hidden="true" /><strong>Formalisation</strong><span>UIF · tax · company registration</span></div>
              <div><Wallet aria-hidden="true" /><strong>Financial tools</strong><span>Payslip · micro-finance</span></div>
            </div>
            <p className="jwa-services-footnote">Regulated services require compliant product design and delivery partners.</p>
          </div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "partners":
      return (
        <article className="jwa-slide jwa-slide--partners">
          <div className="jwa-partner-copy">
            <p className="jwa-eyebrow">PARTNER ECOSYSTEM · PROPOSED</p>
            <h1 className="jwa-title jwa-title--large">Turn a parking corner into shared infrastructure.</h1>
            <p className="jwa-deck-lede">Connect labour, clean energy and the practical logistics that move a job forward.</p>
            <div className="jwa-partner-list">
              <div className="jwa-partner-row">
                <div className="jwa-partner-icon"><PlugZap aria-hidden="true" /></div>
                <div><span>ENERGY + CHARGING</span><strong>Uber Electric × Valternative</strong><p>Explore solar-led charging infrastructure for the station.</p></div>
                <ArrowDownRight aria-hidden="true" />
              </div>
              <div className="jwa-partner-row">
                <div className="jwa-partner-icon"><CarFront aria-hidden="true" /></div>
                <div><span>MATERIALS + MOBILITY</span><strong>Uber Bakkie</strong><p>Explore on-demand building-material transport to worksites.</p></div>
                <ArrowDownRight aria-hidden="true" />
              </div>
            </div>
            <a className="jwa-partner-link" href="https://valternative.africa/" target="_blank" rel="noreferrer">
              Explore Valternative <ArrowRight aria-hidden="true" />
            </a>
            <p className="jwa-partner-disclaimer">Potential partnerships only; no agreement or availability is represented as confirmed.</p>
          </div>
          <div className="jwa-partner-visual">
            <div className="jwa-partner-station-photo"><img src={jobawaysImages.solarRoof} alt="Solar panel canopy concept" /></div>
            <div className="jwa-partner-car-photo"><img src={jobawaysImages.electricVehicle} alt="Electric vehicle concept from the Jobaways visual reference" /></div>
            <div className="jwa-partner-connector"><Zap aria-hidden="true" /><span>ENERGY<br />MEETS<br />MOBILITY</span></div>
          </div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "impact":
      return (
        <article className="jwa-slide jwa-slide--impact">
          <div className="jwa-impact-head">
            <p className="jwa-eyebrow">CSI OPPORTUNITY</p>
            <h1 className="jwa-title jwa-title--large">Formalising day work starts before the job.</h1>
            <p className="jwa-deck-lede">A visible, useful investment in the people and drivers who already keep local commerce moving.</p>
          </div>
          <div className="jwa-impact-body">
            <div className="jwa-impact-photo">
              <img src={jobawaysImages.bench} alt="Bench seating concept for the Jobaways waiting area" />
              <div className="jwa-impact-photo-label">A PLACE TO WAIT<br />A PLACE TO RESET</div>
            </div>
            <div className="jwa-impact-list">
              <div><span>01</span><div><strong>Dignity for day workers</strong><p>Shade, seating, Wi-Fi, charging and controlled ablutions.</p></div></div>
              <div><span>02</span><div><strong>Cleaner pickup spaces</strong><p>A defined meeting point can reduce unmanaged roadside waiting.</p></div></div>
              <div><span>03</span><div><strong>Shared driver facilities</strong><p>Useful amenities for Uber drivers and the surrounding community.</p></div></div>
            </div>
          </div>
          <div className="jwa-impact-bottom"><span>MEASURE THE PILOT, NOT THE PROMISE</span><span>ACCESS · SAFETY · DAILY USE</span></div>
          <span className="jwa-page-number">{page}</span>
        </article>
      );

    case "pilot":
      return (
        <article className="jwa-slide jwa-slide--pilot">
          <img className="jwa-pilot-photo" src={jobawaysImages.concept} alt="Jobaways solar canopy station concept in a shopping-centre parking lot" />
          <div className="jwa-pilot-scrim" />
          <div className="jwa-pilot-copy">
            <p className="jwa-eyebrow">THE FIRST-SITE PILOT</p>
            <h1 className="jwa-title jwa-title--large">Put the first Jobaways corner to work.</h1>
            <p className="jwa-deck-lede">A focused pilot can test the station, prepaid matching and everyday services together—on a real parking-lot corner.</p>
            <div className="jwa-pilot-needs">
              <div><Building2 aria-hidden="true" /><span>Mall-side site</span></div>
              <div><UsersIcon /><span>Workers + local employers</span></div>
              <div><PlugZap aria-hidden="true" /><span>Energy + mobility partners</span></div>
            </div>
            <div className="jwa-pilot-ask">
              <strong>Investor, mall and operating partners invited.</strong>
              <span>Shape a measurable first-site pilot with Jobaways.</span>
            </div>
          </div>
          <SiteStamp>JOB AWAY. JOB AT HAND.</SiteStamp>
          <span className="jwa-page-number">{page}</span>
        </article>
      );
  }
}

function UsersIcon() {
  return <BriefcaseBusiness aria-hidden="true" />;
}

function DeckOverview({ onSelect }: { onSelect: (index: number) => void }) {
  return (
    <section className="deck-overview" aria-label="All slides">
      <div className="deck-overview__heading">
        <span>JOB AWAYS · PITCH</span>
        <strong>All slides</strong>
      </div>
      <div className="deck-overview__grid">
        {jobawaysSlides.map((slide, index) => (
          <Button key={slide.id} type="button" variant="ghost" className="deck-overview-card" onClick={() => onSelect(index)}>
            <span className="deck-overview-card__image"><img src={slide.thumbnail} alt={slide.thumbnailAlt} /></span>
            <span className="deck-overview-card__meta"><span>{String(index + 1).padStart(2, "0")}</span><strong>{slide.label}</strong></span>
            <span className="deck-overview-card__title">{slide.title}</span>
          </Button>
        ))}
      </div>
    </section>
  );
}

export function JobawaysDeck({ activeIndex, printMode }: JobawaysDeckProps) {
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [scale, setScale] = useState(0.5);
  const navigate = useNavigate({ from: "/" });
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);
  const safeIndex = Math.max(0, Math.min(activeIndex, slideCount - 1));
  const activeSlide = jobawaysSlides[safeIndex];

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      setScale(Math.min(rect.width / 1920, rect.height / 1080));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  useEffect(() => {
    if (!printMode) return;
    const printTimer = window.setTimeout(() => window.print(), 900);
    return () => window.clearTimeout(printTimer);
  }, [printMode]);

  const goToSlide = (nextIndex: number) => {
    const index = Math.max(0, Math.min(nextIndex, slideCount - 1));
    void navigate({ to: "/", replace: true, search: (previous) => ({ ...previous, slide: index }) });
    setOverviewOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (printMode) return;
      if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
        event.preventDefault();
        goToSlide(safeIndex + 1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goToSlide(safeIndex - 1);
      } else if (event.key.toLowerCase() === "g") {
        setOverviewOpen((open) => !open);
      } else if (event.key.toLowerCase() === "f") {
        void toggleFullscreen();
      } else if (event.key === "Escape") {
        setOverviewOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [printMode, safeIndex]);

  async function toggleFullscreen() {
    if (!document.fullscreenElement) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        setIsFullscreen(false);
      }
      return;
    }
    await document.exitFullscreen();
  }

  const openPrintView = () => window.open("/?print=1", "_blank", "noopener,noreferrer");

  const printMarkup = (
    <main className="jobaways-print-deck">
      {jobawaysSlides.map((slide, index) => (
        <div className="jobaways-print-page" key={slide.id}>
          <SlideArtwork id={slide.id} index={index} />
        </div>
      ))}
    </main>
  );

  if (printMode) return printMarkup;

  const scaleStyle = { "--slide-scale": scale } as CSSProperties;

  return (
    <main className={`deck-shell${isFullscreen ? " deck-shell--fullscreen" : ""}`}>
      <header className="deck-toolbar">
        <div className="deck-brand">
          <span className="deck-brand__mark"><Sun aria-hidden="true" /></span>
          <span>Jobaways</span>
          <span className="deck-brand__divider" />
          <span className="deck-brand__kind">PITCH</span>
        </div>
        <div className="deck-toolbar__center"><span>{String(safeIndex + 1).padStart(2, "0")}</span><span className="deck-toolbar__slash">/</span><span>{String(slideCount).padStart(2, "0")}</span><span className="deck-toolbar__title">{activeSlide?.label}</span></div>
        <div className="deck-toolbar__actions">
          <Button type="button" variant="ghost" size="icon" className={`deck-toolbar__icon${overviewOpen ? " is-active" : ""}`} aria-label="Show all slides" title="All slides" onClick={() => setOverviewOpen((open) => !open)}>
            <Grid2X2 aria-hidden="true" />
          </Button>
          <Button type="button" variant="ghost" size="icon" className="deck-toolbar__icon" aria-label="Print or save as PDF" title="Print / save as PDF" onClick={openPrintView}>
            <FileDown aria-hidden="true" />
          </Button>
          <Button type="button" variant="ghost" size="icon" className="deck-toolbar__icon" aria-label={isFullscreen ? "Exit full screen" : "Enter full screen"} title={isFullscreen ? "Exit full screen" : "Full screen"} onClick={() => void toggleFullscreen()}>
            <Maximize aria-hidden="true" />
          </Button>
        </div>
      </header>

      <div className="deck-workspace">
        <aside className="deck-rail" aria-label="Slide navigation">
          <div className="deck-rail__header"><span>SLIDES</span><span>{String(slideCount).padStart(2, "0")}</span></div>
          <nav className="deck-rail__list">
            {jobawaysSlides.map((slide, index) => (
              <Button key={slide.id} type="button" variant="ghost" className={`deck-rail-item${safeIndex === index ? " is-active" : ""}`} aria-current={safeIndex === index ? "true" : undefined} onClick={() => goToSlide(index)}>
                <span className="deck-rail-item__image"><img src={slide.thumbnail} alt={slide.thumbnailAlt} /></span>
                <span className="deck-rail-item__meta"><span>{String(index + 1).padStart(2, "0")}</span><strong>{slide.label}</strong></span>
                <span className="deck-rail-item__title">{slide.title}</span>
              </Button>
            ))}
          </nav>
          <div className="deck-rail__footer"><span>INVESTOR + PARTNER BRIEF</span><span>CONCEPT</span></div>
        </aside>

        {overviewOpen ? (
          <DeckOverview onSelect={goToSlide} />
        ) : (
          <section className="deck-stage" ref={stageRef} aria-label="Current slide">
            <div className="deck-stage__surface" style={scaleStyle}>
              <div
                className="deck-stage__artboard"
                onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }}
                onTouchEnd={(event) => {
                  const start = touchStart.current;
                  const end = event.changedTouches[0]?.clientX;
                  if (start !== null && end !== undefined && Math.abs(start - end) > 48) goToSlide(safeIndex + (end < start ? 1 : -1));
                  touchStart.current = null;
                }}
              >
                {activeSlide ? <SlideArtwork id={activeSlide.id} index={safeIndex} /> : null}
              </div>
            </div>
            <div className="deck-stage__navigation">
              <Button type="button" variant="outline" size="icon" aria-label="Previous slide" title="Previous slide" disabled={safeIndex === 0} onClick={() => goToSlide(safeIndex - 1)}>
                <ChevronLeft aria-hidden="true" />
              </Button>
              <div className="deck-stage__progress" aria-label={`Slide ${safeIndex + 1} of ${slideCount}`}>
                {jobawaysSlides.map((slide, index) => (
                  <button key={slide.id} type="button" aria-label={`Go to slide ${index + 1}: ${slide.label}`} aria-current={index === safeIndex ? "step" : undefined} onClick={() => goToSlide(index)} />
                ))}
              </div>
              <Button type="button" variant="outline" size="icon" aria-label="Next slide" title="Next slide" disabled={safeIndex === slideCount - 1} onClick={() => goToSlide(safeIndex + 1)}>
                <ChevronRight aria-hidden="true" />
              </Button>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}