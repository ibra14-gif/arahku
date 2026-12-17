"use strict";
/* Arahku, prototipe web kenali diri.
   Kerangka: RIASEC (minat), Big Five ringkas (kepribadian),
   studi kasus (gaya keputusan), konteks pengguna (tahap hidup & kesibukan). */

const LS_KEY = "arahku_state_v2";
const LS_KEY_LAMA = "arahku_state_v1";

/* ---------- Pertanyaan tes ---------- */
/* kind: "riasec" | "bigfive" | "case" ; likert 1..5, reverse untuk bigfive tertentu */
const QUESTIONS_SINGKAT = [
  // RIASEC, Realistic
  { kind:"riasec", code:"R", text:"Saya senang bekerja dengan tangan: memperbaiki, merakit, atau membuat sesuatu yang nyata." },
  { kind:"riasec", code:"R", text:"Aktivitas di luar ruangan atau yang melibatkan alat/mesin terasa menyenangkan bagi saya." },
  // Investigative
  { kind:"riasec", code:"I", text:"Saya suka memecahkan masalah yang rumit dan mencari tahu bagaimana sesuatu bekerja." },
  { kind:"riasec", code:"I", text:"Membaca atau meneliti topik mendalam sampai paham betul itu memuaskan bagi saya." },
  // Artistic
  { kind:"riasec", code:"A", text:"Saya senang mengekspresikan ide lewat tulisan, gambar, musik, video, atau desain." },
  { kind:"riasec", code:"A", text:"Saya lebih suka pekerjaan yang memberi ruang berkreasi daripada yang serba terstruktur." },
  // Social
  { kind:"riasec", code:"S", text:"Membantu orang lain belajar atau menyelesaikan masalahnya memberi saya energi." },
  { kind:"riasec", code:"S", text:"Saya menikmati bekerja langsung dengan orang: mengajar, mendampingi, atau merawat." },
  // Enterprising
  { kind:"riasec", code:"E", text:"Saya senang meyakinkan orang, memimpin proyek, atau menjual sebuah ide." },
  { kind:"riasec", code:"E", text:"Mengambil inisiatif memulai sesuatu yang baru terasa menantang dan seru bagi saya." },
  // Conventional
  { kind:"riasec", code:"C", text:"Saya nyaman dengan data, angka, dan pekerjaan yang rapi serta terorganisasi." },
  { kind:"riasec", code:"C", text:"Mengikuti prosedur yang jelas membuat saya merasa tenang dan produktif." },

  // Big Five: IPIP-BFM-25 Indonesia (Akhtar & Azwar 2018), 25 butir, 5 per sifat.
  // Urutan dan bunyi persis instrumennya, sifat N adalah stabilitas emosi.
  { kind:"bigfive", trait:"E", text:"Menghidupkan suasana dalam suatu acara" }, // IPIP-BFM-25 butir 1
  { kind:"bigfive", trait:"A", text:"Peduli dengan orang lain" }, // IPIP-BFM-25 butir 2
  { kind:"bigfive", trait:"C", text:"Selalu mempersiapkan segala hal" }, // IPIP-BFM-25 butir 3
  { kind:"bigfive", trait:"N", reverse:true, text:"Mudah merasa tertekan" }, // IPIP-BFM-25 butir 4
  { kind:"bigfive", trait:"O", reverse:true, text:"Kesulitan memahami ide yang bersifat abstrak" }, // IPIP-BFM-25 butir 5
  { kind:"bigfive", trait:"E", text:"Memulai suatu percakapan" }, // IPIP-BFM-25 butir 6
  { kind:"bigfive", trait:"A", text:"Bersimpati dengan perasaan orang lain" }, // IPIP-BFM-25 butir 7
  { kind:"bigfive", trait:"C", text:"Segera mengerjakan tugas yang diberikan" }, // IPIP-BFM-25 butir 8
  { kind:"bigfive", trait:"N", reverse:true, text:"Mudah khawatir" }, // IPIP-BFM-25 butir 9
  { kind:"bigfive", trait:"O", text:"Memiliki imajinasi yang sangat kuat" }, // IPIP-BFM-25 butir 10
  { kind:"bigfive", trait:"E", reverse:true, text:"Sedikit berkata" }, // IPIP-BFM-25 butir 11
  { kind:"bigfive", trait:"A", text:"Meluangkan waktu untuk orang lain" }, // IPIP-BFM-25 butir 12
  { kind:"bigfive", trait:"C", text:"Menyukai keteraturan" }, // IPIP-BFM-25 butir 13
  { kind:"bigfive", trait:"N", reverse:true, text:"Memiliki perasaan yang berubah-ubah" }, // IPIP-BFM-25 butir 14
  { kind:"bigfive", trait:"O", reverse:true, text:"Tidak tertarik dengan ide-ide abstrak" }, // IPIP-BFM-25 butir 15
  { kind:"bigfive", trait:"E", text:"Berinteraksi dengan banyak orang dalam suatu acara" }, // IPIP-BFM-25 butir 16
  { kind:"bigfive", trait:"A", text:"Memahami perasaan orang lain" }, // IPIP-BFM-25 butir 17
  { kind:"bigfive", trait:"C", text:"Melakukan aktivitas sesuai jadwal atau agenda" }, // IPIP-BFM-25 butir 18
  { kind:"bigfive", trait:"N", reverse:true, text:"Memiliki suasana hati yang sering cepat berubah" }, // IPIP-BFM-25 butir 19
  { kind:"bigfive", trait:"O", reverse:true, text:"Tidak memiliki imajinasi yang baik" }, // IPIP-BFM-25 butir 20
  { kind:"bigfive", trait:"E", reverse:true, text:"Tidak suka menjadi pusat perhatian" }, // IPIP-BFM-25 butir 21
  { kind:"bigfive", trait:"A", text:"Membuat orang lain merasa nyaman" }, // IPIP-BFM-25 butir 22
  { kind:"bigfive", trait:"C", text:"Telaten dalam mengerjakan tugas" }, // IPIP-BFM-25 butir 23
  { kind:"bigfive", trait:"N", reverse:true, text:"Mudah merasa jengkel" }, // IPIP-BFM-25 butir 24
  { kind:"bigfive", trait:"O", text:"Memiliki banyak ide" }, // IPIP-BFM-25 butir 25

  // Studi kasus, gaya keputusan
  { kind:"case", text:"Timmu menghadapi masalah mendadak dan belum ada yang tahu solusinya. Apa yang paling mungkin kamu lakukan?",
    options:[
      { label:"Mengumpulkan data dulu, menganalisis akar masalahnya, baru mengusulkan solusi.", scores:{analitis:2, terstruktur:1} },
      { label:"Langsung mencoba solusi tercepat yang terpikir, sambil jalan sambil diperbaiki.", scores:{berani:2, mandiri:1} },
      { label:"Mengajak semua anggota tim berdiskusi dan membagi peran.", scores:{kolaboratif:2, empatik:1} },
      { label:"Memastikan tidak ada yang panik dan semua merasa didengar dulu.", scores:{empatik:2, kolaboratif:1} },
    ]},
  { kind:"case", text:"Kamu ditawari peluang besar, tapi hasilnya belum pasti dan ada risiko gagal. Sikapmu?",
    options:[
      { label:"Hitung dulu untung-ruginya secara detail sebelum memutuskan.", scores:{analitis:2, terstruktur:1} },
      { label:"Ambil. Kesempatan tidak datang dua kali, risiko bisa dikelola sambil jalan.", scores:{berani:2} },
      { label:"Minta pendapat orang yang kupercaya, lalu putuskan bersama.", scores:{kolaboratif:1, empatik:1} },
      { label:"Siapkan rencana cadangan yang rapi, baru berani melangkah.", scores:{terstruktur:2, analitis:1} },
    ]},
  { kind:"case", text:"Dalam proyek kelompok, peran apa yang paling sering kamu ambil?",
    options:[
      { label:"Yang menyusun rencana, jadwal, dan memastikan semua tercatat rapi.", scores:{terstruktur:2} },
      { label:"Yang mengerjakan bagian tersulit secara mandiri sampai beres.", scores:{mandiri:2, analitis:1} },
      { label:"Yang menjaga semangat tim dan menengahi kalau ada perbedaan pendapat.", scores:{empatik:2, kolaboratif:1} },
      { label:"Yang memimpin presentasi dan meyakinkan pihak luar.", scores:{berani:1, kolaboratif:1} },
    ]},
  { kind:"case", text:"Kamu harus mempelajari skill baru yang sama sekali asing. Cara belajarmu?",
    options:[
      { label:"Cari materi terstruktur, buat jadwal belajar, ikuti tahap demi tahap.", scores:{terstruktur:2} },
      { label:"Langsung praktik dan membuat proyek kecil, belajar dari kesalahan.", scores:{berani:1, mandiri:1} },
      { label:"Belajar bareng teman/komunitas supaya bisa saling bertanya.", scores:{kolaboratif:2} },
      { label:"Baca dan tonton banyak referensi dulu sampai paham konsepnya.", scores:{analitis:2} },
    ]},
  { kind:"case", text:"Seorang teman curhat bahwa ia merasa gagal dan ingin menyerah. Responsmu?",
    options:[
      { label:"Mendengarkan dulu tanpa menghakimi, memastikan ia merasa dipahami.", scores:{empatik:2} },
      { label:"Membantunya mengurai masalah dan menyusun langkah kecil berikutnya.", scores:{analitis:1, empatik:1} },
      { label:"Mengajaknya melakukan sesuatu yang menyenangkan untuk mengangkat semangatnya.", scores:{kolaboratif:1, berani:1} },
      { label:"Memberi contoh nyata bahwa kegagalan adalah bagian dari proses.", scores:{mandiri:1, empatik:1} },
    ]},
  { kind:"case", text:"Kamu punya waktu luang satu hari penuh tanpa kewajiban. Kamu cenderung…",
    options:[
      { label:"Mengerjakan proyek pribadi yang sudah lama ingin kubuat.", scores:{mandiri:2, berani:1} },
      { label:"Berkumpul dan melakukan aktivitas bersama orang-orang terdekat.", scores:{kolaboratif:2} },
      { label:"Merapikan ruang, berkas, dan rencana-rencanaku yang tertunda.", scores:{terstruktur:2} },
      { label:"Mendalami topik yang membuatku penasaran.", scores:{analitis:2} },
    ]},
];

/* Butir tambahan mode mendalam: RIASEC 4 per tipe dan 2 studi kasus.
   Kepribadian memakai 25 butir IPIP-BFM-25 Indonesia yang sama di kedua mode.
   Mode singkat 43 pertanyaan: 12 minat, 25 kepribadian, 6 studi kasus.
   Mode mendalam 69 pertanyaan: 36 minat, 25 kepribadian, 8 studi kasus. */
