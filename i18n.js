"use strict";
/* Arahku dwibahasa ID dan EN. Bahasa Indonesia adalah teks sumber di
   index.html, app.js, dan katalog.js. Berkas ini menerjemahkan teks yang
   tampil ke Inggris dan memulihkan teks sumber saat kembali ke Indonesia,
   tanpa menyentuh logika tes, jawaban, atau hasil tersimpan. */
(function(){
  var EXTRA_DICT = {
    "jalur pendidikan dan sertifikasi yang relevan": "the relevant education and certification pathway",
    "Jalur ini belum ada di katalog Arahku, jadi roadmap-nya memakai tangga eksperimen umum yang bisa dipakai untuk karier apa pun.": "This path is not in the Arahku catalogue yet, so its roadmap uses a general experiment ladder that works for any career.",
    "Dasar bidang ini dari sumber yang kredibel": "The foundations of this field from credible sources",
    "Komunikasi dan kerja sama": "Communication and collaboration",
    "Manajemen waktu dan konsistensi": "Time management and consistency",
    "Portofolio karya nyata": "A portfolio of real work",
    "Buku pengantar bidang ini dari praktisi atau akademisi": "An introductory book on this field by a practitioner or academic",
    "Atomic Habits, James Clear (membangun kebiasaan belajar)": "Atomic Habits by James Clear (building learning habits)",
    "Komunitas praktisi bidang ini di kotamu atau daring": "A community of practitioners in this field, in your city or online",
    "Kursus pengantar bidang ini yang kredibel": "A credible introductory course in this field",
    "Dalam skenario yang diberikan, kamu cenderung memilih cara": "In the scenarios given, you tend to choose the",
    "Profilmu menunjukkan konsistensi adalah area tumbuh, karena itu target hariannya sengaja dibuat sangat kecil": "Your profile shows consistency is a growth area, so the daily target is deliberately kept very small",
    "Selesai kecil setiap hari mengalahkan semangat besar seminggu sekali": "Small completions every day beat one big burst of enthusiasm once a week",
    "Cara mengajar yang efektif (YouTube)": "How to teach effectively (YouTube)",
    "Dasar kelistrikan untuk teknisi (YouTube)": "Electrical basics for technicians (YouTube)",
    "Komposisi foto yang bagus (YouTube)": "Good photo composition (YouTube)",
    "Nutrisi untuk atlet (YouTube)": "Nutrition for athletes (YouTube)",
    "Prinsip tipografi untuk desainer (YouTube)": "Typography principles for designers (YouTube)",
    "Storytelling untuk konten (YouTube)": "Storytelling for content (YouTube)",
    "Belajar dasar ilmu hukum (YouTube)": "Learning the basics of law (YouTube)",
    "Belajar pajak dasar Indonesia (YouTube)": "Learning basic Indonesian tax (YouTube)",
    "Belajar teori musik dasar (YouTube)": "Learning basic music theory (YouTube)",
    "SEO dasar": "Basic SEO",
    "desain grafis": "graphic design",
    "fotografi": "photography",
    "mekanik otomotif": "automotive mechanics",
    "akuntansi dasar": "basic accounting",
    "Content Creator / Penulis": "Content Creator / Writer",
    "Guru / Pengajar": "Teacher / Educator",
    "Analis Keamanan Siber": "Cybersecurity Analyst",
    "Konsultan IT / Analis Sistem": "IT Consultant / Systems Analyst",
    "Konsultan Bisnis / Business Analyst": "Business Consultant / Business Analyst",
    "Akuntan / Auditor": "Accountant / Auditor",
    "Analis Keuangan": "Financial Analyst",
    "Spesialis SDM": "HR Specialist",
    "Spesialis Logistik / Supply Chain": "Logistics / Supply Chain Specialist",
    "Sales Ritel / Pramuniaga": "Retail Sales / Shop Assistant",
    "Administrasi Perkantoran": "Office Administration",
    "Wirausaha / Manajer Operasional": "Entrepreneur / Operations Manager",
    "Desainer Grafis": "Graphic Designer",
    "Jurnalis": "Journalist",
    "Fotografer": "Photographer",
    "Konselor Pendidikan dan Karier": "Education and Career Counselor",
    "Perawat": "Nurse",
    "Dokter": "Doctor",
    "Psikolog Klinis dan Konseling": "Clinical and Counseling Psychologist",
    "Apoteker": "Pharmacist",
    "Pekerja Sosial": "Social Worker",
    "Pengacara": "Lawyer",
    "Arsitek": "Architect",
    "Insinyur Sipil": "Civil Engineer",
    "Teknisi Listrik dan Elektronik": "Electrical and Electronics Technician",
    "Teknisi Instalasi Listrik": "Electrical Installation Technician",
    "Teknisi Otomotif": "Automotive Technician",
    "Operator Mesin Manufaktur": "Manufacturing Machine Operator",
    "Manajer Produksi Industri": "Industrial Production Manager",
    "Manajer Konstruksi": "Construction Manager",
    "Petani / Manajer Agribisnis": "Farmer / Agribusiness Manager",
    "Teknisi Pertanian": "Agricultural Technician",
    "Teknisi Lingkungan": "Environmental Technician",
    "Chef / Kepala Dapur": "Chef / Head Cook",
    "Manajer Hotel / Hospitality": "Hotel / Hospitality Manager",
    "Staf Pengiriman / Ekspedisi": "Shipping / Freight Staff",
    "Chef / Koki": "Chef / Cook",
    "Penulis Novel": "Novelist",
    "Guru": "Teacher",
    "Musisi": "Musician",
    "Atlet": "Athlete",
    "Akuntan": "Accountant",
    "Wirausaha / Pengusaha": "Entrepreneur / Business Owner",
    "Konsultan Bisnis & IT": "Business & IT Consultant",
    "Psikolog": "Psychologist",
    "Petani / Agribisnis": "Farmer / Agribusiness",
    "Teknisi / Mekanik": "Technician / Mechanic"
  };
  var DICT = Object.assign({}, window.__ARAHKU_DICT_A || {}, window.__ARAHKU_DICT_B || {}, EXTRA_DICT);
  var PATTERNS = [[new RegExp("^Wawancarai\\ satu\\ orang\\ yang\\ benar\\-benar\\ bekerja\\ sebagai\\ (.+?)\\.\\ Jika\\ belum\\ punya\\ kenalan,\\ maka\\ cari\\ lewat\\ komunitas,\\ alumni,\\ atau\\ media\\ sosial\\ profesional\\ dan\\ minta\\ 20\\ menit\\.\\ Tanyakan\\ hari\\ kerja\\ aslinya,\\ bagian\\ tersulit,\\ dan\\ jalan\\ masuknya\\.\\ Catat\\ tiga\\ hal\\ yang\\ mengejutkanmu\\.$"),"Interview one person who actually works in the role of {1}. If you do not have a contact yet, then look through communities, alumni, or professional social media and ask for 20 minutes. Ask about their real workday, the hardest part, and their way in. Note three things that surprise you."],[new RegExp("^Sebagai\\ (.+?),\\ minatmu\\ cenderung\\ paling\\ kuat\\ di\\ sisi\\ (.+?)\\ \\((.+?)\\)\\ dan\\ (.+?)\\ \\((.+?)\\)\\.\\ Nilai\\ yang\\ kamu\\ pegang:\\ (.+?)\\.\\ Ini\\ gambaran\\ kecenderungan,\\ bukan\\ label\\ permanen,\\ manusia\\ berubah,\\ dan\\ itu\\ wajar\\.\\ Hasil\\ ini\\ dari\\ (.+?),\\ (.+?)\\ pertanyaan\\.$"),"As {1}, your interests tend to be strongest on the {2} side ({3}) and the {4} side ({5}). The value you hold: {6}. This is a picture of your tendencies, not a permanent label; people change, and that is normal. This result comes from the {7}, {8} questions."],[new RegExp("^Naikkan\\ taruhannya\\ bertahap:\\ sukarela,\\ freelance,\\ paruh\\ waktu,\\ lalu\\ magang\\.\\ Titik\\ keputusan:\\ lanjutkan\\ bila\\ energi\\ dan\\ umpan\\ baliknya\\ baik,\\ ganti\\ klaster\\ bila\\ tidak,\\ itu\\ data\\ bukan\\ kegagalan\\.\\ Jalur\\ formal\\ yang\\ relevan:\\ (.+?)\\.$"),"Raise the stakes gradually: volunteering, freelance work, part-time work, then an internship. Decision point: continue if the energy and feedback are good, switch clusters if not; that is data, not failure. The relevant formal pathway: {1}."],[new RegExp("^Sebagai\\ (.+?),\\ minatmu\\ cenderung\\ paling\\ kuat\\ di\\ sisi\\ (.+?)\\ \\((.+?)\\)\\ dan\\ (.+?)\\ \\((.+?)\\)\\.\\ Nilai\\ yang\\ kamu\\ pegang:\\ (.+?)\\.\\ Ini\\ gambaran\\ kecenderungan,\\ bukan\\ label\\ permanen,\\ manusia\\ berubah,\\ dan\\ itu\\ wajar\\.$"),"As {1}, your interests tend to be strongest on the {2} side ({3}) and the {4} side ({5}). The value you hold: {6}. This is a picture of your tendencies, not a permanent label; people change, and that is normal."],[new RegExp("^Buat\\ (.+?)\\.\\ Jika\\ waktu\\ sempit,\\ maka\\ perkecil\\ cakupannya\\ sampai\\ selesai\\ dalam\\ dua\\ minggu,\\ selesai\\ kecil\\ mengalahkan\\ rencana\\ besar\\ yang\\ tidak\\ jadi\\.\\ Simpan\\ hasilnya\\ sebagai\\ portofolio\\.$"),"Make {1}. If time is tight, then shrink its scope until it can be finished within two weeks; small and finished beats a big plan that never happens. Keep the result as portfolio."],[new RegExp("^Hari\\ 2,\\ Hubungi\\ satu\\ praktisi\\ atau\\ komunitas\\ (.+?)\\ dan\\ minta\\ wawancara\\ singkat\\.\\ Jika\\ belum\\ dibalas,\\ maka\\ tonton\\ satu\\ wawancara\\ praktisi\\ dan\\ catat\\ jawabannya\\.$"),"Day 2: Contact one {1} practitioner or community and ask for a short interview. If there is no reply yet, then watch one practitioner interview and note the answers."],[new RegExp("^Karier\\ impianmu\\ kami\\ petakan\\ ke\\ klaster\\ (.+?),\\ jadi\\ roadmap\\ di\\ bawah\\ memakai\\ fondasi\\ klaster\\ tersebut\\.\\ Sesuaikan\\ detailnya\\ dengan\\ bidang\\ spesifik\\ impianmu\\.$"),"We have mapped your dream career to the {1} cluster, so the roadmap below uses that cluster's foundations. Adapt the details to your specific dream field."],[new RegExp("^(.+?)\\ yang\\ lebih\\ rendah\\ \\((.+?)%\\)\\ bukan\\ kelemahan\\ mutlak,\\ sisi\\ sebaliknya\\ adalah\\ (.+?)\\.\\ Area\\ ini\\ bisa\\ dilatih\\ pelan\\-pelan\\ bila\\ dibutuhkan\\ jalanmu\\.$"),"A lower {1} ({2}%) is not an absolute weakness; its other side is {3}. This area can be trained gradually if your path needs it."],[new RegExp("^Hari\\ 1,\\ Tulis\\ rencana\\ if\\ then:\\ jika\\ selesai\\ makan\\ malam,\\ maka\\ saya\\ membuka\\ materi\\ (.+?)\\ selama\\ 15\\ menit\\.\\ Catat\\ tiga\\ pertanyaan\\ untuk\\ praktisi\\.$"),"Day 1: Write an if-then plan: if I finish dinner, then I will open {1} material for 15 minutes. Note three questions for a practitioner."],[new RegExp("^Minat\\ teratasmu\\ (.+?)\\ dan\\ (.+?)\\ sejalan\\ dengan\\ tuntutan\\ minat\\ utama\\ karier\\ ini,\\ jadi\\ arah\\ ini\\ layak\\ dieksplorasi\\ lebih\\ dulu\\.$"),"Your top interests, {1} and {2}, align with this career's main interest demands, so this direction is worth exploring first."],[new RegExp("^Dua\\ minat\\ teratasmu,\\ (.+?)\\ \\((.+?)%\\)\\ dan\\ (.+?)\\ \\((.+?)%\\),\\ berdekatan,\\ jadi\\ urutannya\\ belum\\ tegas\\ dan\\ bisa\\ bertukar\\.$"),"Your top two interests, {1} ({2}%) and {3} ({4}%), are close together, so their order is not yet clear-cut and could swap."],[new RegExp("^Dengan\\ waktu\\ ±(.+?)\\ menit\\ per\\ hari,\\ roadmap\\ ini\\ dirancang\\ sebagai\\ langkah\\ kecil\\ yang\\ konsisten,\\ bukan\\ maraton\\.$"),"With about {1} minutes a day, this roadmap is designed as small, consistent steps, not a marathon."],[new RegExp("^Pola\\ enam\\ skor\\ minatmu\\ berkorelasi\\ (.+?)\\ dengan\\ profil\\ okupasi\\ resmi\\ (.+?)\\ berkode\\ (.+?)\\.$"),"Your six interest scores correlate at {1} with the official occupational profile for {2}, coded {3}."],[new RegExp("^Dalam\\ skenario\\ yang\\ diberikan,\\ kamu\\ cenderung\\ memilih\\ cara\\ (.+?),\\ disusul\\ sisi\\ (.+?)\\.$"),"In the scenarios given, you tend to choose the {1} approach, followed by the {2} side."],[new RegExp("^Minat\\ (.+?)\\ yang\\ menonjol\\ menunjukkan\\ kamu\\ cenderung\\ menikmati\\ aktivitas\\ yang\\ (.+?)\\.$"),"Your standout {1} interest suggests you tend to enjoy activities that are {2}."],[new RegExp("^(.+?)\\ kamu\\ (.+?)%,\\ dekat\\ titik\\ tengah,\\ jadi\\ sisi\\ ini\\ belum\\ tegas\\ ke\\ satu\\ arah\\.$"),"Your {1} is {2}%, close to the midpoint, so this side does not yet lean clearly in one direction."],[new RegExp("^Hari\\ 4,\\ Mulai\\ artefak\\ kecilmu:\\ (.+?)\\.\\ Kerjakan\\ versi\\ paling\\ sederhana\\ dulu\\.$"),"Day 4: Start your small artefact: {1}. Do the simplest version first."],[new RegExp("^Roadmap\\ di\\ bawah\\ disusun\\ khusus\\ untuk\\ karier\\ (.+?)\\.\\ (.+?)$"),"The roadmap below is put together specifically for a career as {1}. {2}"],[new RegExp("^10\\ menit:\\ belajar\\ satu\\ konsep\\ dasar\\ (.+?)\\ \\(video/buku\\)\\.$"),"10 minutes: learn one basic {1} concept (video/book)."],[new RegExp("^5\\ menit:\\ baca/tonton\\ satu\\ materi\\ pendek\\ tentang\\ (.+?)\\.$"),"5 minutes: read or watch one short piece of material about {1}."],[new RegExp("^satu\\ karya\\ kecil\\ yang\\ membuktikan\\ minatmu\\ pada\\ (.+?)$"),"one small piece of work that proves your interest in {1}"],[new RegExp("^(Mode singkat|Mode mendalam), pertanyaan (\\d+) dari (\\d+)$"),"{1}, question {2} of {3}"],[new RegExp("^Kamu\\ cenderung\\ kuat\\ dalam\\ (.+?)\\ \\((.+?)\\ (.+?)%\\)\\.$"),"You tend to be strong in {1} ({2} {3}%)."],[new RegExp("^Kode\\ teratasmu:\\ (.+?):\\ (.+?)\\ \\&\\ (.+?)\\.$"),"Your top code: {1}: {2} & {3}."],[new RegExp("^Rutinitas\\ harianmu\\ \\(±(.+?)\\ menit\\)$"),"Your daily routine (about {1} minutes)"],[new RegExp("^Catatan:\\ data\\ okupasi\\ ini\\ (.+?)\\.$"),"Note: this occupational data {1}."],[new RegExp("^Pertanyaan (\\d+) dari (\\d+)$"),"Question {1} of {2}"],[new RegExp("^Jalanmu\\ menuju\\ (.+?)$"),"Your path towards {1}"],[new RegExp("^Tahap\\ (.+?)$"),"Stage {1}"],[new RegExp("^Karier impianmu belum ada di katalog Arahku, jadi roadmap di bawah memakai tangga eksperimen umum untuk (.+?)\\. Sesuaikan detailnya dengan bidang spesifik impianmu\\.$"),"Your dream career is not in the Arahku catalogue yet, so the roadmap below uses a general experiment ladder for {1}. Adapt the details to your specific dream field."],[new RegExp("^Belajar (.+?) untuk pemula( \\(YouTube\\))?$"),"Learning {1} for beginners{2}"],[new RegExp("^Belajar (.+?) pemula( \\(YouTube\\))?$"),"Learning {1} for beginners{2}"],[new RegExp("^(.+?) untuk pemula( \\(YouTube\\))?$"),"{1} for beginners{2}"]];
  var LS_LANG = "arahku_lang";
  var lang = "id";
  try{ lang = localStorage.getItem(LS_LANG) === "en" ? "en" : "id"; }catch(e){}
  var originals = new WeakMap();
  var attrOriginals = new WeakMap();
  var applying = false;

  function translateCore(core){
    if(Object.prototype.hasOwnProperty.call(DICT, core)) return DICT[core];
    for(var i = 0; i < PATTERNS.length; i++){
      var m = core.match(PATTERNS[i][0]);
      if(m){
        return PATTERNS[i][1].replace(/\{(\d+)\}/g, function(_, n){
          var cap = m[Number(n)] || "";
          if(/^\d+,\d+$/.test(cap)) return cap.replace(",", ".");
          return translateCore(cap);
        });
      }
    }
    var comma = core.indexOf(", ");
    if(comma > 0){
      var left = core.slice(0, comma), right = core.slice(comma + 2);
      if(DICT[left] && DICT[right]) return DICT[left] + ", " + DICT[right];
    }
    if(core.indexOf(". ") > 0){
      var parts = core.split(". ");
      var changed = false;
      var out = parts.map(function(part){
        var t = translateCore(part);
        if(t === part){
          var withDot = translateCore(part + ".");
          if(withDot !== part + ".") t = withDot.replace(/\.$/, "");
        }
        if(t !== part) changed = true;
        return t;
      });
      if(changed) return out.join(". ");
    }
    return core;
  }
  function translateString(str){
    if(lang !== "en" || !str) return str;
    var m = String(str).match(/^(\s*)([\s\S]*?)(\s*)$/);
    if(!m || !m[2]) return str;
    return m[1] + translateCore(m[2]) + m[3];
  }

  var ATTRS = ["placeholder", "alt", "aria-label", "title"];
  /* Tiap simpul diingat teks sumber Indonesianya dan teks terakhir yang
     kami tampilkan. Teks yang sama dengan tampilan terakhir adalah hasil
     terjemahan kami sendiri, bukan sumber baru. Tanpa ini, teks Inggris
     yang sedang tampil dianggap sumber saat kembali ke Indonesia dan
     tidak pernah dipulihkan. */
  function processElement(el){
    if(!el || el.nodeType !== 1) return;
    if(el.closest && el.closest(".lang-toggle")) return;
    ATTRS.forEach(function(attr){
      if(!el.hasAttribute || !el.hasAttribute(attr)) return;
      var store = attrOriginals.get(el);
      if(!store){ store = {}; attrOriginals.set(el, store); }
      var rec = store[attr];
      var current = el.getAttribute(attr);
      if(!rec || (rec.rendered !== undefined && current !== rec.rendered)){
        rec = { orig: current, rendered: undefined };
        store[attr] = rec;
      }
      var want = lang === "en" ? translateString(rec.orig) : rec.orig;
      rec.rendered = want;
      if(current !== want) el.setAttribute(attr, want);
    });
  }
  function processText(node){
    if(!node || node.nodeType !== 3) return;
    var parent = node.parentElement;
    if(!parent) return;
    var tag = parent.tagName;
    if(tag === "SCRIPT" || tag === "STYLE") return;
    /* Teks option asli tidak diterjemahkan: select-nya tersembunyi dan
       dropdown kustom menyalin teks option untuk label dan daftarnya.
       Bila option ikut diterjemahkan, salinannya lahir berbahasa Inggris
       dan tertinggal saat kembali ke Indonesia. Salinan di dropdown
       kustom tetap diterjemahkan dan dipulihkan seperti teks lain. */
    if(tag === "OPTION" || tag === "SELECT") return;
    if(parent.closest && parent.closest(".lang-toggle")) return;
    var rec = originals.get(node);
    var current = node.nodeValue;
    /* Bila aplikasi menulis teks baru ke simpul yang sama, yaitu teks
       yang bukan tampilan terakhir kami, anggap itu sumber baru. */
    if(!rec || (rec.rendered !== undefined && current !== rec.rendered)){
      rec = { orig: current, rendered: undefined };
      originals.set(node, rec);
    }
    var want = lang === "en" ? translateString(rec.orig) : rec.orig;
    rec.rendered = want;
    if(current !== want) node.nodeValue = want;
  }
  function processTree(root){
    if(!root) return;
    applying = true;
    try{
      if(root.nodeType === 3) processText(root);
      if(root.nodeType === 1){
        processElement(root);
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
        var node;
        while((node = walker.nextNode())){
          if(node.nodeType === 3) processText(node); else processElement(node);
        }
      }
    }finally{ applying = false; }
  }

  var TITLE_ID = document.title;
  var metaDesc = document.querySelector('meta[name="description"]');
  var META_ID = metaDesc ? metaDesc.getAttribute("content") : "";
  function applyChrome(){
    document.documentElement.lang = lang;
    document.title = lang === "en" ? translateString(TITLE_ID) : TITLE_ID;
    if(metaDesc) metaDesc.setAttribute("content", lang === "en" ? translateString(META_ID) : META_ID);
    var idBtn = document.getElementById("langId");
    var enBtn = document.getElementById("langEn");
    if(idBtn){ idBtn.classList.toggle("active", lang === "id"); idBtn.setAttribute("aria-pressed", lang === "id" ? "true" : "false"); }
    if(enBtn){ enBtn.classList.toggle("active", lang === "en"); enBtn.setAttribute("aria-pressed", lang === "en" ? "true" : "false"); }
  }

  function rerenderVisible(){
    try{
      var visible = function(id){ var el = document.getElementById(id); return el && !el.classList.contains("hidden"); };
      if(visible("view-result") && typeof renderResult === "function") renderResult();
      if(visible("view-roadmap") && typeof renderRoadmap === "function") renderRoadmap();
      if(visible("view-test") && typeof renderQuestion === "function") renderQuestion();
      if(visible("view-onboarding") && typeof initOnboarding === "function") initOnboarding();
      if(typeof refreshLanding === "function") refreshLanding();
    }catch(e){}
    var sel = document.getElementById("careerSelect");
    if(sel) sel.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function setLang(next, rerender){
    lang = next === "en" ? "en" : "id";
    try{ localStorage.setItem(LS_LANG, lang); }catch(e){}
    applyChrome();
    if(rerender) rerenderVisible();
    processTree(document.body);
    /* Label dropdown kustom disalin dari opsi, sinkronkan sesudah terjemahan. */
    var sel = document.getElementById("careerSelect");
    if(sel) sel.dispatchEvent(new Event("change", { bubbles: true }));
    processTree(document.body);
  }

  var nativeAlert = window.alert.bind(window);
  var nativeConfirm = window.confirm.bind(window);
  window.alert = function(msg){ return nativeAlert(translateString(String(msg))); };
  window.confirm = function(msg){ return nativeConfirm(translateString(String(msg))); };

  function init(){
    var idBtn = document.getElementById("langId");
    var enBtn = document.getElementById("langEn");
    if(idBtn) idBtn.addEventListener("click", function(){ if(lang !== "id") setLang("id", true); });
    if(enBtn) enBtn.addEventListener("click", function(){ if(lang !== "en") setLang("en", true); });
    applyChrome();
    processTree(document.body);
    if("MutationObserver" in window){
      var observer = new MutationObserver(function(mutations){
        if(applying) return;
        mutations.forEach(function(mu){
          if(mu.type === "characterData") processText(mu.target);
          mu.addedNodes && mu.addedNodes.forEach(function(node){ processTree(node); });
        });
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.ArahkuLang = { get: function(){ return lang; }, set: function(l){ setLang(l, true); } };
})();
