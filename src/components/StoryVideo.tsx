import { useEffect, useRef, useState } from "react";
import { CaseTerms } from "./TermText";
import { SceneArt } from "./film/scenes";
import styles from "./StoryFilm.module.css";

type Props = {
  paragraphs: string[];
  seed: string;
  label?: string;
  playLabel?: string;
  film?:
    | "overview"
    | "twist"
    | "coach"
    | "coach-twist"
    | "atc"
    | "atc-twist"
    | "acton"
    | "acton-twist"
    | "codebreaker"
    | "codebreaker-twist"
    | "cold-chain"
    | "cold-chain-twist"
    | "navigation"
    | "navigation-twist"
    | "robotics-engineer"
    | "robotics-engineer-twist"
    | "airplane-manufacturer"
    | "airplane-manufacturer-twist"
    | "electoral-college"
    | "electoral-college-twist"
    | "gerrymandering"
    | "gerrymandering-twist"
    | "family-trip"
    | "family-trip-twist"
    | "wildfire"
    | "wildfire-twist"
    | "payroll-2-0"
    | "payroll-2-0-twist"
    | "nuclear-waste"
    | "nuclear-waste-twist"
    | "house-plans"
    | "house-plans-twist"
    | "travel-planner"
    | "travel-planner-twist"
    | "cinema"
    | "cinema-twist";
  /** File prefix inside audioBase. Defaults to the film name. */
  clip?: string;
  /** Null plays the illustrated scenes with no audio track. */
  audioBase?: string | null;
  onWatched?: () => void;
};

/** Photo-film cases use a case slug as `film` but mp3s are named overview-0 / twist-0. */
function caseIdFromSeed(seed: string): string {
  return seed.replace(/-twist$/, "");
}

function narrationClipName(film: string, seed: string, clip?: string): string {
  if (clip) return clip;
  if (film === "overview" || film === "twist") return film;
  if (seed.includes("twist") || film.endsWith("-twist")) return "twist";
  return "overview";
}