const EXTRA_RIASEC = [
  { kind:"riasec", code:"R", text:"Saya betah mengutak-atik perangkat atau kendaraan sampai ketemu sumber masalahnya." },
  { kind:"riasec", code:"R", text:"Pekerjaan yang hasilnya bisa saya lihat dan pegang terasa lebih memuaskan daripada yang abstrak." },
  { kind:"riasec", code:"R", text:"Saya senang kegiatan fisik seperti berkebun, bertukang, atau olahraga yang menuntut keterampilan badan." },
  { kind:"riasec", code:"R", text:"Mengoperasikan peralatan teknis dengan benar memberi saya rasa puas tersendiri." },
  { kind:"riasec", code:"I", text:"Saya suka menguji dugaan dengan data atau percobaan sebelum percaya begitu saja." },
  { kind:"riasec", code:"I", text:"Pertanyaan mengapa dan bagaimana sesuatu terjadi sering membuat saya penasaran berhari-hari." },
  { kind:"riasec", code:"I", text:"Saya menikmati menganalisis pola dari angka, teks, atau kejadian yang tampak acak." },
  { kind:"riasec", code:"I", text:"Berdiskusi tentang teori dan konsep abstrak terasa mengasyikkan bagi saya." },
  { kind:"riasec", code:"A", text:"Saya peka terhadap keindahan visual, bunyi, atau kata, dan suka mengolahnya jadi karya." },
  { kind:"riasec", code:"A", text:"Aturan yang terlalu kaku membuat saya cepat bosan dan ingin mencari cara sendiri." },
  { kind:"riasec", code:"A", text:"Saya sering membayangkan cerita, desain, atau kemungkinan baru di kepala saya." },
  { kind:"riasec", code:"A", text:"Menampilkan karya atau gagasan orisinal ke orang lain terasa menyenangkan bagi saya." },
  { kind:"riasec", code:"S", text:"Saya senang mendengarkan cerita orang dan membantu mereka menemukan jalan keluar." },
  { kind:"riasec", code:"S", text:"Bekerja dalam tim yang saling mendukung lebih saya sukai daripada bekerja sendirian." },
  { kind:"riasec", code:"S", text:"Mengajar atau menjelaskan sesuatu sampai orang lain paham memberi saya kepuasan." },
  { kind:"riasec", code:"S", text:"Saya peduli pada kesejahteraan orang di sekitar saya dan ingin pekerjaan saya bermanfaat bagi mereka." },
  { kind:"riasec", code:"E", text:"Saya berani mengambil keputusan penting meski informasinya belum lengkap." },
  { kind:"riasec", code:"E", text:"Membangun usaha atau proyek dari nol terdengar menarik bagi saya." },
  { kind:"riasec", code:"E", text:"Saya menikmati bernegosiasi dan mencari kesepakatan yang menguntungkan." },
  { kind:"riasec", code:"E", text:"Target yang menantang membuat saya bersemangat, bukan menghindar." },
  { kind:"riasec", code:"C", text:"Saya suka menyusun jadwal, daftar, dan sistem supaya pekerjaan berjalan teratur." },
  { kind:"riasec", code:"C", text:"Ketelitian memeriksa detail dan angka adalah kekuatan yang saya andalkan." },
  { kind:"riasec", code:"C", text:"Saya merasa nyaman bekerja dengan aturan dan standar yang jelas." },
  { kind:"riasec", code:"C", text:"Menyelesaikan administrasi sampai rapi memberi saya rasa lega." },
];
const EXTRA_CASES = [
  { kind:"case", text:"Kamu mendapat tugas besar dengan tenggat dua minggu. Langkah pertamamu?",
    options:[
      { label:"Memecah tugas jadi bagian kecil, menyusun jadwal, lalu mulai dari yang paling mendasar.", scores:{terstruktur:2, analitis:1} },
      { label:"Langsung mengerjakan bagian yang paling menarik supaya momentumnya jalan dulu.", scores:{berani:2, mandiri:1} },
      { label:"Mencari teman atau mentor untuk berdiskusi dan berbagi beban pikiran.", scores:{kolaboratif:2} },
      { label:"Meneliti contoh dan referensi terbaik sebelum menentukan cara mengerjakannya.", scores:{analitis:2} },
    ]},
  { kind:"case", text:"Teman mengajakmu mencoba kegiatan yang sama sekali baru di akhir pekan. Sikapmu?",
    options:[
      { label:"Ikut saja, pengalaman baru biasanya seru dan menambah cerita.", scores:{berani:2, kolaboratif:1} },
      { label:"Tanya dulu detailnya: di mana, berapa biayanya, dan apa saja yang perlu disiapkan.", scores:{analitis:1, terstruktur:1} },
      { label:"Ikut kalau ada orang lain yang kukenal juga ikut, supaya lebih nyaman.", scores:{empatik:1, kolaboratif:1} },
      { label:"Lebih suka memakai akhir pekan untuk rencana sendiri yang sudah kususun.", scores:{mandiri:2, terstruktur:1} },
    ]},
];

/* Urutan mode mendalam dicampur tetap, sama untuk semua orang:
   tipe minat dan sifat yang sama tidak pernah berurutan, studi kasus
   disebar merata di sepanjang tes. */
function susunMendalam(){
  function putar(items, kunci, urutan){
    const grup = {};
    urutan.forEach(k => grup[k] = items.filter(q => q[kunci] === k));
    const hasil = [];
    let sisa = items.length, i = 0;
    while(sisa > 0){
      const k = urutan[i % urutan.length];
      if(grup[k].length){ hasil.push(grup[k].shift()); sisa--; }
      i++;
    }
    return hasil;
  }
  const riasec = putar(
    QUESTIONS_SINGKAT.filter(q => q.kind === "riasec").concat(EXTRA_RIASEC),
    "code", ["R","I","A","S","E","C"]);
  const bigfive = QUESTIONS_SINGKAT.filter(q => q.kind === "bigfive");
  const cases = QUESTIONS_SINGKAT.filter(q => q.kind === "case").concat(EXTRA_CASES);
  const likert = [];
  let r = 0, b = 0;
  while(r < riasec.length || b < bigfive.length){
    if(b >= bigfive.length || (r < riasec.length && r / riasec.length <= b / bigfive.length)){
      likert.push(riasec[r++]);
    }else{
      likert.push(bigfive[b++]);
    }
  }
  const hasil = likert.slice();
  for(let i = cases.length - 1; i >= 0; i--){
    const pos = Math.round((i + 1) * (likert.length + 1) / (cases.length + 1));
    hasil.splice(pos, 0, cases[i]);
  }
  return hasil;
}
const QUESTIONS_MENDALAM = susunMendalam();
const MODE_LABEL = { singkat:"Mode singkat", mendalam:"Mode mendalam" };
function activeQuestions(){
  return state.mode === "mendalam" ? QUESTIONS_MENDALAM : QUESTIONS_SINGKAT;
}

const RIASEC_LABEL = {
  R:{ name:"Realistic", desc:"praktis, suka hal nyata dan terapan" },
  I:{ name:"Investigative", desc:"analitis, suka meneliti dan memecahkan masalah" },
  A:{ name:"Artistic", desc:"kreatif, suka mengekspresikan ide" },
  S:{ name:"Social", desc:"peduli, suka membantu dan mendampingi orang" },
  E:{ name:"Enterprising", desc:"inisiatif, suka memimpin dan meyakinkan" },
  C:{ name:"Conventional", desc:"terstruktur, suka data dan keteraturan" },
};

const TRAIT_LABEL = {
  O:{ name:"Keterbukaan (Intellect)", high:"rasa ingin tahu dan keterbukaan pada ide baru", low:"kenyamanan pada hal yang sudah dikenal dan terbukti" },
  C:{ name:"Ketelitian", high:"kedisiplinan dan ketuntasan menyelesaikan tugas", low:"fleksibilitas dan spontanitas" },
  E:{ name:"Ekstraversi", high:"energi sosial dan keberanian tampil", low:"kedalaman fokus saat bekerja sendiri" },
  A:{ name:"Keramahan", high:"empati dan kemampuan menjaga hubungan", low:"ketegasan menyampaikan pendapat" },
  N:{ name:"Stabilitas emosi", high:"ketenangan di bawah tekanan", low:"kepekaan terhadap risiko dan detail yang mungkin terlewat" },
};

const STYLE_LABEL = {
  analitis:"analitis, kamu cenderung mengumpulkan data dan berpikir mendalam sebelum bertindak",
  berani:"berani mengambil langkah, kamu cenderung bergerak dulu dan belajar sambil jalan",
  kolaboratif:"kolaboratif, kamu cenderung menyelesaikan masalah bersama orang lain",
  mandiri:"mandiri, kamu cenderung mengandalkan diri sendiri untuk menuntaskan hal sulit",
  empatik:"empatik, kamu cenderung memperhatikan perasaan orang sebelum solusi",
  terstruktur:"terstruktur, kamu cenderung rapi, terencana, dan menyiapkan cadangan",
};

/* ---------- Katalog karier & roadmap ---------- */
/* CAREERS dimuat dari katalog.js sebelum berkas ini. */


const CLUSTER_KEYWORDS = [
  ["Teknologi", ["programmer","programer","developer","software","perangkat lunak","aplikasi","website","web","data","data analyst","data scientist","analis data","it","information technology","teknologi informasi","komputer","computer","coding","ngoding","insinyur","engineer","teknik informatika","sistem informasi","jaringan","network","cyber","keamanan siber","cybersecurity","ai","artificial intelligence","kecerdasan buatan","machine learning","robotik","robotics","elektronik","electronics","teknisi","technician","mekanik","mechanic","montir","bengkel","pilot","penerbang","arsitek sistem","cloud","devops","ui ux","ux designer","product manager","game","gaming","esports","streamer teknologi"]],
  ["Bisnis", ["bisnis","business","usaha","wirausaha","entrepreneur","pengusaha","pebisnis","marketing","pemasaran","digital marketing","sales","penjualan","manajer","manager","manajemen","management","produk","product","toko","dagang","berdagang","akuntan","accountant","akuntansi","accounting","keuangan","finance","financial","bank","perbankan","investasi","investment","saham","trading","asuransi","insurance","properti","real estate","hotel","hospitality","pariwisata","tourism","logistik","logistics","supply chain","hrd","human resources","rekrutmen","konsultan","consultant","pengacara","lawyer","advokat","hukum","legal","notaris","petani","farmer","agribisnis","peternak","umkm","startup","founder","ceo","direktur","administrasi","sekretaris","customer service"]],
  ["Kreatif", ["desain","design","desainer","designer","grafis","graphic","arsitek","architect","arsitektur","seniman","artist","seni","art","penulis","writer","novel","novelis","author","pengarang","musik","music","musisi","musician","penyanyi","singer","film","sineas","fotografer","photographer","fotografi","photography","ilustrator","illustrator","animator","animation","animasi","chef","koki","cook","kuliner","culinary","konten","content","creator","kreator","youtuber","tiktoker","influencer","jurnalis","journalist","wartawan","reporter","aktor","actor","aktris","actress","model","fashion","makeup","mua","tari","dancer","penari","komedian","pelukis","painter","editor video","videografer","videographer","podcaster","streamer","selebgram"]],
  ["Pendidikan", ["guru","teacher","dosen","lecturer","pengajar","pendidikan","education","trainer","pelatih","mentor","ustadz","ustaz","ustadzah","tutor","kepala sekolah","pustakawan","librarian","konselor sekolah","bimbingan belajar","bimbel","akademisi","peneliti","researcher","ilmuwan","scientist","sejarawan","arkeolog","penerjemah","translator","bahasa","linguist"]],
  ["Kesehatan", ["dokter","doctor","physician","kedokteran","perawat","nurse","nursing","bidan","midwife","farmasi","pharmacy","apoteker","pharmacist","psikolog","psychologist","konselor","counselor","terapis","therapist","gizi","nutritionist","ahli gizi","kesehatan","health","medis","medical","klinik","rumah sakit","fisioterapis","physiotherapist","radiografer","analis kesehatan","atlet","athlete","olahraga","sport","fitness","personal trainer","dokter gigi","dentist","psikiater","veteriner","dokter hewan","veterinarian"]],
];

