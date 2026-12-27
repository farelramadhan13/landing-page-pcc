import { useEffect, useRef, useState } from 'react';
import { GALERI_ITEMS } from '../data/index.js';
import { getDocPhoto } from '../lib/assets.js';
import {
  BentoContainer,
  BentoGrid,
  SectionHeader,
  STAGGER_STEP,
  Tile,
} from './ui/index.js';
import { MegaphoneDecoration } from './ui/Decorations.jsx';

export function GaleriSection() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const dialogRef = useRef(null);
  const triggerRefs = useRef([]);

  const activeItem = selectedIndex !== null ? GALERI_ITEMS[selectedIndex] : null;
  const activePhotoUrl = activeItem ? getDocPhoto(activeItem.photoFile) : null;

  const openLightbox = (index) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  const showPrev = () => {
    setSelectedIndex((curr) =>
      curr === null ? 0 : (curr - 1 + GALERI_ITEMS.length) % GALERI_ITEMS.length
    );
  };

  const showNext = () => {
    setSelectedIndex((curr) =>
      curr === null ? 0 : (curr + 1) % GALERI_ITEMS.length
    );
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleDialogClose = () => {
    const lastIndex = selectedIndex;
    setSelectedIndex(null);
    if (lastIndex !== null) {
      requestAnimationFrame(() => {
        triggerRefs.current[lastIndex]?.focus();
      });
    }
  };

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      closeLightbox();
    }
  };

  return (
    <section id="galeri" className="pcc-section border-t-2 border-pcc-border bg-pcc-soft">
      <BentoContainer>
        <SectionHeader
          title="Galeri"
          description="Potret kebersamaan dari dokumentasi Farewell dan Rapat Kerja UKM Polytechnic Computer Club."
        />

        {/* Desktop 12 col, Tablet 6 col, Ponsel 2 col (utama penuh) */}
        <BentoGrid mobileCols={2}>
          {GALERI_ITEMS.map((item, index) => {
            const photoUrl = getDocPhoto(item.photoFile);
            const isFeatured = Boolean(item.featured);

            return (
              <Tile
                key={item.id}
                variant="media"
                colSpan={isFeatured ? 6 : 3}
                tabletSpan={isFeatured ? 6 : 3}
                mobileSpan={isFeatured ? 2 : 1}
                rowSpan={isFeatured ? 2 : 1}
                padding="none"
                revealProps={{
                  y: 0,
                  scale: 0.96,
                  delay: index * STAGGER_STEP,
                }}
                className={
                  isFeatured
                    ? 'min-h-[260px] sm:min-h-[340px] lg:min-h-0'
                    : 'min-h-[150px] sm:min-h-[180px]'
                }
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`Perbesar foto ${item.title}`}
                  className="on-blue pcc-tile-btn group relative flex h-full w-full cursor-pointer flex-col text-left"
                >
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={item.alt}
                      loading="lazy"
                      className="pcc-media-img object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-pcc-deep p-4 text-sm text-pcc-soft">
                      [ISI: Foto {item.title}]
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isFeatured
                        ? 'linear-gradient(to top, rgba(2, 40, 89, 0.88) 0%, rgba(2, 40, 89, 0.12) 55%, rgba(2, 40, 89, 0) 100%)'
                        : 'linear-gradient(to top, rgba(2, 40, 89, 0.84) 0%, rgba(2, 40, 89, 0) 58%)',
                    }}
                  />

                  <span
                    className={`absolute inset-x-0 bottom-0 flex flex-col gap-0.5 ${
                      isFeatured ? 'p-5 lg:p-6' : 'p-3.5'
                    }`}
                  >
                    <span
                      className={`font-display font-bold leading-snug text-pcc-white ${
                        isFeatured ? 'text-xl lg:text-2xl' : 'text-sm sm:text-base'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="text-xs font-medium text-pcc-soft">
                      {item.category}
                    </span>
                  </span>
                </button>
              </Tile>
            );
          })}

          {/* Banner penuh: toa + "Share Your Knowledge!" (DESIGN.md §6) */}
          <Tile
            variant="primary"
            colSpan={12}
            tabletSpan={6}
            mobileSpan={2}
            padding="lg"
            revealProps={{ y: 24, delay: STAGGER_STEP }}
          >
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center lg:px-4">
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[16px] bg-pcc-white/15 sm:h-20 sm:w-20">
                  <MegaphoneDecoration
                    color="#FFFFFF"
                    className="h-11 w-11 sm:h-14 sm:w-14"
                  />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold leading-tight text-pcc-white sm:text-3xl lg:text-4xl">
                    Share Your Knowledge!
                  </p>
                  <p className="mt-1.5 text-sm text-pcc-soft sm:text-base">
                    Belajar, berbagi, dan bertumbuh bersama UKM Polytechnic Computer Club.
                  </p>
                </div>
              </div>
            </div>
          </Tile>
        </BentoGrid>
      </BentoContainer>

      {/* Lightbox native <dialog> */}
      <dialog
        ref={dialogRef}
        onClose={handleDialogClose}
        onClick={handleBackdropClick}
        aria-labelledby="lightbox-title"
        className="pcc-lightbox m-auto max-h-[92dvh] w-[min(94dvw,960px)] overflow-hidden rounded-[20px] border border-pcc-white/15 bg-pcc-dark p-0 text-pcc-white shadow-2xl"
      >
        {activeItem && (
          <div className="on-blue flex max-h-[92dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-pcc-white/15 px-5 py-3.5">
              <div className="min-w-0">
                <h3
                  id="lightbox-title"
                  className="truncate font-display text-base font-bold text-pcc-white sm:text-lg"
                >
                  {activeItem.title}
                </h3>
                <p className="text-xs text-pcc-soft">
                  {activeItem.category} ({selectedIndex + 1} / {GALERI_ITEMS.length})
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={closeLightbox}
                aria-label="Tutup pratinjau foto"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-pcc-white/30 bg-pcc-white/10 text-pcc-white transition-colors hover:bg-pcc-white/20"
              >
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-pcc-dark p-4 sm:p-6">
              {activePhotoUrl ? (
                <img
                  src={activePhotoUrl}
                  alt={activeItem.alt}
                  className="max-h-[62dvh] w-auto max-w-full rounded-[12px] object-contain"
                />
              ) : (
                <p className="text-sm text-pcc-soft">[ISI: Foto {activeItem.title}]</p>
              )}
            </div>

            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-pcc-white/15 px-5 py-3.5 sm:flex-row sm:items-center">
              <p className="text-sm text-pcc-soft">{activeItem.caption}</p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto sebelumnya"
                  className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-pcc-white/30 bg-pcc-white/10 px-3.5 text-sm font-medium text-pcc-white transition-colors hover:bg-pcc-white/20 sm:flex-initial"
                >
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-pcc-white/30 bg-pcc-white/10 px-3.5 text-sm font-medium text-pcc-white transition-colors hover:bg-pcc-white/20 sm:flex-initial"
                >
                  <span>Berikutnya</span>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
