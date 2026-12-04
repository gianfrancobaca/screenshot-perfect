import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Heart, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { giftContent, letterText } from "@/content";
import filledHeartAsset from "@/assets/heart-filled.png.asset.json";
import outlineHeartAsset from "@/assets/heart-outline.png.asset.json";
import snoopyAsset from "@/assets/snoopy-hearts.png.asset.json";
import monkeyAsset from "@/assets/curious-george-heart.png.asset.json";

const letterDecorations = [
  { className: "letter-decoration--one", kind: "filled" },
  { className: "letter-decoration--two", kind: "outline" },
  { className: "letter-decoration--three", kind: "filled" },
  { className: "letter-decoration--four", kind: "outline" },
  { className: "letter-decoration--five", kind: "filled" },
  { className: "letter-decoration--six", kind: "outline" },
  { className: "letter-decoration--seven", kind: "filled" },
  { className: "letter-decoration--eight", kind: "outline" },
  { className: "letter-decoration--nine", kind: "filled" },
];

const fallingHeartPositions = [5, 18, 30, 43, 57, 70, 84];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: giftContent.metadata.title },
      { name: "description", content: giftContent.metadata.description },
      { property: "og:title", content: giftContent.metadata.socialTitle },
      { property: "og:description", content: giftContent.metadata.socialDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type GiftView = "report" | "envelope" | "letter";

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function Index() {
  const [view, setView] = useState<GiftView>("report");
  const [envelopeOpening, setEnvelopeOpening] = useState(false);
  const [typedCharacters, setTypedCharacters] = useState(0);
  const [letterComplete, setLetterComplete] = useState(false);
  const [showFallingHearts, setShowFallingHearts] = useState(false);
  const [activeSticker, setActiveSticker] = useState<string | null>(null);
  const transitionTimer = useRef<number | null>(null);
  const typingTimer = useRef<number | null>(null);
  const fallingTimer = useRef<number | null>(null);
  const stickerTimer = useRef<number | null>(null);

  useEffect(() => {
    if (view !== "letter") return;

    setTypedCharacters(0);
    setLetterComplete(false);
    setShowFallingHearts(false);

    if (prefersReducedMotion()) {
      setTypedCharacters(letterText.length);
      setLetterComplete(true);
      return;
    }

    let cursor = 0;
    const typeDelay = Math.max(12, Math.floor(6600 / letterText.length));
    const timerId = window.setInterval(() => {
      cursor += 1;
      setTypedCharacters(cursor);

      if (cursor >= letterText.length) {
        window.clearInterval(timerId);
        typingTimer.current = null;
        setLetterComplete(true);
        setShowFallingHearts(true);
        fallingTimer.current = window.setTimeout(() => setShowFallingHearts(false), 2800);
      }
    }, typeDelay);
    typingTimer.current = timerId;

    return () => {
      window.clearInterval(timerId);
      if (typingTimer.current === timerId) typingTimer.current = null;
    };
  }, [view]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
      if (typingTimer.current !== null) window.clearInterval(typingTimer.current);
      if (fallingTimer.current !== null) window.clearTimeout(fallingTimer.current);
      if (stickerTimer.current !== null) window.clearTimeout(stickerTimer.current);
    };
  }, []);

  const openLetter = () => {
    if (prefersReducedMotion()) {
      setView("letter");
      return;
    }

    setEnvelopeOpening(true);
    setView("envelope");
    transitionTimer.current = window.setTimeout(() => setView("letter"), 1500);
  };

  const skipWriting = () => {
    if (typingTimer.current !== null) {
      window.clearInterval(typingTimer.current);
      typingTimer.current = null;
    }
    setTypedCharacters(letterText.length);
    setLetterComplete(true);

    if (prefersReducedMotion()) return;

    setShowFallingHearts(true);
    if (fallingTimer.current !== null) window.clearTimeout(fallingTimer.current);
    fallingTimer.current = window.setTimeout(() => setShowFallingHearts(false), 2800);
  };

  const returnToReport = () => {
    if (typingTimer.current !== null) window.clearInterval(typingTimer.current);
    if (fallingTimer.current !== null) window.clearTimeout(fallingTimer.current);
    setShowFallingHearts(false);
    setEnvelopeOpening(false);
    setView("report");
    window.scrollTo(0, 0);
  };

  const tapSticker = (sticker: string) => {
    setActiveSticker(`${sticker}-${Date.now()}`);
    if (stickerTimer.current !== null) window.clearTimeout(stickerTimer.current);
    stickerTimer.current = window.setTimeout(() => setActiveSticker(null), 900);
  };

  return (
    <>
      {view !== "letter" && (
        <div
          className={`report-layer ${view === "envelope" ? "report-layer--fading" : ""}`}
          aria-hidden={view === "envelope"}
        >
          <ReportPage onOpen={openLetter} />
        </div>
      )}
      {view === "envelope" && <Envelope opening={envelopeOpening} />}
      {view === "letter" && (
        <LetterPage
          typedCharacters={typedCharacters}
          letterComplete={letterComplete}
          showFallingHearts={showFallingHearts}
          activeSticker={activeSticker}
          onSkip={skipWriting}
          onBack={returnToReport}
          onStickerTap={tapSticker}
        />
      )}
    </>
  );
}

