import { memo } from 'react';

const PATTERN_TOKENS = [
  '2', '4', '6', '8', '10',
  '5', '15', '20', '25',
  '30', '40', '50',
  '100', '200', '300', '400',
  '1000', '2000', '3000', '4000',
  '+2', '+5', '+10', '+100', '-10'
];

const FLOATING_ITEMS = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  num: PATTERN_TOKENS[i % PATTERN_TOKENS.length],
  left: `${(i * 4.2 + (i % 3) * 3) % 94 + 2}%`,
  top: `${(i * 13 + (i % 5) * 7) % 90 + 4}%`,
  animationDelay: `${-(i * 1.4)}s`,
  animationDuration: `${14 + (i % 6) * 3}s`,
  fontSize: `${1.8 + (i % 4) * 0.65}rem`,
  opacity: 0.09 + (i % 4) * 0.025
}));

const FloatingNumbers = () => {
  return (
    <div className="floating-numbers" aria-hidden="true">
      {FLOATING_ITEMS.map(n => (
        <div
          key={n.id}
          className="floating-number"
          style={{
            left: n.left,
            top: n.top,
            animationDelay: n.animationDelay,
            animationDuration: n.animationDuration,
            fontSize: n.fontSize,
            opacity: n.opacity
          }}
        >
          {n.num}
        </div>
      ))}
    </div>
  );
};

export default memo(FloatingNumbers);
