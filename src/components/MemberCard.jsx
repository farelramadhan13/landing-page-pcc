import { Tile } from './ui/index.js';
import { getAnggotaPhoto } from '../lib/assets.js';

function getInitials(name) {
  return name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/**
 * Kartu pengurus seragam dengan foto rasio 4:5 (DESIGN.md §6).
 * Poster STO 2026/2027 (638x1011) diposisikan dengan object-[50%_100%] agar
 * strip header logo di bagian atas terpotong rapi sementara wajah, bahu, dan
 * pita nama pada poster tetap utuh.
 * Jika foto tidak ditemukan di assets/img/anggota, tampilkan inisial nama.
 */
export function MemberCard({
  member,
  colSpan = 4,
  tabletSpan = 2,
  mobileSpan = 1,
  revealProps = null,
}) {
  const photoUrl = getAnggotaPhoto(member.photoFile);

  return (
    <Tile
      as="article"
      variant="base"
      colSpan={colSpan}
      tabletSpan={tabletSpan}
      mobileSpan={mobileSpan}
      padding="none"
      revealProps={revealProps}
      className="pcc-media-card flex-col"
    >
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-clip bg-pcc-soft">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={`Foto ${member.name}, ${member.role}`}
            loading="lazy"
            className="pcc-media-img object-[50%_100%]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-pcc-primary text-pcc-white">
            <span className="font-display text-4xl font-bold tracking-wide">
              {getInitials(member.name)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <h3 className="min-w-0 break-words font-display text-lg font-bold leading-snug text-pcc-ink">
          {member.name}
        </h3>
        {member.isLead ? (
          <span className="inline-flex w-fit items-center rounded-full bg-pcc-primary px-2.5 py-0.5 text-xs font-medium text-pcc-white">
            {member.role}
          </span>
        ) : (
          <span className="text-xs font-medium text-pcc-cobalt">
            {member.role}
          </span>
        )}
      </div>
    </Tile>
  );
}
