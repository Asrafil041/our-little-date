import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import FlowerIllustration from './intro/FlowerIllustration';
import type { FlowerPalette, FlowerVariant } from './intro/FlowerIllustration';

type IntroStage = 'idle' | 'opening' | 'burst' | 'falling' | 'done';

interface FlowerParticle {
  id: number;
  palette: FlowerPalette;
  variant: FlowerVariant;
  size: number;
  dx?: number;
  dy?: number;
  left?: number;
  duration: number;
  delay: number;
  sway?: number;
  rotation?: number;
}

const flowerPalettes: FlowerPalette[] = ['pink', 'yellow', 'blue', 'white', 'coral', 'purple'];
const flowerVariants: FlowerVariant[] = ['rose', 'daisy', 'hydrangea', 'camellia'];

// Different flower sizes, colors, and directions create a fuller, bouquet-like burst.
const burstFlowers: FlowerParticle[] = Array.from({ length: 20 }, (_, index) => {
  const angle = (index / 20) * Math.PI * 2 - Math.PI / 2;
  const radius = 145 + (index % 4) * 34;
  return {
    id: index,
    palette: flowerPalettes[(index * 5 + 1) % flowerPalettes.length],
    variant: flowerVariants[index % flowerVariants.length],
    size: 66 + (index % 4) * 11,
    dx: Math.cos(angle) * radius,
    dy: Math.sin(angle) * (radius * 0.82),
    duration: 1.45 + (index % 3) * 0.08,
    delay: (index % 5) * 0.035,
    rotation: (index % 2 === 0 ? 1 : -1) * (90 + (index % 4) * 35),
  };
});

// Flowers fall as complete blossoms, not tiny text symbols or emoji petals.
const fallingFlowers: FlowerParticle[] = Array.from({ length: 20 }, (_, index) => ({
  id: index,
  palette: flowerPalettes[(index * 5 + 3) % flowerPalettes.length],
  variant: flowerVariants[(index + 1) % flowerVariants.length],
  size: 56 + (index % 5) * 9,
  left: (index * 47 + 5) % 100,
  duration: 2.85 + (index % 4) * 0.18,
  delay: (index % 6) * 0.075,
  sway: (index % 2 === 0 ? 1 : -1) * (28 + (index % 4) * 14),
  rotation: (index % 2 === 0 ? 1 : -1) * (220 + (index % 4) * 45),
}));

interface LetterIntroProps {
  onComplete: () => void;
  recipientName: string;
}

export default function LetterIntro({ onComplete, recipientName }: LetterIntroProps) {
  const [stage, setStage] = useState<IntroStage>('idle');
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(media.matches);
    const listener = (event: MediaQueryListEvent) => setReduceMotion(event.matches);
    media.addEventListener?.('change', listener);
    return () => media.removeEventListener?.('change', listener);
  }, []);

  useEffect(() => {
    if (stage === 'idle' || stage === 'done') return;
    const durations: Record<Exclude<IntroStage, 'idle' | 'done'>, number> = {
      opening: reduceMotion ? 150 : 1050,
      burst: reduceMotion ? 150 : 1750,
      falling: reduceMotion ? 150 : 3900,
    };
    const next: Record<Exclude<IntroStage, 'idle' | 'done'>, IntroStage> = {
      opening: 'burst',
      burst: 'falling',
      falling: 'done',
    };
    const timer = window.setTimeout(() => {
      const nextStage = next[stage];
      setStage(nextStage);
      if (nextStage === 'done') onComplete();
    }, durations[stage]);
    return () => window.clearTimeout(timer);
  }, [stage, reduceMotion, onComplete]);

  const start = () => {
    if (stage === 'idle') setStage('opening');
  };

  return (
    <main className={`intro-screen intro-stage-${stage}`} aria-label="Surat spesial">
      <div className="intro-grain" />
      <div className="intro-glow intro-glow-one" />
      <div className="intro-glow intro-glow-two" />
      <div className="intro-topline"><span>✦</span> A LITTLE SOMETHING FOR YOU <span>✦</span></div>

      <div className={`letter-scene ${stage !== 'idle' ? 'letter-is-opening' : ''}`}>
        <div className="letter-sparkle sparkle-one">✧</div>
        <div className="letter-sparkle sparkle-two">♡</div>
        <div className="letter-sparkle sparkle-three">✦</div>
        <button
          type="button"
          className="envelope-button"
          onClick={start}
          disabled={stage !== 'idle'}
          aria-label="Buka surat spesial"
        >
          <span className="envelope-shadow" />
          <span className="envelope-back" />
          <span className="letter-paper">
            <span className="paper-flower">✿</span>
            <span className="paper-kicker">A NOTE FOR YOU</span>
            <span className="paper-title">Dear {recipientName || 'My Love'},</span>
            <span className="paper-line" />
            <span className="paper-copy">You make ordinary days feel a little more special.</span>
            <span className="paper-heart">♡</span>
          </span>
          <span className="envelope-front-left" />
          <span className="envelope-front-right" />
          <span className="envelope-front-bottom" />
          <span className="envelope-flap" />
          <span className="envelope-seal">♡</span>
        </button>
        {stage === 'idle' && <div className="tap-hint"><span className="tap-dot" /> Tap the letter to open <span>♡</span></div>}
        {stage === 'opening' && <div className="opening-caption">A little surprise is waiting...</div>}
      </div>

      <div className="intro-bottomline">MADE WITH A LITTLE EXTRA LOVE <span>♥</span></div>

      {stage === 'burst' && (
        <div className="flower-burst" aria-hidden="true">
          {burstFlowers.map((flower) => (
            <span
              className="burst-flower"
              key={flower.id}
              style={{
                '--dx': `${flower.dx}px`,
                '--dy': `${flower.dy}px`,
                '--delay': `${flower.delay}s`,
                '--size': `${flower.size}px`,
                '--rotation': `${flower.rotation}deg`,
                '--duration': `${flower.duration}s`,
              } as CSSProperties}
            >
              <FlowerIllustration palette={flower.palette} variant={flower.variant} />
            </span>
          ))}
        </div>
      )}

      {(stage === 'falling' || stage === 'done') && (
        <div className="falling-flowers" aria-hidden="true">
          {fallingFlowers.map((flower) => (
            <span
              className="falling-flower"
              key={`fall-${flower.id}`}
              style={{
                '--left': `${flower.left}%`,
                '--duration': `${flower.duration}s`,
                '--delay': `${flower.delay}s`,
                '--sway': `${flower.sway}px`,
                '--size': `${flower.size}px`,
                '--rotation': `${flower.rotation}deg`,
              } as CSSProperties}
            >
              <FlowerIllustration palette={flower.palette} variant={flower.variant} />
            </span>
          ))}
        </div>
      )}

      {stage === 'falling' && <div className="flower-wash" aria-hidden="true" />}
    </main>
  );
}
