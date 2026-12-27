/**
 * Wadah halaman maksimal 1200px sesuai DESIGN.md.
 */
export function BentoContainer({ as: Tag = 'div', className = '', children, ...props }) {
  return (
    <Tag className={`pcc-container ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}

const MOBILE_COLS = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
};

/**
 * Grid Bento responsif sesuai DESIGN.md:
 * - Desktop (lg): 12 kolom
 * - Tablet (md): 6 kolom
 * - Ponsel: 1 kolom (atau 2 kolom untuk Galeri via mobileCols={2})
 * - Gap: 16px (gap-4)
 * - Tinggi baris otomatis: minmax(180px, auto)
 *
 * Setiap baris harus genap 12 kolom pada desktop dan 6 kolom pada tablet.
 */
export function BentoGrid({
  as: Tag = 'div',
  mobileCols = 1,
  rowHeight = 'minmax(180px, auto)',
  compact = false,
  className = '',
  style,
  children,
  ...props
}) {
  const mobileColClass = MOBILE_COLS[mobileCols] ?? MOBILE_COLS[1];
  const resolvedRowHeight = compact ? 'auto' : rowHeight;

  return (
    <Tag
      className={`pcc-bento-grid grid ${mobileColClass} gap-4 md:grid-cols-6 lg:grid-cols-12 ${className}`.trim()}
      style={{ '--bento-row-height': resolvedRowHeight, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
