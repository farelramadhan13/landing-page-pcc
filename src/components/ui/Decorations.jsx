/**
 * Pola titik dekoratif (DESIGN.md §5). Selalu aria-hidden="true".
 */
export function DotPattern({ color = 'currentColor', className = '' }) {
  return (
    <svg
      aria-hidden="true"
      width="132"
      height="132"
      viewBox="0 0 132 132"
      fill="none"
      className={className}
    >
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 6 }).map((__, col) => (
          <circle
            key={`${row}-${col}`}
            cx={11 + col * 22}
            cy={11 + row * 22}
            r="3"
            fill={color}
          />
        ))
      )}
    </svg>
  );
}

/**
 * Ilustrasi toa (megafon) dekoratif sesuai DESIGN.md §5. Selalu aria-hidden="true".
 */
export function MegaphoneDecoration({ color = 'currentColor', className = '' }) {
  return (
    <svg
      aria-hidden="true"
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      className={className}
    >
      <path
        d="M90 22L44 42H26C21.5817 42 18 45.5817 18 50V66C18 70.4183 21.5817 74 26 74H44L90 94C93.3137 95.4428 97 93.0124 97 89.397V26.603C97 22.9876 93.3137 20.5572 90 22Z"
        stroke={color}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M36 74L42 100C42.6 102.5 44.8 104 47.4 104H52C55.3 104 57.7 100.8 56.8 97.6L50 74"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M105 46L113 42M106 58H115M105 70L113 74"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