const CLUSTER_ROADMAP = {
  "Teknologi": CAREERS.find(c => c.id === "software-developer"),
  "Bisnis": CAREERS.find(c => c.id === "digital-marketer"),
  "Kreatif": CAREERS.find(c => c.id === "uiux-designer"),
  "Pendidikan": CAREERS.find(c => c.id === "guru"),
  "Kesehatan": CAREERS.find(c => c.id === "perawat"),
};

/* ---------- Template roadmap karier impian (spesifik, tanpa AI) ---------- */
const DREAM_TEMPLATES = [
  { id:"dream-arsitek", name:"Arsitek", cluster:"Kreatif", keywords:["arsitek","architect","arsitektur","architecture","perancang bangunan"],
    blurb:"Merancang bangunan dan ruang yang fungsional, aman, dan enak ditinggali.",
    stages:[["Fondasi gambar & ruang","Latih sketsa tangan, perspektif, dan cara membaca denah. Amati bangunan di sekitarmu: kenapa ruangnya terasa nyaman atau tidak."],
      ["Alat digital","Kuasai AutoCAD untuk gambar kerja, lalu SketchUp/Revit untuk model 3D dan visualisasi."],
      ["Jalur formal","Tempuh S1 Arsitektur terakreditasi; untuk praktik mandiri dan menandatangani gambar, lanjutkan ke sertifikat keahlian/STRA melalui IAI sesuai ketentuan."],
      ["Portofolio & praktik","Kumpulkan portofolio desain, magang di biro arsitek, dan pelajari regulasi bangunan (PBG, KDB/KLB) serta RAB dasar."]],
    skills:["Sketsa & gambar teknik","AutoCAD dan pemodelan 3D","Pemahaman struktur & material dasar","Presentasi desain ke klien"],
    videos:[["Belajar arsitektur untuk pemula",yt("belajar arsitektur pemula sketsa denah")],["Tutorial AutoCAD dasar",yt("tutorial autocad dasar bahasa indonesia")]],
    books:["101 Things I Learned in Architecture School, Matthew Frederick","The Eyes of the Skin, Juhani Pallasmaa"],
    programs:["S1 Arsitektur terakreditasi (jalur formal arsitek)","Ikatan Arsitek Indonesia (IAI), sertifikasi/STRA untuk praktik"] },
  { id:"dream-chef", name:"Chef / Koki", cluster:"Kreatif", keywords:["chef","koki","juru masak","cook","culinary","tata boga","pastry chef","baker"],
    blurb:"Mengubah bahan sederhana menjadi hidangan yang konsisten enak, cepat, dan aman.",
    stages:[["Fondasi dapur","Kuasai teknik pisau, keamanan pangan, dan rasa dasar: asin, asam, lemak, panas. Masak satu menu sampai konsisten."],
      ["Teknik & resep","Pelajari metode masak inti (tumis, rebus, panggang, kukus) dan catat resep dengan takaran yang bisa diulang."],
      ["Pengalaman dapur profesional","Magang/kerja di dapur restoran atau hotel; pelajari mise en place, kecepatan, dan kerja tim saat jam sibuk."],
      ["Spesialisasi","Pilih jalur: pastry, masakan Nusantara, western, atau buka usaha kuliner sendiri dengan hitungan food cost."]],
    skills:["Teknik pisau & keamanan pangan","Konsistensi rasa dan takaran","Manajemen waktu dapur","Hitungan food cost dasar"],
    videos:[["Teknik dasar memasak untuk pemula",yt("teknik dasar memasak pemula chef")],["Keamanan pangan dapur profesional",yt("food safety keamanan pangan dapur")]],
    books:["Salt, Fat, Acid, Heat, Samin Nosrat","Kitchen Confidential, Anthony Bourdain"],
    programs:["SMK Tata Boga / Politeknik Pariwisata (jalur formal kuliner)","Sertifikasi kompetensi BNSP bidang kuliner"] },
  { id:"dream-pilot", name:"Pilot", cluster:"Teknologi", keywords:["pilot","penerbang","aviator","pilot pesawat","kapten pesawat"],
    blurb:"Menerbangkan pesawat dengan disiplin prosedur dan keselamatan sebagai harga mati.",
    stages:[["Fondasi sains & bahasa","Perkuat matematika, fisika, dan bahasa Inggris (bahasa penerbangan). Pahami dasar aerodinamika dan cuaca."],
      ["Sekolah penerbangan","Masuk sekolah pilot terakreditasi dan tempuh pelatihan dari lisensi privat (PPL) menuju komersial (CPL) beserta rating instrumen."],
      ["Lisensi & jam terbang","Kumpulkan jam terbang dan lulus ujian lisensi dari otoritas penerbangan (DGCA); jaga kebugaran medis penerbangan."],
      ["Karier maskapai","Lamar program kadet/first officer maskapai, jalani type rating pesawat tertentu, dan terus naik jenjang ke kapten."]],
    skills:["Bahasa Inggris penerbangan","Matematika & fisika terapan","Disiplin prosedur dan checklist","Pengambilan keputusan di bawah tekanan"],
    videos:[["Jalur menjadi pilot di Indonesia",yt("cara menjadi pilot indonesia sekolah pilot lisensi")],["Dasar aerodinamika pesawat",yt("dasar aerodinamika pesawat untuk pemula")]],
    books:["Stick and Rudder, Wolfgang Langewiesche","Pilot's Handbook of Aeronautical Knowledge, FAA"],
    programs:["Sekolah pilot terakreditasi, mis. Politeknik Penerbangan Indonesia Curug / Bali International Flight Academy","Lisensi pilot (PPL/CPL) dari DGCA Kementerian Perhubungan, wajib untuk terbang komersial"] },
  { id:"dream-penulis-novel", name:"Penulis Novel", cluster:"Kreatif", keywords:["penulis novel","novelis","novelist","penulis","author","writer","pengarang","sastrawan"],
    blurb:"Membangun dunia dan tokoh lewat kata, bab demi bab sampai tamat.",
    stages:[["Fondasi bercerita","Pelajari struktur cerita: tokoh, konflik, alur. Baca novel di genre incaranmu sambil membedah cara penulisnya bekerja."],
      ["Tulis draf pertama","Tulis rutin dengan target kata harian kecil. Selesaikan draf kasar dulu; mengedit belakangan."],
      ["Revisi & pembaca uji","Revisi struktur lalu bahasa. Minta pembaca uji memberi masukan jujur sebelum naskah dikirim."],
      ["Terbit & bangun pembaca","Kirim ke penerbit atau terbit mandiri/platform digital, lalu bangun komunitas pembaca secara konsisten."]],
    skills:["Struktur cerita & pengembangan tokoh","Kebiasaan menulis harian","Revisi dan penyuntingan mandiri","Membangun pembaca"],
    videos:[["Cara menulis novel untuk pemula",yt("cara menulis novel pemula struktur cerita")],["Tips menyelesaikan naskah novel",yt("tips menyelesaikan naskah novel konsisten menulis")]],
    books:["On Writing, Stephen King","Bird by Bird, Anne Lamott"],
    programs:["Komunitas penulis dan kelas menulis kreatif (mis. di platform kelas Indonesia)","Pengiriman naskah ke penerbit mayor/indie Indonesia"] },
  { id:"dream-dokter", name:"Dokter", cluster:"Kesehatan", keywords:["dokter","doctor","physician","dokter gigi","dentist","dokter umum","dokter spesialis","kedokteran"],
    blurb:"Mendiagnosis, mengobati, dan mendampingi pasien dengan ilmu dan empati.",
    stages:[["Fondasi sains","Perkuat biologi, kimia, dan fisika sejak sekolah; jalur dokter dimulai dari seleksi masuk fakultas kedokteran."],
      ["Pendidikan kedokteran","Tempuh S1 Kedokteran (atau Kedokteran Gigi) lalu pendidikan profesi dokter (koas) di rumah sakit pendidikan."],
      ["Uji kompetensi & izin","Lulus UKMPPD, jalani internship, dan urus surat tanda registrasi serta izin praktik sesuai ketentuan."],
      ["Praktik & spesialisasi","Praktik sebagai dokter umum, lalu bila berminat lanjut pendidikan dokter spesialis (PPDS)."]],
    skills:["Ilmu biomedis yang kuat","Penalaran klinis","Komunikasi dengan pasien","Ketahanan belajar jangka panjang"],
    videos:[["Jalur menjadi dokter di Indonesia",yt("jalur menjadi dokter indonesia kuliah kedokteran koas")],["Kehidupan mahasiswa kedokteran",yt("kehidupan mahasiswa kedokteran indonesia")]],
    books:["Being Mortal, Atul Gawande","When Breath Becomes Air, Paul Kalanithi"],
    programs:["S1 Kedokteran/Kedokteran Gigi terakreditasi + profesi dokter (wajib untuk praktik)","UKMPPD dan internship dokter Indonesia"] },
  { id:"dream-guru", name:"Guru", cluster:"Pendidikan", keywords:["guru","teacher","pengajar","dosen","lecturer","tutor","ustadz","ustazah"],
    blurb:"Membantu murid paham, tumbuh, dan percaya pada kemampuannya sendiri.",
    stages:[["Kuasai materi","Dalami bidang yang ingin kamu ajarkan sampai bisa menjelaskannya dengan cara paling sederhana."],
      ["Praktik mengajar","Mulai dari les privat, komunitas, atau konten edukasi; minta umpan balik dari murid dan sesama pengajar."],
      ["Jalur formal","Untuk sekolah formal, tempuh S1 kependidikan/bidang terkait dan Program Pendidikan Profesi Guru (PPG)."],
      ["Naik kelas","Kembangkan spesialisasi: kurikulum, teknologi pembelajaran, atau pendampingan murid berkebutuhan khusus."]],
    skills:["Penguasaan materi ajar","Komunikasi & kesabaran","Merancang pembelajaran","Menilai kemajuan belajar"],
    videos:[["Cara mengajar yang efektif",yt("cara mengajar efektif menyenangkan")],["Jalur menjadi guru dan PPG",yt("cara menjadi guru ppg indonesia")]],
    books:["Make It Stick, Peter C. Brown dkk.","Mindset, Carol S. Dweck"],
    programs:["Program Pendidikan Profesi Guru (PPG) untuk jalur formal","Kampus Mengajar / relawan pendidikan"] },
  { id:"dream-programmer", name:"Programmer / Developer", cluster:"Teknologi", keywords:["programmer","developer","software engineer","web developer","coder","fullstack","front end","frontend","back end","backend","programer","software developer","mobile developer","game developer"],
    blurb:"Membangun aplikasi dan sistem yang dipakai orang setiap hari.",
    stages:[["Fondasi","Pilih satu bahasa (JavaScript atau Python) dan kuasai dasarnya: variabel, logika, fungsi, struktur data."],
      ["Proyek kecil selesai","Buat 3–5 proyek tuntas: kalkulator, daftar tugas, portofolio. Selesai lebih penting daripada sempurna."],
      ["Naik kelas","Pelajari framework, database, Git, dan API. Baca kode orang lain dan ikut komunitas/open source."],
      ["Siap berkarier","Rapikan portofolio GitHub, latih wawancara teknis, cari magang/freelance pertama."]],
    skills:["Satu bahasa pemrograman sampai lancar","Git & GitHub","Database dan API dasar","Memecah masalah jadi langkah kecil"],
    videos:[["Belajar pemrograman untuk pemula",yt("belajar pemrograman untuk pemula bahasa indonesia")],["Roadmap menjadi web developer",yt("roadmap web developer pemula indonesia")]],
    books:["The Pragmatic Programmer, David Thomas & Andrew Hunt","Clean Code, Robert C. Martin"],
    programs:["Dicoding (kelas pemrograman Indonesia)","freeCodeCamp (latihan interaktif gratis)"] },
  { id:"dream-desainer-grafis", name:"Desainer Grafis", cluster:"Kreatif", keywords:["desainer grafis","graphic designer","desainer","designer","ilustrator","illustrator","visual designer","brand designer"],
    blurb:"Menyampaikan pesan lewat visual: logo, poster, dan identitas brand.",
    stages:[["Fondasi visual","Pelajari hierarki, tipografi, warna, dan komposisi. Bedah desain bagus yang kamu temui tiap hari."],
      ["Alat utama","Kuasai Figma dan/atau Adobe Illustrator-Photoshop; buat ulang desain yang ada sebagai latihan."],
      ["Portofolio","Susun karya terbaik: identitas brand fiktif, poster, konten media sosial, tunjukkan prosesnya."],
      ["Klien & spesialisasi","Ambil proyek freelance pertama, lalu perdalam branding, ilustrasi, atau motion graphic."]],
    skills:["Tipografi & komposisi","Figma / Illustrator / Photoshop","Branding dasar","Presentasi konsep ke klien"],
    videos:[["Belajar desain grafis pemula",yt("belajar desain grafis pemula indonesia")],["Prinsip tipografi untuk desainer",yt("prinsip tipografi desain grafis pemula")]],
    books:["Thinking with Type, Ellen Lupton","Grid Systems in Graphic Design, Josef Müller-Brockmann"],
    programs:["Kelas desain grafis MySkill/Dibimbing","Sertifikasi kompetensi BNSP bidang desain grafis"] },
  { id:"dream-fotografer", name:"Fotografer", cluster:"Kreatif", keywords:["fotografer","photographer","fotografi","photography","videografer","videographer"],
    blurb:"Menangkap momen dan cerita lewat cahaya, komposisi, dan timing.",
    stages:[["Fondasi kamera","Kuasai segitiga eksposur (aperture, shutter, ISO) dan komposisi. Motret tiap hari, kamera apa pun."],
      ["Edit & gaya","Pelajari Lightroom/Photoshop dan temukan gaya visualmu: potret, produk, wedding, jurnalistik."],
      ["Portofolio & klien","Bangun portofolio tematik, tawarkan sesi untuk teman/UMKM, kumpulkan testimoni."],
      ["Profesional","Tentukan tarif dan paket, urus kontrak sederhana, perdalam niche yang paling menghasilkan."]],
    skills:["Eksposur & pencahayaan","Komposisi visual","Editing foto","Komunikasi dengan klien"],
    videos:[["Belajar fotografi pemula",yt("belajar fotografi pemula segitiga eksposur")],["Komposisi foto yang bagus",yt("komposisi fotografi untuk pemula")]],
    books:["Understanding Exposure, Bryan Peterson","The Photographer's Eye, Michael Freeman"],
    programs:["Komunitas fotografi lokal/online","Sertifikasi kompetensi BNSP bidang fotografi"] },
  { id:"dream-musisi", name:"Musisi", cluster:"Kreatif", keywords:["musisi","musician","penyanyi","singer","gitaris","guitarist","pianis","pianist","komposer","composer","produser musik","music producer","dj"],
    blurb:"Mengubah latihan bertahun-tahun menjadi karya yang menggerakkan orang.",
    stages:[["Fondasi instrumen","Pilih instrumen/vokal utama dan latih teknik dasar setiap hari, walau sebentar."],
      ["Teori & telinga","Pelajari teori musik dasar dan latih ear training: kenali nada, akor, dan ritme tanpa melihat."],
      ["Berkarya & tampil","Rekam karya sendiri, tampil di panggung kecil/online, dan bangun pendengar secara konsisten."],
      ["Jalur profesional","Pertimbangkan pendidikan musik formal (ISI/IKJ) atau perdalam produksi musik digital dan kolaborasi."]],
    skills:["Teknik instrumen/vokal","Teori musik & ear training","Produksi/rekaman dasar","Penampilan panggung"],
    videos:[["Belajar teori musik dasar",yt("belajar teori musik dasar pemula indonesia")],["Latihan ear training musisi",yt("ear training latihan pendengaran musik")]],
    books:["Effortless Mastery, Kenny Werner","The Music Lesson, Victor Wooten"],
    programs:["Pendidikan musik formal: ISI Yogyakarta / IKJ Jakarta","Kursus musik dan komunitas musisi lokal"] },
  { id:"dream-atlet", name:"Atlet", cluster:"Kesehatan", keywords:["atlet","athlete","pemain bola","pesepakbola","footballer","pemain basket","pelari","runner","petinju","boxer","pencak silat","bulu tangkis","badminton"],
    blurb:"Mengejar performa puncak lewat latihan terprogram, nutrisi, dan mental bertanding.",
    stages:[["Fondasi fisik & teknik","Latih teknik dasar cabangmu dan kebugaran umum dengan pelatih/klub yang benar sejak awal."],
      ["Kompetisi berjenjang","Ikut turnamen lokal-regional, catat performa, dan evaluasi dengan data, bukan perasaan."],
      ["Pembinaan prestasi","Masuk pembinaan klub/Pelatda/Pelatnas bila lolos seleksi; jaga nutrisi, tidur, dan pencegahan cedera."],
      ["Karier & transisi","Kelola kontrak/sponsor dengan bijak dan siapkan rencana setelah masa atlet: pelatih, wasit, atau bidang lain."]],
    skills:["Teknik cabang olahraga","Kebugaran & nutrisi atlet","Mental bertanding","Disiplin pemulihan"],
    videos:[["Latihan fisik atlet pemula",yt("latihan fisik dasar atlet pemula")],["Nutrisi untuk atlet",yt("nutrisi atlet performa olahraga")]],
    books:["Peak, Anders Ericsson & Robert Pool","The Champion's Mind, Jim Afremow"],
    programs:["Klub dan pengurus cabang olahraga setempat (KONI daerah)","Pembinaan prestasi Pelatda/Pelatnas untuk atlet terpilih"] },
  { id:"dream-pengacara", name:"Pengacara", cluster:"Bisnis", keywords:["pengacara","lawyer","advokat","advocate","attorney","hakim","jaksa","notaris","konsultan hukum"],
    blurb:"Membela hak klien dan menegakkan hukum lewat argumen dan bukti.",
    stages:[["Fondasi hukum","Tempuh S1 Ilmu Hukum; latih membaca undang-undang dan menulis argumen yang runtut."],
      ["Pendidikan profesi","Ikut Pendidikan Khusus Profesi Advokat (PKPA) dan lulus Ujian Profesi Advokat."],
      ["Magang & sumpah","Magang di kantor hukum, lalu diambil sumpah advokat sebelum berpraktik mandiri."],
      ["Spesialisasi","Perdalam bidang: pidana, perdata, korporasi, atau hukum keluarga; bangun reputasi dari kasus nyata."]],
    skills:["Analisis hukum & riset peraturan","Menulis dan berargumen","Negosiasi","Etika profesi"],
    videos:[["Jalur menjadi pengacara di Indonesia",yt("cara menjadi pengacara advokat indonesia pkpa")],["Belajar dasar ilmu hukum",yt("pengantar ilmu hukum pemula")]],
    books:["Letters to a Young Lawyer, Alan Dershowitz","The Bramble Bush, Karl Llewellyn"],
    programs:["S1 Ilmu Hukum terakreditasi (wajib)","PKPA dan Ujian Profesi Advokat (PERADI)"] },
  { id:"dream-akuntan", name:"Akuntan", cluster:"Bisnis", keywords:["akuntan","accountant","accounting","akuntansi","auditor","konsultan pajak","tax consultant","bendahara"],
    blurb:"Menjaga keuangan perusahaan rapi, jujur, dan bisa dipertanggungjawabkan.",
    stages:[["Fondasi akuntansi","Kuasai siklus akuntansi: jurnal, buku besar, laporan keuangan, dan spreadsheet."],
      ["Pendidikan & sertifikasi","Tempuh S1 Akuntansi; pertimbangkan sertifikasi Chartered Accountant (CA) atau Brevet Pajak."],
      ["Praktik","Magang di KAP/perusahaan; pelajari software akuntansi dan perpajakan Indonesia."],
      ["Spesialisasi","Pilih jalur audit, pajak, akuntansi manajemen, atau buka jasa pembukuan untuk UMKM."]],
    skills:["Laporan keuangan & standar akuntansi","Spreadsheet tingkat lanjut","Perpajakan dasar","Ketelitian dan integritas"],
    videos:[["Belajar akuntansi dasar pemula",yt("belajar akuntansi dasar pemula jurnal laporan keuangan")],["Belajar pajak dasar Indonesia",yt("belajar perpajakan dasar indonesia pemula")]],
    books:["Accounting Made Simple, Mike Piper","Financial Accounting, Libby, Libby & Hodge"],
    programs:["S1 Akuntansi terakreditasi","Sertifikasi CA (IAI) / Brevet Pajak"] },
  { id:"dream-wirausaha", name:"Wirausaha / Pengusaha", cluster:"Bisnis", keywords:["wirausaha","pengusaha","entrepreneur","businessman","businesswoman","pemilik usaha","pebisnis","founder","startup","jualan online","olshop"],
    blurb:"Membangun usaha dari masalah nyata pelanggan, selangkah demi selangkah.",
    stages:[["Temukan masalah","Amati kebutuhan di sekitarmu dan wawancara calon pelanggan sebelum membuat produk."],
      ["Uji versi kecil","Jual versi paling sederhana (MVP) ke pelanggan nyata dan ukur apakah mereka mau membayar."],
      ["Rapikan operasional","Atur keuangan, stok, dan layanan pelanggan; pisahkan uang usaha dan pribadi sejak awal."],
      ["Tumbuh","Perluas kanal penjualan dan tim secara bertahap berdasarkan data penjualan, bukan tebakan."]],
    skills:["Riset pelanggan","Keuangan usaha dasar","Pemasaran digital","Ketahanan menghadapi gagal"],
    videos:[["Memulai usaha untuk pemula",yt("cara memulai usaha pemula modal kecil indonesia")],["Validasi ide bisnis",yt("cara validasi ide bisnis umkm")]],
    books:["The Lean Startup, Eric Ries","The E-Myth Revisited, Michael Gerber"],
    programs:["Program pelatihan UMKM Kemenkop UKM / dinas koperasi setempat","Komunitas wirausaha dan inkubator bisnis kampus"] },
  { id:"dream-konsultan-bisnis", name:"Konsultan Bisnis & IT", cluster:"Bisnis", keywords:["bisnis konsultan","konsultan bisnis","business consultant","konsultan manajemen","management consultant","konsultan it","it consultant","konsultan teknologi","konsultan digital","digital transformation consultant","konsultan sistem informasi","konsultansi","konsultan"],
    blurb:"Membantu organisasi memecahkan masalah bisnis dengan teknologi: dari memetakan proses sampai memilih dan menerapkan solusi digital yang tepat.",
    stages:[["Fondasi bisnis & sistem informasi","Pahami cara bisnis berjalan (model bisnis, proses, laporan keuangan dasar) dan cara sistem informasi mendukungnya. Latih membaca proses bisnis dan menemukan titik masalahnya."],
      ["Analisis kebutuhan & transformasi digital","Belajar menggali kebutuhan klien, memetakan proses saat ini vs target, dan menyusun rekomendasi solusi: aplikasi, otomasi, atau perbaikan proses. Latih problem solving terstruktur dan case interview."],
      ["Data & tools","Kuasai SQL untuk mengambil data, dashboard/BI untuk menyajikan insight, serta dasar cloud dan sistem ERP/CRM yang umum dipakai perusahaan dan UMKM."],
      ["Portofolio & jalur masuk","Kerjakan proyek nyata untuk UMKM/organisasi sebagai portofolio, magang di firma konsultan teknologi atau Big Four technology consulting, atau bangun praktik mandiri dengan layanan yang jelas."]],
    skills:["Analisis proses bisnis & kebutuhan","Problem solving terstruktur (framework & case)","SQL dan dashboard/BI dasar","Komunikasi rekomendasi ke klien"],
    videos:[["Apa itu konsultan IT dan transformasi digital",yt("konsultan it transformasi digital indonesia")],["Latihan case interview konsultan",yt("case interview consulting latihan pemula")]],
    books:["The McKinsey Way, Ethan M. Rasiel","Good to Great, Jim Collins"],
    programs:["Magang di firma konsultan teknologi / Big Four (divisi technology consulting)","Sertifikasi analisis bisnis atau manajemen proyek (mis. CBAP, PMP/CAPM) bila sudah berpengalaman"] },
  { id:"dream-perawat", name:"Perawat", cluster:"Kesehatan", keywords:["perawat","nurse","nursing","keperawatan","bidan","midwife"],
    blurb:"Merawat pasien dari dekat: observasi, tindakan, dan ketenangan di situasi sulit.",
    stages:[["Fondasi sains","Perkuat biologi dan kimia; pahami peran perawat dalam tim kesehatan."],
      ["Pendidikan keperawatan","Tempuh D3/S1 Keperawatan terakreditasi dan pendidikan profesi ners untuk jalur S1."],
      ["Uji kompetensi & izin","Lulus uji kompetensi, urus STR dan izin praktik sesuai ketentuan."],
      ["Praktik & spesialisasi","Bekerja di RS/puskesmas, lalu perdalam area: IGD, ICU, anak, atau komunitas."]],
    skills:["Asuhan keperawatan","Komunikasi terapeutik","Ketelitian prosedur & obat","Kerja tim klinis"],
    videos:[["Jalur menjadi perawat di Indonesia",yt("cara menjadi perawat indonesia kuliah keperawatan")],["Komunikasi terapeutik perawat",yt("komunikasi terapeutik perawat pasien")]],
    books:["Fundamentals of Nursing, Potter & Perry","Being Mortal, Atul Gawande"],
    programs:["D3/S1 Keperawatan terakreditasi + profesi ners (wajib untuk praktik)","Pelatihan bantuan hidup dasar (BHD) bersertifikat"] },
  { id:"dream-psikolog", name:"Psikolog", cluster:"Kesehatan", keywords:["psikolog","psychologist","konselor","counselor","psikiater","terapis","therapist"],
    blurb:"Mendampingi orang memahami dirinya dan melewati masa sulit secara sehat.",
    stages:[["Fondasi psikologi","Pelajari perkembangan manusia, kepribadian, dan kesehatan mental dari sumber ilmiah."],
      ["Jalur formal","Tempuh S1 Psikologi lalu pendidikan profesi psikolog sesuai ketentuan yang berlaku."],
      ["Keterampilan praktik","Latih mendengar aktif, asesmen psikologi, dan etika kerahasiaan dengan supervisi."],
      ["Spesialisasi","Pilih fokus klinis, pendidikan, industri-organisasi, atau anak & remaja."]],
    skills:["Mendengar aktif & empati terstruktur","Dasar asesmen psikologi","Etika & kerahasiaan","Penulisan laporan psikologis"],
    videos:[["Jalur jadi psikolog di Indonesia",yt("cara menjadi psikolog di indonesia jalur pendidikan")],["Dasar konseling untuk pemula",yt("belajar dasar konseling")]],
    books:["Man's Search for Meaning, Viktor E. Frankl","Thinking, Fast and Slow, Daniel Kahneman"],
    programs:["S1 Psikologi + pendidikan profesi psikolog terakreditasi (wajib untuk praktik)","Pelatihan konseling dasar bersertifikat"] },
  { id:"dream-jurnalis", name:"Jurnalis", cluster:"Kreatif", keywords:["jurnalis","journalist","wartawan","reporter","news anchor","presenter berita"],
    blurb:"Mencari fakta, memverifikasinya, dan menyampaikannya ke publik dengan jernih.",
    stages:[["Fondasi menulis","Latih menulis berita: 5W+1H, piramida terbalik, dan bahasa yang lugas."],
      ["Praktik liputan","Mulai dari media kampus/komunitas; latih wawancara dan verifikasi fakta sebelum terbit."],
      ["Etika & hukum pers","Pahami Kode Etik Jurnalistik dan UU Pers; akurasi mengalahkan kecepatan."],
      ["Profesional","Masuk media arus utama/online, ikuti Uji Kompetensi Wartawan (UKW), dan bangun spesialisasi liputan."]],
    skills:["Menulis berita & feature","Wawancara & verifikasi fakta","Etika jurnalistik","Produksi konten digital"],
    videos:[["Belajar jurnalistik untuk pemula",yt("belajar jurnalistik pemula menulis berita")],["Teknik wawancara wartawan",yt("teknik wawancara jurnalistik")]],
    books:["The Elements of Journalism, Bill Kovach & Tom Rosenstiel","On Writing Well, William Zinsser"],
    programs:["Media kampus/komunitas sebagai latihan liputan","Uji Kompetensi Wartawan (UKW) Dewan Pers"] },
  { id:"dream-petani", name:"Petani / Agribisnis", cluster:"Bisnis", keywords:["petani","farmer","agribisnis","agribusiness","peternak","pekebun","hidroponik","agronomi"],
    blurb:"Menghasilkan pangan dan membangun usaha tani yang berkelanjutan.",
    stages:[["Kenali lahan & pasar","Pelajari tanah, iklim, dan komoditas yang laku di daerahmu sebelum menanam besar-besaran."],
      ["Teknik budidaya","Kuasai pembibitan, pemupukan, pengendalian hama terpadu, dan pencatatan biaya tanam."],
      ["Panen & pascapanen","Pelajari penanganan pascapanen agar mutu dan harga jual tidak jatuh."],
      ["Usaha & pemasaran","Bangun kelompok tani/koperasi, jual langsung ke pasar/online, dan hitung margin tiap musim."]],
    skills:["Budidaya tanaman/ternak","Manajemen biaya usaha tani","Pascapanen & mutu","Pemasaran hasil tani"],
    videos:[["Belajar bertani untuk pemula",yt("belajar bertani pemula budidaya tanaman")],["Agribisnis modern anak muda",yt("agribisnis modern petani milenial indonesia")]],
    books:["The One-Straw Revolution, Masanobu Fukuoka","Permaculture: A Designers' Manual, Bill Mollison"],
    programs:["Politeknik Pembangunan Pertanian (Polbangtan) Kementerian Pertanian","Penyuluh pertanian dan kelompok tani setempat"] },
  { id:"dream-teknisi", name:"Teknisi / Mekanik", cluster:"Teknologi", keywords:["teknisi","mechanic","mekanik","technician","bengkel","montir","teknisi listrik","electrician","teknisi ac"],
    blurb:"Mendiagnosis dan memperbaiki mesin, kendaraan, dan instalasi sampai berfungsi lagi.",
    stages:[["Fondasi teknik","Pelajari dasar kelistrikan, mekanika, dan cara membaca diagram/manual servis."],
      ["Praktik bengkel","Magang di bengkel/workshop; mulai dari perawatan berkala menuju diagnosis kerusakan."],
      ["Sertifikasi","Ambil sertifikasi kompetensi BNSP sesuai bidang (otomotif, listrik, refrigerasi)."],
      ["Spesialisasi/usaha","Perdalam merek/sistem tertentu atau buka bengkel sendiri dengan layanan yang rapi."]],
    skills:["Diagnosis kerusakan sistematis","Alat ukur & perkakas","Kelistrikan dasar","Keselamatan kerja"],
    videos:[["Belajar mekanik otomotif pemula",yt("belajar mekanik otomotif pemula dasar mesin")],["Dasar kelistrikan untuk teknisi",yt("dasar kelistrikan teknisi pemula")]],
    books:["How Cars Work, Tom Newton","Automotive Technology, James D. Halderman"],
    programs:["SMK teknik (otomotif/listrik/mesin) jalur formal","Sertifikasi kompetensi BNSP bidang teknik"] },
  { id:"dream-content-creator", name:"Content Creator", cluster:"Kreatif", keywords:["content creator","kreator konten","youtuber","tiktoker","influencer","streamer","selebgram","vlogger","podcaster"],
    blurb:"Membangun audiens lewat konten yang konsisten, jujur, dan enak ditonton.",
    stages:[["Tentukan niche","Pilih satu topik dan satu platform utama; kenali siapa penontonmu dan masalah/kesenangan mereka."],
      ["Produksi rutin","Terbitkan berkala dengan alat seadanya; pelajari hook, storytelling, dan editing dasar."],
      ["Baca data","Evaluasi retensi dan komentar; gandakan format yang bekerja, tinggalkan yang tidak."],
      ["Monetisasi sehat","Bangun jalur penghasilan: brand deal, affiliate, produk digital, tanpa mengorbankan kepercayaan audiens."]],
    skills:["Storytelling & hook konten","Editing video dasar","Konsistensi produksi","Membaca analitik audiens"],
    videos:[["Content creator pemula konsisten",yt("tips content creator pemula konsisten")],["Storytelling untuk konten",yt("belajar storytelling konten video")]],
    books:["Steal Like an Artist, Austin Kleon","Show Your Work!, Austin Kleon"],
    programs:["Kelas kreator di MySkill","Komunitas kreator sesuai niche"] },
];


