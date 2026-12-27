/**
 * Data Struktur Organisasi UKM PCC periode 2026/2027.
 * Nama file foto dicocokkan persis dengan isi folder assets/img/anggota/.
 * Catatan: admin.webp dan sekum.webp tidak dipakai karena merupakan foto periode 2025/2026.
 */

export const PERIODE_STRUKTUR = '2026/2027';

export const PENGURUS_PIMPINAN = [
  {
    name: 'Alfin Rozzaq Nirwana',
    role: 'Administrator',
    photoFile: 'Alfin Rozzaq Nirwana.webp',
    isLead: true,
  },
  {
    name: 'Aisy Tsabita Amru',
    role: 'Sekretaris Umum',
    photoFile: 'Aisy Tsabita Amru.webp',
    isLead: true,
  },
];

export const SEKRETARIS_LIST = [
  {
    name: 'Riztika Merista Indriani',
    role: 'Sekretaris 1',
    photoFile: 'Riztika Merista Indriani.webp',
  },
  {
    name: 'Fanisa Rahmania Hardiani',
    role: 'Sekretaris 2',
    photoFile: 'Fanisa Rahmania Hardiani.webp',
  },
  {
    name: 'Xeny Octavia Anggrainy',
    role: 'Sekretaris 3',
    photoFile: 'Xeny Octavia Anggrainy.webp',
  },
];

export const BENDAHARA_LIST = [
  {
    name: 'Benayya Nohan Admiraldo',
    role: 'Bendahara 1',
    photoFile: 'Benayya Nohan Admiraldo.webp',
  },
  {
    name: 'Hilwa Azka Amalia Kukuh',
    role: 'Bendahara 2',
    photoFile: 'Hilwa Azka Amalia Kukuh.webp',
  },
  {
    name: 'Ajrina Eka Putri',
    role: 'Bendahara 3',
    photoFile: 'Ajrina Eka Putri.webp',
  },
];

function createUnitMembers(names, roleLabel, leadRoleLabel) {
  return names.map((entry, idx) => {
    const name = typeof entry === 'string' ? entry : entry.name;
    const photoFile = typeof entry === 'string' ? `${entry}.webp` : entry.photoFile;
    const isLead = Boolean(leadRoleLabel) && idx === 0;
    return {
      name,
      role: isLead ? leadRoleLabel : roleLabel,
      photoFile,
      isLead,
    };
  });
}

export const UNIT_TABS = [
  {
    id: 'litbang',
    label: 'Litbang',
    fullName: 'Penelitian & Pengembangan',
    members: createUnitMembers(
      [
        'Akbar Hakim Muzaky',
        'Dwy Noor Fatimah',
        'Feby Yuanggi Putri',
        'Hafizh Iman Wicaksono',
        'Ika Fuji Astuti',
        'Muhammad Ihsan Naufal',
        'Muhammad Ilham Rijal Thaariq',
        'Wahyu Prasetyo Wibowo',
      ],
      'Staf Litbang'
    ),
  },
  {
    id: 'hrd',
    label: 'HRD',
    fullName: 'Divisi HRD',
    members: createUnitMembers(
      [
        'Vanesa Mutiara A.N',
        'Chelsa Bunga M',
        'Noverico Dafa Putra Setiawan',
        'Sevia Sentra Hati',
        'Mikhael Surya Adeputra',
      ],
      'Staf Divisi HRD',
      'Ketua Divisi HRD'
    ),
  },
  {
    id: 'humas',
    label: 'Humas',
    fullName: 'Divisi Humas',
    members: createUnitMembers(
      ['Gianita Anargya Putri', 'Ivan Priya Janitra', 'Najwa Frizky Aulia'],
      'Staf Divisi Humas',
      'Ketua Divisi Humas'
    ),
  },
  {
    id: 'krt',
    label: 'KRT',
    fullName: 'Divisi KRT',
    members: createUnitMembers(
      [
        'Pranaja Luthfi Belian',
        'Mita Aulya Mustafa',
        'Muhammad Dzaky Afani',
        'Muhammad Faiq Audah',
        'Nur Aini Immawati',
        'Satrio Adzi Priambodo',
        'Suci Aulia Putri',
        'Ulfan Nayaka Dipta',
      ],
      'Staf Divisi KRT',
      'Ketua Divisi KRT'
    ),
  },
  {
    id: 'redaksi',
    label: 'Redaksi',
    fullName: 'Divisi Redaksi',
    members: createUnitMembers(
      [
        'Audy Rahmania Wahyu Aji',
        'Maisarrah Khairunnisa Az-Zahra',
        'Nazriel Farras Khairiya Putra Sisworo',
        'Salma Cahyaningtyas',
      ],
      'Staf Divisi Redaksi',
      'Ketua Divisi Redaksi'
    ),
  },
  {
    id: 'workshop',
    label: 'Workshop',
    fullName: 'Divisi Workshop',
    members: createUnitMembers(
      [
        'Abimanyu Gilar Waluyo',
        { name: 'Dimas Aji Mirza Hakim', photoFile: 'DIMAS AJI MIRZA HAKIM.webp' },
        'Kurnia Angga Dimas Pratama',
        'Muhammad Ziddan Arrahman',
        'Rafif Ali Fahrezi',
        'Rahmatul Laila Nuur Arifah',
      ],
      'Staf Divisi Workshop',
      'Ketua Divisi Workshop'
    ),
  },
  {
    id: 'software',
    label: 'Software',
    fullName: 'Departemen Software',
    members: createUnitMembers(
      [
        'Riki Ulir Niam',
        'Labib Fauzi Khoirul Anam',
        'Muhammad Bahrul Qolbi Shufi',
        'Shafira Hasna Fauzi',
      ],
      'Staf Dept. Software',
      'Ketua Dept. Software'
    ),
  },
  {
    id: 'network',
    label: 'Network',
    fullName: 'Departemen Network',
    members: createUnitMembers(
      [
        'Dyo Langgeng Saputra',
        'Ahmad Aidan Novetra',
        { name: "Muhammad Ramzi Ro'if", photoFile: 'Muhammad Ramzi Ro_if.webp' },
        'Mukhlish Pratama Mulya',
      ],
      'Staf Dept. Network',
      'Ketua Dept. Network'
    ),
  },
  {
    id: 'multimedia',
    label: 'Multimedia',
    fullName: 'Departemen Multimedia',
    members: createUnitMembers(
      [
        'Muhammad Rhafi Hairy Muslim',
        'Ahmad Adi Nugroho',
        'Ahmad Fajril Falah',
        'M. Radhit Ulumudin',
      ],
      'Staf Dept. Multimedia',
      'Ketua Dept. Multimedia'
    ),
  },
];
