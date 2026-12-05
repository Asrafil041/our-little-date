import { useId } from 'react';
import type { CSSProperties } from 'react';

export type FlowerPalette = 'pink' | 'yellow' | 'blue' | 'white' | 'coral' | 'purple';
export type FlowerVariant = 'daisy' | 'rose' | 'hydrangea' | 'camellia';

interface FlowerIllustrationProps {
  palette: FlowerPalette;
  variant: FlowerVariant;
  className?: string;
  style?: CSSProperties;
}

const palettes: Record<FlowerPalette, { outer: string; inner: string; center: string; highlight: string; shadow: string }> = {
  pink: { outer: '#e98cab', inner: '#f7bfd0', center: '#f5c866', highlight: '#fff0f4', shadow: '#c95f83' },
  yellow: { outer: '#f1bd45', inner: '#ffe39a', center: '#bd773b', highlight: '#fff5cf', shadow: '#dc9633' },
  blue: { outer: '#7898d8', inner: '#b8c9ef', center: '#f0c66d', highlight: '#eef3ff', shadow: '#5576bd' },
  white: { outer: '#f6eee5', inner: '#fffaf1', center: '#e9b85d', highlight: '#ffffff', shadow: '#d9c4c2' },
  coral: { outer: '#ed8f7f', inner: '#ffc0a9', center: '#edc65c', highlight: '#fff0e8', shadow: '#ce665d' },
  purple: { outer: '#a58bcf', inner: '#d5c1ec', center: '#f0c879', highlight: '#f7f0ff', shadow: '#8068b0' },
};

/** Small self-contained SVG flower so the transition does not depend on remote images. */
export default function FlowerIllustration({ palette, variant, className = '', style }: FlowerIllustrationProps) {
  const colors = palettes[palette];
  const gradientId = `flower-center-${useId().replace(/:/g, '')}`;
  const petalCount = variant === 'daisy' ? 12 : variant === 'hydrangea' ? 10 : variant === 'camellia' ? 9 : 8;
  const innerCount = variant === 'daisy' ? 9 : 7;

  return (
    <svg
      className={`flower-illustration flower-illustration-${variant} ${className}`}
      style={style}
      viewBox="0 0 100 100"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={gradientId} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor={colors.highlight} />
          <stop offset="100%" stopColor={colors.center} />
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="88" rx="22" ry="5" fill={colors.shadow} opacity=".12" />

      {variant === 'hydrangea' ? (
        <g>
          {Array.from({ length: 7 }, (_, bloom) => {
            const angle = (bloom / 7) * Math.PI * 2;
            const cx = 50 + Math.cos(angle) * 20;
            const cy = 50 + Math.sin(angle) * 19;
            return (
              <g key={bloom} transform={`translate(${cx - 15} ${cy - 15})`}>
                {Array.from({ length: 4 }, (_, petal) => (
                  <ellipse
                    key={petal}
                    cx="15"
                    cy="6.5"
                    rx="5.7"
                    ry="7.8"
                    fill={petal % 2 ? colors.inner : colors.outer}
                    stroke={colors.highlight}
                    strokeOpacity=".42"
                    strokeWidth=".8"
                    transform={`rotate(${petal * 90} 15 15)`}
                  />
                ))}
                <circle cx="15" cy="15" r="2.8" fill={colors.center} />
              </g>
            );
          })}
        </g>
      ) : (
        <g>
          {Array.from({ length: petalCount }, (_, petal) => (
            <ellipse
              key={`outer-${petal}`}
              cx="50"
              cy={variant === 'daisy' ? '22' : '24'}
              rx={variant === 'daisy' ? '7.1' : '11.4'}
              ry={variant === 'daisy' ? '17.5' : '20'}
              fill={petal % 2 ? colors.inner : colors.outer}
              stroke={colors.highlight}
              strokeOpacity=".52"
              strokeWidth="1"
              transform={`rotate(${(petal / petalCount) * 360} 50 50)`}
            />
          ))}
          {variant !== 'daisy' && Array.from({ length: innerCount }, (_, petal) => (
            <ellipse
              key={`inner-${petal}`}
              cx="50"
              cy="35"
              rx="7.5"
              ry="13"
              fill={petal % 2 ? colors.outer : colors.inner}
              stroke={colors.highlight}
              strokeOpacity=".45"
              strokeWidth=".8"
              transform={`rotate(${(petal / innerCount) * 360 + 18} 50 50)`}
            />
          ))}
        </g>
      )}

      <circle cx="50" cy="50" r={variant === 'daisy' ? '10.5' : '9'} fill={`url(#${gradientId})`} />
      <circle cx="47" cy="47" r="2.2" fill="#fff9e9" opacity=".85" />
      {Array.from({ length: 7 }, (_, dot) => {
        const angle = (dot / 7) * Math.PI * 2;
        return (
          <circle
            key={`dot-${dot}`}
            cx={50 + Math.cos(angle) * 5.3}
            cy={50 + Math.sin(angle) * 5.3}
            r=".9"
            fill={colors.shadow}
            opacity=".65"
          />
        );
      })}
    </svg>
  );
}
