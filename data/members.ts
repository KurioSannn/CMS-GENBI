// data/members.ts

export interface Member {
  name: string;
  position: string;
  prodiAngkatan: string;
  imageGif: string;
}

export interface Division {
  name: string;
  slug: string;
  logo: string; // Path ke logo divisi di folder public
  description: string;
  members: Member[];
}

// Data Foto Tim dan Profil Utama
export const genbiPhotos = {
  profileMain: "/foto profile genbiupnvjt.png",
  teams: [
    { name: "BPH", src: "/BPH ALL TEAM.png" },
    { name: "HUBEKS", src: "/HUBEKS ALL TEAM.png" },
    { name: "MEDKOM", src: "/Medkom ALL TEAM.png" },
    { name: "SOSLING", src: "/SOSLING ALL TEAM.png" },
    { name: "PSDM", src: "/PSDM ALL TEAM.png" },
    { name: "PENDIDIKAN", src: "/Pendidikan ALL TEAM.png" },
    { name: "EKRAF", src: "/EKRAF ALL TEAM.png" },
  ]
};

// Data Seluruh Divisi dan Anggota Periode 2026/2027
export const genbiDivisions: Division[] = [
  {
    name: "Badan Pengurus Harian (BPH)",
    slug: "bph",
    logo: "/bph.png",
    description: "Inti kepemimpinan dan penggerak organisasi GenBI UPNVJT.",
    members: [
      { name: "Rayhan Ahmad Mikail", position: "Ketua Umum", prodiAngkatan: "Ekonomi Pembangunan '22", imageGif: "/members/bph-rayhan.png" },
      { name: "Theressa Marry Christianty", position: "Wakil Ketua Umum", prodiAngkatan: "Informatika '23", imageGif: "/members/bph-theressa.png" },
      { name: "Senja Nurmala", position: "Sekretaris Umum 1", prodiAngkatan: "Administrasi Publik '22", imageGif: "/members/bph-senja.png" },
      { name: "Titania Nova Aditia", position: "Sekretaris Umum 2", prodiAngkatan: "Agribisnis '24", imageGif: "/members/bph-titania.png" },
      { name: "Caroline Febrianty", position: "Bendahara Umum", prodiAngkatan: "Sistem Informasi '23", imageGif: "/members/bph-caroline.jpg" },
    ],
  },
  {
    name: "Ekonomi Kreatif (EKRAF)",
    slug: "ekraf",
    logo: "/Ekraf.png",
    description: "Mengembangkan potensi ekonomi kreatif anggota dan masyarakat.",
    members: [
      { name: "Afrilia Dwi Arifianti", position: "Kepala Divisi", prodiAngkatan: "Ilmu Sosial dan Ilmu Politik '23", imageGif: "/members/Afrilia Dwi Arifianti.gif" },
      { name: "Bagus Mahendra Utama", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Abel Dwi Pratiwi", position: "Staff", prodiAngkatan: "Akuntansi '23", imageGif: "/members/Abel Dwi Pratiwi.gif" },
      { name: "Anindhita Aflia", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Ahmad Farhan AG", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Ade Lulu Islamiya", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Muhamad Yusuf Arohman", position: "Staff", prodiAngkatan: "Informatika '23", imageGif: "/members/Muhammad Yusuf.gif" },
      { name: "Muhammad Raafid Albaihaqi", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Faris Eka S", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Devinta Amelianti Putri", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Dita Apriliana", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Achmad Aldy Maulana", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
    ],
  },
  {
    name: "Hubungan Eksternal",
    slug: "hubeks",
    logo: "/HUBEKS.png",
    description: "Membangun relasi strategis dan memperluas jaringan kolaborasi GenBI UPNVJT.",
    members: [
      { name: "Bagas Aji Dariansyah", position: "Kepala Divisi", prodiAngkatan: "Hukum '22", imageGif: "/members/bagas aji.gif" },
      { name: "Zulfikri Iqbal Habibi", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Gandis Mawaranggis", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Tifani Arromadloni", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Anggita Rahma Dhewi", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Lanang Adnanta Irasyddin", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Haura Taqiya Azza Nabila", position: "Staff", prodiAngkatan: "Sistem Informasi '23", imageGif: "/members/Haura Taqiya.gif" },
      { name: "Aliyah Shafa Nurharyana", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Ilham Lazuardi", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Taufik Hidayat", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Afiana Nurani", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Maylsarizky Anindya Hassya", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
    ],
  },
  {
    name: "Media dan Komunikasi (MEDKOM)",
    slug: "medkom",
    logo: "/Medkom.png",
    description: "Bertanggung jawab atas branding dan publikasi GenBI.",
    members: [
      { name: "M. Rakha Syailendra", position: "Kepala Divisi", prodiAngkatan: "Informatika '23", imageGif: "/members/medkom-rakha.png" },
      { name: "Cleo Firman Ferdinand", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-cleo.png" },
      { name: "Aditya Firmansyah Wijaya", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-aditya.png" },
      { name: "Muflihchatur Rofiah", position: "Staff", prodiAngkatan: "Informatika '23", imageGif: "/members/medkom-muflihchatur.png" },
      { name: "Ardhea Nathatrya", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-ardhea.png" },
      { name: "Alwina Fariqoh", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-alwina.png" },
      { name: "Naila Sasikirana Gunawan", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-naila.png" },
      { name: "Moh. Yasbi Hammami", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-yasbi.png" },
      { name: "Ifan Zamroni", position: "Staff", prodiAngkatan: "Manajemen '23", imageGif: "/members/medkom-ifan.png" },
      { name: "Muhammad Rafi Ardiansyah", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-rafi.png" },
      { name: "Iqbal Raihan", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-iqbal.png" },
      { name: "Aulia Shanda", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-aulia.png" },
      { name: "Muhammad Ananda H.", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-ananda.png" },
      { name: "Allya Dyah Styowati", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/medkom-allya.png" },
    ],
  },
  {
    name: "Pendidikan",
    slug: "pendidikan",
    logo: "/Pendidikan.png",
    description: "Meningkatkan literasi dan pengetahuan anggota dan masyarakat.",
    members: [
      { name: "Magdalia Nur Hediana", position: "Kepala Divisi", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Septian Agung Putra Kusuma", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Siti Annisa Safitri", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Manja Sijabat", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Kharin Nova Ledya", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Putri Maulidyah Hidayat", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Muhammad Fahrur Rozi", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Ibnu Atiiq Ash Shiddiq", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Diandra Diva Gading", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Ahmad Cevin Dwi Saputra", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Meyditha Adeliaputri A.", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Astri Purwitasari", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
    ],
  },
  {
    name: "Pengembangan Sumber Daya Manusia (PSDM)",
    slug: "psdm",
    logo: "/PSDM.png",
    description: "Fokus pada peningkatan kualitas dan potensi anggota GenBI.",
    members: [
      { name: "Siti Putri Nurhasanah", position: "Kepala Divisi", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Afrilia Isma Chotimah", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Oka Hafisudin", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Michael Carlos Sirait", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Nora Afriany Sihite", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Shafira Intan Cahaya Melati", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Reno Alfa Reza", position: "Staff", prodiAngkatan: "Informatika '23", imageGif: "/members/Reno Alfa Reza.gif" },
      { name: "Nadia Ardiyanti Sutrisno", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Iftitah Nurazizah", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Steve Ulrich", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Imelda Ainur Rohmah", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Dicky Hadi Firmansyah", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Elyza Novita", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
    ],
  },
  {
    name: "Sosial dan Lingkungan (SOSLING)",
    slug: "sosling",
    logo: "/Sosling.png",
    description: "Fokus pada kegiatan sosial dan kepedulian lingkungan.",
    members: [
      { name: "Galuh Sahirah", position: "Kepala Divisi", prodiAngkatan: "Akuntansi '23", imageGif: "/members/Galuh Sahirah.gif" },
      { name: "Nanda Nichlatul Asna", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Shahjehan Alif Jihadi", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Berliana Mohamad Maqin", position: "Staff", prodiAngkatan: "Ekonomi Pembangunan '23", imageGif: "/members/berlian.gif" },
      { name: "Wahyu Indra Pratama", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Najwa Yumna Nabila", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Zumrotun Nikmah", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Elyya Mei Azarro", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Azzahra Naila Bakhtiar", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Riana Sianipar", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Gusti Antoni Pratama", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
      { name: "Yehezkiel Septa Frans A.", position: "Staff", prodiAngkatan: "GenBI 2026/2027", imageGif: "/members/default-avatar.svg" },
    ],
  },
];
