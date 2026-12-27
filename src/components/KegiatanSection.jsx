import { KEGIATAN_LIST } from '../data/index.js';
import { getDocPhoto } from '../lib/assets.js';
import {
  BentoContainer,
  BentoGrid,
  SectionHeader,
  STAGGER_STEP,
  Tile,
} from './ui/index.js';

function FeaturedEventCard({ item, delay = 0 }) {
  const photoUrl = getDocPhoto(item.photoFile);

  return (
    <Tile
      as="article"
      variant="media"
      colSpan={6}
      tabletSpan={6}
      rowSpan={2}
      padding="none"
      revealProps={{ delay }}
      className="min-h-[340px] lg:min-h-0"
    >
      <div className="relative h-full w-full flex-1">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={item.alt}
            loading="lazy"
            className="pcc-media-img object-center"
          />
        ) : (
          <div className="flex h-full min-h-[340px] items-center justify-center bg-pcc-deep p-6 text-sm text-pcc-soft">
            [ISI: Foto {item.title}]
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(2, 40, 89, 0.94) 0%, rgba(2, 40, 89, 0.52) 48%, rgba(2, 40, 89, 0.1) 100%)',
          }}
        />

        <div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-2.5 p-6 lg:p-8">
          <h3 className="font-display text-3xl font-bold leading-tight text-pcc-white lg:text-4xl">
            {item.title}
          </h3>
          <p className="pcc-line-clamp-2 text-sm leading-relaxed text-pcc-soft sm:text-base">
            {item.description}
          </p>
          <time
            dateTime={item.isoDate}
            className="mt-1 inline-flex items-center rounded-full bg-pcc-white/95 px-3 py-1 text-xs font-medium text-pcc-primary tabular-nums"
          >
            {item.date}
          </time>
        </div>
      </div>
    </Tile>
  );
}

function HorizontalEventCard({ item, delay = 0 }) {
  const photoUrl = getDocPhoto(item.photoFile);

  return (
    <Tile
      as="article"
      variant="base"
      colSpan={6}
      tabletSpan={3}
      padding="none"
      revealProps={{ delay }}
      className="pcc-media-card"
    >
      <div className="flex h-full w-full flex-col lg:flex-row lg:items-stretch">
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-clip bg-pcc-soft lg:aspect-auto lg:w-[46%] lg:self-stretch">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={item.alt}
              loading="lazy"
              className="pcc-media-img object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 text-sm text-pcc-muted">
              [ISI: Foto {item.title}]
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-3 p-5 lg:p-6">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-xl font-bold leading-snug text-pcc-ink">
              {item.title}
            </h3>
            <p className="pcc-line-clamp-2 text-sm leading-relaxed text-pcc-muted">
              {item.description}
            </p>
          </div>
          <time
            dateTime={item.isoDate}
            className="text-xs font-medium text-pcc-cobalt tabular-nums"
          >
            {item.date}
          </time>
        </div>
      </div>
    </Tile>
  );
}

function CompactEventCard({ item, delay = 0 }) {
  const photoUrl = getDocPhoto(item.photoFile);

  return (
    <Tile
      as="article"
      variant="base"
      colSpan={3}
      tabletSpan={3}
      padding="none"
      revealProps={{ delay }}
      className="pcc-media-card"
    >
      <div className="flex h-full w-full flex-col">
        <div className="relative aspect-[4/3] w-full shrink-0 overflow-clip bg-pcc-soft">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={item.alt}
              loading="lazy"
              className="pcc-media-img object-center"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 text-sm text-pcc-muted">
              [ISI: Foto {item.title}]
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2.5 p-5">
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-lg font-bold leading-snug text-pcc-ink">
              {item.title}
            </h3>
            <p className="pcc-line-clamp-2 text-sm leading-relaxed text-pcc-muted">
              {item.description}
            </p>
          </div>
          <time
            dateTime={item.isoDate}
            className="text-xs font-medium text-pcc-cobalt tabular-nums"
          >
            {item.date}
          </time>
        </div>
      </div>
    </Tile>
  );
}

export function KegiatanSection() {
  return (
    <section id="kegiatan" className="pcc-section bg-pcc-white">
      <BentoContainer>
        <SectionHeader
          title="Kegiatan"
          description="Rangkaian program kerja, berbagi ilmu, dan pengabdian masyarakat UKM Polytechnic Computer Club sepanjang tahun 2026."
        />

        <BentoGrid>
          {KEGIATAN_LIST.map((item, idx) => {
            const delay = idx < 3 ? idx * STAGGER_STEP : (idx - 3) * STAGGER_STEP;
            if (item.variant === 'featured') {
              return <FeaturedEventCard key={item.id} item={item} delay={delay} />;
            }
            if (item.variant === 'horizontal') {
              return <HorizontalEventCard key={item.id} item={item} delay={delay} />;
            }
            return <CompactEventCard key={item.id} item={item} delay={delay} />;
          })}
        </BentoGrid>
      </BentoContainer>
    </section>
  );
}