const JOURNAL_PROMPTS = [
  "Apa satu hal kecil yang hari ini membuatmu merasa bergerak maju?",
  "Kapan terakhir kali kamu merasa paling 'hidup' saat melakukan sesuatu? Apa yang sedang kamu lakukan?",
  "Ketakutan apa yang paling sering menahanmu, dan apa versi terkecil untuk menghadapinya minggu ini?",
  "Kalau tidak ada yang menilai, jalan hidup apa yang akan kamu pilih?",
  "Siapa orang yang kamu kagumi jalannya? Sifat apa darinya yang ingin kamu latih?",
  "Apa yang sudah kamu pelajari tentang dirimu minggu ini?",
  "Satu kebiasaan kecil apa yang, kalau konsisten 30 hari, akan mengubah banyak hal?",
];

/* ---------- State ---------- */
let state = loadState();
function defaultState(){
  return { context:{}, answers:{}, qIndex:0, profile:null, target:null, mode:"singkat",
           checks:{}, streak:0, lastCheckDay:null, done:false };
}
function loadState(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(raw) return Object.assign(defaultState(), JSON.parse(raw));
    const lama = localStorage.getItem(LS_KEY_LAMA);
    if(lama){
      const old = JSON.parse(lama);
      const migrated = Object.assign(defaultState(), {
        context: old.context || {}, profile: old.profile || null,
        target: old.target || null, mode: old.mode || "singkat",
        checks: old.checks || {}, streak: old.streak || 0,
        lastCheckDay: old.lastCheckDay || null, done: !!old.profile,
        answers: {}, qIndex: 0,
      });
      // Target katalog lama yang dipecah diarahkan ke pengganti terdekat.
      if(migrated.target && migrated.target.type === "catalog"){
        if(migrated.target.id === "tenaga-kesehatan") migrated.target.id = "perawat";
        if(migrated.target.id === "psikolog-konselor") migrated.target.id = "psikolog";
      }
      return migrated;
    }
  }catch(e){}
  return defaultState();
}
function saveState(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(state)); }catch(e){}
}

