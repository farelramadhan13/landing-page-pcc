import { Reveal } from './Reveal.jsx';

const DESKTOP_COL_SPAN = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  5: 'lg:col-span-5',
  6: 'lg:col-span-6',
  7: 'lg:col-span-7',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  10: 'lg:col-span-10',
  11: 'lg:col-span-11',
  12: 'lg:col-span-12',
};

const TABLET_COL_SPAN = {
  1: 'md:col-span-1',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-4',
  5: 'md:col-span-5',
  6: 'md:col-span-6',
};

const MOBILE_COL_SPAN = {
  1: 'col-span-1',
  2: 'col-span-2',
};

const DESKTOP_ROW_SPAN = {
  1: 'lg:row-span-1',
  2: 'lg:row-span-2',
  3: 'lg:row-span-3',
  4: 'lg:row-span-4',
};

const TABLET_ROW_SPAN = {
  1: 'md:row-span-1',
  2: 'md:row-span-2',
  3: 'md:row-span-3',
  4: 'md:row-span-4',
};

const VARIANT_CLASSES = {
  base: 'bg-pcc-white border border-pcc-border text-pcc-ink',
  soft: 'bg-pcc-soft border border-pcc-border text-pcc-ink',
  primary: 'on-blue bg-pcc-primary border border-pcc-primary text-pcc-white',
  deep: 'on-blue bg-pcc-deep border border-pcc-deep text-pcc-white',
  dark: 'on-blue bg-pcc-dark border border-pcc-dark text-pcc-white',
  media: 'on-blue bg-pcc-deep border border-pcc-border text-pcc-white pcc-media-card',
  bare: 'text-pcc-ink',
};

const DARK_VARIANTS = new Set(['primary', 'deep', 'dark', 'media']);

const PADDING_CLASSES = {
  none: 'p-0',
  compact: 'p-4',
  default: 'p-6',
  lg: 'p-6 lg:p-8',
};

/**
 * Tile dasar untuk BentoGrid sesuai DESIGN.md:
 * - Radius 20px (rounded-[20px])
 * - Padding default 24px (p-6)
 * - Meregang setinggi barisnya (h-full)
 * - overflow-clip agar sudut tetap bersih tanpa membuat scroll container
 * - Slot dekorasi maksimal satu elemen per tile, otomatis aria-hidden="true"
 */
export function Tile({
  as: Tag = 'div',
  variant = 'base',
  colSpan = 12,
  tabletSpan = 6,
  mobileSpan = 1,
  rowSpan = 1,
  tabletRowSpan,
  padding,
  interactive = false,
  decoration = null,
  reveal = false,
  revealProps = null,
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.base;
  const resolvedPadding =
    padding ?? (variant === 'media' || variant === 'bare' ? 'none' : 'default');
  const paddingClass = PADDING_CLASSES[resolvedPadding] ?? PADDING_CLASSES.default;

  const spanClasses = [
    MOBILE_COL_SPAN[mobileSpan] ?? MOBILE_COL_SPAN[1],
    TABLET_COL_SPAN[tabletSpan] ?? TABLET_COL_SPAN[6],
    DESKTOP_COL_SPAN[colSpan] ?? DESKTOP_COL_SPAN[12],
    rowSpan > 1 ? DESKTOP_ROW_SPAN[rowSpan] : '',
    tabletRowSpan && tabletRowSpan > 1 ? TABLET_ROW_SPAN[tabletRowSpan] : '',
  ]
    .filter(Boolean)
    .join(' ');

  const isDark = DARK_VARIANTS.has(variant);
  const interactiveClass = interactive
    ? [
        'cursor-pointer transition-colors duration-200',
        isDark
          ? 'hover:bg-pcc-deep focus-visible:outline-2 focus-visible:outline-pcc-white focus-visible:outline-offset-2'
          : 'hover:border-pcc-cobalt focus-visible:outline-2 focus-visible:outline-pcc-cobalt focus-visible:outline-offset-2',
      ].join(' ')
    : '';

  const needsInnerLayer = decoration !== null;
  const tileClassName =
    `relative flex h-full min-w-0 flex-col overflow-clip rounded-[20px] ${variantClass} ${paddingClass} ${spanClasses} ${interactiveClass} ${className}`.trim();

  const innerContent = (
    <>
      {needsInnerLayer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 select-none overflow-clip"
        >
          {decoration}
        </div>
      )}
      {needsInnerLayer ? (
        <div className="relative z-10 flex h-full min-w-0 flex-col">{children}</div>
      ) : (
        children
      )}
    </>
  );

  if (reveal || revealProps) {
    return (
      <Reveal
        as={Tag}
        className={tileClassName}
        {...(revealProps ?? {})}
        {...props}
      >
        {innerContent}
      </Reveal>
    );
  }

  return (
    <Tag className={tileClassName} {...props}>
      {innerContent}
    </Tag>
  );
}
