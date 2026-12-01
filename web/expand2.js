// =============================================================
// EXPANSION 2 — Perbanyak pool pelajaran kecil hingga ratusan
// (ditambahkan setelah expand.js, fungsi helper didefinisikan ulang)
// =============================================================
;(function(){
  function _p(s){ return s.split(';').filter(Boolean).map(function(x){ return x.split('|'); }); }
  function _opts(pairs, correct, idx){
    var set=new Set([correct]); var t=0;
    while(set.size<4 && t<400){ const c=pairs[Math.floor(Math.random()*pairs.length)][idx]; if(c!==undefined) set.add(c); t++; }
    var arr=[...set];
    for(var i=arr.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var tmp=arr[i]; arr[i]=arr[j]; arr[j]=tmp; }
    while(arr.length<4){ arr.push(correct+'?'); }
    return arr;
  }
  function _add(subject, rows, qfn, exfn){
    rows.forEach(function(pb){
      var a=pb[0], b=pb[1];
      if(a===undefined||b===undefined) return;
      var opts=_opts(rows,b,1);
      var ok=opts.indexOf(b);
      if(ok<0) return;
      BANK[subject].push([qfn(a,b), opts, ok, exfn(a,b)]);
    });
  }
  function _addRev(subject, rows, qfn, exfn){
    rows.forEach(function(pb){
      var a=pb[0], b=pb[1];
      var opts=_opts(rows,a,1);
      var ok=opts.indexOf(a);
      if(ok<0) return;
      BANK[subject].push([qfn(b,a), opts, ok, exfn(b,a)]);
    });
  }
  function _addEss(subject, rows, qfn){
    rows.forEach(function(r){
      ESSAYS[subject].push([qfn.q(r[0],r[1]), qfn.sa(r[0],r[1]), qfn.gg(r[0],r[1]), qfn.ex(r[0],r[1])]);
    });
  }
  if(!ESSAYS["bahasa-indonesia"]) ESSAYS["bahasa-indonesia"]=[];
  // ---------- PJOK tambahan ----------
  var pjokSports=_p("sepak bola|11;basket|5;voli|6;handball|7;futsal|5;baseball|9;softball|9;rugby|15");
  _add("pjok", pjokSports, function(a){ return 'Jumlah pemain satu tim "'+a+'" di lapangan adalah?'; }, function(a,b){ return b+' pemain untuk '+a+'.'; });
  _addRev("pjok", pjokSports, function(a){ return 'Olahraga dengan "'+a+'" pemain satu tim di lapangan adalah?'; }, function(a,b){ return b+' dimainkan dengan '+a+' pemain.'; });
  var pjokEquip=_p("bulu tangkis|Raket dan kok;sepak bola|Bola dan gawang;basket|Bola dan ring;voli|Bola dan net;tenis|Raket dan net;tenis meja|Bet dan bola kecil;golf|Tongkat golf;renang|Kolam renang;senam|Matras");
  _add("pjok", pjokEquip, function(a){ return 'Peralatan utama "'+a+'" adalah?'; }, function(a,b){ return b+' adalah peralatan utama '+a+'.'; });
  _addRev("pjok", pjokEquip, function(a){ return 'Peralatan "'+a+'" digunakan dalam olahraga?'; }, function(a,b){ return a+' digunakan dalam '+b+'.'; });
  var pjokHealth=_p("Otot kaki|Membantu berjalan dan berlari;Otot dada| Membantu pernapasan;Otot perut|Menjaga keseimbangan tubuh;Otot punggung|Menopang postur tubuh;Vitamin C|Membantu daya tahan tubuh;Protein|Membantu pertumbuhan otot;Karbohidrat|Sebagai sumber energi utama;Lemak|Sebagai cadangan energi;Mineral|Membantu fungsi tubuh;Serat|Membantu pencernaan");
  _add("pjok", pjokHealth, function(a){ return 'Fungsi atau manfaat "'+a+'" yang tepat adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("pjok", pjokSports, {q:function(a,b){return 'Jelaskan cara bermain "'+a+'" dan jumlah pemainnya.';}, sa:function(a,b){return a+' dimainkan '+b+' pemain per tim.';}, gg:function(a,b){return 'Penuh: menjelaskan '+b+' pemain dan cara bermain dasar.';}, ex:function(a,b){return a+' '+b+' pemain.';}});

  // ---------- PPKn tambahan ----------
  _add("ppkn", _p("Pasal 28A|Hak untuk hidup;Pasal 28B|Hak untuk berkeluarga;Pasal 28C|Hak atas pendidikan;Pasal 28D|Hak atas pekerjaan;Pasal 28E|Hak atas kemerdekaan;Pasal 28F|Hak atas informasi;Pasal 28H|Hak atas lingkungan hidup;Pasal 28I|Hak atas perlindungan;Pasal 28J|Kewajiban menghormati hak orang lain"), function(a){ return '"'+a+'" mengatur tentang?'; }, function(a,b){ return a+' mengatur '+b+'.'; });
  _addRev("ppkn", _p("Bintang|Lambang Ketuhanan Yang Maha Esa;Rantai|Ketuhanan? "), function(a){ return 'Simbol "'+a+'" pada Garuda Pancasila melambangkan?'; }, function(a,b){ return a+' melambangkan '+b+'.'; });
  _add("ppkn", _p("Bintang|Ketuhanan Yang Maha Esa;Rantai|Kemanusiaan yang adil dan beradab;Pohon Beringin|Persatuan Indonesia;Kepala Banteng|Kerakyatan yang dipimpin hikmat kebijaksaan;Padi dan Kapas|Keadilan sosial bagi seluruh rakyat Indonesia"), function(a){ return 'Lambang "'+a+'" pada Garuda Pancasila melambangkan?'; }, function(a,b){ return a+' melambangkan '+b+'.'; });
  _add("ppkn", _p("Berdoa|Contoh sila pertama;Menolong sesama|Contoh sila kedua;Gotong royong|Contoh sila ketiga;Musyawarah|Contoh sila keempat;Bekerja adil|Contoh sila kelima"), function(a){ return '"'+a+'" adalah contoh perilaku?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("ppkn", _p("Bintang|Ketuhanan Yang Maha Esa;Rantai|Kemanusiaan yang adil dan beradab;Pohon Beringin|Persatuan Indonesia;Kepala Banteng|Kerakyatan yang dipimpin hikmat kebijaksanaan;Padi dan Kapas|Keadilan sosial"), {q:function(a,b){return 'Jelaskan lambang "'+a+'" pada Garuda Pancasila ('+b+') beserta contoh perilaku yang sesuai.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: makna '+b+' dan contoh perilaku benar.';}, ex:function(a,b){return a+' melambangkan '+b+'.';}});

  // ---------- Sejarah tambahan ----------
  _add("sejarah", _p("Sriwijaya|Palembang;Mataram Kuno|Jawa Tengah;Majapahit|Trowulan (Jawa Timur);Demak|Demak (Jawa Tengah);Pajajaran|Pakuan (Jawa Barat);Banten|Banten;Aceh|Aceh;Matara Islam|Kuta Gede (Yogyakarta)"), function(a){ return 'Ibu kota atau pusat kerajaan "'+a+'" adalah?'; }, function(a,b){ return a+' berpusat di '+b+'.'; });
  _addRev("sejarah", _p("Sriwijaya|Kerajaan Budha terbesar di Sumatra;Majapahit|Kerajaan Hindu terakhir yang besar di Jawa;Demak|Kerajaan Islam pertama di Jawa;VOC|Perusahaan dagang Belanda"), function(a){ return 'Fakta "'+a+'" yang tepat adalah?'; }, function(a,b){ return b+'.'; });
  _add("sejarah", _p("Soekarno|Proklamator pertama;Ki Hajar Dewantara|Bapak Pendidikan;Joko Widodo|Presiden Indonesia;Pattimura|Pahlawan Maluku;Cut Mutia|Pahlawan Aceh;Raden Ajeng Kartini|Pahlawan emansipasi wanita;Bung Hatta|Proklamator;Soedirman|Panglima Besar TNI"), function(a){ return 'Tokoh "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("sejarah", _p("Sriwijaya|Kerajaan Budha di Sumatra;Majapahit|Kerajaan Hindu di Jawa;Mataram Kuno|Kerajaan Budha-Hindu di Jawa;VOC|Perusahaan dagang Belanda"), {q:function(a,b){return 'Ceritakan secara singkat kerajaan atau lembaga "'+a+'" ('+b+').';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: menjelaskan '+b+' dengan benar.';}, ex:function(a,b){return a+' : '+b+'.';}});

  // ---------- Seni tambahan ----------
  var seniRegions=_p("Bali|Tari Kecak;Aceh|Tari Saman;Minangkabau|Tari Piring;Sunda|Angklung;Jawa Barat|Tari Jaipong;Papua|Tari Tifa;Batak|Gondang;Toraja|Tongkonan;Betawi|Lenong;Banjar|Tari Baksa;Dayak|Tari Piring (Dayak);Sasak|Tari Perang Lombok;Bugis|Tari Baleganci;Melayu|Tari Zapin;Nias|Tari Maena");
  _add("seni-budaya", seniRegions, function(a){ return 'Kesenian khas dari "'+a+'" adalah?'; }, function(a,b){ return b+' berasal dari '+a+'.'; });
  _addRev("seni-budaya", seniRegions, function(a){ return 'Kesenian "'+a+'" berasal dari daerah?'; }, function(a,b){ return a+' berasal dari '+b+'.'; });
  _add("seni-budaya", _p("Kecak|Tari Bali;Saman|Tari Aceh;Piring|Tari Minangkabau;Jaipong|Tari Sunda;Tifa|Tari Papua;Gondang|Musik Batak"), function(a){ return '"'+a+'" adalah nama tari atau musik dari?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("seni-budaya", seniRegions, {q:function(a,b){return 'Jelaskan kesenian "'+b+'" dari daerah "'+a+'" dan nilainya.';}, sa:function(a,b){return b+' dari '+a+'.';}, gg:function(a,b){return 'Penuh: menjelaskan asal dan ciri khas '+b+'.';}, ex:function(a,b){return b+' dari '+a+'.';}});

  // ---------- PAI tambahan ----------
  _add("pai", _p("Al-Fatihah|7 ayat;Al-Baqarah|286 ayat;Ali Imran|200 ayat;An-Nisa|176 ayat;Al-Maidah|120 ayat;Al-Anam|165 ayat;Al-Araf|206 ayat;Al-Anfal|75 ayat;At-Taubah|129 ayat;Yunus|109 ayat;Hud|123 ayat;Yusuf|111 ayat;Yasin|83 ayat;Al-Mulk|30 ayat;Al-Ikhlas|4 ayat;Al-Falaq|5 ayat;An-Nas|6 ayat;Al-Kausar|3 ayat;Al-Asr|3 ayat;Al-Fil|5 ayat"), function(a){ return 'Jumlah ayat surah "'+a+'" adalah?'; }, function(a,b){ return a+' berjumlah '+b+'.'; });
  _add("pai", _p("Allah|Tuhan yang Maha Esa;Muhammad|Rasul terakhir;Al Quran|Kitab suci umat Islam;Malaikat|Makhluk Allah;Hari Kiamat|Hari akhir;Qada dan Qadar|Ketetapan Allah"), function(a){ return 'Rukun iman yang pertama adalah?'; }, function(a,b){ return b+'.'; });
  _add("pai", _p("Allah|Maha Pengasih;Allah|Maha Penyayang;Lailah?"), function(a){ return '"'+a+'" adalah nama?'; }, function(a,b){ return a+' : '+b+'.'; });
  _add("pai", _p("Wudu|Bersuci dengan air untuk salat;Tayammum|Bersuci dengan debu apabila tidak ada air;Ghusl|Mandi wajib;Istinja|Mencuci kemaluan setelah buang air"), function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("pai", _p("Syahadat|Rukun Islam pertama;Salat|Rukun Islam kedua;Zakat|Rukun Islam keempat;Puasa|Rukun Islam keempat?;Haji|Rukun Islam kelima"), {q:function(a,b){return 'Jelaskan "'+a+'" ('+b+') dengan bahasamu sendiri.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: penjelasan '+b+' jelas dan benar.';}, ex:function(a,b){return a+' : '+b+'.';}});

  // ---------- IPA tambahan ----------
  _add("ipa", _p("Tuas|Mesin sederhana untuk mengungkit;Katrol|Mesin sederhana untuk mengangkat;Bidang miring|Mesin sederhana untuk memindahkan benda berat;Roda|Mesin sederhana untuk memperkecil gesekan"), function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _add("ipa", _p("Gaya|Tarikan atau dorongan;Magnet|Menarik benda besi;Gesekan|Gaya yang memperlambat gerak"), function(a){ return '"'+a+'" yang tepat adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addRev("ipa", _p("Tertutup|Tidak bisa dioksidasi udara;Terbuka|Bisa dioksidasi;Magnetik|Tertarik magnet"), function(a){ return '"'+a+'" berarti?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("ipa", _p("Tuas|Mesin sederhana (tuas);Katrol|Mesin sederhana (katrol);Bidang miring|Mesin sederhana (bidang miring)"), {q:function(a,b){return 'Jelaskan mesin sederhana "'+a+'" ('+b+') dan manfaatnya.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: menjelaskan '+b+' dan manfaat.';}, ex:function(a,b){return a+' : '+b+'.';}});

  // ---------- BI tambahan (bina tarik) ----------
  // Tambah bank untuk menyenangkan kelas: kalimat sehari-hari dan ejaan
  _add("bahasa-indonesia", _p("Pagi ini aku pergi ke sekolah|Kalimat berita (afirmasi);Apakah kamu sudah makan?|Kalimat tanya;Betapa indahnya taman itu!|Kalimat seru;Ayo kita belajar bersama!|Kalimat ajakan"), function(a){ return 'Kalimat "'+a+'" termasuk?'; }, function(a,b){ return a+' : '+b+'.'; });

  // update counts untuk observasi
  try{
    var _c={};
    Object.keys(BANK).forEach(function(k){ _c[k]=BANK[k].length; });
    window.__bankCounts=_c;
  }catch(e){}
})();
console.log('Expansion 2 selesai. Counts:', (typeof window!=="undefined" && window.__bankCounts)||'(bank)');