const $ = id => document.getElementById(id);
const VIEWS = ["landing","onboarding","test","result","roadmap"];
function show(view){
  VIEWS.forEach(v => $("view-"+v).classList.toggle("hidden", v!==view));
  $("navResult").classList.toggle("hidden", !state.profile);
  $("navRoadmap").classList.toggle("hidden", !state.target);
  window.scrollTo({top:0, behavior:"smooth"});
}
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

/* ---------- Landing ---------- */
function refreshLanding(){
  $("btnResume").classList.toggle("hidden", !state.profile);
  $("btnStart").textContent = state.profile ? "Tes Ulang dari Awal" : "Mulai Kenali Diriku";
}
$("btnStart").addEventListener("click", () => {
  if(state.profile && !confirm("Mulai tes ulang? Hasil sebelumnya akan diganti.")) return;
  const keepChecks = state.checks, keepStreak = state.streak, keepDay = state.lastCheckDay, keepMode = state.mode;
  state = defaultState();
  state.checks = keepChecks; state.streak = keepStreak; state.lastCheckDay = keepDay; state.mode = keepMode || "singkat";
  saveState(); initOnboarding(); show("onboarding");
});
$("btnResume").addEventListener("click", () => { renderResult(); show("result"); });
$("brandLink").addEventListener("click", e => { e.preventDefault(); refreshLanding(); show("landing"); });
$("navHome").addEventListener("click", () => { refreshLanding(); show("landing"); });
$("navResult").addEventListener("click", () => { renderResult(); show("result"); });
$("navRoadmap").addEventListener("click", () => { renderRoadmap(); show("roadmap"); });