export function StoryVideo({
  paragraphs,
  seed,
  label = "Illustrated story",
  playLabel = "Watch the story",
  film: filmProp,
  clip,
  audioBase,
  onWatched,
}: Props) {
  const film = filmProp ?? (seed.includes("twist") ? "twist" : "overview");
  const clipName = narrationClipName(film, seed, clip);
  const audioRoot = audioBase === undefined ? "/audio/driving-age" : audioBase;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showText, setShowText] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [watched, setWatched] = useState(false);
  const [overlay, setOverlay] = useState(true);
  const [narration, setNarration] = useState(audioRoot !== null);
  const [fraction, setFraction] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener?.("change", apply);
    return () => mq.removeEventListener?.("change", apply);
  }, []);

  useEffect(() => {
    if (!playing || narration) return;
    const words = paragraphs[index]?.split(/\s+/).length ?? 20;
    const ms = Math.min(14000, Math.max(7000, words * 320));
    const timer = window.setTimeout(() => {
      if (index >= paragraphs.length - 1) {
        setPlaying(false);
        if (!watched) {
          setWatched(true);
          onWatched?.();
        }
      } else {
        setIndex((n) => n + 1);
      }
    }, ms);
    return () => window.clearTimeout(timer);
  }, [playing, index, paragraphs, narration, onWatched, watched]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !narration) return;
    if (!audioRoot) return;
    const next = `${audioRoot}/${clipName}-${index}.mp3`;
    if (audio.dataset.clip !== next) {
      audio.src = next;
      audio.dataset.clip = next;
      setFraction(0);
    }
    audio.playbackRate = speed;
    if (!playing) {
      audio.pause();
      return;
    }
    void audio.play().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setNarration(false);
    });
  }, [playing, index, clipName, narration, audioRoot, speed]);

  function finishOrAdvance() {
    if (index >= paragraphs.length - 1) {
      setPlaying(false);
      setFraction(1);
      if (!watched) {
        setWatched(true);
        onWatched?.();
      }
    } else {
      setIndex((n) => n + 1);
    }
  }

  function cue(at: number) {
    const audio = audioRef.current;
    if (!audio || !narration) return;
    if (!audioRoot) return;
    const next = `${audioRoot}/${clipName}-${at}.mp3`;
    if (audio.dataset.clip !== next) {
      audio.src = next;
      audio.dataset.clip = next;
      setFraction(0);
    }
    void audio.play().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setNarration(false);
    });
  }

  function play() {
    setOverlay(false);
    if (reduced) setShowText(true);
    const at = index >= paragraphs.length - 1 && !playing ? 0 : index;
    if (at !== index) {
      setIndex(0);
      setFraction(0);
      if (audioRef.current) audioRef.current.dataset.clip = "";
    }
    setPlaying(true);
    cue(at);
  }

  function showFrame(at: number) {
    const next = Math.max(0, Math.min(paragraphs.length - 1, at));
    setOverlay(false);
    setFraction(0);
    if (audioRef.current) audioRef.current.dataset.clip = "";
    setIndex(next);
  }

  function replay() {
    setPlaying(false);
    setFraction(0);
    setIndex(0);
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      if (index !== 0) audio.dataset.clip = "";
    }
  }

  const caption = paragraphs[index] ?? "";
  const progress = ((index + (narration ? fraction : playing ? 0.4 : 1)) / paragraphs.length) * 100;

  return (
    <div className={styles.film}>
      <div className={styles.screen}>
        <SceneArt index={index} film={film} />
        {overlay && (
          <button type="button" className={styles.play} onClick={play}>
            <span className={styles.icon}>▶</span>
            <span>{reduced ? "Read the story" : playLabel}</span>
          </button>
        )}
        <audio
          ref={audioRef}
          preload="none"
          hidden
          onEnded={finishOrAdvance}
          onTimeUpdate={() => {
            const audio = audioRef.current;
            if (!audio || !Number.isFinite(audio.duration) || audio.duration === 0) return;
            setFraction(audio.currentTime / audio.duration);
          }}
          onError={() => {
            if (audioRef.current?.dataset.clip) setNarration(false);
          }}
        />
      </div>
      <div className={styles.caption}>
        <span className={styles.kicker}>
          <CaseTerms caseId={caseIdFromSeed(seed)} text={label} />
        </span>
        <CaseTerms caseId={caseIdFromSeed(seed)} text={caption} />
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.ctl} onClick={() => (playing ? setPlaying(false) : play())}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" className={styles.ctl} onClick={() => showFrame(index - 1)} disabled={index === 0}>
          Previous
        </button>
        <button type="button" className={styles.ctl} onClick={() => showFrame(index + 1)} disabled={index >= paragraphs.length - 1}>
          Next
        </button>
        <button type="button" className={styles.ctl} onClick={replay}>
          Replay
        </button>
        {([1, 1.25, 1.5, 2] as const).map((rate) => (
          <button
            key={rate}
            type="button"
            className={styles.ctl}
            aria-pressed={speed === rate}
            onClick={() => setSpeed(rate)}
          >
            {rate}×
          </button>
        ))}
        <div className={styles.scrub} aria-hidden="true">
          <div className={styles.fill} style={{ width: `${progress}%` }} />
        </div>
        <span className={styles.count}>
          {index + 1}/{paragraphs.length}
        </span>
        <button
          type="button"
          className={styles.ctl}
          aria-pressed={showText || reduced}
          onClick={() => setShowText((v) => !v)}
        >
          {showText || reduced ? "Hide text" : "Read it instead"}
        </button>
      </div>
      {(showText || reduced) && (
        <div className={styles.transcript} style={{ padding: "4px 20px 12px" }}>
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>
              <CaseTerms caseId={caseIdFromSeed(seed)} text={p} />
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
