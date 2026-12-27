import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  SEVEN_LAYERS,
  TENTANG_INTRO,
  TENTANG_MISI,
  TENTANG_VISI,
} from '../data/index.js';
import { pccLogoUrl } from '../lib/assets.js';
import {
  BentoContainer,
  BentoGrid,
  MOTION_DURATION,
  MOTION_EASE,
  SectionHeader,
  STAGGER_STEP,
  Tile,
  VIEWPORT_CONFIG,
} from './ui/index.js';
import { DotPattern } from './ui/Decorations.jsx';

export function TentangSection() {
  const [activeLayerId, setActiveLayerId] = useState(SEVEN_LAYERS[0].id);
  const layerButtonRefs = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  const activeLayer =
    SEVEN_LAYERS.find((layer) => layer.id === activeLayerId) ?? SEVEN_LAYERS[0];

  const handleLayerKeyDown = (event, index) => {
    const total = SEVEN_LAYERS.length;
    let nextIndex = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveLayerId(SEVEN_LAYERS[nextIndex].id);
      layerButtonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="tentang" className="pcc-section border-t-2 border-pcc-border bg-pcc-white">
      <BentoContainer>
        <SectionHeader
          title="Tentang PCC"
          description="Mengenal identitas, visi, misi, dan 7-Layers yang menjadi landasan UKM Polytechnic Computer Club."
        />

        <BentoGrid>
          {/* Baris 1: Meet PCC (8 desktop, 6 tablet) */}
          <Tile
            variant="base"
            colSpan={8}
            tabletSpan={6}
            padding="lg"
            revealProps={{ delay: 0 }}
            decoration={
              <DotPattern
                color="#03418C"
                className="absolute -right-3 -bottom-3 h-32 w-32 opacity-[0.09]"
              />
            }
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-pcc-ink sm:text-3xl">
                  {TENTANG_INTRO.title}
                </h3>
                <p className="mt-2 font-display text-xl font-bold text-pcc-cobalt sm:text-2xl">
                  “{TENTANG_INTRO.tagline}”
                </p>
              </div>
              <p className="text-base leading-relaxed text-pcc-muted">
                {TENTANG_INTRO.description}
              </p>
            </div>
          </Tile>

          {/* Baris 1: Logo besar (4 desktop, 6 tablet) */}
          <Tile
            variant="soft"
            colSpan={4}
            tabletSpan={6}
            padding="lg"
            revealProps={{ delay: STAGGER_STEP }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              {pccLogoUrl ? (
                <img
                  src={pccLogoUrl}
                  alt="Logo UKM Polytechnic Computer Club"
                  loading="lazy"
                  className="h-36 w-36 object-contain lg:h-40 lg:w-40"
                />
              ) : (
                <span className="text-sm text-pcc-muted">[ISI: Logo PCC]</span>
              )}
              <p className="font-display text-sm font-bold text-pcc-primary">
                Politeknik Negeri Semarang
              </p>
            </div>
          </Tile>

          {/* Baris 2: Visi (5 desktop, 6 tablet) */}
          <Tile
            variant="primary"
            colSpan={5}
            tabletSpan={6}
            padding="lg"
            revealProps={{ delay: 0 }}
            decoration={
              pccLogoUrl ? (
                <img
                  src={pccLogoUrl}
                  alt=""
                  loading="lazy"
                  className="absolute -right-10 -bottom-10 h-52 w-52 object-contain opacity-[0.08] brightness-0 invert"
                />
              ) : null
            }
          >
            <div className="flex h-full flex-col justify-between gap-5">
              <h3 className="font-display text-2xl font-bold text-pcc-white">
                Visi
              </h3>
              <p className="text-base leading-relaxed text-pcc-soft sm:text-lg">
                {TENTANG_VISI}
              </p>
            </div>
          </Tile>

          {/* Baris 2: Misi (7 desktop, 6 tablet) */}
          <Tile
            variant="base"
            colSpan={7}
            tabletSpan={6}
            padding="lg"
            revealProps={{ delay: STAGGER_STEP }}
          >
            <div className="flex h-full flex-col gap-5">
              <h3 className="font-display text-2xl font-bold text-pcc-ink">
                Misi
              </h3>
              <ol className="flex flex-col gap-3.5">
                {TENTANG_MISI.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-pcc-soft font-display text-sm font-bold text-pcc-primary"
                    >
                      {idx + 1}
                    </span>
                    <span className="text-base leading-relaxed text-pcc-muted">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Tile>

          {/* Baris 3: 7-Layers PCC interaktif (12 desktop, 6 tablet) */}
          <Tile
            variant="soft"
            colSpan={12}
            tabletSpan={6}
            padding="lg"
            revealProps={{ delay: 0 }}
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-2xl font-bold text-pcc-ink">
                  7-Layers PCC
                </h3>
                <p className="text-sm text-pcc-muted sm:text-base">
                  Tujuh nilai landasan organisasi. Pilih salah satu lapisan untuk melihat
                  penjelasannya.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                {/* Tumpukan tujuh lapisan interaktif — tersusun dari bawah ke atas */}
                <motion.div
                  role="tablist"
                  aria-label="Nilai 7-Layers PCC"
                  aria-orientation="vertical"
                  initial={prefersReducedMotion ? false : 'hidden'}
                  whileInView="visible"
                  viewport={VIEWPORT_CONFIG}
                  variants={{
                    hidden: {},
                    visible: {},
                  }}
                  className="flex flex-col gap-1.5 lg:col-span-7"
                >
                  {SEVEN_LAYERS.map((layer, index) => {
                    const isSelected = layer.id === activeLayer.id;
                    const reverseOrder = SEVEN_LAYERS.length - 1 - index;
                    return (
                      <motion.button
                        key={layer.id}
                        ref={(el) => {
                          layerButtonRefs.current[index] = el;
                        }}
                        type="button"
                        role="tab"
                        id={`layer-tab-${layer.id}`}
                        aria-selected={isSelected}
                        tabIndex={isSelected ? 0 : -1}
                        onClick={() => setActiveLayerId(layer.id)}
                        onKeyDown={(event) => handleLayerKeyDown(event, index)}
                        style={{ '--layer-accent': layer.accent }}
                        variants={
                          prefersReducedMotion
                            ? undefined
                            : {
                                hidden: { opacity: 0, y: 24 },
                                visible: {
                                  opacity: 1,
                                  y: 0,
                                  transition: {
                                    duration: MOTION_DURATION,
                                    ease: MOTION_EASE,
                                    delay: reverseOrder * STAGGER_STEP,
                                  },
                                },
                              }
                        }
                        className={`pcc-layer-btn flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 rounded-[12px] border px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? 'is-active border-pcc-primary bg-pcc-primary text-pcc-white'
                            : 'border-pcc-border bg-pcc-white text-pcc-ink hover:border-pcc-cobalt hover:bg-pcc-surface'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] font-display text-xs font-bold tabular-nums ${
                              isSelected
                                ? 'bg-pcc-white/20 text-pcc-white'
                                : 'bg-pcc-soft text-pcc-primary'
                            }`}
                          >
                            0{layer.number}
                          </span>
                          <span className="font-display text-base font-bold sm:text-lg">
                            {layer.name}
                          </span>
                        </span>

                        {isSelected && (
                          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-pcc-white">
                            <span>Aktif</span>
                            <svg
                              aria-hidden="true"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polyline points="9 18 15 12 9 6" />
                            </svg>
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </motion.div>

                {/* Panel penjelasan lapisan terpilih — spotlight biru PCC */}
                <div className="lg:col-span-5">
                  <div
                    role="tabpanel"
                    id={`layer-panel-${activeLayer.id}`}
                    aria-labelledby={`layer-tab-${activeLayer.id}`}
                    tabIndex={0}
                    className="on-blue relative flex h-full min-h-[260px] flex-col justify-between gap-6 overflow-clip rounded-[16px] bg-pcc-primary p-6 text-pcc-white lg:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-2 -bottom-6 select-none font-display text-[8.5rem] font-bold leading-none text-pcc-white/[0.08] tabular-nums"
                    >
                      0{activeLayer.number}
                    </span>

                    <div className="relative z-10 flex flex-col gap-5">
                      {/* Motif tujuh garis bertumpuk (DESIGN.md §5) */}
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-1.5"
                      >
                        {SEVEN_LAYERS.map((layer) => (
                          <span
                            key={layer.id}
                            className="h-1.5 flex-1 rounded-full transition-colors"
                            style={{
                              backgroundColor:
                                layer.id === activeLayer.id
                                  ? '#FFFFFF'
                                  : 'rgba(255, 255, 255, 0.24)',
                            }}
                          />
                        ))}
                      </div>

                      <div>
                        <h4 className="font-display text-3xl font-bold text-pcc-white lg:text-4xl">
                          {activeLayer.name}
                        </h4>
                        <p className="mt-4 text-base leading-relaxed text-pcc-soft">
                          {activeLayer.description}
                        </p>
                      </div>
                    </div>

                    <p className="border-t border-pcc-white/20 pt-4 text-sm font-medium text-pcc-soft tabular-nums">
                      Layer {activeLayer.number} dari {SEVEN_LAYERS.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Tile>
        </BentoGrid>
      </BentoContainer>
    </section>
  );
}