/* ---------- Onboarding ---------- */
function initOnboarding(){
  document.querySelectorAll("#onboardingForm .choice-grid").forEach(grid => {
    const field = grid.dataset.field;
    grid.querySelectorAll(".choice").forEach(btn => {
      const current = field === "mode" ? (state.mode || "singkat") : state.context[field];
      btn.classList.toggle("selected", String(current) === btn.dataset.value);
      btn.onclick = () => {
        grid.querySelectorAll(".choice").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        if(field === "mode"){
          if(state.mode !== btn.dataset.value){ state.answers = {}; state.qIndex = 0; }
          state.mode = btn.dataset.value;
        }else{
          state.context[field] = field === "minutes" ? Number(btn.dataset.value) : btn.dataset.value;
        }
        saveState();
      };
    });
  });
}
$("btnOnboardingBack").addEventListener("click", () => { refreshLanding(); show("landing"); });
$("onboardingForm").addEventListener("submit", e => {
  e.preventDefault();
  const c = state.context;
  if(!c.stage || !c.busyness || !c.minutes || !c.goal || !c.value){
    $("onboardingError").classList.remove("hidden"); return;
  }
  $("onboardingError").classList.add("hidden");
  state.qIndex = 0; saveState(); renderQuestion(); show("test");
});

/* ---------- Tes ---------- */
const LIKERT = ["Sangat tidak sesuai","Tidak sesuai","Netral","Sesuai","Sangat sesuai"];
const KIND_LABEL = { riasec:"Minat", bigfive:"Kepribadian", case:"Studi kasus" };

function renderQuestion(){
  const QUESTIONS = activeQuestions();
  const i = Math.min(state.qIndex, QUESTIONS.length - 1), q = QUESTIONS[i];
  state.qIndex = i;
  $("progressFill").style.width = Math.round(i / QUESTIONS.length * 100) + "%";
  $("progressLabel").textContent = (MODE_LABEL[state.mode] || MODE_LABEL.singkat) +
    ", pertanyaan " + (i+1) + " dari " + QUESTIONS.length;
  $("btnPrevQ").style.visibility = i === 0 ? "hidden" : "visible";
  $("btnNextQ").textContent = i === QUESTIONS.length - 1 ? "Lihat Hasilku" : "Berikutnya";

  let html = '<p class="q-kind">' + KIND_LABEL[q.kind] + '</p><p class="q-text">' + esc(q.text) + "</p>";
  if(q.kind === "case"){
    html += '<div class="case-options">' + q.options.map((o,idx) =>
      '<button type="button" data-idx="'+idx+'" class="'+(state.answers[i]===idx?"selected":"")+'">'+esc(o.label)+"</button>"
    ).join("") + "</div>";
  }else{
    html += '<div class="likert">' + LIKERT.map((label,idx) =>
      '<button type="button" data-val="'+(idx+1)+'" class="'+(state.answers[i]===idx+1?"selected":"")+'">'+label+"</button>"
    ).join("") + "</div>";
  }
  $("questionCard").innerHTML = html;
  $("questionCard").querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      state.answers[i] = q.kind === "case" ? Number(btn.dataset.idx) : Number(btn.dataset.val);
      saveState(); renderQuestion();
      if(i < activeQuestions().length - 1){
        setTimeout(() => { state.qIndex = i + 1; saveState(); renderQuestion(); }, 220);
      }
    });
  });
}
$("btnPrevQ").addEventListener("click", () => {
  if(state.qIndex > 0){ state.qIndex--; saveState(); renderQuestion(); }
});
$("btnNextQ").addEventListener("click", () => {
  const QUESTIONS = activeQuestions();
  const i = state.qIndex;
  if(state.answers[i] === undefined){ alert("Pilih salah satu jawaban dulu ya."); return; }
  if(i < QUESTIONS.length - 1){ state.qIndex = i + 1; saveState(); renderQuestion(); }
  else{
    const missing = QUESTIONS.findIndex((_,idx) => state.answers[idx] === undefined);
    if(missing !== -1){ state.qIndex = missing; saveState(); renderQuestion(); alert("Masih ada pertanyaan yang belum dijawab."); return; }
    state.profile = computeProfile();
    state.done = true; saveState(); renderResult(); show("result");
  }
});

/* ---------- Profil ---------- */
function computeProfile(){
  const riasec = {R:0,I:0,A:0,S:0,E:0,C:0}, riasecN = {R:0,I:0,A:0,S:0,E:0,C:0};
  const traits = {O:0,C:0,E:0,A:0,N:0}, traitN = {O:0,C:0,E:0,A:0,N:0};
  const styles = {analitis:0,berani:0,kolaboratif:0,mandiri:0,empatik:0,terstruktur:0};
  activeQuestions().forEach((q,i) => {
    const a = state.answers[i];
    if(q.kind === "riasec"){ riasec[q.code] += a; riasecN[q.code]++; }
    else if(q.kind === "bigfive"){ traits[q.trait] += q.reverse ? 6 - a : a; traitN[q.trait]++; }
    else if(q.kind === "case" && q.options[a]){
      Object.entries(q.options[a].scores).forEach(([k,v]) => styles[k] += v);
    }
  });
  const riasecPct = {}, traitPct = {};
  Object.keys(riasec).forEach(k => riasecPct[k] = Math.round((riasec[k]/riasecN[k] - 1) / 4 * 100));
  Object.keys(traits).forEach(k => traitPct[k] = Math.round((traits[k]/traitN[k] - 1) / 4 * 100));
  const topCodes = Object.keys(riasecPct).sort((a,b) => riasecPct[b]-riasecPct[a]);
  const topStyles = Object.keys(styles).sort((a,b) => styles[b]-styles[a]);
  const mode = state.mode === "mendalam" ? "mendalam" : "singkat";
  const reliability = [];
  const rentangMinat = riasecPct[topCodes[0]] - riasecPct[topCodes[5]];
  if(rentangMinat <= 12){
    reliability.push("Profil minatmu relatif datar, skor enam tipe berdekatan, jadi urutan rekomendasi kurang tegas. Jelajahi dua atau tiga klaster teratas, jangan terpaku pada satu nama karier.");
  }
  if(mode === "singkat"){
    reliability.push("Mode singkat memakai dua butir minat per tipe, jadi skor minatnya lebih bising. Untuk gambaran yang lebih stabil, ulangi dengan mode mendalam.");
  }
  reliability.push("Butir minat Arahku belum diuji reliabilitasnya ke responden Indonesia, jadi baca hasil ini sebagai titik awal eksplorasi, bukan kepastian.");
  if(mode === "mendalam"){
    const gapTop = riasecPct[topCodes[0]] - riasecPct[topCodes[1]];
    if(gapTop <= 6){
      reliability.push("Dua minat teratasmu, " + RIASEC_LABEL[topCodes[0]].name + " (" +
        riasecPct[topCodes[0]] + "%) dan " + RIASEC_LABEL[topCodes[1]].name + " (" +
        riasecPct[topCodes[1]] + "%), berdekatan, jadi urutannya belum tegas dan bisa bertukar.");
    }
    Object.keys(traitPct).forEach(k => {
      if(traitPct[k] >= 44 && traitPct[k] <= 56){
        reliability.push(TRAIT_LABEL[k].name + " kamu " + traitPct[k] +
          "%, dekat titik tengah, jadi sisi ini belum tegas ke satu arah.");
      }
    });
    if(styles[topStyles[0]] === styles[topStyles[1]]){
      reliability.push("Dua gaya keputusan teratasmu seimbang, jadi gaya keputusanmu cenderung campuran, bukan satu gaya tunggal.");
    }
    if(reliability.length === 1){
      reliability.push("Skor teratasmu cukup tegas dan tidak ada sifat yang menempel di titik tengah, jadi gambaran ini relatif stabil untuk ukuran tes ringkas.");
    }
  }
  return { riasecPct, traitPct, topCodes, styles, topStyles, mode, version:2,
           questionCount: activeQuestions().length, reliability };
}

/* Kemiripan pola mengikuti cara O*NET: korelasi Pearson enam skor minat
   pengguna lawan enam skor profil okupasi resmi. Ambang kategori mengikuti
   manual O*NET Interest Profiler, bukan jaminan cocok. */
