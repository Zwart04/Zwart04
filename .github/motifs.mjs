import events from './events.json' with { type: 'json' };

// Tema dari occasion() tetap sama meski tanggal atau ejaan kalender berubah.
const themes = {
  'new-year': 'stars', labor: 'labor', pancasila: 'civic', independence: 'independence',
  batik: 'heritage', christmas: 'christmas', imlek: 'lantern', nyepi: 'quiet',
  friday: 'faith', easter: 'faith', ascension: 'faith', vesak: 'faith',
  isra: 'crescent', muharram: 'crescent', maulid: 'crescent', ramadan: 'crescent',
  'eid-fitri': 'crescent', 'eid-adha': 'crescent',
};

// Cocokkan subjek, bukan sekadar kata “ulang tahun” atau “peringatan”.
const national = [
  ['islands', /^(?:Hari Ulang Tahun|Hari Jadi|Milad) (?:Provinsi|Kota|Daerah Istimewa) /],
  ['memorial', /Tragedi|Korban Perang|Tsunami|Gempa/],
  ['justice', /Hak Asasi/],
  ['diplomacy', /Hubungan Diplomatik|Konferensi Asia|Ulang Tahun ASEAN|Perdamaian Dunia/],
  ['health', /Kesehatan|Keselamatan Pasien|Kusta|Penglihatan|Tuli|Kanker|Perawat|Tuberkulosis|Autisme|Chagas|Imunisasi/],
  ['health', /Asma|Palang Merah|Lupus|Donor Darah|Demam Berdarah|Bidan|Narkoba|Hepatitis|Dokter|Stroke|AIDS/],
  ['nature', /Pohon|Kepanduan|Rimbawan|Wanadri|Keanekaragaman Hayati|Mangrove|Hutan|Pramuka|Bambu|Binatang|Puspa dan Satwa/],
  ['education', /Braille|Pendidikan|Dongeng|Kartini|Buku|Pustakawan|Literasi|Perpustakaan|Sarjana|Guru/],
  ['science', /Matematika|Meteorologi|Statistik|Inovasi|Telkom|Indosat/],
  ['sea', /Angkatan Laut|Dharma Samudera|Pasukan Katak|Nelayan|Dermaga|Kelautan|Maritim|Marinir|Armada|Hari Nusantara/],
  ['air', /Operasi Udara|Angkatan Udara|Penerbangan/],
  ['press', /\bPers\b|Televisi|Radio|Pos Indonesia|Pos Telekomunikasi/],
  ['heritage', /Bahasa Ibu|Arsitektur|Puisi|Teater|Filateli|Film|Museum|Arsip|Kebaya|Masyarakat Adat|Batik|Wayang|Sejarah/],
  ['music', /Musik|Angklung/],
  ['sport', /Sepak Bola|Catur|Olahraga/],
  ['faith', /Kementerian Agama/],
  ['crescent', /Santri/],
  ['christmas', /Natal/],
  ['independence', /Kebangkitan Nasional|Kemerdekaan|Sumpah Pemuda/],
  ['memorial', /Peristiwa Kapal|Pembela Tanah Air|Veteran|Lautan Api|Gerakan 30 September|Pahlawan|Juang TNI/],
  ['civic', /Kepabeanan|Cadangan Strategis|Pertahanan Sipil|Kebakaran|Polisi|Bhayangkara|Kementerian Dalam Negeri|Tentara Nasional|Artileri/],
  ['civic', /Pancasila|Bank |Pasar Modal|Pajak|Sidang Tahunan|Parlemen|Keuangan|Perumahan|Bangunan/],
  ['justice', /Kehakiman|Perempuan\/Wanita|Hari Wanita Indonesia|Konsumen|Konstitusi|Penyandang Cacat|Anti-Korupsi/],
  ['labor', /Buruh|UMKM|Koperasi|ASABRI|Pelanggan|Pegawai|Satuan Pengamanan/],
  ['birthday', /^Hari Lahir$|Djoeanda|Megawati|Burhanuddin|Boediono|Sutan Sjahrir|Soedharmono|Hamengkubuwana|Ali Sastroamidjojo/],
  ['birthday', /Soekarno|Soeharto|Soekiman|Habibie|Mohammad Natsir|Adam Malik|Mohammad Hatta|Wilopo|Umar Wirahadikusumah|Prabowo|Abdoel Halim/],
  ['family', /Hari Ibu |Hari Ayah |Tertawa|Keluarga|Anak Nasional|Persahabatan|Dharma Wanita|Hari Pria/],
  ['earth', /Earth Hour|Hari Habitat|Hari Air Sedunia|Hari Bumi|Lingkungan Hidup|Kependudukan Dunia/],
  ['stars', /Tahun baru Masehi|Satelit|Keantariksaan/],
  ['food', /Gizi|Pertanian|Hari Tani|Telur/],
  ['travel', /Pejalan Kaki|Kereta Api|Perhubungan Darat|Transmigrasi/],
];

export function motif(theme, label = '') {
  if (theme === 'default' && label === '') return 'default';
  if (Object.hasOwn(themes, theme)) return themes[theme];
  if (theme === 'national') {
    for (const [key, pattern] of national) if (pattern.test(label)) return key;
  }
  throw new Error(`Motif belum ditentukan: ${theme} / ${label}`);
}

if (import.meta.main) {
  for (const [label] of Object.values(events)) motif('national', label);
}
