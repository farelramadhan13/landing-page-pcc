import {
  BentoContainer,
  BentoGrid,
  Reveal,
  STAGGER_STEP,
  Tile,
} from './ui/index.js';
import { DotPattern } from './ui/Decorations.jsx';
import { getDocPhoto, pccLogoUrl } from '../lib/assets.js';

const HERO_PHOTO = getDocPhoto('Salinan DSCF1132.webp');

export function HeroSection() {
  return (
    <section id="beranda" className="pcc-section bg-pcc-surface pt-10 lg:pt-12">
      <BentoContainer>
        <BentoGrid>
          {/* Baris 1-2: Judul + Tagline + Tombol (7 col desktop, 6 col tablet) */}
          <Tile
            variant="primary"
            colSpan={7}
            tabletSpan={6}
            rowSpan={2}
            padding="lg"
            decoration={
              pccLogoUrl ? (
                <img
                  src={pccLogoUrl}
                  alt=""
                  className="absolute -right-14 -bottom-16 h-64 w-64 object-contain opacity-[0.08] brightness-0 invert"
                />
              ) : null
            }
          >
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <Reveal as="h1" mode="mount" delay={0} className="pcc-heading-hero break-words text-pcc-white">
                  POLYTECHNIC COMPUTER CLUB
                </Reveal>
                <Reveal
                  as="p"
                  mode="mount"
                  delay={0.12}
                  className="mt-4 font-display text-xl font-bold text-pcc-soft sm:text-2xl"
                >
                  Share Your Knowledge!
                </Reveal>
              </div>

              <Reveal mode="mount" delay={0.24} className="flex flex-wrap items-center gap-3">
                <a
                  href="#tentang"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-pcc-white px-5 text-sm font-medium text-pcc-primary no-underline transition-colors hover:bg-pcc-soft"
                >
                  Kenali PCC
                </a>
                <a
                  href="#kegiatan"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-pcc-white/70 px-5 text-sm font-medium text-pcc-white no-underline transition-colors hover:bg-pcc-white/15"
                >
                  Lihat kegiatan
                </a>
              </Reveal>
            </div>
          </Tile>

          {/* Baris 1-2: Foto kegiatan (5 col desktop, 6 col tablet) */}
          <Tile
            variant="media"
            colSpan={5}
            tabletSpan={6}
            rowSpan={2}
            revealProps={{ mode: 'mount', delay: 0.36, y: 24 }}
            className="min-h-[260px] md:min-h-[340px] lg:min-h-0"
          >
            {HERO_PHOTO ? (
              <img
                src={HERO_PHOTO}
                alt="Kebersamaan pengurus dan anggota UKM Polytechnic Computer Club"
                className="pcc-media-img object-center"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6 text-sm text-pcc-soft">
                [ISI: Foto kegiatan PCC]
              </div>
            )}
          </Tile>

          {/* Baris 3: Sejak 14 Agustus 1992 (4 col desktop, 2 col tablet) */}
          <Tile
            variant="base"
            colSpan={4}
            tabletSpan={2}
            revealProps={{ delay: 0 }}
            decoration={
              <span className="absolute right-4 bottom-2 font-display text-6xl font-bold text-pcc-primary/[0.06]">
                &lt;/&gt;
              </span>
            }
          >
            <div className="flex h-full flex-col justify-end gap-1.5">
              <p className="font-display text-xl font-bold leading-snug text-pcc-ink lg:text-[1.75rem]">
                Sejak 14 Agustus 1992
              </p>
              <p className="text-sm text-pcc-muted">
                Politeknik Negeri Semarang
              </p>
            </div>
          </Tile>

          {/* Baris 3: Fokus: Teknologi & Inovasi (4 col desktop, 2 col tablet) */}
          <Tile
            variant="soft"
            colSpan={4}
            tabletSpan={2}
            revealProps={{ delay: STAGGER_STEP }}
            decoration={
              <span className="absolute right-4 bottom-2 font-mono text-6xl font-bold text-pcc-primary/[0.06]">
                &gt;_
              </span>
            }
          >
            <div className="flex h-full flex-col justify-end gap-1.5">
              <p className="font-display text-xl font-bold leading-snug text-pcc-ink lg:text-[1.75rem]">
                Teknologi &amp; Inovasi
              </p>
              <p className="text-sm text-pcc-muted">
                Fokus belajar, riset, dan karya
              </p>
            </div>
          </Tile>

          {/* Baris 3: Logo dengan pola titik (4 col desktop, 2 col tablet) */}
          <Tile
            variant="base"
            colSpan={4}
            tabletSpan={2}
            revealProps={{ delay: STAGGER_STEP * 2 }}
            decoration={
              <DotPattern
                color="#03418C"
                className="absolute -right-3 -bottom-3 h-28 w-28 opacity-[0.12]"
              />
            }
          >
            <div className="flex h-full items-center justify-center">
              {pccLogoUrl ? (
                <img
                  src={pccLogoUrl}
                  alt="Logo UKM Polytechnic Computer Club"
                  className="h-24 w-24 object-contain md:h-20 md:w-20 lg:h-28 lg:w-28"
                />
              ) : (
                <span className="text-sm text-pcc-muted">[ISI: Logo PCC]</span>
              )}
            </div>
          </Tile>
        </BentoGrid>
      </BentoContainer>
    </section>
  );
}
