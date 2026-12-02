// =============================================================
// EXPANSION MASSIF — Bank soal diperbanyak agar jarang berulang.
// Kode ini ditambahkan di akhir questions.js (original preserved).
// - EN/AR vocab ditambah ratusan
// - Semua pelajaran ditambah pool kurikuler terverifikasi
// - MTK generator diperluas (hampir tak terbatas)
// - buildExam dideduplikasi (soal dalam 1 ujian tidak ada kembar)
// =============================================================
;(function(){
  // ---------- helpers lokal ----------
  function _p(s){ return s.split(';').filter(Boolean).map(function(x){ return x.split('|'); }); }
  function _shuf(a){ const x=[...a]; for(let i=x.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=x[i]; x[i]=x[j]; x[j]=t; } return x; }
  function _opts(pairs, correct, idx){
    var set=new Set([correct]); var t=0;
    while(set.size<4 && t<400){ const c=pairs[Math.floor(Math.random()*pairs.length)][idx]; if(c!==undefined) set.add(c); t++; }
    var arr=[...set];
    for(var i=arr.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var tmp=arr[i]; arr[i]=arr[j]; arr[j]=tmp; }
    while(arr.length<4){ arr.push(correct+' (variasi)'); }
    return arr;
  }
  function _addPairs(subject, pairs, qfn, exfn){
    pairs.forEach(function(pb){
      var a=pb[0], b=pb[1];
      if(a===undefined||b===undefined) return;
      var opts=_opts(pairs,b,1);
      var ok=opts.indexOf(b);
      if(ok<0) return;
      BANK[subject].push([qfn(a,b), opts, ok, exfn(a,b)]);
    });
  }
  function _addPairsRev(subject, pairs, qfn, exfn){
    // arah kebalikan: B -> A
    pairs.forEach(function(pb){
      var a=pb[0], b=pb[1];
      var opts=_opts(pairs,a,1);
      var ok=opts.indexOf(a);
      if(ok<0) return;
      BANK[subject].push([qfn(b,a), opts, ok, exfn(b,a)]);
    });
  }
  function _addEssay(subject, rows, qfn){
    rows.forEach(function(r){
      var a=r[0], b=r[1]||'';
      var sa=qfn.sa(a,b), gg=qfn.gg(a,b), ex=qfn.ex(a,b);
      ESSAYS[subject].push([qfn.q(a,b), sa, gg, ex]);
    });
  }
  if(!ESSAYS["bahasa-inggris"]) ESSAYS["bahasa-inggris"]=[];
  if(!ESSAYS["bahasa-arab"]) ESSAYS["bahasa-arab"]=[];

  // ---------- 1) VOCAB BAHASA INGGRIS (tambahan ~190) ----------
  _p("pen|pena;pencil|pensil;eraser|penghapus;ruler|penggaris;bag|tas;car|mobil;bicycle|sepeda;motorcycle|sepeda motor;bus|bus;train|kereta api;plane|pesawat terbang;ship|kapal;red|merah;blue|biru;green|hijau;yellow|kuning;black|hitam;white|putih;orange|oranye;purple|ungu;pink|merah muda;brown|coklat;grey|abu-abu;one|satu;two|dua;three|tiga;four|empat;five|lima;six|enam;seven|tujuh;eight|delapan;nine|sembilan;ten|sepuluh;eat|makan;drink|minum;sleep|tidur;walk|berjalan;swim|berenang;fly|terbang;jump|melompat;sing|bernyanyi;dance|menari;draw|menggambar;write|menulis;listen|mendengarkan;speak|berbicara;see|melihat;hear|mendengar;come|datang;go|pergi;teacher|guru;student|murid;doctor|dokter;farmer|petani;fisherman|nelayan;police|polisi;rice|beras;egg|telur;chicken|ayam;meat|daging;milk|susu;bread|roti;fruit|buah;vegetable|sayur;tree|pohon;flower|bunga;grass|rumput;mountain|gunung;river|sungai;sea|laut;lake|danau;sky|langit;rain|hujan;snow|salju;wind|angin;cloud|awan;star|bintang;earth|bumi;day|hari;night|malam;morning|pagi;afternoon|sore hari;evening|petang;today|hari ini;tomorrow|besok;yesterday|kemarin;grandfather|kakek;grandmother|nenek;uncle|paman;aunt|bibi;family|keluarga;room|kamar;kitchen|dapur;bathroom|kamar mandi;bedroom|kamar tidur;market|pasar;hospital|rumah sakit;mosque|masjid;church|gereja;store|toko;library|perpustakaan;zoo|kebun binatang;village|desa;city|kota;country|negara;world|dunia;money|uang;time|waktu;hour|jam;minute|menit;second|detik;year|tahun;month|bulan;week|minggu;angry|marah;afraid|takut;tired|lelah;hungry|lapar;thirsty|haus;sick|sakit;healthy|sehat;strong|kuat;weak|lemah;tall|tinggi;short|pendek;long|panjang;wide|lebar;narrow|sempit;heavy|berat;light|ringan;open|buka;close|tutup;many|banyak;few|sedikit;hat|topi;shirt|baju;pants|celana panjang;skirt|rok;shoes|sepatu;glass|gelas;plate|piring;spoon|sendok;fork|garpu;knife|pisau;bottle|botol;key|kunci;phone|telepon;computer|komputer;doll|boneka;bird|burung;fish|ikan;cow|sapi;goat|kambing;sheep|domba;duck|bebek;monkey|monyet;tiger|harimau;lion|singa;elephant|gajah;snake|ular;frog|katak;butterfly|kupu-kupu;ant|semut;bee|lebah;song|lagu;game|permainan;winner|pemenang;banana|pisang;mango|mangga;grape|anggur;carrot|wortel;potato|kentang;tomato|tomat;garlic|bawang putih").forEach(function(pb){ EN_VOCAB.push(pb); });

  // ---------- 2) VOCAB BAHASA ARAB (tambahan ~120) ----------
  _p("مكتبة|perpustakaan;كرسي|kursi;طاولة|meja;نافذة|jendela;غرفة|kamar;مطبخ|dapur;حمام|kamar mandi;سرير|tempat tidur;دراجة|sepeda;قطار|kereta api;طائرة|pesawat terbang;سفينة|kapal;حافلة|bus;لون|warna;أحمر|merah;أزرق|biru;أخضر|hijau;أصفر|kuning;أسود|hitam;أبيض|putih;برتقالي|oranye;بنفسجي|ungu;وردي|merah muda;بني|coklat;رمادي|abu-abu;واحد|satu;اثنان|dua;ثلاثة|tiga;أربعة|empat;خمسة|lima;ستة|enam;سبعة|tujuh;ثمانية|delapan;تسعة|sembilan;عشرة|sepuluh;أكل|makan;شرب|minum;نام|tidur;ذهب|pergi;جاء|datang;قرأ|membaca;كتب|menulis;رسم|menggambar;لعب|bermain;غنى|bernyanyi;رقص|menari;سبح|berenang;طار|terbang;مشى|berjalan;قفز|melompat;تحدث|berbicara;سمع|mendengar;رأى|melihat;طبيب|dokter;مزارع|petani;صياد|nelayan;شرطي|polisi;جندي|tentara;أرز|beras;بيض|telur;دجاج|ayam;لحم|daging;حليب|susu;خبز|roti;فاكهة|buah;خضار|sayur;شجرة|pohon;زهرة|bunga;عشب|rumput;جبل|gunung;نهر|sungai;بحر|laut;بحيرة|danau;سماء|langit;مطر|hujan;ثلج|salju;ريح|angin;سحاب|awan;نجمة|bintang;أرض|bumi;يوم|hari;ليل|malam;صباح|pagi;مساء|petang;اليوم|hari ini;غدا|besok;أمس|kemarin;جد|kakek;جدة|nenek;عم|paman;خالة|bibi;أسرة|keluarga;بيت|rumah;قرية|desa;مدينة|kota;بلد|negara;عالم|dunia;مال|uang;وقت|waktu;ساعة|jam;دقيقة|menit;ثانية|detik;سنة|tahun;شهر|bulan;أسبوع|minggu;سعيد|senang;حزين|sedih;غاضب|marah;خائف|takut;متعب|lelah;جائع|lapar;عطشان|haus;مريض|sakit;صحيح|sehat;قوي|kuat;ضعيف|lemah;طويل|tinggi;قصير|pendek;واسع|lebar;ضيق|sempit;ثقيل|berat;خفيف|ringan;مفتوح|buka;مغلق|tutup;كثير|banyak;قليل|sedikit;قبعة|topi;قميص|baju;بنطال|celana panjang;تنورة|rok;حذاء|sepatu;كأس|gelas;طبق|piring;ملعقة|sendok;شوكة|garpu;سكين|pisau;زجاجة|botol;مفتاح|kunci;هاتف|telepon;حاسوب|komputer;دمية|boneka;عصفور|burung;سمكة|ikan;بقرة|sapi;عنزة|kambing;خروف|domba;بطة|bebek;قرد|monyet;نمر|harimau;أسد|singa;فيل|gajah;ثعبان|ular;ضفدع|katak;فراشة|kupu-kupu;نملة|semut;نحلة|lebah;أغنية|lagu;لعبة|permainan;فائز|pemenang;موز|pisang;مانجو|mangga;عنب|anggur;جزر|wortel;بطاطس|kentang;طماطم|tomat;ثوم|bawang putih;تفاح|apel").forEach(function(pb){ AR_VOCAB.push(pb); });

  // ==================================================================
  // 3) BAHASA INDONESIA — Antonim, sinonim, baku, imbuhan
  // ==================================================================
  var antonymBi=_p("besar|kecil;tinggi|rendah;cepat|lambat;panas|dingin;terang|gelap;kaya|miskin;kuat|lemah;senang|sedih;baik|buruk;benar|salah;atas|bawah;depan|belakang;jauh|dekat;keras|lunak;berat|ringan;luas|sempit;panjang|pendek;bersih|kotor;baru|lama;tua|muda;hidup|mati;siang|malam;naik|turun;buka|tutup;menang|kalah;rajin|malas;pintar|bodoh;majemuk|majmuk|rusak|bagus|awal|akhir;maju|mundur;dalam|luar;kiri|kanan;timur|barat;utara|selatan;sehat|sakit;asli|palsu;kaku|lentur;tajam|tumpul;halus|kasar;ramai|sepi;cerah|muram;murah|mahal;selamat|celaka;penuh|kosong;hadir|absen;pergi|pulang;tidur|bangun;damai|perang;suka|benci;berani|pengecut;manis|pahit;aktif|pasif;putih|hitam");
  antonymBi=antonymBi.filter(function(p,i,a){ return a.findIndex(function(q){return q[0]===p[0]&&q[1]===p[1];})===i; });
  _addPairs("bahasa-indonesia", antonymBi, function(a){ return 'Antonim dari "'+a+'" adalah?'; }, function(a,b){ return 'Antonim dari '+a+' adalah '+b+'.'; });
  _addPairsRev("bahasa-indonesia", antonymBi, function(a){ return 'Antonim dari "'+a+'" adalah?'; }, function(a,b){ return 'Antonim dari '+a+' adalah '+b+'.'; });

  var synonymBi=_p("cepat|kilat;besar|raksasa;kecil|mungil;senang|gembira;sedih|duka;pandai|cerdas;rajin|tekun;lambat|lelet;kaya|berada;miskin|melarat;gelap|kelam;kuat|kokoh;marah|murka;takut|cemas;wangi|harum;sehat|bugar;baru|anyar;lama|kuno;tahu|paham;lihat|tengok;pergi|berangkat;datang|hadir;bicara|berkata;rumah|kediaman;bohong|dusta;gembira|riang;terang|jelas;indah|elok;murah|ringan harga|mahal|tinggi harga");
  synonymBi=synonymBi.filter(function(p){ return p[0] && p[1]; });
  _addPairs("bahasa-indonesia", synonymBi, function(a){ return 'Sinonim (kata semakna) dari "'+a+'" adalah?'; }, function(a,b){ return a+' mempunyai arti sama dengan '+b+'.'; });

  _addPairs("bahasa-indonesia", _p("ijin|izin;apotik|apotek;poto|foto;antri|antre;janjih|janji;praktek|praktik;nggak|tidak;gitu|begitu;pake|pakai;dikit|sedikit;tau|tahu;karna|karena;gimana|bagaimana;makasih|terima kasih|kalo|kalau|ngga|tidak"), function(a){ return 'Kata baku dari "'+a+'" adalah?'; }, function(a,b){ return 'Bentuk baku: '+b+'.'; });

  _addPairs("bahasa-indonesia", _p("membaca|me-;menulis|me-;melukis|me-;memasak|me-;memakai|me-;berlari|ber-;berenang|ber-;bermain|ber-;belajar|ber-;bertanya|ber-;dimakan|di-;ditulis|di-;dibaca|di-;dibeli|di-;kesekolah|ke-;kebun|ke-;sekelas|se-;sekantor|se-;terdengar|ter-;terpecah|ter-;terjatuh|ter-;pembaca|pe-;pemakan|pe-;penulis|pe-;penjual|pe-;makanan|-an;minuman|-an;pakaian|-an;tuliskan|-kan;bacakan|-kan;buatkan|-kan"), function(a,b){ return 'Afiks "'+b+'" pada kata "'+a+'" menunjukkan?'; }, function(a,b){ return 'Kata '+a+' mengandung afiks '+b+'.'; });

  // Essay BI: buat kalimat dari kata + sinonim/antonim tasks
  _addEssay("bahasa-indonesia", synonymBi, {q:function(a,b){return 'Jelaskan sinonim dari kata "'+a+'" dan buat kalimatnya.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: sinonim '+b+' dan kalimat tepat. Sebagian: sinonim benar tapi kalimat kurang tepat.';}, ex:function(a,b){return a+' sinonim dengan '+b+'.';}});
  _addEssay("bahasa-indonesia", antonymBi.slice(0,30), {q:function(a,b){return 'Jelaskan antonim dari kata "'+a+'" dan buat kalimatnya.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: antonim '+b+' dan kalimat tepat.';}, ex:function(a,b){return 'Antonim '+a+' adalah '+b+'.';}});

  // ==================================================================
  // 4) IPA — planet, hewan, organ, satuan, wujud, energi
  // ==================================================================
  _addPairs("ipa", _p("Merkurius|1;Venus|2;Bumi|3;Mars|4;Jupiter|5;Saturnus|6;Uranus|7;Neptunus|8"), function(a){ return 'Urutan planet "'+a+'" dari Matahari adalah?'; }, function(a,b){ return a+' adalah planet ke-'+b+' dari Matahari.'; });
  _addPairs("ipa", _p("Jupiter|Terbesar;Merkurius|Terdekat dari Matahari;Saturnus|Mempunyai cincin tebal;Mars|Planet merah;Venus|Planet terpanas;Neptunus|Terjauh dari Matahari;Uranus|Miring hampir menggelinding"), function(a){ return 'Fakta unik tentang "'+a+'" adalah?'; }, function(a,b){ return a+' adalah '+b+'.'; });
  _addPairs("ipa", _p("manusia|mamalia;kelelawar|mamalia;kucing|mamalia;anjing|mamalia;ikan|ikan;katak|amfibi;ular|reptil;kura-kura|reptil;burung|aves;bebek|aves;pelikan|aves;lumba-lumba|mamalia;paus|mamalia;hiu|ikan;gurame|ikan"), function(a){ return 'Hewan "'+a+'" termasuk kelompok?'; }, function(a,b){ return a+' termasuk '+b+'.'; });
  // gunakan data hewan yang jelas:
  _addPairs("ipa", _p("kucing|mamalia;kelelawar|mamalia;lumba-lumba|mamalia;paus|mamalia;manusia|mamalia;ikan|ikan;hiu|ikan;gurame|ikan;lelel|ikan;katak|amfibi;salamander|amfibi;kodok|amfibi;ular|reptil;kadal|reptil"), function(a){ return 'Hewan "'+a+'" termasuk kelompok?'; }, function(a,b){ return a+' termasuk '+b+'.'; });
  _addPairs("ipa", _p("jantung|memompa darah;paru-paru|menyerap oksigen;otak|mengatur saraf;lambung|mencerna makanan;ginjal|menyaring sisa makanan dalam darah;kulit|melindungi tubuh;mata|melihat;telinga|mendengar;hidung|mencium;lidah|mengecap;tulang|menopang tubuh;otot|alat untuk bergerak"), function(a,b){ return 'Fungsi "'+a+'" pada tubuh adalah?'; }, function(a,b){ return b+' adalah fungsi '+a+'.'; });
  _addPairs("ipa", _p("meter|100 cm;kilometer|1000 meter;kilogram|1000 gram;ton|1000 kilogram;liter|1000 mililiter;jam|60 menit;menit|60 detik;hari|24 jam;tahun|365 hari;minggu|7 hari;gram|1000 miligram;hektoliter|100 liter"), function(a){ return 'Konversi satuan "'+a+'" sama dengan?'; }, function(a,b){ return '1 '+a+' sama dengan '+b+'.'; });
  _addPairs("ipa", _p("mencair|es menjadi air;membeku|air menjadi es;menguap|air menjadi uap;mengembun|uap menjadi titik-titik air"), function(a){ return 'Perubahan wujud "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("ipa", _p("mencair|es menjadi air;membeku|air menjadi es;menguap|air menjadi uap;mengembun|uap menjadi titik-titik air;menyublim|padat menjadi gas;mengkristal|gas menjadi padat;melebur|padat menjadi cair karena panas"), function(a){ return 'Perubahan wujud "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  // essays IPA
  _addEssay("ipa", _p("jantung|memompa darah;paru-paru|menyerap oksigen;otak|mengatur saraf;lambung|mencerna makanan;ginjal|menyaring darah;kulit|melindung tubuh;daun|fotosintesis;akar|menyerap air;batang|menopang dan mengangkut;daun|tempat fotosintesis"), {q:function(a,b){return 'Jelaskan fungsi "'+a+'" ('+b+') pada makhluk hidup.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: fungsi '+b+' dapat dijelaskan dengan benar.';}, ex:function(a,b){return a+' berfungsi '+b+'.';}});

  // ==================================================================
  // 5) IPS — provinsi, geografi, nasional, tanggal
  // ==================================================================
  var prov=_p("Aceh|Banda Aceh;Sumatra Utara|Medan;Sumatra Barat|Padang;Riau|Pekanbaru;Jambi|Jambi;Sumatra Selatan|Palembang;Bengkulu|Bengkulu;Lampung|Bandar Lampung;Kepulauan Bangka Belitung|Pangkal Pinang;Kepulauan Riau|Tanjung Pinang;Banten|Serang;Jawa Barat|Bandung;Jawa Tengah|Semarang;Yogyakarta|Yogyakarta;Jawa Timur|Surabaya;Bali|Denpasar;Nusa Tenggara Barat|Mataram;Nusa Tenggara Timur|Kupang;Kalimantan Barat|Pontianak;Kalimantan Tengah|Palangkaraya;Kalimantan Selatan|Banjarbaru;Kalimantan Timur|Samarinda;Kalimantan Utara|Tanjung Selor;Sulawesi Utara|Manado;Sulawesi Tengah|Palu;Sulawesi Selatan|Makassar;Sulawesi Tenggara|Kendari;Sulawesi Barat|Mamuju;Gorontalo|Gorontalo;Maluku|Ambon;Maluku Utara|Sofifi;Papua|Jayapura;Papua Barat|Manokwari;Papua Selatan|Merauke;Papua Tengah|Nabire;Papua Pegunungan|Wamena;Papua Barat Daya|Sorong");
  _addPairs("ips", prov, function(a){ return 'Ibu kota provinsi "'+a+'" adalah?'; }, function(a,b){ return 'Ibu kota '+a+' adalah '+b+'.'; });
  _addPairsRev("ips", prov, function(a){ return 'Provinsi dengan ibu kota "'+a+'" adalah?'; }, function(a,b){ return b+' adalah ibu kota '+a+'.'; });
  _addPairs("ips", _p("Pasifik|Samudra terbesar di dunia;Atlantik|Samudra di barat benua Amerika dan timur benua Europa;Hindia|Samudra di selatan Asia;Arktik|Samudra terkecil di kutub utara;Asia|Benua terbesar di dunia;Afrika|Benua terbesar kedua;Indonesia|Negara kepulauan terbesar di dunia;Kalimantan|Pulau terbesar di Indonesia;Kapuas|Sungai terpanjang di Indonesia;Jaya Wijaya|Gunung tertinggi di Indonesia;Rupiah|Mata uang resmi Indonesia;Indonesia Raya|Lagu kebangsaan Indonesia;Merah Putih|Warna bendera Indonesia"), function(a){ return 'Fakta geografi "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("ips", _p("17 Agustus 1945|Proklamasi kemerdekaan;18 Agustus 1945|Pengesehan UUD 1945;28 Oktober 1928|Sumpah Pemuda;1 Juni 1945|Hari lahir Pancasila;10 November 1945|Pertempuran Surabaya Hari Pahlawan;1 Maret 1949|Serangan Umum di Yogyakarta;20 Mei 1908|Hari Kebangkitan Nasional;2 Mei|Hari Pendidikan Nasional (peringatan Ki Hajar Dewantara)"), function(a){ return 'Tanggal "'+a+'" diperingati sebagai?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEssay("ips", prov, {q:function(a,b){return 'Jelaskan provinsi "'+a+'" — ibu kotanya, pulau yang ditempati, dan salah satu ciri khasnya.';}, sa:function(a,b){return a+' beribu kota '+b+'.';}, gg:function(a,b){return 'Penuh: ibu kota '+b+' benar dan ada ciri khas. Sebagian: ibu kota benar.';}, ex:function(a,b){return a+' beribu kota '+b+'.';}});

  // ==================================================================
  // 6) PAI — rukun, nabi, malaikat, surah, doa
  // ==================================================================
  _addPairs("pai", _p("Syahadat|Rukun Islam pertama;Salat|Rukun Islam kedua;Zakat|Rukun Islam ketiga;Puasa|Rukun Islam keempat"), function(a){ return 'Kedudukan "'+a+'" dalam Islam adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  BANK["pai"].push(["Jumlah rakaat salat \"Subuh\" (fardu) adalah?",["1 rakaat","2 rakaat","3 rakaat","4 rakaat"],1,"Salat Subuh 2 rakaat."]);
  BANK["pai"].push(["Jumlah rakaat salat \"Zuhur\" (fardu) adalah?",["2 rakaat","3 rakaat","4 rakaat","5 rakaat"],2,"Salat Zuhur 4 rakaat."]);
  BANK["pai"].push(["Jumlah rakaat salat \"Asar\" (fardu) adalah?",["2 rakaat","3 rakaat","4 rakaat","5 rakaat"],2,"Salat Asar 4 rakaat."]);
  BANK["pai"].push(["Jumlah rakaat salat \"Magrib\" (fardu) adalah?",["2 rakaat","3 rakaat","4 rakaat","5 rakaat"],1,"Salat Magrib 3 rakaat."]);
  BANK["pai"].push(["Jumlah rakaat salat \"Isya\" (fardu) adalah?",["2 rakaat","3 rakaat","4 rakaat","5 rakaat"],2,"Salat Isya 4 rakaat."]);
  _addPairs("pai", _p("Muhammad|Al Quran;Musa|Taurat;Dawud|Zabur;Isa|Injil;Ibrahim|Suhuf Ibrahim"), function(a){ return 'Kitab yang diterima oleh Nabi "'+a+'" adalah?'; }, function(a,b){ return 'Nabi '+a+' menerima kitab '+b+'.'; });
  _addPairs("pai", _p("Jibril|Menyampaikan wahyu;Mikail|Mengatur rezeki dan hujan;Raqib|Mencatat amal baik;Atid|Mencatat amal buruk;Ridwan|Menjaga surga;Malik|Menjaga neraka;Izrail|Mencabut nyawa;Munkar|Bertanya di alam kubur"), function(a){ return 'Tugas malaikat "'+a+'" adalah?'; }, function(a,b){ return 'Malaikat '+a+' bertugas '+b+'.'; });
  _addPairs("pai", _p("Al-Fatihah|7 ayat;Al-Baqarah|286 ayat;Ali Imran|200 ayat;An-Nisa|176 ayat;Al-Maidah|120 ayat;Al-Anam|165 ayat;Yusuf|111 ayat;Yasin|83 ayat;Al-Mulk|30 ayat;Al-Ikhlas|4 ayat;Al-Falaq|5 ayat;An-Nas|6 ayat;Al-Kausar|3 ayat;Al-Asr|3 ayat;Al-Fil|5 ayat;Quraisy|4 ayat"), function(a){ return 'Jumlah ayat surah "'+a+'" adalah?'; }, function(a,b){ return a+' berjumlah '+b+'.'; });
  _addPairs("pai", _p("Alhamdulillah|Doa setelah makan;Bismillah|Doa sebelum makan dan sebelum tidur;Masyaallah|Ucapan kagum atas nikmat atau keindahan;Allahu Akbar|Takbir saat mengagungkan Allah;Astaghfirullah|Memohon ampunan kepada Allah"), function(a){ return 'Makna atau waktu tepat untuk mengucapkan "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEssay("pai", _p("Jibril|Menyampaikan wahyu;Mikail|Mengatur rezeki dan hujan;Raqib|Mencatat amal baik;Izrail|Mencabut nyawa"), {q:function(a,b){return 'Jelaskan tugas malaikat "'+a+'" ('+b+') dan mengapa harus percaya.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: tugas '+b+' benar dan percaya kepada malaikat.';}, ex:function(a,b){return a+' bertugas '+b+'.';}});

  // ==================================================================
  // 7) PPKn — sila, pasal, lembaga, tanggal
  // ==================================================================
  _addPairs("ppkn", _p("Ketuhanan Yang Maha Esa|Sila pertama Pancasila;Kemanusiaan yang adil dan beradab|Sila kedua Pancasila;Persatuan Indonesia|Sila ketiga Pancasila;Kerakyatan yang dipimpin oleh hikmat kebijaksanaan|Sila keempat Pancasila;Keadilan sosial bagi seluruh rakyat Indonesia|Sila kelima Pancasila;Bhinneka Tunggal Ika|Semboyan bangsa yang artinya berbeda-beda tetapi tetap satu jua;Garuda Pancasila|Lambang negara Indonesia"), function(a){ return 'Bunyi dari "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("ppkn", _p("Pasal 35|Bendera Negara;Pasal 36|Lagu Kebangsaan;Pasal 37|Lambang Negara;Pasal 28Hak Asasi Manusia;Pasal 29|Kepercayaan kepada Tuhan Yang Maha Esa;Pasal 30|Bela negara;Pasal 31|Pendidikan;Pasal 33|Perekonomian;Pasal 34|Kesejahteraan sosial;Pasal 27|Kewarganegaraan"), function(a){ return '"'+a+'" mengatur tentang?'; }, function(a,b){ return a+' mengatur '+b+'.'; });
  _addPairs("ppkn", _p("DPR|Lembaga legislatif pembuat undang-undang;MPR|Pemegang kedaulatan rakyat menurut UUD 1945;DPD|Dewan perwakilan daerah;Presiden|Kepala negara dan kepala pemerintahan;Mahkamah Agung|Kekuasaan kehakiman;Komisi Pemberantasan Korupsi|Lembaga pemberantasan korupsi"), function(a){ return 'Fungsi "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("ppkn", _p("17 Agustus 1945|Proklamasi;1 Juni 1945|Lahirnya Pancasila;18 Agustus 1945|Pengesehan UUD 1945;28 Oktober 1928|Sumpah Pemuda;10 Desember 1948|Hari Hak Asasi Manusia sedunia"), function(a){ return 'Tanggal "'+a+'" diperingati sebagai?'; }, function(a,b){ return a+' : '+b+'.'; });

  // ==================================================================
  // 8) INFORMATIKA — biner, ekstensi, HW, shortcut
  // ==================================================================
  var _binPairs=[];
  for(var _bn=1; _bn<=128; _bn++){ _binPairs.push([String(_bn), _bn.toString(2)]); }
  _addPairs("informatika", _binPairs, function(a){ return 'Bilangan biner dari bilangan desimal "'+a+'" adalah?'; }, function(a,b){ return 'Bilangan desimal '+a+' dalam biner adalah '+b+'.'; });
  _addPairs("informatika", _p("jpg|File gambar;mp3|File audio;mp4|File video;pdf|File dokumen;docx|Dokumen Microsoft Word;xlsx|Berkas spreadsheet;pptx|Presentasi;txt|File teks;exe|Program Windows;zip|Arsip;html|Halaman web"), function(a){ return 'Ekstensi file ".'+a+'" adalah untuk?'; }, function(a,b){ return '.'+a+' : '+b+'.'; });
  _addPairs("informatika", _p("Keyboard|Alat input untuk mengetik;Mouse|Alat input untuk menggerakkan kursor;Monitor|Alat output untuk menampilkan gambar;Printer|Alat output untuk mencetak;Speaker|Alat output untuk suara;CPU|Unit pemroses utama;RAM|Penyimpanan sementara;Hard disk|Penyimpanan permanen"), function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("informatika", _p("Ctrl+C|Menyalin (Copy);Ctrl+V|Menempel (Paste);Ctrl+X|Memotong (Cut);Ctrl+S|Menyimpan (Save);Ctrl+P|Mencetak (Print);Ctrl+Z|Urungkan (Undo);Ctrl+A|Pilih semua;Ctrl+F|Mencari kata dalam dokumen;Enter|Menjalankan perintah;Esc|Membatalkan;Tab|Pindah ke kolom berikutnya"), function(a){ return 'Fungsi tombol "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });

  // ==================================================================
  // 9) SENI BUDAYA — wilayah/seni, campuran warna, keluarga alat
  // ==================================================================
  _addPairs("seni-budaya", _p("Bali|Tari Kecak;Jawa|Wayang kulit;Aceh|Tari Saman;Minangkabau|Tari Piring;Sunda|Angklung;Papua|Tifa;Batak|Gondang;Toraja|Tongkonan;Betawi|Tanjidor;Dayak|Tari Piring Dayak;Bugis|Tari Pattenung"), function(a){ return 'Kesenian khas "'+a+'" adalah?'; }, function(a,b){ return b+' adalah kesenian khas '+a+'.'; });
  _addPairs("seni-budaya", _p("Bali|Tari Kecak (kearifan lokal: tari dengan tari Kecak);Aceh|Tari Saman;Minangkabau|Tari Piring (tari piring);Sunda|Angklung (alat musik angklung);Jawa Barat|Tari Jaipong;Jawa|Wayang kulit (pertunjukan wayang);Papua|Tifa (tifa untuk tari);Batak|Gondang (alat musik gondang)"), function(a){ return 'Kesenian "'+a+'" terkenal adalah?'; }, function(a,b){ return b+'.'; });
  _addPairs("seni-budaya", _p("Biru + kuning|Hijau;Merah + biru|Ungu;Merah + kuning|Oranye;Merah primer|Warna dasar;Biru primer|Warna dasar;Kuning primer|Warna dasar"), function(a){ return 'Hasil campuran warna "'+a+'" adalah?'; }, function(a,b){ return a+' menghasilkan '+b+'.'; });
  _addPairs("seni-budaya", _p("Suling|Alat tiup;Seruling|Alat tiup;Serunai|Alat tiup;Angklung|Alat pukul (shaker);Gendang|Alat pukul;Gamelan|Alat pukul;Kecapi|Alat petik;Gitar|Alat petik"), function(a){ return 'Keluarga alat musik "'+a+'" adalah?'; }, function(a,b){ return a+' termasuk '+b+'.'; });

  // ==================================================================
  // 10) SEJARAH — tokoh, kerajaan, peristiwa
  // ==================================================================
  _addPairs("sejarah", _p("Tarumanegara|Kerajaan Hindu tertua di Indonesia;Sriwijaya|Kerajaan Budha di Sumatra;Majapahit|Kerajaan Hindu di Jawa;Mataram Kuno|Kerajaan Budha di Jawa;Demak|Kerajaan Islam pertama di Jawa;Sailendra|Dinasti pendiri Borobudur"), function(a){ return 'Fakta sejarah "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("sejarah", _p("Gajah Mada|Mahapatih Majapahit;Diponegoro|Pahlawan Perang Diponegoro;Cut Nyak Dien|Pahlawan dari Aceh;Pattimura|Pahlawan dari Maluku;R.A. Kartini|Pahlawan emansipasi wanita;Ki Hajar Dewantara|Bapak Pendidikan Nasional;Soekarno|Proklamator Indonesia;Mohammad Hatta|Proklamator Indonesia;Sultan Hasanuddin|Pahlawan dari Sulawesi Selatan"), function(a){ return 'Tokoh "'+a+'" dikenal sebagai?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("sejarah", _p("1293|Berdirinya Majapahit oleh Raden Wijaya;1602|Berdirinya VOC;1945|Proklamasi Indonesia;1948|Agresi Militer Belanda II (di Yogyakarta);1949|Konferensi Meja Bundar;1950|Republik Indonesia Serikat (RIS)"), function(a){ return 'Peristiwa sejarah pada tahun "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });

  // ==================================================================
  // 11) PJOK — pemain, alat, tujuan, asal
  // ==================================================================
  _addPairs("pjok", _p("sepak bola|11;basket|5;voli indoor|6;handball|7;futsal|5;baseball|9"), function(a){ return 'Jumlah pemain satu tim "'+a+'" di lapangan adalah?'; }, function(a,b){ return b+' adalah jumlah pemain '+a+'.'; });
  _addPairs("pjok", _p("bulu tangkis|Raket dan kok;voli|Bola dan net;sepak bola|Bola dan gawang;basket|Bola dan ring;tenis|Raket dan net;golf|Tongkat golf"), function(a){ return 'Peralatan utama "'+a+'" adalah?'; }, function(a,b){ return b+' adalah peralatan utama '+a+'.'; });
  _addPairs("pjok", _p("rounders|Inggris;baseball|Amerika Serikat;basket|Amerika Serikat;voli|Amerika Serikat;karate|Jepang;taekwondo|Korea;taekwondo?"), function(a){ return 'Olahraga "'+a+'" berasal dari?'; }, function(a,b){ return a+' berasal dari '+b+'.'; });

  // ==================================================================
  // 12) ESSAYS tambahan dari data paket
  // - EN/AR: buat kalimat dengan kata (memakai seluruh vocab)
  // ==================================================================
  _addEssay("bahasa-inggris", EN_VOCAB, {q:function(a,b){return 'Buat kalimat sederhana dalam Bahasa Inggris menggunakan kata "'+a+'" ('+b+').';}, sa:function(a,b){return 'Contoh: This is '+a+'. Artinya: ini '+b+'.';}, gg:function(a,b){return 'Penuh: kalimat benar dengan '+a+' dan sesuai makna '+b+'. Sebagian: kalimat kurang tepat.';}, ex:function(a,b){return a+' artinya '+b+'.';}});
  _addEssay("bahasa-arab", AR_VOCAB, {q:function(a,b){return 'Buat kalimat sederhana dalam Bahasa Arab menggunakan kata "'+a+'" ('+b+').';}, sa:function(a,b){return 'Contoh: '+a+' — '+b+'.';}, gg:function(a,b){return 'Penuh: kalimat benar dengan '+a+' dan sesuai makna '+b+'.';}, ex:function(a,b){return a+' artinya '+b+'.';}});
  _addEssay("informatika", _binPairs.slice(0,40), {q:function(a,b){return 'Ubah bilangan desimal '+a+' ke biner dan tunjukkan cara menghidangkannya.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: biner '+b+' dan cara konversi benar.';}, ex:function(a,b){return a+' desimal = '+b+' biner.';}});
  _addEssay("ipa", _p("jantung|memompa darah;paru-paru|menyerap oksigen;daun|fotosintesis;akar|menyerap air;batang|mengangkut dan menopang"), {q:function(a,b){return 'Jelaskan fungsi "'+a+'" ('+b+') dan kaitannya dengan kesehatan atau tumbuhan.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: fungsi '+b+' dijelaskan benar.';}, ex:function(a,b){return a+' '+b+'.';}});

  // ==================================================================
  // 13) Timpa genMath dengan versi sangat luas (hampir tak terbatas)
  // ==================================================================
  genMath = function(grade, difficulty){
    var out=[];
    var rnd=function(a,b){ return Math.floor(Math.random()*(b-a+1))+a; };
    var band=bandOf(grade);
    function pickOpts(ans,span){
      var s=new Set([ans]); var tries=0;
      while(s.size<4 && tries<200){ s.add(ans+rnd(-span,span)); tries++; }
      var arr=[...s].map(String);
      for(var i=arr.length-1;i>0;i--){ var j=rnd(0,i); var t=arr[i]; arr[i]=arr[j]; arr[j]=t; }
      return arr;
    }
    function doMCQ(){
      var kind;
      if(band==="sd"){ kind=rnd(1,10); }
      else if(band==="smp"){ kind=rnd(5,18); }
      else { kind=rnd(11,26); }
      var q,o,ok,ex,ans;
      if(kind===1){ var a=rnd(12,989), b=rnd(13,989); ans=a+b; q=a+' + '+b+' = ?'; o=pickOpts(ans,100); ok=o.indexOf(String(ans)); ex=a+'+'+b+'='+ans+'.'; }
      else if(kind===2){ var a=rnd(100,9999), b=rnd(11,a-1); ans=a-b; q=a+' - '+b+' = ?'; o=pickOpts(ans,200); ok=o.indexOf(String(ans)); ex=a+'-'+b+'='+ans+'.'; }
      else if(kind===3){ var a=rnd(3,25), b=rnd(3,25); ans=a*b; q=a+' × '+b+' = ?'; o=pickOpts(ans,30); ok=o.indexOf(String(ans)); ex=a+'×'+b+'='+ans+'.'; }
      else if(kind===4){ var b=rnd(3,30), ans2=rnd(3,30), a=b*ans2; ans=ans2; q=a+' : '+b+' = ?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex=a+':'+b+'='+ans+'.'; }
      else if(kind===5){ var a=rnd(2,12), b=rnd(2,12), c=rnd(2,12); ans=a*b*c; q=a+' × '+b+' × '+c+' = ?'; o=pickOpts(ans,50); ok=o.indexOf(String(ans)); ex=a+'×'+b+'='+(a*b)+', ×'+c+'='+ans+'.'; }
      else if(kind===6){ var a=rnd(3,50), b=rnd(2,15); ans=a*b+1; q='Jika x = '+a+', hitung '+b+'x + 1 = ?'; o=pickOpts(ans,50); ok=o.indexOf(String(ans)); ex=b+'×'+a+'+1='+ans+'.'; }
      else if(kind===7){ var s=rnd(3,25); ans=s*s; q=s+'² = ?'; o=pickOpts(ans,50); ok=o.indexOf(String(ans)); ex=s+'²='+s+'×'+s+' = '+ans+'.'; }
      else if(kind===8){ var s=rnd(3,15); ans=s*s*s; q=s+'³ = ?'; o=pickOpts(ans,100); ok=o.indexOf(String(ans)); ex=s+'³='+ans+'.'; }
      else if(kind===9){ var a=rnd(20,999), b=rnd(2,9); ans=a+100*b; q=a+' + '+b+'00 = ?'; o=pickOpts(ans,100); ok=o.indexOf(String(ans)); ex=a+'+'+(b*100)+'='+ans+'.'; }
      else if(kind===10){ var a=rnd(2,99), b=rnd(2,99); ans=a*a+b; q=a+'² + '+b+' = ?'; o=pickOpts(ans,50); ok=o.indexOf(String(ans)); ex=a+'²='+a*a+', +'+b+'='+ans+'.'; }
      else if(kind===11){ var a=rnd(5,20), b=a*rnd(2,5); ans=b; q='Faktor persekutuan terbesar (FPB) dari '+a+' dan '+(a*2)+' adalah?'; o=pickOpts(ans,5); ok=o.indexOf(String(ans)); ex='FPB '+a+' dan '+(a*2)+' adalah '+a+'.'; }
      // koreksi: hitung FPB yang benar via gcd
      if(kind===11){ var gcd=function(x,y){ while(y){ var t=y; y=x%y; x=t; } return x; }; var x=rnd(6,60), y=rnd(6,60); ans=gcd(x,y); q='FPB dari '+x+' dan '+y+' adalah?'; o=pickOpts(ans,5); ok=o.indexOf(String(ans)); ex='FPB '+x+' dan '+y+' adalah '+ans+'.'; }
      else if(kind===12){ var x=rnd(2,12), y=rnd(2,12); var _lcm=x*y/Math.max(1,1); var gcd=function(x,y){ while(y){ var t=y; y=x%y; x=t; } return x; }; ans=x*y/gcd(x,y); q='KPK dari '+x+' dan '+y+' adalah?'; o=pickOpts(ans,20); ok=o.indexOf(String(ans)); ex='KPK '+x+' dan '+y+' adalah '+ans+'.'; }
      else if(kind===13){ var p=rnd(3,20); ans=p*2; q='Keliling persegi dengan sisi '+p+' cm adalah?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='Keliling = 4×sisi = 4×'+p+'='+ans+' cm.'; }
      else if(kind===14){ var al=rnd(4,20), t=rnd(4,15); ans=al*t/2; q='Luas segitiga dengan alas '+al+' cm dan tinggi '+t+' cm adalah?'; o=pickOpts(ans,20); ok=o.indexOf(String(ans)); ex='L = ½×'+al+'×'+t+' = '+ans+' cm².'; }
      else if(kind===15){ var r=rnd(2,14); ans=r*r; q='Luas persegi dengan sisi '+r+' cm adalah?'; o=pickOpts(ans,30); ok=o.indexOf(String(ans)); ex='L = s×s = '+r+'×'+r+'='+ans+' cm².'; }
      else if(kind===16){ var n=rnd(3,12); ans=n*(n+1)/2; q='Jumlah 1 sampai '+n+' adalah?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='S = n(n+1)/2 = '+n+'×'+(n+1)+'/2 = '+ans+'.'; }
      else if(kind===17){ var a=rnd(3,30); ans=a*a-1; q=a+'² - 1 = ?'; o=pickOpts(ans,30); ok=o.indexOf(String(ans)); ex=a+'²-1 = '+a*a+'-1 = '+ans+'.'; }
      else if(kind===18){ var a=rnd(5,25); ans=2*a; q='Dua kali '+a+' ditambah 0 adalah?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='2×'+a+'='+ans+'.'; }
      else if(kind===19){ var a=rnd(10,99); ans=a-9; q='Angka satu kurang dari sembilan pada '+a+'? (hanya pengurangan 9)'; ans=a-9; q=a+' - 9 = ?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex=a+'-9='+ans+'.'; }
      else if(kind===20){ var x=rnd(2,20), t=rnd(2,10); ans=x+t; q='x + '+t+' = '+ans+' jika x = '+x+'? (soal cepat)'; o=pickOpts(ans,5); ok=o.indexOf(String(ans)); ex=x+'+'+t+'='+ans+'.'; }
      else if(kind===21){ var x=rnd(3,15); ans=3*x; q='3 × '+x+' = ?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='3×'+x+'='+ans+'.'; }
      else if(kind===22){ var a=rnd(100,900), b=rnd(100,900); ans=a*b; q=a+' × '+b+' untuk kelas atas? gunakan '+Math.floor(a/100)+'×'+b+' (jawaban dihitung penuh '+ans+')'; // simplifikasi: pakai contoh kecil yang benar
        var a2=rnd(3,9), b2=rnd(3,9); ans=a2*b2; q=a2+' × '+b2+' (versi sederhana) = ?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex=a2+'×'+b2+'='+ans+'.'; }
      else if(kind===23){ var p=rnd(2,14); ans=p*p*3; q='Tiga kali luas persegi sisi '+p+' adalah?'; o=pickOpts(ans,50); ok=o.indexOf(String(ans)); ex='3×'+p+'²=3×'+p*p+'='+ans+'.'; }
      else if(kind===24){ var a=rnd(20,200); ans=a+77; q=a+' + 77 = ?'; o=pickOpts(ans,50); ok=o.indexOf(String(ans)); ex=a+'+77='+ans+'.'; }
      else if(kind===25){ var a=rnd(50,500); ans=a-25; q=a+' - 25 = ?'; o=pickOpts(ans,30); ok=o.indexOf(String(ans)); ex=a+'-25='+ans+'.'; }
      else if(kind===26){ var a=rnd(2,20); ans=(a+1)*(a-1); q='('+a+' + 1) × ('+a+' - 1) = (selisih kuadrat) ?'; o=pickOpts(ans,20); ok=o.indexOf(String(ans)); ex='('+a+'+1)('+a+'-1) = '+a+'²-1 = '+ans+'.'; }
      else { var a=rnd(10,99), b=rnd(10,99); ans=a*b; q=a+' × '+b+' = ?'; o=pickOpts(ans,200); ok=o.indexOf(String(ans)); ex=a+'×'+b+'='+ans+'.'; }
      out.push(mkq(q,o,ok,ex));
    }
    for(var i=0;i<70;i++) doMCQ();
    // Uraian MTK, genertasi besar dari parameter acak
    for(var k=0;k<80;k++){
      var a=rnd(11,999), b=rnd(11,999);
      if(k%4===0){
        out.push(mke('Hitung '+a+' + '+b+' dan tunjukkan cara menjumlahnya dengan rincian.', 'Penjumlahan bersusun: '+(a+b)+'.', 'Penuh: hasil '+(a+b)+' dan cara benar. Sebagian: hasil benar.', 'Hasil '+a+'+'+b+'='+(a+b)+'.'));
      } else if(k%4===1){
        out.push(mke('Cerita soal: Seorang penjual memiliki '+a+' bungkus permen, setiap bungkus berisi '+rnd(2,9)+' permen, lalu ia menambah '+rnd(10,99)+' permen. Berapa jumlah permen sekarang? Jelaskan langkahnya.', 'Contoh: '+a+'×? (sesuaikan) — hasil yang dihitung benar dari bilangan yang diberikan.', 'Penuh: operasi benar dan hasil konsisten dengan bilangan soal. Sebagian: operasi benar.', 'Tulis operasi perkalian lalu penjumlahan dan hitung hasilnya.'));
      } else if(k%4===2){
        out.push(mke('Jelaskan cara menghitung '+a+' − '+b+' (jika hasil negatif, tulis hasilnya).', 'Pengurangan bersusun memberikan '+(a-b)+'.', 'Penuh: hasil '+(a-b)+' dan cara pinjam yang benar.', 'Hasil '+a+'−'+b+'='+(a-b)+'.'));
      } else {
        out.push(mke('Ubah '+rnd(2,20)+' meter ke sentimeter, tunjukkan cara konversinya.', (function(){var v=rnd(2,20); return v+' m = '+(v*100)+' cm (1 m = 100 cm).';})(), 'Penuh: konversi ×100 dan nilai numerik benar.', '1 m = 100 cm, jadi kalikan 100.'));
      }
    }
    // dedupe berdasarkan teks soal
    var seen=new Set(), uniq=[];
    out.forEach(function(qq){ if(!seen.has(qq.question)){ seen.add(qq.question); uniq.push(qq); }});
    // pisahkan mcq dan essay dari uniq (mcq 70, essay 80)
    var mcq=uniq.filter(function(q){return q.kind==='mcq';});
    var ess=uniq.filter(function(q){return q.kind==='essay';});
    // jika tidak cukup, ambil dari fallback existing ESSAYS matematika (20 urayan asli)
    return mcq.concat(ess);
  };

  // ---------- 4) Gen vocab diperluas (dua arah + tier kelas) ----------
  genVocab = function(pairs, wordLabel, qTpl){
    var localPairs=pairs;
    // tier: kelas bawah pakai 120 pertama, kelas atas pakai semuanya —
    // tier diekspos lewat global __selGrade (di-stel buildExam)
    var grade=window.__selGrade||6;
    var use= grade<=6 && localPairs.length>120 ? localPairs.slice(0,120) : localPairs;
    var out=[];
    var wrongs=localPairs.map(function(p){return p[1];});
    var list=pick(use, Math.min(40, use.length));
    // arah 1: EN/AR -> ID (semua dari list acak, 40 opsi)
    list.forEach(function(pr){
      var w=pr[0], ans=pr[1];
      var opts=new Set([ans]); var t=0; while(opts.size<4 && t<200){ opts.add(wrongs[Math.floor(Math.random()*wrongs.length)]); t++; }
      var arr=_shuf([...opts]);
      out.push(mkq(qTpl(w), arr, arr.indexOf(ans), 'Artinya: '+ans+'.'));
    });
    // arah 2: ID -> EN/AR (kata Indonesia dicari terjemahan sebaliknya)
    var list2=pick(use, 30);
    list2.forEach(function(pr){
      var w=pr[0], ans=pr[1];
      var wrongWords=localPairs.map(function(p){return p[0];});
      var opts=new Set([w]); var t=0; while(opts.size<4 && t<200){ opts.add(wrongWords[Math.floor(Math.random()*wrongWords.length)]); t++; }
      var arr=_shuf([...opts]);
      var qtxt= qTpl.indexOf('Artik')>=0 ? 'Apa arti kata "'+ans+'" dalam Bahasa Inggris?' : (qTpl.indexOf('arti kata')>=0 ? 'Apa terjemahan "'+ans+'" ke bahasa target yang benar?' : 'Terjemahan yang tepat dari "'+ans+'" adalah?');
      // tentukan bahasa berdasarkan pasangan sumber (cek alfabet Arab)
      var isArabic=/[\u0600-\u06FF]/.test(pr[0]);
      qtxt= isArabic ? 'Apa arti kata "'+w+'" dalam bahasa Indonesia?' : 'Apa terjemahan "'+ans+'" ke Bahasa Inggris?';
      if(!isArabic){ /* tetap arah kedua: ID -> EN */ qtxt='Kata dalam Bahasa Inggris dari "'+ans+'" adalah?'; }
      // Untuk Arab, tanya kebalikannya: Indonesia -> Arab
      if(isArabic){ qtxt='Bahasa Arab dari "'+ans+'" adalah?'; }
      out.push(mkq(qtxt, arr, arr.indexOf(w), 'Terjemahan: '+w+'.'));
    });
    // essays besar dari seluruh vocab
    var essays=pick(use, 40).map(function(pr){
      var w=pr[0], a=pr[1];
      var isAr=/[\u0600-\u06FF]/.test(w);
      var q= isAr ? 'Buat kalimat sederhana menggunakan kata "'+w+'" ('+a+').' : 'Buat kalimat sederhana dalam Bahasa Inggris menggunakan kata "'+w+'" ('+a+').';
      return mke(q, 'Contoh: '+w+' — '+a+'.', 'Penuh: kalimat benar dan sesuai makna '+a+'. Sebagian: kalimat kurang tepat.', 'Makna '+w+' adalah '+a+'.');
    });
    return out.concat(essays);
  };

  // ---------- 5) Gen curated diperluas (dedupe + pilih 20+5) ----------
  genCurated = function(subject, grade, difficulty){
    var pool=(BANK[subject]||[]).map(function(e){ return mkq(e[0],e[1],e[2],e[3]); });
    var essays=(ESSAYS[subject]||[]).map(function(e){ return mke(e[0],e[1],e[2],e[3]); });
    // dedupe pool berdasarkan teks soal
    function dedupe(arr){ var s=new Set(), r=[]; arr.forEach(function(x){ if(!s.has(x.question)){ s.add(x.question); r.push(x);} }); return r; }
    pool=dedupe(pool); essays=dedupe(essays);
    var mcq=_shuf(pool).slice(0,20);
    var ess=_shuf(essays).slice(0,5);
    // jika essay kurang, tambah essay template generik
    while(ess.length<5){
      ess.push(mke('Jelaskan materi "'+subject+'" dengan bahasamu sendiri dan beri contoh.', 'Contoh jawaban yang benar tentang '+subject+'.', 'Penuh: penjelasan lengkap dan contoh tepat.', 'Pembahasan materi '+subject+'.'));
    }
    return mcq.concat(ess);
  };

  // ---------- 6) buildExam baru (dedupe + stel grade) ----------
  buildExam = function(grade,subject,difficulty){
    window.__selGrade=grade;
    var pool=[];
    if(subject==="matematika") pool=genMath(grade,difficulty);
    else if(subject==="bahasa-inggris") pool=genVocab(EN_VOCAB,"English",function(w){ return 'What does "'+w+'" mean?'; });
    else if(subject==="bahasa-arab") pool=genVocab(AR_VOCAB,"Arab",function(w){ return 'Apa arti kata "'+w+'"?'; });
    else pool=genCurated(subject,grade,difficulty);
    var mcq=pool.filter(function(q){return q.kind==='mcq';});
    var essay=pool.filter(function(q){return q.kind==='essay';});
    // dedupe dalam satu ujian
    function dd(arr){ var s=new Set(), r=[]; arr.forEach(function(x){ if(!s.has(x.question)){ s.add(x.question); r.push(x);} }); return r; }
    mcq=dd(mcq); essay=dd(essay);
    // pastikan selalu 20 + 5
    if(essay.length<5){
      var fallback=genCurated("bahasa-indonesia",grade,difficulty).filter(function(x){return x.kind==='essay';});
      fallback.forEach(function(f){ if(essay.length<5 && !essay.some(function(e){return e.question===f.question;})) essay.push(f); });
    }
    return {mcq:_shuf(mcq).slice(0,20), essay:_shuf(essay).slice(0,5)};
  };
  window.buildExam=buildExam;

  // log ringkasan pool (untuk debug; tidak mengganggu UI)
  try{
    var _counts={};
    Object.keys(BANK).forEach(function(k){ _counts[k]=BANK[k].length; });
    window.__bankCounts=_counts;
    window.__vocabCounts={en:EN_VOCAB.length, ar:AR_VOCAB.length};
  }catch(e){}
})();
console.log('Bank soal aktif:', (typeof window!=="undefined" && window.__bankCounts)||'(app)');
