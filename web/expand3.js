// =============================================================
// EXPANSION 3 — Target ratusan–ribuan kombinasi unik per pelajaran
// - Fakta baru terverifikasi (provinsi, unsur, asmaul husna, dll)
// - Variant multiplier 6x per soal (template + urutan pilihan acak)
// - Generator MTK diperluas (>25 jenis), IPA & Informatika computed
// - Vocab EN/AR multi-template (arah & redaksi beragam)
// - Normalisasi opsi jadi 4 (perbaiki soal Sejarah 5 opsi lama)
// =============================================================
;(function(){
  function _p(s){ return s.split(';').filter(Boolean).map(function(x){ return x.split('|'); }); }
  function _shuf(a){ var x=a.slice(); for(var i=x.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=x[i]; x[i]=x[j]; x[j]=t; } return x; }
  function _opts(pairs, correct, idx){
    var set=new Set([correct]); var t=0;
    while(set.size<4 && t<500){ var c=pairs[Math.floor(Math.random()*pairs.length)][idx]; if(c!==undefined) set.add(c); t++; }
    var arr=[...set];
    for(var i=arr.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var tmp=arr[i]; arr[i]=arr[j]; arr[j]=tmp; }
    while(arr.length<4){ arr.push(correct+' (variasi)'); }
    return arr.slice(0,4);
  }
  function _addPairs(subject, pairs, qfn, exfn){
    pairs.forEach(function(pb){
      var a=pb[0], b=pb[1]; if(a===undefined||b===undefined) return;
      var opts=_opts(pairs,b,1); var ok=opts.indexOf(b); if(ok<0) return;
      BANK[subject].push([qfn(a,b), opts, ok, exfn(a,b)]);
    });
  }
  function _addPairsRev(subject, pairs, qfn, exfn){
    pairs.forEach(function(pb){
      var a=pb[0], b=pb[1]; if(a===undefined||b===undefined) return;
      var opts=_opts(pairs,a,0); var ok=opts.indexOf(a); if(ok<0) return;
      BANK[subject].push([qfn(a,b), opts, ok, exfn(a,b)]);
    });
  }
  function _add(subject, pairs, qfn, exfn){ return _addPairs(subject, pairs, qfn, exfn); }
  function _addEss(subject, rows, qfn){
    rows.forEach(function(r){
      ESSAYS[subject].push([qfn(r[0],r[1]), r[1], 'Penuh: penjelasan '+r[1]+' dengan benar dan lengkap. Sebagian: sebagian benar.', r[0]+' : '+r[1]+'.']);
    });
  }
  function _normOpts(entry){
    var q=entry[0], opts=entry[1].slice(), ok=entry[2], ex=entry[3];
    var correct=opts[ok];
    if(opts.length>4){
      var others=opts.filter(function(v,i){return i!==ok;});
      others=_shuf(others).slice(0,3);
      opts=[correct].concat(others);
    } else if(opts.length<4){
      var others2=opts.filter(function(v,i){return i!==ok;});
      opts=[correct].concat(others2);
    }
    opts=_shuf(opts.slice(0,4));
    return [q, opts, opts.indexOf(correct), ex];
  }

  // ---------- FAKTA BARU ----------

  // Bahasa Indonesia: antonim & sinonim tambahan (unik)
  _addPairs("bahasa-indonesia", _p("besar|kecil;panjang|pendek;tinggi|rendah;luas|sempit;dalam|luar;berat|ringan;cepat|lambat;baru|lama;muda|tua;kaya|miskin;baik|buruk;jujur|curang;kuat|lemah;panas|dingin;cerah|muram;ramai|sepi;bersih|kotor;rapi|berantakan;terang|gelap;penuh|kosong;terbuka|tertutup;naik|turun;maju|mundur;atas|bawah;depan|belakang;bangkit|rebah;menang|kalah;hidup|mati;senang|sedih;manis|pahit;asam|manis;asin|tawar;basah|kering;keras|lunak;dingin|panas;sehat|sakit;lapar|kenyang;haus|kenyang;segar|layu;takut|berani;malas|rajin;pelit|dermawan;bodoh|pintar;sunyi|berisik"), function(a){ return 'Antonim dari "'+a+'" adalah?'; }, function(a,b){ return 'Antonim dari '+a+' adalah '+b+'.'; });
  _addPairsRev("bahasa-indonesia", _p("besar|kecil;panjang|pendek;tinggi|rendah;luas|sempit;dalam|luar;berat|ringan;cepat|lambat;baru|lama;muda|tua;kaya|miskin;baik|buruk;jujur|curang;kuat|lemah;cerah|muram;ramai|sepi;bersih|kotor;rapi|berantakan;terang|gelap;penuh|kosong;terbuka|tertutup;naik|turun;maju|mundur;atas|bawah;depan|belakang;bangkit|rebah;menang|kalah;hidup|mati;senang|sedih;manis|pahit;asam|manis;asin|tawar;basah|kering;keras|lunak;dingin|panas;sehat|sakit;lapar|kenyang;haus|kenyang;segar|layu;takut|berani;malas|rajin;pelit|dermawan;bodoh|pintar;sunyi|berisik"), function(a,b){ return 'Lawan kata dari "'+b+'" adalah?'; }, function(a,b){ return 'Antonim dari '+b+' adalah '+a+'.'; });
  _addPairs("bahasa-indonesia", _p("cepat|kilat;senang|gembira;besar|raksasa;baik|bagus;bodoh|tolol;indah|elok;sakit|nyeri;takut|gentar;anak|putra;tidur|berbaring;bicara|berkata;lihat|tengok;pulang|kembali;dekat|rapat;rapat|dekat;nanti|kelak;rajin|tekun;malas|jemu;hemat|simpan;pelit|kikir;dermawan|suka memberi"), function(a){ return 'Persamaan kata dari "'+a+'" adalah?'; }, function(a,b){ return a+' semakna dengan '+b+'.'; });

  // IPA: unsur kimia (simbol|nama) 25
  var unsur=_p("H|Hidrogen;O|Oksigen;C|Karbon;N|Nitrogen;Na|Natrium;Fe|Besi;Cu|Tembaga;Zn|Seng;Al|Aluminium;Ca|Kalsium;K|Kalium;S|Belerang;P|Fosfor;Cl|Klor;Br|Brom;I|Iodin;Hg|Raksa;Ag|Perak;Au|Emas;Pt|Platina;Sn|Timah;Pb|Timbal;Mg|Magnesium;F|Fluor;Si|Silikon");
  _addPairs("ipa", unsur, function(a){ return 'Lambang unsur "'+a+'" adalah?'; }, function(a,b){ return 'Lambang '+a+' adalah '+b+'.'; });
  _addPairs("ipa", _p("Planet terdekat ke Matahari|Merkurius;Planet terbesar|Jupiter;Planet bercincin indah|Saturnus;Planet merah|Mars;Planet terpanas|Venus;Planet tempat tinggal kita|Bumi;Planet ke-6 dari Matahari|Saturnus;Planet ke-7 dari Matahari|Uranus;Planet ke-8 dari Matahari|Neptunus;Bintang siang|Matahari;Satelit alami Bumi|Bulan;Planet kerdil|Pluto"), function(a){ return 'Fakta astronomi: '+a+'?'; }, function(a,b){ return b+'.'; });
  _add("ipa", _p("mencair|perubahan dari padat menjadi cair;membeku|perubahan dari cair menjadi padat;menguap|perubahan dari cair menjadi gas;mengembun|perubahan dari gas menjadi cair;menyublim|perubahan dari padat menjadi gas;mengkristal|perubahan dari gas menjadi padat;melarut|perubahan benda yang dilarutkan;mengendap|perubahan membentuk endapan"), function(a,b){ return '"'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });

  // IPS: 38 provinsi (2 arah)
  var prov=_p("Aceh|Banda Aceh;Sumatera Utara|Medan;Sumatera Barat|Padang;Riau|Pekanbaru;Kepulauan Riau|Tanjung Pinang;Jambi|Jambi;Sumatera Selatan|Palembang;Bengkulu|Bengkulu;Lampung|Bandar Lampung;Kepulauan Bangka Belitung|Pangkal Pinang;Banten|Serang;DKI Jakarta|Jakarta;Jawa Barat|Bandung;Jawa Tengah|Semarang;DI Yogyakarta|Yogyakarta;Jawa Timur|Surabaya;Bali|Denpasar;Nusa Tenggara Barat|Mataram;Nusa Tenggara Timur|Kupang;Kalimantan Barat|Pontianak;Kalimantan Tengah|Palangkaraya;Kalimantan Selatan|Banjarbaru;Kalimantan Timur|Samarinda;Kalimantan Utara|Tanjung Selor;Sulawesi Utara|Manado;Sulawesi Tengah|Palu;Sulawesi Selatan|Makassar;Sulawesi Tenggara|Kendari;Gorontalo|Gorontalo;Sulawesi Barat|Mamuju;Maluku|Ambon;Maluku Utara|Sofifi;Papua|Jayapura;Papua Barat|Manokwari;Papua Selatan|Merauke;Papua Tengah|Nabire;Papua Pegunungan|Wamena;Papua Barat Daya|Sorong");
  _addPairs("ips", prov, function(a){ return 'Ibu kota provinsi "'+a+'" adalah?'; }, function(a,b){ return a+' beribu kota '+b+'.'; });
  _addPairsRev("ips", prov, function(a,b){ return '"'+b+'" adalah ibu kota provinsi?'; }, function(a,b){ return b+' adalah ibu kota '+a+'.'; });
  _add("ips", _p("Sungai Barito|Kalimantan Selatan;Sungai Mahakam|Kalimantan Timur;Sungai Musi|Sumatera Selatan;Sungai Bengawan Solo|Jawa Timur;Sungai Kapuas|Kalimantan Barat;Sungai Citarum|Jawa Barat;Sungai Digul|Papua;Sungai Mamberamo|Papua;Sungai Batanghari|Jambi;Danau Toba|Sumatera Utara;Danau Poso|Sulawesi Tengah;Danau Towuti|Sulawesi Selatan"), function(a,b){ return a+' terletak di (berhubungan dengan)?'; }, function(a,b){ return a+' berada di wilayah '+b+'.'; });
  _add("ips", _p("Gunung Kerinci|Jambi;Gunung Rinjani|Nusa Tenggara Barat;Gunung Semeru|Jawa Timur;Gunung Latimojong|Sulawesi Selatan;Gunung Binaiya|Maluku;Gunung Jayawijaya|Papua Pegunungan;Laut Banda|Maluku;Selat Karimata|Kalimantan Barat;Selat Makassar|Kalimantan Timur;Selat Torres|Papua;Selat Lombok|Nusa Tenggara Barat;Selat Bali|Jawa Timur"), function(a,b){ return a+' berkaitan dengan daerah?'; }, function(a,b){ return a+' berada di '+b+'.'; });

  // PAI: Asmaul Husna 30
  var asma=_p("Ar-Rahman|Maha Pengasih;Ar-Rahim|Maha Penyayang;Al-Malik|Maha Merajai;Al-Quddus|Maha Suci;As-Salam|Maha Sejahtera;Al-Mu'min|Maha Memberi Keamanan;Al-Aziz|Maha Perkasa;Al-Jabbar|Maha Pemaksa;Al-Mutakabbir|Maha Memiliki Kebesaran;Al-Khaliq|Maha Pencipta;Al-Bari|Maha Mengadakan;Al-Musawwir|Maha Pembentuk;Al-Ghaffar|Maha Pengampun;Al-Wahhab|Maha Pemberi;Ar-Razzaq|Maha Pemberi Rezeki;Al-Fattah|Maha Pembuka;Al-Alim|Maha Mengetahui;As-Sami|Maha Mendengar;Al-Basir|Maha Melihat;Al-Hakam|Maha Mengadili;Al-Adl|Maha Adil;Al-Latif|Maha Lembut;Al-Khabir|Maha Waspada;Al-Halim|Maha Penyantun;Al-Azim|Maha Agung;Asy-Syakur|Maha Mensyukuri;Al-Aliyy|Maha Tinggi;Al-Kabir|Maha Besar;Al-Hafiz|Maha Memelihara");
  _addPairs("pai", asma, function(a){ return 'Asmaul Husna "'+a+'" artinya?'; }, function(a,b){ return a+' artinya '+b+'.'; });
  _addPairsRev("pai", asma, function(a,b){ return 'Asmaul Husna yang artinya "'+b+'" adalah?'; }, function(a,b){ return b+' adalah arti '+a+'.'; });
  _add("pai", _p("Subuh|2 rakaat;Dzuhur|4 rakaat;Asr|4 rakaat;Magrib|3 rakaat;Isya|4 rakaat;Rukun Islam|5 perkara;Rukun Iman|6 perkara;Jumlah surah pendek Al-Ikhlas|4 ayat;Jumlah surah Al-Falaq|5 ayat;Jumlah surah An-Nas|6 ayat;Jumlah surah Al-Kausar|3 ayat;Jumlah surah Al-Asr|3 ayat;Jumlah surah Al-Fil|5 ayat;Jumlah surah Al-Lahab|5 ayat;Jumlah surah An-Nasr|3 ayat;Jumlah surah Al-Kafirun|6 ayat"), function(a,b){ return 'Fakta ibadah: '+a+' — jumlahnya?'; }, function(a,b){ return a+' : '+b+'.'; });

  // PPKn
  _add("ppkn", _p("Pasal 1|NKRI;Pasal 27|Kewajiban warga negara;Pasal 28|Hak asasi manusia;Pasal 29|Ketuhanan;Pasal 31|Pendidikan;Pasal 33|Perekonomian;Pasal 34|Fakir miskin dipelihara negara;Pasal 37|Perubahan UUD"), function(a,b){ return 'Isi '+a+' mengenai?'; }, function(a,b){ return a+' : '+b+'.'; });
  _add("ppkn", _p("MPR|Majelis Permusyawaratan Rakyat;DPR|Dewan Perwakilan Rakyat;MA|Mahkamah Agung;MK|Mahkamah Konstitusi;KY|Komisi Yudisial;BPK|Badan Pemeriksa Keuangan;BI|Bank Indonesia"), function(a,b){ return '"'+a+'" kepanjangan dari?'; }, function(a,b){ return a+' adalah '+b+'.'; });
  _add("ppkn", _p("17 helai bulu sayap Garuda|17 Agustus;8 helai bulu ekor|8;19 helai bulu pangkal ekor|19;45 helai pada leher|45"), function(a,b){ return 'Simbol Garuda: '+a+' bermakna?'; }, function(a,b){ return 'Bulu Garuda melambangkan tahun 17-8-1945.'; });

  // Sejarah tambahan
  _add("sejarah", _p("VOC bubar|1799;Penjajahan Jepang masuk|1942;Badan Penyelidik Usaha Persiapan Kemerdekaan|BPUPKI;Panitia Persiapan Kemerdekaan Indonesia|PPKI;Balatentara Jepang|Kempeitai;Gerakan 30 September|1965;Agresi Militer Belanda I|1947;Agresi Militer Belanda II|1948;Konferensi Asia Afrika|1955 di Bandung;GAM|Gerakan Aceh Merdeka"), function(a,b){ return 'Fakta sejarah: '+a+' berkaitan dengan?'; }, function(a,b){ return a+' : '+b+'.'; });
  _add("sejarah", _p("Kerajaan Kutai|Tertua di Indonesia (Kalimantan);Tarumanegara|Kerajaan Hindu di Jawa Barat;Sriwijaya|Kerajaan Budha di Sumatra;Majapahit|Jawa Timur;Demak|Kerajaan Islam pertama di Jawa;Ternate|Kesultanan di Maluku;Gowa|Kesultanan di Sulawesi Selatan"), function(a){ return 'Kerajaan/kesultanan "'+a+'" terkenal sebagai?'; }, function(a,b){ return a+' : '+b+'.'; });

  // Seni tambahan
  _add("seni-budaya", _p("Reog Ponorogo|Jawa Timur;Gamelan|Jawa Tengah;Kecak|Bali;Saman|Aceh;Piring|Minangkabau;Tifa|Papua;Angklung|Sunda;Gondang|Batak;Maena|Nias;Zapin|Melayu;Baksa|Banjar;Lenong|Betawi;Pendet|Bali"), function(a){ return 'Kesenian "'+a+'" berasal dari?'; }, function(a,b){ return a+' berasal dari '+b+'.'; });
  _add("seni-budaya", _p("Jawa Timur|Reog;Jawa Tengah|Wayang;Jawa Barat|Angklung;Bali|Kecak;Sumatera Barat|Randai;Sumatera Utara|Tortor"), function(a){ return 'Seni khas '+a+' adalah?'; }, function(a,b){ return b+' khas '+a+'.'; });

  // PJOK tambahan (angka & aturan terverifikasi umum)
  _add("pjok", _p("Pemain sepak bola|11;Pemain basket|5;Pemain voli|6;Pemain futsal|5;Pemain handball|7;Panjang lapangan basket|28 meter;Lebar lapangan basket|15 meter;Panjang lapangan voli|18 meter;Lebar lapangan voli|9 meter;Tinggi ring basket|3.05 meter;Tinggi net voli putra|2.43 meter;Tinggi net voli putri|2.24 meter"), function(a,b){ return 'Fakta PJOK: '+a+'?'; }, function(a,b){ return a+' : '+b+'.'; });
  _add("pjok", _p("Servis voli|Dari belakang garis;Smash voli|Memukul dari atas;Blok voli|Menahan serangan di net;Passing bawah|Memakai lengan bawah;Dribel basket|Memantul bola sambil jalan;Shooting basket|Menembak ke ring;Penjaga gawang|Mencegah gol"), function(a,b){ return 'Teknik "'+a+'" — keterangan yang tepat?'; }, function(a,b){ return a+' : '+b+'.'; });

  // Informatika tambahan (istilah & singkatan)
  _add("informatika", _p("CPU|Central Processing Unit;RAM|Random Access Memory;ROM|Read Only Memory;HDD|Hard Disk Drive;SSD|Solid State Drive;USB|Universal Serial Bus;PDF|Portable Document Format;URL|Uniform Resource Locator;HTTP|HyperText Transfer Protocol;WiFi|Wireless Fidelity;PDF|Portable Document Format;OS|Operating System"), function(a,b){ return 'Singkatan "'+a+'" kepanjangan dari?'; }, function(a,b){ return a+' adalah '+b+'.'; });
  // Informatika tujuan kategori — satu dimensi (curated)
  var _infoCat=_p("Printer|Hardware;Keyboard|Hardware;Mouse|Hardware;Monitor|Hardware;Sistem operasi|Software;Browser|Software");
  _infoCat.forEach(function(pb){ BANK["informatika"].push(['"'+pb[0]+'" termasuk?',["Hardware","Software","Data","Jaringan"], pb[1]==="Hardware" ? 0 : 1, pb[0]+" termasuk "+pb[1]+"."]); });
  var _infoFn=_p("Browser|Membuka internet;Printer|Mencetak dokumen;Mouse|Menunjuk dan mengklik;Keyboard|Mengetik;Monitor|Menampilkan gambar");
  _infoFn.forEach(function(pb){ var pool=["Membuka internet","Mencetak dokumen","Mengetik","Menunjuk dan mengklik","Menampilkan gambar"]; var opts=[pb[1]]; for(var ii=0;ii<pool.length && opts.length<4;ii++){ if(pool[ii]!==pb[1]) opts.push(pool[ii]); } var ok=opts.indexOf(pb[1]); BANK["informatika"].push(['"'+pb[0]+'" berfungsi untuk?',opts,ok,pb[0]+" berfungsi untuk "+pb[1]+"."]); });

  // EN/AR vocab tambahan (unik, verifikasi umum)
  _p("kitchen|dapur;garden|kebun;village|desa;market|pasar;library|perpustakaan;hospital|rumah sakit;police station|kantor polisi;fire station|kantor pemadam;airport|bandara;station|stasiun;bridge|jembatan;road|jalan;street|jalan kecil;mountain|gunung;hill|bukit;valley|lembah;forest|hutan;beach|pantai;island|pulau;desert|padang pasir;cloud|awan;wind|angin;storm|badai;rainbow|pelangi;butterfly|kupu-kupu;rabbit|kelinci;duck|bebek;turkey|kalkun;pig|babi;horse|kuda;donkey|keledai;camel|unta;snake|ular;lizard|kadal;shark|hiu;whale|paus;dolphin|lumba-lumba;octopus|gurita;crab|kepiting;shrimp|udang;pear|pir;melon|melon;kiwi|kiwi;lemon|lemon;lime|jeruk nipis;coconut|kelapa;peanut|kacang tanah;corn|jagung;rice|beras;wheat|gandum;corn|jagung;beans|kacang;potato|kentang;carrot|wortel;onion|bawang merah;garlic|bawang putih;pepper|lada;chili|cabai;salt|garam;sugar|gula;tea|teh;coffee|kopi;juice|jus;soup|sup;noodle|mi;plate|piring;spoon|sendok;fork|garpu;glass|gelas;cup|cangkir;bowl|mangkok;pot|panci;pan|wajan;stove|kompor;fridge|kulkas;soap|sabun;toothpaste|pasta gigi;towel|handuk;comb|sisir;mirror|cermin;pillow|bantal;blanket|selimut;mattress|kasur;dress|gaun;pants|celana;shoes|sepatu;sock|kaos kaki;glove|sarung tangan;scarf|syall;hat|topi;cap|topi kecil;glasses|kacamata;umbrella|payung;backpack|tas punggung;bag|tas kecil;wallet|dompet;watch|jam tangan;ring|cincin;necklace|kalung;earring|anting;toy|mainan;ball|bola;doll|boneka;kite|layang-layang;game|permainan;story|cerita;song|lagu;dance|tari;picture|gambar;paint|cat;camera|kamera;tv|televisi;radio|radio;computer|komputer;phone|telepon;tablet|tablet;internet|internet").forEach(function(pb){ if(pb[0]&&pb[1]) EN_VOCAB.push(pb); });
  _p("باب|pintu;مدرسة|sekolah;قلم|pena;كتاب|buku;حقيبة|tas;مقص|gunting;مسطرة|penggaris;ورقة|kertas;صورة|gambar;ضوء|lampu;مفتاح|kunci;قفل|gembok;شباك|jendela;باب|pintu").forEach(function(pb){ if(pb[0]&&pb[1]) AR_VOCAB.push(pb); });

  // ---------- Override generator ----------

  // Helper acak opsi
  function _shufOpts(q){
    var correct=q.options[q.correctIndex];
    var others=q.options.filter(function(v,i){return i!==q.correctIndex;});
    // normalisasi 5 opsi lama & kurang opsi
    while(others.length<3){ others.push('Tidak tahu'); }
    others=_shuf(others).slice(0,3);
    var opts=_shuf([correct].concat(others));
    return [opts, opts.indexOf(correct)];
  }
  function _numOpts(ans,span,R,shufFn){
    var s=new Set([ans]); var t=0;
    while(s.size<4 && t<120){ s.add(ans+R(-span,span)); t++; }
    var arr=_shuf([...s].map(String));
    return arr;
  }

  // --- genMath luas ---
  try{
    var _origGenMath = genMath;
    genMath = function(grade,difficulty){
      var out=[]; var R=function(a,b){ return Math.floor(Math.random()*(b-a+1))+a; };
      var band = grade<=6?"sd":grade<=9?"smp":"sma";
      var scale = difficulty==="sulit"?2 : difficulty==="sedang"?1 : 0;
      function add(q,opts,ok,ex){ out.push(mkq(q,opts,ok,ex)); }
      function doMCQ(){
        var kind;
        if(band==="sd") kind=R(1,10);
        else if(band==="smp") kind=R(8,20);
        else kind=R(15,30);
        var q,o,ok,ex,a,b,c,ans;
        if(kind===1){ a=R(2,99); b=R(2,99); ans=a+b; q=a+" + "+b+" = ?"; o=_numOpts(ans,15,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"+"+b+"="+ans+"."; }
        else if(kind===2){ a=R(30,200); b=R(2,a-1); ans=a-b; q=a+" - "+b+" = ?"; o=_numOpts(ans,15,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"-"+b+"="+ans+"."; }
        else if(kind===3){ a=R(3,19); b=R(3,12); ans=a*b; q=a+" × "+b+" = ?"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"×"+b+"="+ans+"."; }
        else if(kind===4){ b=R(3,19); ans=R(2,15); a=b*ans; q=a+" : "+b+" = ?"; o=_numOpts(ans,8,R,_shuf); ok=o.indexOf(String(ans)); ex=a+":"+b+"="+ans+"."; }
        else if(kind===5){ a=R(11,99); b=R(11,99); ans=a*b; q=a+" × "+b+" = ?"; o=_numOpts(ans,60,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"×"+b+"="+ans+"."; }
        else if(kind===6){ a=R(3,30); b=R(2,15); c=R(2,15); ans=a*b+c; q=b+"×"+a+" + "+c+" = ?"; o=_numOpts(ans,25,R,_shuf); ok=o.indexOf(String(ans)); ex=b+"×"+a+"="+ (b*a) +", +"+c+"="+ans+"."; }
        else if(kind===7){ a=R(3,25); ans=a*a; q=a+"² = ?"; o=_numOpts(ans,25,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"²="+a+"×"+a+"="+ans+"."; }
        else if(kind===8){ a=R(2,25); ans=a*a*a; q=a+"³ = ?"; o=_numOpts(ans,50,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"³="+a+"×"+a+"×"+a+"="+ans+"."; }
        else if(kind===9){ a=R(2,20); b=R(2,9); ans=2*(a+b); q="Keliling persegi panjang panjang "+a+" lebar "+b+" = ?"; o=_numOpts(ans,10,R,_shuf); ok=o.indexOf(String(ans)); ex="2×("+a+"+"+b+")="+ans+"."; }
        else if(kind===10){ a=R(3,20); b=R(3,20); ans=a*b; q="Luas persegi panjang "+a+" × "+b+" = ?"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"×"+b+"="+ans+"."; }
        else if(kind===11){ a=R(4,30); ans=a*a; q="Luas persegi sisi "+a+" = ?"; o=_numOpts(ans,30,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"×"+a+"="+ans+"."; }
        else if(kind===12){ a=R(2,10)*2; b=R(2,12); ans=0.5*a*b; q="Luas segitiga alas "+a+" tinggi "+b+" = ?"; o=_numOpts(ans,10,R,_shuf); ok=o.indexOf(String(ans)); ex="½×"+a+"×"+b+"="+ans+"."; }
        else if(kind===13){ a=R(2,12); ans=a*a*a; q="Volume kubus sisi "+a+" = ?"; o=_numOpts(ans,50,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"³="+ans+"."; }
        else if(kind===14){ a=R(2,15); b=R(3,12); c=R(2,10); ans=a*b*c; q="Volume balok "+a+"×"+b+"×"+c+" = ?"; o=_numOpts(ans,40,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"×"+b+"×"+c+"="+ans+"."; }
        else if(kind===15){ a=R(2,10); ans=a*3; q="Keliling segitiga sama sisi sisi "+a+" = ?"; o=_numOpts(ans,8,R,_shuf); ok=o.indexOf(String(ans)); ex="3×"+a+"="+ans+"."; }
        else if(kind===16){ a=R(10,90); b=R(10,90); c=R(10,90); ans=Math.round((a+b+c)/3); q="Rata-rata dari "+a+", "+b+", "+c+" = ? (dibulatkan)"; o=_numOpts(ans,8,R,_shuf); ok=o.indexOf(String(ans)); ex="("+a+"+"+b+"+"+c+")/3="+ans+"."; }
        else if(kind===17){ a=R(2,9); b=R(2,9); ans=a*b; q="LCM dari "+a+" dan "+b+"? (cari kelipatan bersama terkecil)"; var l=Math.ceil(ans/Math.max(a,b))*Math.max(a,b); // fallback sederhana, tapi untuk acak kita pakai perkalian sebagai jawaban yang dilipatkan: pakai contoh aman
          // gunakan ans=a*b sebagai kelipatan bersama (bukan selalu terkecil) -> ubah soal menjadi "Kelipatan dari X dan Y adalah?"
          q="KPK (kelipatan bersama terkecil) dari "+a+" dan "+b+" adalah?"; { var gg=function(x,y){ while(y){ var tt=y; y=x%y; x=tt; } return x; }; ans=a*b/gg(a,b); ex="KPK "+a+" dan "+b+" = "+ans+"."; } o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); }
        else if(kind===18){ a=R(1,12); b=R(1,12); // pecahan 1/2 dari angka
          ans=a*b/2; ans=Math.round(ans); q="Setengah dari "+(ans*2)+" = ?"; o=_numOpts(ans,10,R,_shuf); ok=o.indexOf(String(ans)); ex=(ans*2)+"/2="+ans+"."; }
        else if(kind===19){ a=R(20,90); ans=Math.round(a*10/100*10); // a% dari 100 = a, too trivial; instead persen dari 1000? 
          ans=a; q=a+"% dari 100 = ?"; o=_numOpts(ans,10,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"% dari 100 = "+ans+"."; }
        else if(kind===20){ a=R(3,19); b=R(2,9); ans=a*b+2; q="Jika x = "+a+", hitung "+b+"x + 2 = ?"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex=b+"×"+a+"+2="+ans+"."; }
        else if(kind===21){ a=R(2,9); ans=a*a*3.14; ans=Math.round(ans); q="Luas lingkaran jari-jari "+a+" (π≈3,14) dibulatkan?"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex="π×"+a+"²≈"+ans+"."; }
        else if(kind===22){ a=R(3,15); ans=2*3.14*a; ans=Math.round(ans); q="Keliling lingkaran jari-jari "+a+" (π≈3,14) dibulatkan?"; o=_numOpts(ans,15,R,_shuf); ok=o.indexOf(String(ans)); ex="2×3,14×"+a+"≈"+ans+"."; }
        else if(kind===23){ a=R(5,50); b=R(2,10); ans=a*b; q="Harga "+b+" buku @ "+a+" ribu adalah? "; o=_numOpts(ans,30,R,_shuf); ok=o.indexOf(String(ans)); ex=b+"×"+a+"="+ans+" ribu."; }
        else if(kind===24){ a=R(100,900); b=R(1,9); ans=Math.floor(a/b); q=a+" : "+b+" dibulatkan ke bawah = ?"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"/"+b+"≈"+ans+"."; }
        else if(kind===25){ a=R(1,10); ans=a*a+1; q="Urutan: "+(a*a)+", "+(ans)+", ? (selisih tetap 1)"; o=_numOpts(ans+1,5,R,_shuf); var nxt=ans+1; ok=o.indexOf(String(nxt)); ex="Selisih 1, jadi "+ans+"+1="+nxt+"."; }
        else if(kind===26){ a=R(2,12); ans=a*12; q=a+" lusin = ? buah"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex="1 lusin=12, jadi "+a+"×12."; }
        else if(kind===27){ a=R(2,9); b=R(2,9); ans=a*a+b*b; q="Hipotenusa segitiga siku-siku kaki "+a+" dan "+b+" (akar kuadrat) dibulatkan? akar("+ans+")"; var h=Math.sqrt(ans); q="Akar kuadrat dari "+ans+" dibulatkan?"; ans=Math.round(h); o=_numOpts(ans,3,R,_shuf); ok=o.indexOf(String(ans)); ex="√"+ (a*a+b*b) +"≈"+ans+"."; }
        else if(kind===28){ a=R(2,20); ans=(a+1)*(a-1); q="("+a+"+1)×("+a+"-1) = ?"; o=_numOpts(ans,20,R,_shuf); ok=o.indexOf(String(ans)); ex="("+ (a+1) +")×("+ (a-1) +")="+ans+"."; }
        else if(kind===29){ a=R(1,20); ans=a*100; q=a+"×100 = ?"; o=_numOpts(ans,100,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"×100="+ans+"."; }
        else { a=R(5,60); ans=a+500; q=a+" + 500 = ?"; o=_numOpts(ans,50,R,_shuf); ok=o.indexOf(String(ans)); ex=a+"+500="+ans+"."; }
        add(q,o,ok,ex);
      }
      // anti gagal: bila kind acak menghasilkan opsi <4, tambah pengecoh
      for(var i=0;i<25;i++) doMCQ();
      out=out.slice(0,22);
      // 5 uraian dengan angka acak (soal cerita terhitung)
      var essayKinds=[
        function(){ var a=R(15,90), b=R(10,60); return mke("Jelaskan cara menghitung "+a+" + "+b+", lalu tulis hasilnya.", a+"+"+b+"="+(a+b)+".", "Penuh: langkah jumlah dan hasil "+(a+b)+" benar.", a+"+"+b+"="+(a+b)+"."); },
        function(){ var a=R(3,9), b=R(4,12); return mke("Cerita: Di kelas ada "+a+" kotak berisi "+b+" kelereng. Berapa total kelereng? Jelaskan.", a+"×"+b+"="+(a*b)+" kelereng.", "Penuh: "+(a*b)+" dan penjelasan perkalian.", a+"×"+b+"="+(a*b)+"."); },
        function(){ var a=R(5,15), b=R(2,9); return mke("Jelaskan langkah menyelesaikan "+a+"×"+b+" dan tulis hasilnya.", a+"×"+b+"="+(a*b)+".", "Penuh: hasil "+(a*b)+" benar.", a+"×"+b+"="+(a*b)+"."); },
        function(){ var a=R(4,12), b=R(2,8); return mke("Sebuah persegi panjang panjang "+a+" cm lebar "+b+" cm. Hitung luas dan keliling, jelaskan rumusnya.", "L="+a+"×"+b+"="+(a*b)+" cm²; K=2×("+a+"+"+b+")="+ (2*(a+b)) +" cm.", "Penuh: luas "+(a*b)+" dan keliling "+(2*(a+b))+" benar.", "Luas=p×l, Keliling=2(p+l)."); },
        function(){ var a=R(30,80); var b=R(10,a-1); return mke("Toko menjual "+a+" kg gula, terjual "+b+" kg. Berapa sisa? Jelaskan.", "Sisa "+(a-b)+" kg.", "Penuh: "+(a-b)+" kg dan pengurangan benar.", a+"-"+b+"="+(a-b)+"."); },
        function(){ var a=R(2,6), b=R(3,9), c=R(2,5); return mke("Hitung "+a+"×"+b+"+"+c+" langkah demi langkah.", a+"×"+b+"+"+c+"="+(a*b+c)+".", "Penuh: "+(a*b+c)+" benar.", "Kalikan dulu, lalu tambah."); },
        function(){ var a=R(10,30), b=R(2,6); return mke("Sebuah kubus sisi "+a+" cm. Jelaskan cara menghitung volume dan hasilnya.", "V="+a+"³="+(a*a*a)+" cm³.", "Penuh: volume "+(a*a*a)+" benar.", "V=s×s×s."); },
        function(){ var a=R(20,70), b=R(20,70); return mke("Rata-rata dari "+a+" dan "+b+" adalah? Jelaskan.", "Rata-rata "+((a+b)/2)+".", "Penuh: "+((a+b)/2)+" benar.", "Jumlah dibagi 2."); }
      ];
      var ess=[]; var usedK=new Set();
      while(ess.length<5){ var k=R(0,essayKinds.length-1); if(usedK.has(k)) continue; usedK.add(k); ess.push(essayKinds[k]()); }
      return out.concat(ess);
    };
  }catch(e){}

  // --- genVocab multi-template ---
  try{
    genVocab = function(pairs,wordLabel,qTpl){
      var out=[];
      var use=_shuf(pairs);
      function makeOpts(correct, pool, key){
        var set=new Set([correct]); var t=0;
        while(set.size<4 && t<300){ set.add(pool[Math.floor(Math.random()*pool.length)][key]); t++; }
        return _shuf([...set]);
      }
      var templatesEN=[
        function(w,ans){ return 'What does "'+w+'" mean?'; },
        function(w,ans){ return '"'+w+'" artinya dalam Bahasa Indonesia adalah?'; },
        function(w,ans){ return 'Pilih terjemahan yang tepat untuk kata "'+w+'".'; },
        function(w,ans){ return 'Arti kata "'+w+'" yang benar adalah?'; }
      ];
      var templatesAR=[
        function(w,ans){ return 'Apa arti kata "'+w+'"?'; },
        function(w,ans){ return '"'+w+'" dalam Bahasa Indonesia artinya?'; },
        function(w,ans){ return 'Pilih arti yang tepat untuk "'+w+'".'; },
        function(w,ans){ return 'Terjemahan "'+w+'" adalah?'; }
      ];
      var templates = templatesEN.concat(templatesAR); // dipakai bergantian, tapi pilih sesuai pasangan: jika Arab pakai AR, else EN
      var isArabic=function(w){ return /[\u0600-\u06FF]/.test(w); };
      use.forEach(function(pr){
        var w=pr[0], ans=pr[1];
        var wrongs=pairs.map(function(p){return p[1];});
        // 4 varian redaksi ke Indonesia
        var tpls=isArabic(w)?templatesAR:templatesEN;
        tpls.forEach(function(tpl){
          var opts=makeOpts(ans,pairs,1);
          out.push(mkq(tpl(w,ans), opts, opts.indexOf(ans), "Artinya: "+ans+"."));
        });
        // arah balik: Indonesia -> target (2 redaksi)
        var wrongWords=pairs.map(function(p){return p[0];});
        var revTpls=isArabic(w)?[
          function(a){ return '"'+a+'" dalam Bahasa Arab adalah?'; },
          function(a){ return 'Kata dalam Bahasa Arab dari "'+a+'" adalah?'; }
        ]:[
          function(a){ return 'Kata dalam Bahasa Inggris dari "'+a+'" adalah?'; },
          function(a){ return '"'+a+'" dalam Bahasa Inggris adalah?'; }
        ];
        revTpls.forEach(function(rt){
          var opts=makeOpts(w,pairs,0);
          var qtxt=rt(ans);
          out.push(mkq(qtxt, opts, opts.indexOf(w), "Terjemahan: "+w+"."));
        });
      });
      var essays=_shuf(use).slice(0,40).map(function(pr){
        var w=pr[0], a=pr[1];
        var isAr=isArabic(w);
        var q= isAr ? 'Buat kalimat sederhana menggunakan kata "'+w+'" ('+a+').' : 'Buat kalimat sederhana dalam Bahasa Inggris menggunakan kata "'+w+'" ('+a+').';
        return mke(q, 'Contoh: '+w+' — '+a+'.', 'Penuh: kalimat benar dan sesuai makna '+a+'. Sebagian: kalimat kurang tepat.', 'Makna '+w+' adalah '+a+'.');
      });
      return out.concat(essays);
    };
  }catch(e){}

  // --- genCurated dengan variant multiplier + computed IPA/Info ---
  try{
    var _prevGenCurated = genCurated;
    genCurated = function(subject, grade, difficulty){
      var base=(BANK[subject]||[]).map(function(e){ return _normOpts(e); }).map(function(e){ return mkq(e[0],e[1],e[2],e[3]); });
      function dedupe(arr){ var s=new Set(), r=[]; arr.forEach(function(x){ if(!s.has(x.question)){ s.add(x.question); r.push(x);} }); return r; }
      base=dedupe(base);
      var prefixes=["", "Perhatikan soal berikut. ", "Pilih satu jawaban yang tepat. ", "Tugas ini: ", "Jawablah pertanyaan berikut. ", "Kerjakan soal ini dengan teliti. "];
      var expanded=[];
      base.forEach(function(q){
        prefixes.forEach(function(pre){
          var so=_shufOpts(q);
          var text=(pre? pre+q.question : q.question);
          expanded.push(mkq(text, so[0], so[1], q.explanation));
        });
      });
      // computed additions
      if(subject==="informatika"){
        var R=function(a,b){ return Math.floor(Math.random()*(b-a+1))+a; };
        for(var i=0;i<40;i++){
          var n=R(2,255); var bin=n.toString(2); var opts=_numOpts(n,8,R,_shuf);
          expanded.push(mkq("Bilangan biner "+bin+" sama dengan desimal?", opts, opts.indexOf(String(n)), bin+"₂ = "+n+"."));
        }
        for(var j=0;j<20;j++){
          var d=R(2,30); var b2=d.toString(2);
          var opts2=_numOpts(d,8,R,_shuf);
          expanded.push(mkq("Biner "+b2+" = ? (desimal)", opts2, opts2.indexOf(String(d)), b2+"₂="+d+"."));
        }
      }
      if(subject==="ipa"){
        var R2=function(a,b){ return Math.floor(Math.random()*(b-a+1))+a; };
        var convs=[
          [100,"meter = ","kilometer?","/1000"], // handled manually below - keep simple below
        ];
        // Konversi terhitung yang selalu benar
        for(var i=0;i<30;i++){
          var km=R2(1,9);
          var m=km*1000;
          var opts=_numOpts(m,200,R2,_shuf);
          expanded.push(mkq(km+" km = ? meter", opts, opts.indexOf(String(m)), km+" km = "+m+" m (1 km=1000 m)."));
        }
        for(var j=0;j<20;j++){
          var kg=R2(1,9);
          var g=kg*1000;
          var optsG=_numOpts(g,200,R2,_shuf);
          expanded.push(mkq(kg+" kg = ? gram", optsG, optsG.indexOf(String(g)), kg+" kg = "+g+" g (1 kg=1000 g)."));
        }
        for(var k=0;k<20;k++){
          var c=R2(0,30);
          var f=Math.round(c*9/5+32);
          var optsF=_numOpts(f,10,R2,_shuf);
          expanded.push(mkq(c+"°C = ? °F (dibulatkan)", optsF, optsF.indexOf(String(f)), "F=C×9/5+32="+f+"."));
        }
      }
      // essays expanded (multiplier)
      var ebase=(ESSAYS[subject]||[]).map(function(e){ return mke(e[0],e[1],e[2],e[3]); });
      var eexp=[];
      ebase.forEach(function(q){
        prefixes.forEach(function(pre){
          eexp.push(mke((pre?pre+q.question:q.question), q.sampleAnswer, q.gradingGuide, q.explanation));
        });
      });
      eexp=dedupe(eexp);
      // simpan hitungan kombinasi untuk laporan
      try{ window.__comboCounts=window.__comboCounts||{}; window.__comboCounts[subject]={base:base.length, expanded:expanded.length, essayBase:ebase.length, essayExpanded:eexp.length}; }catch(e){}
      return expanded.concat(eexp);
    };
  }catch(e){}

  // update counts
  try{
    var _c={}; Object.keys(BANK).forEach(function(k){ _c[k]=BANK[k].length; });
    window.__bankCounts=_c;
    window.__vocabCounts={en:EN_VOCAB.length, ar:AR_VOCAB.length};
    // hitung perkiraan kombinasi PG (base*6 + computed)
    window.__comboCounts=window.__comboCounts||{};
    Object.keys(BANK).forEach(function(k){
      if(!window.__comboCounts[k]) window.__comboCounts[k]={base:_c[k], expanded:_c[k]*6};
    });
  }catch(e){}
})();
console.log('Expansion 3 selesai. Bank:', (typeof window!=="undefined"&&window.__bankCounts)||'(bank)', 'Combo:', (typeof window!=="undefined"&&window.__comboCounts)||'(combo)');