function ReportPage({ onOpen }: { onOpen: () => void }) {
  const report = giftContent.report;

  return (
    <main className="gift-report-screen" aria-label={report.reportLabel}>
      <article className="report-sheet">
        <header className="report-header">
          <div className="report-header__main">
            <p className="report-institution">{report.institution}</p>
            <h1 className="report-title">{report.title}</h1>
          </div>
          <div className="report-record" aria-label={report.recordLabel}>
            <p className="report-record__item">
              <span>{report.recordLabel}</span>
              <span className="report-record__value">{report.recordNumber}</span>
            </p>
            <p className="report-record__item">
              <span>{report.dateLabel}</span>
              <span className="report-record__value">{report.date}</span>
            </p>
          </div>
        </header>

        <section className="report-facts" aria-labelledby="report-facts-heading">
          <h2 className="report-section-title" id="report-facts-heading">
            {report.factsTitle}
          </h2>
          <div className="report-facts__grid">
            {report.facts.map((fact) => (
              <div className="report-fact" key={fact.label}>
                <span className="report-fact__label">{fact.label}</span>
                <span className="report-fact__value">{fact.value}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="report-sections">
          <section className="report-section" aria-labelledby="report-reason-heading">
            <h2 className="report-section__heading" id="report-reason-heading">
              {report.reasonTitle}
            </h2>
            <p className="report-copy">{report.reason}</p>
          </section>

          <section className="report-section" aria-labelledby="report-results-heading">
            <h2 className="report-section__heading" id="report-results-heading">
              {report.resultsTitle}
            </h2>
            <div className="result-list">
              {report.results.map((result, index) => (
                <div className="result-row" key={result.label}>
                  <div className="result-row__topline">
                    <span className="result-row__label">{result.label}</span>
                    <span className="result-row__result">{result.result}</span>
                  </div>
                  <div className="result-row__meterline">
                    <div
                      className="result-track"
                      role="progressbar"
                      aria-label={`${result.label}: ${result.result}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={result.percentage}
                      aria-valuetext={`${result.percentage}% — ${result.result}`}
                    >
                      <div
                        className="result-fill"
                        style={
                          {
                            "--score-width": `${result.percentage}%`,
                            "--score-delay": `${index * 150}ms`,
                          } as CSSProperties
                        }
                      />
                    </div>
                    <span className="result-row__percentage">{result.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="report-section" aria-labelledby="report-diagnosis-heading">
            <h2 className="report-section__heading" id="report-diagnosis-heading">
              {report.diagnosisTitle}
            </h2>
            <p className="report-copy">{report.diagnosis}</p>
          </section>

          <section className="report-section" aria-labelledby="report-recommendations-heading">
            <h2 className="report-section__heading" id="report-recommendations-heading">
              {report.recommendationsTitle}
            </h2>
            <ul className="recommendations">
              {report.recommendations.map((recommendation) => (
                <li key={recommendation}>{recommendation}</li>
              ))}
            </ul>
          </section>
        </div>

        <footer className="report-closing">
          <div className="report-closing__action">
            <Button
              type="button"
              variant="letter"
              className="open-letter-button"
              onClick={onOpen}
            >
              <Mail aria-hidden="true" />
              <span>{report.openLetter}</span>
            </Button>
          </div>
          <div className="approval-stamp-wrap">
            <div className="approval-stamp" aria-label={report.stamp}>
              <Heart className="approval-stamp__heart" aria-hidden="true" />
              <span className="approval-stamp__word">{report.stamp}</span>
            </div>
            <div className="report-signature">
              <p className="report-signature__name">{report.signature}</p>
              <p className="report-signature__note">{report.signatureNote}</p>
            </div>
          </div>
        </footer>
      </article>
    </main>
  );
}

function Envelope({ opening }: { opening: boolean }) {
  return (
    <div
      className="envelope-stage"
      role="status"
      aria-label={giftContent.transition.envelopeLabel}
    >
      <div className={`envelope-scene ${opening ? "envelope-scene--opening" : ""}`}>
        <div className="envelope-paper" aria-hidden="true" />
        <div className="envelope-body" aria-hidden="true" />
        <div className="envelope-flap" aria-hidden="true" />
        <div className="envelope-heart" aria-label={giftContent.transition.heartLabel}>
          ♥
        </div>
      </div>
    </div>
  );
}

function StickerButton({
  label,
  src,
  position,
  placed,
  active,
  onClick,
}: {
  label: string;
  src: string;
  position: "top" | "bottom";
  placed: boolean;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="decoration"
      size="icon"
      aria-label={label}
      onClick={onClick}
      className={`letter-sticker letter-sticker--${position}${placed ? " letter-sticker--placed" : ""}${active ? " letter-sticker--active" : ""}`}
    >
      <img className="letter-sticker__image" src={src} alt="" />
      <span className="sticker-heart-burst" aria-hidden="true" style={{ "--heart-drift": "-16px" } as CSSProperties}>
        ♥
      </span>
      <span className="sticker-heart-burst" aria-hidden="true" style={{ "--heart-drift": "4px" } as CSSProperties}>
        ♥
      </span>
      <span className="sticker-heart-burst" aria-hidden="true" style={{ "--heart-drift": "20px" } as CSSProperties}>
        ♥
      </span>
    </Button>
  );
}

function LetterPage({
  typedCharacters,
  letterComplete,
  showFallingHearts,
  activeSticker,
  onSkip,
  onBack,
  onStickerTap,
}: {
  typedCharacters: number;
  letterComplete: boolean;
  showFallingHearts: boolean;
  activeSticker: string | null;
  onSkip: () => void;
  onBack: () => void;
  onStickerTap: (sticker: string) => void;
}) {
  const letter = giftContent.letter;
  const isSnoopyActive = activeSticker?.startsWith("snoopy-") ?? false;
  const isMonkeyActive = activeSticker?.startsWith("monkey-") ?? false;

  return (
    <main className="letter-screen">
      <div className="letter-controls letter-controls--skip">
        {!letterComplete && (
          <Button type="button" variant="ghost" size="sm" className="letter-skip" onClick={onSkip}>
            {letter.skip}
          </Button>
        )}
      </div>
      <article className="letter-paper" aria-label={letter.paperLabel}>
        <span className="letter-tape letter-tape--left" aria-hidden="true" />
        <span className="letter-tape letter-tape--right" aria-hidden="true" />

        {letterDecorations.map((decoration, index) => (
          <img
            key={decoration.className}
            className={`letter-decoration ${decoration.className}`}
            style={{ "--decoration-size": `${18 + (index % 3) * 4}px` } as CSSProperties}
            src={decoration.kind === "filled" ? filledHeartAsset.url : outlineHeartAsset.url}
            alt=""
            aria-hidden="true"
          />
        ))}

        <StickerButton
          label={letter.stickers.monkey}
          src={monkeyAsset.url}
          position="top"
          placed={letterComplete}
          active={isMonkeyActive}
          onClick={() => onStickerTap("monkey")}
        />

        <section className="letter-copy" aria-label={letter.paperLabel} aria-live="polite">
          <p className="letter-prose">{letterText.slice(0, typedCharacters)}</p>
        </section>

        {letterComplete && (
          <footer className="letter-footer">
            <div className="letter-signature">
              <span className="letter-signature__text">{letter.signature}</span>
              <img className="letter-signature__heart" src={outlineHeartAsset.url} alt={letter.stickers.outlineHeart} />
            </div>
            <StickerButton
              label={letter.stickers.snoopy}
              src={snoopyAsset.url}
              position="bottom"
              placed={letterComplete}
              active={isSnoopyActive}
              onClick={() => onStickerTap("snoopy")}
            />
          </footer>
        )}
      </article>

      {letterComplete && (
        <div className="letter-controls">
          <Button type="button" variant="outline" className="letter-back-button" onClick={onBack}>
            <span>{letter.back}</span>
          </Button>
        </div>
      )}

      {showFallingHearts &&
        fallingHeartPositions.map((left, index) => (
          <span
            key={`${left}-${index}`}
            className="falling-heart"
            aria-hidden="true"
            style={
              {
                "--fall-x": `${left}%`,
                "--fall-size": `${18 + (index % 3) * 4}px`,
                "--fall-delay": `${index * 110}ms`,
                "--fall-drift": `${index % 2 === 0 ? 34 : -28}px`,
              } as CSSProperties
            }
          >
            ♥
          </span>
        ))}
    </main>
  );
}
