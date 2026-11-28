/* The real mark from public/assets/logo.svg, split into its two parts: the
   loop that passes through the tag, and the filled tag itself. */

const LOOP_LEFT = 'M626.08 283.15C514.01 283.15 575.14 525.11 626.08 525.11';
const LOOP_RIGHT = 'M626.08 283.15C738.14 283.15 677.01 525.11 626.08 525.11';
const TAG =
  'M837.184 425.181L837.335 425.213L837.442 425.324L938.562 531.124L938.2 531.47L938.652 531.685L715.062 1002.06L714.836 1002.54L714.373 1002.29L455.563 862.97L455.233 862.792L455.311 862.426L535.491 485.176L535.534 484.973L535.707 484.86L666.409 399.982C669.484 418.798 666.546 440.973 653.789 464.54C645.813 459.358 636.296 456.345 626.075 456.345C597.943 456.345 575.137 479.151 575.137 507.283C575.137 535.416 597.943 558.222 626.075 558.222C654.208 558.222 677.014 535.416 677.014 507.283C677.014 502.807 676.435 498.465 675.351 494.328C697.251 460.784 704.126 426.182 700.087 396.037L837.184 425.181Z';

/* Menu-bar template glyph. The loop alone, thickened so it survives 16px. */
export function LoopGlyph({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 250 250" aria-hidden="true" fill="none">
      <path d={LOOP_LEFT} stroke="currentColor" strokeWidth="46" strokeLinecap="round" transform="translate(-501 -279)" />
      <path d={LOOP_RIGHT} stroke="currentColor" strokeWidth="46" strokeLinecap="round" transform="translate(-501 -279)" />
    </svg>
  );
}

/* The whole mark. Used by the launch, where the loop draws itself. */
export function MulaMark({ drawn }: { drawn: boolean }) {
  return (
    <svg className={`launch-logo${drawn ? ' on' : ''}`} viewBox="420 260 560 770" aria-label="Mula" role="img">
      <g className="launch-loop">
        <path d={LOOP_LEFT} pathLength={1} />
        <path d={LOOP_RIGHT} pathLength={1} />
      </g>
      <path className="launch-tag" d={TAG} />
    </svg>
  );
}