function careerMatch(career, profile){
  const urutan = ["R","I","A","S","E","C"];
  const x = urutan.map(k => profile.riasecPct[k]);
  const y = career.onetProfile;
  if(!y) return 0;
  const mx = x.reduce((a,b) => a+b, 0) / 6;
  const my = y.reduce((a,b) => a+b, 0) / 6;
  let num = 0, dx = 0, dy = 0;
  for(let i = 0; i < 6; i++){
    num += (x[i]-mx) * (y[i]-my);
    dx += (x[i]-mx) * (x[i]-mx);
    dy += (y[i]-my) * (y[i]-my);
  }
  if(dx === 0 || dy === 0) return 0;
  return num / Math.sqrt(dx * dy);
}
function matchLabel(r){
  if(r >= 0.729) return "kemiripan pola sangat kuat";
  if(r >= 0.608) return "kemiripan pola kuat";
  if(r >= 0) return "kemiripan pola sedang";
  return "kemiripan pola lemah";
}
function recommendations(profile){
  return CAREERS.map(c => ({ career:c, match:careerMatch(c, profile) }))
    .sort((a,b) => b.match - a.match).slice(0,3);
}

const STAGE_LABEL = { sma:"siswa SMA", mahasiswa:"mahasiswa", profesional:"profesional/dosen", lainnya:"penjelajah arah" };
const VALUE_LABEL = {
  penghasilan:"penghasilan dan stabilitas", dampak:"dampak bagi orang lain",
  kebebasan:"kebebasan dan fleksibilitas", kreativitas:"kreativitas dan ekspresi diri",
  tumbuh:"belajar dan tantangan baru",
};

function renderResult(){
  const p = state.profile; if(!p) return;
  const c = state.context;
  const [t1,t2] = p.topCodes;
  $("resultIntro").textContent =
    "Sebagai " + (STAGE_LABEL[c.stage] || "penjelajah arah") +
    ", minatmu cenderung paling kuat di sisi " + RIASEC_LABEL[t1].name +
    " (" + RIASEC_LABEL[t1].desc + ") dan " + RIASEC_LABEL[t2].name +
    " (" + RIASEC_LABEL[t2].desc + "). Nilai yang kamu pegang: " +
    (VALUE_LABEL[c.value] || "bertumbuh") +
    ". Ini gambaran kecenderungan, bukan label permanen, manusia berubah, dan itu wajar." +
    (p.mode ? " Hasil ini dari " + (MODE_LABEL[p.mode] || MODE_LABEL.singkat).toLowerCase() +
      ", " + (p.questionCount || (p.mode === "mendalam" ? 69 : 43)) + " pertanyaan." : "");

  const traitEntries = Object.entries(p.traitPct).sort((a,b) => b[1]-a[1]);
  const strengths = traitEntries.slice(0,2).map(([k,v]) =>
    "Kamu cenderung kuat dalam " + TRAIT_LABEL[k].high + " (" + TRAIT_LABEL[k].name + " " + v + "%).");
  strengths.push("Minat " + RIASEC_LABEL[t1].name + " yang menonjol menunjukkan kamu cenderung menikmati aktivitas yang " + RIASEC_LABEL[t1].desc + ".");
  const growth = traitEntries.slice(-2).reverse().map(([k,v]) =>
    TRAIT_LABEL[k].name + " yang lebih rendah (" + v + "%) bukan kelemahan mutlak, sisi sebaliknya adalah " + TRAIT_LABEL[k].low + ". Area ini bisa dilatih pelan-pelan bila dibutuhkan jalanmu.");

  const riasecBars = p.topCodes.map(code =>
    '<div class="bar-row"><span>'+RIASEC_LABEL[code].name+'</span><div class="bar-track"><div class="bar-fill" style="width:'+p.riasecPct[code]+'%"></div></div><span>'+p.riasecPct[code]+'%</span></div>'
  ).join("");
  const traitBars = Object.keys(TRAIT_LABEL).map(k =>
    '<div class="bar-row"><span>'+TRAIT_LABEL[k].name+'</span><div class="bar-track"><div class="bar-fill terra" style="width:'+p.traitPct[k]+'%"></div></div><span>'+p.traitPct[k]+'%</span></div>'
  ).join("");

  $("profileContent").innerHTML =
    '<div class="profile-grid">' +
      '<div class="panel"><h3>Kekuatanmu</h3><ul>' + strengths.map(s=>"<li>"+esc(s)+"</li>").join("") + "</ul></div>" +
      '<div class="panel"><h3>Area tumbuhmu</h3><ul>' + growth.map(s=>"<li>"+esc(s)+"</li>").join("") + "</ul></div>" +
      '<div class="panel"><h3>Minat dominan (RIASEC)</h3>' + riasecBars +
        '<p>Kode teratasmu: <strong>' + t1 + t2 + "</strong>: " + RIASEC_LABEL[t1].name + " & " + RIASEC_LABEL[t2].name + ".</p></div>" +
      '<div class="panel"><h3>Kepribadian ringkas</h3>' + traitBars +
        "<p>Dalam skenario yang diberikan, kamu cenderung memilih cara <strong>" + esc(STYLE_LABEL[p.topStyles[0]]) + "</strong>, disusul sisi " +
        esc(STYLE_LABEL[p.topStyles[1]].split(", ")[0]) + ".</p></div>" +
    "</div>" +
    (p.reliability && p.reliability.length
      ? '<div class="note-box reliability-box"><strong>Keandalan bacaan</strong><ul>' +
        p.reliability.map(r => "<li>" + esc(r) + "</li>").join("") + "</ul></div>"
      : "");

  const recs = recommendations(p);
  $("recommendations").innerHTML = recs.map(({career,match}) => {
    const kode = career.codes.join("");
    const reasons = [
      "Pola enam skor minatmu berkorelasi " + match.toFixed(2).replace(".", ",") + " dengan profil okupasi resmi " + career.onetTitle + " berkode " + kode + ".",
      "Minat teratasmu " + RIASEC_LABEL[t1].name + " dan " + RIASEC_LABEL[t2].name + " sejalan dengan tuntutan minat utama karier ini, jadi arah ini layak dieksplorasi lebih dulu.",
      career.proxy ? "Catatan: data okupasi ini " + career.proxy + "."
        : "Ini kemiripan pola minat, bukan kepastian cocok. Uji lewat wawancara praktisi dan proyek kecil sebelum memutuskan.",
    ];
    return '<article class="card rec-card"><span class="rec-cluster">'+esc(career.cluster)+'</span>' +
      "<h3>"+esc(career.name)+'</h3><p class="rec-match">'+esc(matchLabel(match))+'</p>' +
      "<p>"+esc(career.blurb)+"</p><ul>"+reasons.map(r=>"<li>"+esc(r)+"</li>").join("")+"</ul>" +
      '<button class="btn btn-sage" type="button" data-career="'+career.id+'">Pilih Karier Ini</button></article>';
  }).join("");
  $("recommendations").querySelectorAll("[data-career]").forEach(btn => {
    btn.addEventListener("click", () => setTarget({ type:"catalog", id:btn.dataset.career }));
  });

  const sel = $("careerSelect");
  sel.innerHTML = CAREERS.map(career =>
    '<option value="'+career.id+'">'+esc(career.name)+", "+esc(career.cluster)+"</option>").join("");
  if(state.target && state.target.type === "catalog") sel.value = state.target.id;
}

$("btnRetake").addEventListener("click", () => {
  if(!confirm("Ulangi tes dari awal? Profil saat ini akan diganti.")) return;
  const keep = { checks:state.checks, streak:state.streak, lastCheckDay:state.lastCheckDay, mode:state.mode || "singkat" };
  state = Object.assign(defaultState(), keep);
  saveState(); initOnboarding(); show("onboarding");
});
$("btnToRoadmap").addEventListener("click", () => {
  const dream = $("dreamCareer").value.trim();
  if(dream) setTarget({ type:"dream", name:dream });
  else setTarget({ type:"catalog", id:$("careerSelect").value });
});

