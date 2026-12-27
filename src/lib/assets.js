/**
 * Helper pemuatan aset lokal dari folder root /assets/img.
 * Hanya aset yang aktif dipakai yang dibundel agar ukuran dist/ optimal saat deploy ke Vercel.
 * Nama file dipertahankan persis seperti aslinya (case-sensitive untuk server Linux/Vercel).
 */

import logoPcc from '../../assets/img/logo_pcc.webp';
import docHero from '../../assets/img/doc/Salinan DSCF1132.webp';
import docTechcomfest from '../../assets/img/doc/TECHCOMFEST.webp';
import docPccClass from '../../assets/img/doc/PCC_CLASS.webp';
import docGtp from '../../assets/img/doc/GTP.webp';
import docRaker1 from '../../assets/img/doc/RAKER(1).webp';
import docSidum from '../../assets/img/doc/SIDUM.webp';
import docRegen from '../../assets/img/doc/REGEN.webp';
import docFarewell1 from '../../assets/img/doc/FAREWELL(1).webp';
import docFarewell from '../../assets/img/doc/FAREWELL.webp';
import docRaker from '../../assets/img/doc/RAKER.webp';
import docDscf9481 from '../../assets/img/doc/Salinan DSCF9481.webp';
import docFarewell2 from '../../assets/img/doc/FAREWELL(2).webp';

const anggotaModules = import.meta.glob(
  [
    '/assets/img/anggota/*.webp',
    '!/assets/img/anggota/admin.webp',
    '!/assets/img/anggota/sekum.webp',
  ],
  {
    eager: true,
    import: 'default',
  }
);

function toFileNameMap(modules) {
  const map = {};
  for (const [path, url] of Object.entries(modules)) {
    const fileName = path.split('/').pop();
    if (fileName) {
      map[fileName] = url;
    }
  }
  return map;
}

export const anggotaAssets = toFileNameMap(anggotaModules);

export const docAssets = {
  'Salinan DSCF1132.webp': docHero,
  'TECHCOMFEST.webp': docTechcomfest,
  'PCC_CLASS.webp': docPccClass,
  'GTP.webp': docGtp,
  'RAKER(1).webp': docRaker1,
  'SIDUM.webp': docSidum,
  'REGEN.webp': docRegen,
  'FAREWELL(1).webp': docFarewell1,
  'FAREWELL.webp': docFarewell,
  'RAKER.webp': docRaker,
  'Salinan DSCF9481.webp': docDscf9481,
  'FAREWELL(2).webp': docFarewell2,
};

/** Logo resmi UKM PCC (assets/img/logo_pcc.webp) */
export const pccLogoUrl = logoPcc ?? null;

/** Ambil URL foto pengurus berdasarkan nama file persis di assets/img/anggota/ */
export function getAnggotaPhoto(fileName) {
  return anggotaAssets[fileName] ?? null;
}

/** Ambil URL foto dokumentasi berdasarkan nama file persis di assets/img/doc/ */
export function getDocPhoto(fileName) {
  return docAssets[fileName] ?? null;
}
