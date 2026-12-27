import { Reveal } from './Reveal.jsx';

/**
 * Header bagian yang langsung ke inti tanpa label kecil (eyebrow) di atas judul.
 * Judul besar di kiri dan satu kalimat pengantar sejajar di kanan pada desktop,
 * ditutup garis bawah horizontal sebagai jangkar struktur tiap bagian.
 */
export function SectionHeader({
  title,
  description,
  tone = 'light',
}) {
  const isDark = tone === 'dark';

  return (
    <Reveal
      className={`mb-8 flex flex-col gap-3 border-b pb-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12 ${
        isDark ? 'border-pcc-white/20' : 'border-pcc-border'
      }`}
    >
      <h2
        className={`pcc-heading-section shrink-0 ${
          isDark ? 'text-pcc-white' : 'text-pcc-ink'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`max-w-[52ch] text-base leading-relaxed lg:text-right ${
            isDark ? 'text-pcc-soft' : 'text-pcc-muted'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