function setTarget(target){
  state.target = target; saveState(); renderRoadmap(); show("roadmap");
}
function normalizeCareerText(text){
  return String(text || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
function editDistance(a, b){
  const m = a.length, n = b.length;
  if(Math.abs(m - n) > 2) return 99;
  const dp = Array.from({length:m+1}, (_, i) => [i, ...Array(n).fill(0)]);
  for(let j = 1; j <= n; j++) dp[0][j] = j;
  for(let i = 1; i <= m; i++){
    for(let j = 1; j <= n; j++){
      dp[i][j] = Math.min(
        dp[i-1][j] + 1,
        dp[i][j-1] + 1,
        dp[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)
      );
    }
  }
  return dp[m][n];
}
function keywordMatches(normalized, keyword){
  const kw = normalizeCareerText(keyword);
  if(!kw) return false;
  return (" " + normalized + " ").includes(" " + kw + " ");
}
function fuzzyKeywordMatches(normalized, keywords){
  const tokens = normalized.split(" ").filter(Boolean);
  for(const keyword of keywords){
    const kw = normalizeCareerText(keyword);
    if(!kw || kw.includes(" ")) continue;
    const maxDist = kw.length >= 8 ? 2 : (kw.length >= 5 ? 1 : 0);
    if(!maxDist) continue;
    if(tokens.some(tok => Math.abs(tok.length - kw.length) <= maxDist && editDistance(tok, kw) <= maxDist)) return true;
  }
  return false;
}
/* Karier impian yang belum ada di katalog dan tidak cocok klaster mana pun.
   Tangga eksperimennya digenerate ladderStages dari nama impian pengguna,
   jadi tahapannya selalu ada dan relevan dengan bidangnya. */
function genericDreamCareer(name){
  return {
    id:"dream-umum", name:name, cluster:"umum",
    blurb:"Jalur ini belum ada di katalog Arahku, jadi roadmap-nya memakai tangga eksperimen umum yang bisa dipakai untuk karier apa pun.",
    artifact:"satu karya kecil yang membuktikan minatmu pada " + name,
    skills:["Dasar bidang ini dari sumber yang kredibel","Komunikasi dan kerja sama","Manajemen waktu dan konsistensi","Portofolio karya nyata"],
    videos:[["Belajar " + name + " untuk pemula", yt("cara menjadi " + name + " pemula jalur pendidikan")]],
    books:["Buku pengantar bidang ini dari praktisi atau akademisi","Atomic Habits, James Clear (membangun kebiasaan belajar)"],
    programs:["Komunitas praktisi bidang ini di kotamu atau daring","Kursus pengantar bidang ini yang kredibel"],
  };
}
function resolveTarget(){
  const t = state.target; if(!t) return null;
  if(t.type === "catalog"){
    const career = CAREERS.find(c => c.id === t.id) || CAREERS[0];
    return { career, displayName:career.name, isDream:false, isSpecific:false };
  }
  const normalized = normalizeCareerText(t.name);
  // 1) Template spesifik dulu: cocok persis, lalu fuzzy untuk typo ringan.
  let template = DREAM_TEMPLATES.find(tpl => tpl.keywords.some(kw => keywordMatches(normalized, kw)));
  if(!template) template = DREAM_TEMPLATES.find(tpl => fuzzyKeywordMatches(normalized, tpl.keywords));
  if(template){
    return { career:template, displayName:t.name, isDream:true, isSpecific:true, cluster:template.cluster };
  }
  // 2) Baru klaster umum: cocok persis, lalu fuzzy.
  let cluster = null;
  for(const [cl, words] of CLUSTER_KEYWORDS){
    if(words.some(w => keywordMatches(normalized, w))){ cluster = cl; break; }
  }
  if(!cluster){
    for(const [cl, words] of CLUSTER_KEYWORDS){
      if(fuzzyKeywordMatches(normalized, words)){ cluster = cl; break; }
    }
  }
  if(cluster){
    return { career:CLUSTER_ROADMAP[cluster], displayName:t.name, isDream:true, isSpecific:false, cluster };
  }
  // 3) Tidak dikenal sama sekali: karier umum bertangga eksperimen,
  // supaya roadmap tetap jalan untuk impian apa pun.
  return { career:genericDreamCareer(t.name), displayName:t.name, isDream:true, isSpecific:false, cluster:null };
}

/* ---------- Roadmap ---------- */
function routineFor(minutes, career){
  const m = Number(minutes) || 25;
  if(m <= 10) return [
    "5 menit: baca/tonton satu materi pendek tentang " + career.name + ".",
    "5 menit: tulis jurnal refleksi 3 kalimat.",
  ];
  if(m <= 25) return [
    "10 menit: belajar satu konsep dasar " + career.name + " (video/buku).",
    "10 menit: latihan skill kecil atau lanjutkan proyek latihanmu.",
    "5 menit: jurnal refleksi, apa yang kupelajari hari ini?",
  ];
  if(m <= 45) return [
    "20 menit: sesi belajar terfokus (video/buku/kursus).",
    "20 menit: praktik, kerjakan latihan atau proyek kecil.",
    "5 menit: jurnal refleksi dan tentukan langkah besok.",
  ];
  return [
    "45 menit: sesi belajar mendalam (kursus/buku).",
    "45 menit: praktik proyek nyata dan minta umpan balik.",
    "10 menit: jurnal refleksi mingguan dan evaluasi progres.",
  ];
}
function pacingNote(){
  const c = state.context, m = Number(c.minutes) || 25;
  let note = "Dengan waktu ±" + m + " menit per hari, roadmap ini dirancang sebagai langkah kecil yang konsisten, bukan maraton. ";
  if(c.busyness === "padat") note += "Kesibukanmu padat, jadi sesi pendek yang tidak terlewat lebih berharga daripada sesi panjang yang jarang terjadi. ";
  if(c.stage === "sma") note += "Karena kamu masih SMA, fokus utamamu adalah memilih jurusan dan membangun fondasi, belum perlu mengejar portofolio profesional. ";
  else if(c.stage === "mahasiswa") note += "Karena kamu mahasiswa, kaitkan tahapan ini dengan kuliah, organisasi, dan target magang/proyek nyata. ";
  else if(c.stage === "profesional") note += "Karena kamu sudah berpengalaman, anggap ini peta pivot/pendalaman: manfaatkan pengalamanmu sebagai modal, bukan mulai dari nol. ";
  if(state.profile && state.profile.traitPct.C < 45)
    note += "Profilmu menunjukkan konsistensi adalah area tumbuh, karena itu target hariannya sengaja dibuat sangat kecil. Selesai kecil setiap hari mengalahkan semangat besar seminggu sekali.";
  return note;
}


/* Roadmap tangga eksperimen berartefak, menggantikan tahapan belajar linear
   untuk katalog. Langkah if then, wawancara praktisi, observasi, artefak,
   umpan balik, refleksi, titik keputusan, naik uji coba. */
function ladderStages(career){
  const artefak = career.artifact || ("satu karya kecil yang membuktikan minatmu pada " + career.name);
  const formal = (career.programs && career.programs[0]) || "jalur pendidikan dan sertifikasi yang relevan";
  return [
    ["Kenali lewat praktisi", "Wawancarai satu orang yang benar-benar bekerja sebagai " + career.name + ". Jika belum punya kenalan, maka cari lewat komunitas, alumni, atau media sosial profesional dan minta 20 menit. Tanyakan hari kerja aslinya, bagian tersulit, dan jalan masuknya. Catat tiga hal yang mengejutkanmu."],
    ["Amati pekerjaan nyata", "Observasi pekerjaan ini dari dekat, magang singkat, shadowing, atau tonton dokumentasi hari kerja yang jujur. Jika akses langsung belum bisa, maka bedah tiga lowongan nyata dan catat tugas serta syarat yang berulang."],
    ["Proyek kecil berartefak", "Buat " + artefak + ". Jika waktu sempit, maka perkecil cakupannya sampai selesai dalam dua minggu, selesai kecil mengalahkan rencana besar yang tidak jadi. Simpan hasilnya sebagai portofolio."],
    ["Umpan balik dan refleksi", "Tunjukkan artefakmu ke praktisi atau mentor dan minta kritik spesifik. Tulis refleksi: bagian mana yang memberi energi, bagian mana yang menguras, dan apakah kamu mau mengulanginya tiap minggu."],
    ["Naik uji coba, lalu putuskan", "Naikkan taruhannya bertahap: sukarela, freelance, paruh waktu, lalu magang. Titik keputusan: lanjutkan bila energi dan umpan baliknya baik, ganti klaster bila tidak, itu data bukan kegagalan. Jalur formal yang relevan: " + formal + "."],
  ];
}

function checklistItems(career){
  const items = [
    { id:"d1", label:"Hari 1, Tulis rencana if then: jika selesai makan malam, maka saya membuka materi " + career.name + " selama 15 menit. Catat tiga pertanyaan untuk praktisi." },
    { id:"d2", label:"Hari 2, Hubungi satu praktisi atau komunitas " + career.name + " dan minta wawancara singkat. Jika belum dibalas, maka tonton satu wawancara praktisi dan catat jawabannya." },
    { id:"d3", label:"Hari 3, Amati pekerjaan nyatanya lewat shadowing, kunjungan, atau bedah tiga lowongan nyata. Catat tugas yang paling sering muncul." },
    { id:"d4", label:"Hari 4, Mulai artefak kecilmu: " + (career.artifact || "satu karya kecil bidang ini") + ". Kerjakan versi paling sederhana dulu." },
    { id:"d5", label:"Hari 5, Lanjutkan artefak dan tunjukkan drafnya ke satu orang untuk umpan balik spesifik." },
    { id:"d6", label:"Hari 6, Tulis refleksi: bagian mana yang memberi energi, bagian mana yang menguras, dan apa buktinya." },
    { id:"d7", label:"Hari 7, Titik keputusan kecil: lanjutkan eksperimen ini, ubah caranya, atau coba klaster lain. Tulis alasan dan langkah if then minggu depan." },
  ];
  return items.map(it => ({ ...it, key: career.id + ":" + it.id }));
}

function renderRoadmap(){
  const resolved = resolveTarget(); if(!resolved) return;
  const { career, displayName, isDream, isSpecific, cluster } = resolved;
  $("roadmapTitle").textContent = "Jalanmu menuju " + displayName;
  $("roadmapIntro").textContent = !isDream
    ? career.blurb
    : isSpecific
      ? "Roadmap di bawah disusun khusus untuk karier " + displayName + ". " + career.blurb
      : cluster
        ? "Karier impianmu kami petakan ke klaster " + cluster + ", jadi roadmap di bawah memakai fondasi klaster tersebut. Sesuaikan detailnya dengan bidang spesifik impianmu."
        : "Karier impianmu belum ada di katalog Arahku, jadi roadmap di bawah memakai tangga eksperimen umum untuk " + displayName + ". Sesuaikan detailnya dengan bidang spesifik impianmu.";

  /* Template spesifik punya tahapan sendiri. Karier katalog, klaster, dan
     karier umum memakai tangga eksperimen, jadi tahapan selalu ada. */
  const stageData = (isDream && career.stages) ? career.stages : ladderStages(career);
  const stages = stageData.map(([title, desc], i) =>
    '<div class="stage"><span class="stage-when">Tahap '+(i+1)+'</span><h4>'+esc(title)+"</h4><p>"+esc(desc)+"</p></div>"
  ).join("");
  const list = arr => '<ul class="resource-list">' + arr.map(x => "<li>"+x+"</li>").join("") + "</ul>";
  const videos = career.videos.map(([label,url]) =>
    '<li><a href="'+url+'" target="_blank" rel="noopener noreferrer">'+esc(label)+" (YouTube)</a></li>").join("");
  const mindsetVideo = '<li><a href="'+yt("mindset bertumbuh growth mindset kebiasaan atomic habits")+'" target="_blank" rel="noopener noreferrer">Mindset & kebiasaan bertumbuh (YouTube)</a></li>';
  const items = checklistItems(career);
  const doneCount = items.filter(it => state.checks[it.key]).length;

  $("roadmapContent").innerHTML =
    '<div class="note-box">' + esc(pacingNote()) + "</div>" +
    '<div class="streak-box">' +
      '<div><div class="num" id="streakNum">'+state.streak+'</div><div class="lbl">hari beruntun aktif</div></div>' +
      '<div><div class="num" id="doneNum">'+doneCount+"/"+items.length+'</div><div class="lbl">eksperimen 7 hari selesai</div></div>' +
    "</div>" +
    '<h3 class="section-title">Tahapan belajar</h3><div class="stage-list">' + stages + "</div>" +
    '<div class="profile-grid">' +
      '<div class="panel"><h3>Skill yang perlu dibangun</h3>' + list(career.skills.map(esc)) + "</div>" +
      '<div class="panel"><h3>Rutinitas harianmu (±' + (Number(state.context.minutes)||25) + ' menit)</h3>' +
        list(routineFor(state.context.minutes, career).map(esc)) + "</div>" +
      '<div class="panel"><h3>Rekomendasi video</h3><ul class="resource-list">' + videos + mindsetVideo + "</ul></div>" +
      '<div class="panel"><h3>Buku & program</h3>' +
        "<p><strong>Buku:</strong></p>" + list(career.books.map(esc)) +
        "<p><strong>Bootcamp / program:</strong></p>" + list(career.programs.map(esc)) + "</div>" +
    "</div>" +
    '<div class="panel"><h3>Eksperimen 7 hari pertama</h3>' +
      items.map(it =>
        '<div class="check-item'+(state.checks[it.key]?" done":"")+'">' +
        '<input type="checkbox" id="chk-'+it.key+'" data-key="'+it.key+'"'+(state.checks[it.key]?" checked":"")+">" +
        '<label for="chk-'+it.key+'">'+esc(it.label)+"</label></div>"
      ).join("") +
    "</div>" +
    '<div class="panel" style="margin-top:18px"><h3>Prompt jurnal refleksi</h3>' +
      list(JOURNAL_PROMPTS.map(esc)) + "</div>";

  $("roadmapContent").querySelectorAll("input[type=checkbox]").forEach(box => {
    box.addEventListener("change", () => {
      state.checks[box.dataset.key] = box.checked;
      if(box.checked) touchStreak();
      saveState(); renderRoadmap();
    });
  });
}
function touchStreak(){
  const today = new Date(); today.setHours(0,0,0,0);
  const todayStr = today.toISOString().slice(0,10);
  if(state.lastCheckDay === todayStr) return;
  const yesterday = new Date(today.getTime() - 86400000).toISOString().slice(0,10);
  state.streak = state.lastCheckDay === yesterday ? state.streak + 1 : 1;
  state.lastCheckDay = todayStr;
}
$("btnBackResult").addEventListener("click", () => { renderResult(); show("result"); });
$("btnResetAll").addEventListener("click", () => {
  if(!confirm("Mulai ulang dari awal? Profil, target, dan checklist akan dihapus.")) return;
  state = defaultState(); saveState(); refreshLanding(); show("landing");
});

/* ---------- Init ---------- */
refreshLanding();
show("landing");
