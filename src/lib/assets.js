/**
 * Helper pemuatan aset lokal dari folder root /assets/img menggunakan import.meta.glob.
 * Nama file dipertahankan persis seperti aslinya (termasuk spasi, tanda kurung, dan huruf besar).
 */

const logoModules = import.meta.glob('/assets/img/*.{webp,png,jpg,jpeg,JPG,JPEG,svg}', {
  eager: true,
  import: 'default',
});

const anggotaModules = import.meta.glob('/assets/img/anggota/*.{webp,png,jpg,jpeg,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

const docModules = import.meta.glob('/assets/img/doc/*.{webp,png,jpg,jpeg,JPG,JPEG}', {
  eager: true,
  import: 'default',
});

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

export const logoAssets = toFileNameMap(logoModules);
export const anggotaAssets = toFileNameMap(anggotaModules);
export const docAssets = toFileNameMap(docModules);

/** Logo resmi UKM PCC (assets/img/logo_pcc.webp) */
export const pccLogoUrl = logoAssets['logo_pcc.webp'] ?? null;

/** Ambil URL foto pengurus berdasarkan nama file persis di assets/img/anggota/ */
export function getAnggotaPhoto(fileName) {
  return anggotaAssets[fileName] ?? null;
}

/** Ambil URL foto dokumentasi berdasarkan nama file persis di assets/img/doc/ */
export function getDocPhoto(fileName) {
  return docAssets[fileName] ?? null;
}
