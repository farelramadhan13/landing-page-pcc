import { useEffect, useRef, useState } from 'react';
import {
  BENDAHARA_LIST,
  PENGURUS_PIMPINAN,
  PERIODE_STRUKTUR,
  SEKRETARIS_LIST,
  UNIT_TABS,
} from '../data/index.js';
import {
  BentoContainer,
  BentoGrid,
  SectionHeader,
  STAGGER_STEP,
  Tile,
} from './ui/index.js';
import { MegaphoneDecoration } from './ui/Decorations.jsx';
import { pccLogoUrl } from '../lib/assets.js';
import { MemberCard } from './MemberCard.jsx';

/**
 * Tentukan kolom seragam tiap kartu di unit agar semua anggota punya
 * bentuk kartu identik. Bila jumlah anggota ganjil (mis. HRD 5, Humas 3),
 * baris dilengkapi satu tile ringkasan unit agar grid tetap penuh tanpa ruang kosong.
 */
function getUnitGridConfig(count) {
  const needsSummaryTile = count % 2 !== 0;
  const totalCards = needsSummaryTile ? count + 1 : count;
  const desktopPerRow = totalCards % 4 === 0 ? 4 : 3;

  return {
    desktopSpan: 12 / desktopPerRow,
    tabletSpan: 3,
    needsSummaryTile,
  };
}

export function StrukturSection() {
  const [activeTabId, setActiveTabId] = useState(UNIT_TABS[0].id);
  const [hasSwitchedTab, setHasSwitchedTab] = useState(false);
  const tabRefs = useRef([]);
  const panelRefs = useRef({});

  useEffect(() => {
    // Sinkronkan panel non-aktif dengan hidden="until-found" dan tangani find-in-page
    const cleanups = [];
    for (const unit of UNIT_TABS) {
      const panel = panelRefs.current[unit.id];
      if (!panel) continue;
      if (unit.id === activeTabId) {
        panel.hidden = false;
      } else {
        panel.setAttribute('hidden', 'until-found');
      }

      const handleBeforeMatch = () => {
        setHasSwitchedTab(true);
        setActiveTabId(unit.id);
      };
      panel.addEventListener('beforematch', handleBeforeMatch);
      cleanups.push(() => panel.removeEventListener('beforematch', handleBeforeMatch));
    }
    return () => cleanups.forEach((fn) => fn());
  }, [activeTabId]);

  const handleTabKeyDown = (event, index) => {
    const total = UNIT_TABS.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % total;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const nextUnit = UNIT_TABS[nextIndex];
      setHasSwitchedTab(true);
      setActiveTabId(nextUnit.id);
      const nextButton = tabRefs.current[nextIndex];
      nextButton?.focus();
      nextButton?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const selectTab = (unitId, index) => {
    setHasSwitchedTab(true);
    setActiveTabId(unitId);
    tabRefs.current[index]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  return (
    <section
      id="struktur"
      className="on-blue pcc-section border-y-4 border-pcc-deep bg-pcc-primary text-pcc-white"
    >
      <BentoContainer>
        <SectionHeader
          title="Struktur Organisasi"
          description={`Pengurus inti serta jajaran divisi dan departemen UKM Polytechnic Computer Club periode ${PERIODE_STRUKTUR}.`}
          tone="dark"
        />

        {/* Pengurus Inti (DESIGN.md §6) */}
        <BentoGrid>
          {/* Baris 1: Administrator (4) + Sekum (4) + Peran + toa (4) */}
          {PENGURUS_PIMPINAN.map((member, idx) => (
            <MemberCard
              key={member.name}
              member={member}
              colSpan={4}
              tabletSpan={3}
              revealProps={{ delay: idx * STAGGER_STEP }}
            />
          ))}

          <Tile
            variant="deep"
            colSpan={4}
            tabletSpan={6}
            padding="lg"
            revealProps={{ delay: STAGGER_STEP * 2 }}
            className="border-pcc-white/15"
            decoration={
              <MegaphoneDecoration
                color="#FFFFFF"
                className="absolute -right-4 -bottom-4 h-32 w-32 opacity-[0.14]"
              />
            }
          >
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-pcc-white">
                  Sinergi Penggerak PCC
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-pcc-soft">
                  Administrator, Sekretaris Umum, Sekretaris, dan Bendahara menjaga koordinasi
                  administrasi, keuangan, serta arah gerak seluruh divisi dan departemen.
                </p>
              </div>
              <p className="text-sm font-medium text-pcc-soft/90">
                Periode {PERIODE_STRUKTUR}
              </p>
            </div>
          </Tile>

          {/* Baris 2: Sekretaris 1-3 (4+4+4 desktop, 2+2+2 tablet) */}
          {SEKRETARIS_LIST.map((member, idx) => (
            <MemberCard
              key={member.name}
              member={member}
              colSpan={4}
              tabletSpan={2}
              revealProps={{ delay: idx * STAGGER_STEP }}
            />
          ))}

          {/* Baris 3: Bendahara 1-3 (4+4+4 desktop, 2+2+2 tablet) */}
          {BENDAHARA_LIST.map((member, idx) => (
            <MemberCard
              key={member.name}
              member={member}
              colSpan={4}
              tabletSpan={2}
              revealProps={{ delay: idx * STAGGER_STEP }}
            />
          ))}
        </BentoGrid>

        {/* Unit lain dalam Tab (agar halaman tetap ringkas) */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-xl font-bold text-pcc-white">
              Litbang, Divisi &amp; Departemen
            </h3>
            <p className="text-sm text-pcc-soft">
              Pilih unit di bawah untuk melihat jajaran ketua dan staf periode {PERIODE_STRUKTUR}.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Unit struktur organisasi PCC"
            className="pcc-tablist flex items-center gap-1 overflow-x-auto border-b border-pcc-white/25 pb-0"
          >
            {UNIT_TABS.map((unit, index) => {
              const isSelected = unit.id === activeTabId;
              return (
                <button
                  key={unit.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${unit.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => selectTab(unit.id, index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className="pcc-tab shrink-0 cursor-pointer whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors"
                >
                  {unit.label}
                </button>
              );
            })}
          </div>

          <div className="grid">
            {UNIT_TABS.map((unit) => {
              const isSelected = unit.id === activeTabId;
              const { desktopSpan, tabletSpan, needsSummaryTile } =
                getUnitGridConfig(unit.members.length);

              return (
                <div
                  key={unit.id}
                  ref={(el) => {
                    panelRefs.current[unit.id] = el;
                  }}
                  role="tabpanel"
                  aria-labelledby={`tab-${unit.id}`}
                  tabIndex={isSelected ? 0 : undefined}
                  hidden={!isSelected}
                  className="col-start-1 row-start-1"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-bold text-pcc-white">
                        {unit.fullName}
                      </h4>
                      <span className="text-xs font-medium text-pcc-soft tabular-nums">
                        {unit.members.length} pengurus
                      </span>
                    </div>

                    <BentoGrid>
                      {unit.members.map((member, idx) => {
                        const perRow = 12 / desktopSpan;
                        const revealProps = isSelected
                          ? {
                              mode: hasSwitchedTab ? 'mount' : 'scroll',
                              delay: (idx % perRow) * STAGGER_STEP,
                            }
                          : null;
                        return (
                          <MemberCard
                            key={`${unit.id}-${member.name}-${
                              isSelected && hasSwitchedTab ? activeTabId : 'init'
                            }`}
                            member={member}
                            colSpan={desktopSpan}
                            tabletSpan={tabletSpan}
                            revealProps={revealProps}
                          />
                        );
                      })}

                      {needsSummaryTile && (
                        <Tile
                          key={`${unit.id}-summary-${
                            isSelected && hasSwitchedTab ? activeTabId : 'init'
                          }`}
                          variant="deep"
                          colSpan={desktopSpan}
                          tabletSpan={tabletSpan}
                          padding="lg"
                          revealProps={
                            isSelected
                              ? {
                                  mode: hasSwitchedTab ? 'mount' : 'scroll',
                                  delay:
                                    (unit.members.length % (12 / desktopSpan)) *
                                    STAGGER_STEP,
                                }
                              : null
                          }
                          className="border-pcc-white/15"
                          decoration={
                            pccLogoUrl ? (
                              <img
                                src={pccLogoUrl}
                                alt=""
                                loading="lazy"
                                className="absolute -right-10 -bottom-10 h-44 w-44 object-contain opacity-[0.08] brightness-0 invert"
                              />
                            ) : null
                          }
                        >
                          <div className="flex h-full flex-col justify-between gap-4">
                            <div>
                              <h5 className="font-display text-2xl font-bold text-pcc-white">
                                {unit.fullName}
                              </h5>
                              <p className="mt-2 text-sm leading-relaxed text-pcc-soft">
                                {unit.members.length} pengurus aktif UKM Polytechnic
                                Computer Club.
                              </p>
                            </div>
                            <p className="text-sm font-medium text-pcc-soft/90">
                              Periode {PERIODE_STRUKTUR}
                            </p>
                          </div>
                        </Tile>
                      )}
                    </BentoGrid>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </BentoContainer>
    </section>
  );
}
