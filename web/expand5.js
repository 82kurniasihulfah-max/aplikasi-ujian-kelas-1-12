// =============================================================
// EXPANSION 5 (v6) — Bank soal BESAR tambahan + Soal Bervideo
// Semua kunci dibuat benar (dihitung pasangan terverifikasi).
// Ditambah: MTK generatif (hitung benar), kosakata EN/AR,
// antonim B.Indo, ibu kota provinsi/negara, unsur kimia,
// tokoh/sejarah, pasal UUD, hardware, alat musik, dll.
// buildExam dibungkus lagi: tiap ujian menyisipkan 2 soal video
// (GIF offline di folder videos/) untuk PJOK/IPA/Seni/Informatika/MTK.
// =============================================================
;(function(){
  function sh(a){ var x=a.slice(); for(var i=x.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=x[i]; x[i]=x[j]; x[j]=t; } return x; }
  function R(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }
  function push(subj,q,opts,ok,ex){ if(BANK[subj]) BANK[subj].push([q,opts,ok,ex]); }
  function pairs(subj, list, qfn, exfn){
    var wrongs = list.map(function(p){ return p[1]; });
    list.forEach(function(p){
      var a=p[0], b=p[1];
      var s=new Set([b]); var t=0;
      while(s.size<4 && t<120){ s.add(wrongs[R(0,wrongs.length-1)]); t++; }
      var arr=sh(Array.from(s));
      while(arr.length<4){ arr.push("Tidak ada"); }
      arr=arr.slice(0,4);
      push(subj, qfn(a,b), arr, arr.indexOf(b), exfn(a,b));
    });
  }

  // ---------- MATEMATIKA generatif (dihitung benar) ----------
  if(!BANK["matematika"]) BANK["matematika"]=[];
  (function(){
    for(var i=0;i<70;i++){ var a=R(7,89), b=R(7,89), ans=a+b; var s=new Set([ans]); while(s.size<4) s.add(ans+R(-15,15)); var o=sh(Array.from(s)).map(String); push("matematika", a+" + "+b+" = ?", o, o.indexOf(String(ans)), a+"+"+b+"="+ans+"."); }
    for(var i2=0;i2<60;i2++){ var a2=R(30,99), b2=R(5,a2-1), ans2=a2-b2; var s2=new Set([ans2]); while(s2.size<4) s2.add(ans2+R(-10,10)); var o2=sh(Array.from(s2)).map(String); push("matematika", a2+" - "+b2+" = ?", o2, o2.indexOf(String(ans2)), a2+"-"+b2+"="+ans2+"."); }
    for(var i3=0;i3<70;i3++){ var a3=R(3,12), b3=R(3,12), ans3=a3*b3; var s3=new Set([ans3]); while(s3.size<4) s3.add(ans3+R(-12,12)); var o3=sh(Array.from(s3)).map(String); push("matematika", a3+" × "+b3+" = ?", o3, o3.indexOf(String(ans3)), a3+"×"+b3+"="+ans3+"."); }
    for(var i4=0;i4<50;i4++){ var b4=R(3,9), ans4=R(3,12), a4=b4*ans4; var s4=new Set([ans4]); while(s4.size<4) s4.add(ans4+R(-4,4)); var o4=sh(Array.from(s4)).map(String); push("matematika", a4+" : "+b4+" = ?", o4, o4.indexOf(String(ans4)), a4+":"+b4+"="+ans4+"."); }
  })();

  // ---------- BAHASA INGGRIS kosakata ----------
  var EN_NEW = [
    ["cat","kucing"],["dog","anjing"],["house","rumah"],["school","sekolah"],["teacher","guru"],
    ["student","murid"],["book","buku"],["pen","pena"],["water","air"],["food","makanan"],
    ["father","ayah"],["mother","ibu"],["brother","saudara laki-laki"],["sister","saudara perempuan"],["friend","teman"],
    ["red","merah"],["blue","biru"],["big","besar"],["small","kecil"],["happy","senang"],
    ["sad","sedih"],["fast","cepat"],["slow","lambat"],["hot","panas"],["cold","dingin"],
    ["sun","matahari"],["moon","bulan"],["star","bintang"],["tree","pohon"],["flower","bunga"],
    ["bird","burung"],["fish","ikan"],["car","mobil"],["bicycle","sepeda"],["table","meja"],
    ["chair","kursi"],["door","pintu"],["window","jendela"],["morning","pagi"],["night","malam"],
    ["today","hari ini"],["tomorrow","besok"],["yesterday","kemarin"],["come","datang"],["go","pergi"],
    ["eat","makan"],["drink","minum"],["read","membaca"],["write","menulis"],["sing","bernyanyi"],
    ["play","bermain"],["run","berlari"],["jump","melompat"],["swim","berenang"],["dance","menari"]
  ];
  pairs("bahasa-inggris", EN_NEW, function(a){ return 'Kata "'+a+'" artinya?'; }, function(a,b){ return a+" artinya "+b+"."; });
  try{ if(typeof EN_VOCAB!=="undefined"){ EN_NEW.forEach(function(p){ EN_VOCAB.push(p); }); } }catch(e){}

  // ---------- BAHASA ARAB kosakata ----------
  var AR_NEW = [
    ["قمر","bulan"],["شمس","matahari"],["كتاب","buku"],["قلم","pena"],["باب","pintu"],
    ["بيت","rumah"],["مدرسة","sekolah"],["مسجد","masjid"],["نهر","sungai"],["بحر","laut"],
    ["جبل","gunung"],["شجرة","pohon"],["زهرة","bunga"],["ماء","air"],["نار","api"],
    ["أرض","bumi"],["سماء","langit"],["نجم","bintang"],["تمر","kurma"],["زيتون","zaitun"],
    ["لبن","susu"],["خبز","roti"],["أرز","beras"],["موز","pisang"],["عسل","madu"],
    ["قمح","gandum"],["زيت","minyak"],["ملح","garam"],["سكر","gula"],["تفاح","apel"],
    ["برتقال","jeruk"],["بطيخ","semangka"],["ليمون","lemon"],["عنب","anggur"],["خيار","timun"],
    ["بصل","bawang"],["ثوم","bawang putih"],["طماطم","tomat"],["خضار","sayur"],["فاكهة","buah"],
    ["سيارة","mobil"],["دراجة","sepeda"],["طائرة","pesawat terbang"],["سفينة","kapal"],["قطار","kereta api"],
    ["هاتف","telepon"],["ساعة","jam"],["مفتاح","kunci"],["كرسي","kursi"],["طاولة","meja"]
  ];
  pairs("bahasa-arab", AR_NEW, function(a){ return 'Arti kata Arab "'+a+'" adalah?'; }, function(a,b){ return a+" artinya "+b+"."; });
  try{ if(typeof AR_VOCAB!=="undefined"){ AR_NEW.forEach(function(p){ AR_VOCAB.push(p); }); } }catch(e){}

  // ---------- BAHASA INDONESIA antonim (lawan kata) ----------
  pairs("bahasa-indonesia", [
    ["besar","kecil"],["tinggi","rendah"],["kuat","lemah"],["baru","lama"],["naik","turun"],
    ["awal","akhir"],["kaya","miskin"],["banyak","sedikit"],["luas","sempit"],["cepat","lambat"],
    ["panas","dingin"],["basah","kering"],["penuh","kosong"],["maju","mundur"],["hidup","mati"],
    ["terang","gelap"],["panjang","pendek"],["lebar","sempit"],["dalam","dangkal"],["jauh","dekat"],
    ["sedih","gembira"],["lapar","kenyang"],["terbuka","tertutup"],["benar","salah"],["mudah","sulit"],
    ["rapi","berantakan"],["aman","bahaya"],["keras","lunak"],["tajam","tumpul"],["manis","pahit"],
    ["asli","palsu"],["baik","jahat"],["murah","mahal"],["tebal","tipis"],["deras","tenang"]
  ], function(a){ return 'Antonim (lawan kata) dari "'+a+'" adalah?'; }, function(a,b){ return "Antonim dari "+a+" adalah "+b+"."; });
  pairs("bahasa-indonesia", [
    ["cepat","kilat"],["gembira","senang"],["besar","raksasa"],["sedih","duka"],["marah","murka"]
  ], function(a){ return 'Persamaan kata (sinonim) dari "'+a+'" adalah?'; }, function(a,b){ return a+" semakna dengan "+b+"."; });

  // ---------- IPA unsur kimia & fakta ----------
  pairs("ipa", [
    ["H","Hidrogen"],["He","Helium"],["O","Oksigen"],["C","Karbon"],["N","Nitrogen"],
    ["Na","Natrium"],["Fe","Besi"],["Cu","Tembaga"],["Zn","Seng"],["Al","Aluminium"],
    ["K","Kalium"],["Ca","Kalsium"],["Cl","Klor"],["S","Belerang"],["Ag","Perak"],
    ["Au","Emas"],["Pb","Timbal"],["Sn","Timah"],["Hg","Raksa"],["I","Iodium"],
    ["Br","Bromin"],["P","Fosfor"],["Merkurius","Planet terdekat dari Matahari"],["Venus","Planet terpanas"],
    ["Mars","Planet merah"],["Bumi","Planet tempat kita tinggal"],["Jupiter","Planet terbesar"],["Saturnus","Planet bercincin"]
  ], function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+": "+b+"."; });

  // ---------- IPS ibu kota ----------
  pairs("ips", [
    ["Aceh","Banda Aceh"],["Sumatera Utara","Medan"],["Sumatera Barat","Padang"],["Riau","Pekanbaru"],["Jambi","Jambi"],
    ["Sumatera Selatan","Palembang"],["Bengkulu","Bengkulu"],["Lampung","Bandar Lampung"],["Kepulauan Riau","Tanjung Pinang"],["Bangka Belitung","Pangkal Pinang"],
    ["Banten","Serang"],["DKI Jakarta","Jakarta"],["Jawa Barat","Bandung"],["Jawa Tengah","Semarang"],["Jawa Timur","Surabaya"],
    ["DI Yogyakarta","Yogyakarta"],["Bali","Denpasar"],["Nusa Tenggara Barat","Mataram"],["Nusa Tenggara Timur","Kupang"],["Kalimantan Barat","Pontianak"],
    ["Kalimantan Tengah","Palangka Raya"],["Kalimantan Selatan","Banjarbaru"],["Kalimantan Timur","Samarinda"],["Kalimantan Utara","Tanjung Selor"],["Sulawesi Utara","Manado"],
    ["Sulawesi Tengah","Palu"],["Sulawesi Selatan","Makassar"],["Sulawesi Tenggara","Kendari"],["Sulawesi Barat","Mamuju"],["Maluku","Ambon"],
    ["Maluku Utara","Sofifi"],["Papua","Jayapura"],["Papua Barat","Manokwari"],["Malaysia","Kuala Lumpur"],["Thailand","Bangkok"],
    ["Vietnam","Hanoi"],["Filipina","Manila"],["Jepang","Tokyo"],["Korea Selatan","Seoul"],["Tiongkok","Beijing"],
    ["India","New Delhi"],["Arab Saudi","Riyadh"],["Mesir","Kairo"],["Inggris","London"],["Prancis","Paris"],
    ["Jerman","Berlin"],["Belanda","Amsterdam"],["Italia","Roma"],["Spanyol","Madrid"]
  ], function(a){ return 'Ibukota '+a+' adalah?'; }, function(a,b){ return "Ibukota "+a+" adalah "+b+"."; });

  // ---------- PAI ----------
  pairs("pai", [
    ["Malaikat Jibril","Menyampaikan wahyu"],["Malaikat Mikail","Mengatur rezeki dan alam"],["Malaikat Raqib","Mencatat amal baik"],["Malaikat Atid","Mencatat amal buruk"],
    ["Malaikat Malik","Menjaga pintu neraka"],["Malaikat Ridwan","Menjaga pintu surga"],["Nabi Adam","Nabi pertama"],["Nabi Muhammad","Nabi terakhir"],
    ["Nabi Musa","Penerima Taurat"],["Nabi Isa","Penerima Injil"],["Nabi Daud","Penerima Zabur"],["Nabi Muhammad (kitab)","Al-Quran"],
    ["Rukun Islam 1","Syahadat"],["Rukun Islam 2","Salat"],["Rukun Islam 3","Zakat"],["Rukun Islam 4","Puasa Ramadan"],["Rukun Islam 5","Naik haji"],
    ["Rukun Iman 1","Iman kepada Allah"],["Rukun Iman 2","Iman kepada malaikat"],["Rukun Iman 3","Iman kepada kitab"],["Rukun Iman 4","Iman kepada rasul"],["Rukun Iman 5","Iman kepada hari akhir"],["Rukun Iman 6","Iman kepada qada dan qadar"]
  ], function(a){ return 'Pasangan yang benar: "'+a+'" adalah?'; }, function(a,b){ return a+" adalah "+b+"."; });

  // ---------- SEJARAH ----------
  pairs("sejarah", [
    ["17 Agustus 1945","Proklamasi kemerdekaan Indonesia"],["18 Agustus 1945","Pengesahan UUD 1945 oleh PPKI"],["1 Juni 1945","Lahirnya Pancasila"],
    ["10 November 1945","Hari Pahlawan Surabaya"],["20 Mei 1908","Hari Kebangkitan Nasional"],["28 Oktober 1928","Sumpah Pemuda"],
    ["Soekarno","Proklamator & Presiden pertama"],["Moh. Hatta","Proklamator & Wakil Presiden pertama"],["Ki Hajar Dewantara","Bapak Pendidikan Nasional"],
    ["R.A. Kartini","Tokoh emansipasi perempuan"],["Pattimura","Pahlawan dari Maluku"],["Diponegoro","Pahlawan Perang Diponegoro"],
    ["Sriwijaya","Kerajaan maritim di Sumatra"],["Majapahit","Kerajaan Hindu-Jawa dengan Hayam Wuruk"],["Demak","Kerajaan Islam pertama di Jawa"]
  ], function(a){ return '"'+a+'" adalah? (tanggal/fakta sejarah Indonesia)'; }, function(a,b){ return a+": "+b+"."; });

  // ---------- PPKn ----------
  pairs("ppkn", [
    ["Pasal 35","Bendera Negara"],["Pasal 36","Bahasa Negara"],["Pasal 37","Perubahan UUD"],["Pasal 36A","Lambang Negara"],
    ["Pasal 33","Perekonomian"],["Pasal 28","Hak asasi manusia"],["Pasal 30","Pertahanan negara"],["Pasal 31","Pendidikan"],
    ["Garuda Pancasila","Lambang Negara"],["Indonesia Raya","Lagu Kebangsaan"],["Bahasa Indonesia","Bahasa Negara"],
    ["Sila 1","Ketuhanan Yang Maha Esa"],["Sila 2","Kemanusiaan yang adil dan beradab"],["Sila 3","Persatuan Indonesia"],
    ["Sila 4","Kerakyatan yang dipimpin hikmat kebijaksanaan"],["Sila 5","Keadilan sosial bagi seluruh rakyat Indonesia"]
  ], function(a){ return '"'+a+'" berkaitan dengan?'; }, function(a,b){ return a+" adalah "+b+"."; });

  // ---------- INFORMATIKA ----------
  pairs("informatika", [
    ["CPU","Otak komputer"],["RAM","Memori sementara"],["Harddisk","Penyimpanan permanen"],["Mouse","Alat menunjuk dan mengklik"],
    ["Keyboard","Alat mengetik"],["Monitor","Alat menampilkan gambar"],["Printer","Alat mencetak"],["Speaker","Alat mengeluarkan suara"],
    [".jpg","File gambar"],[".mp3","File audio"],[".mp4","File video"],[".pdf","File dokumen"],[".exe","Program Windows"],
    ["Internet","Jaringan global"],["Browser","Aplikasi untuk membuka internet"],["Antivirus","Program pencegah virus"],["File","Data komputer"]
  ], function(a){ return '"'+a+'" itu?'; }, function(a,b){ return a+": "+b+"."; });

  // ---------- SENI BUDAYA ----------
  pairs("seni-budaya", [
    ["Angklung","Alat musik bambu Jawa Barat"],["Gamelan","Alat musik Jawa-Bali"],["Kendang","Alat musik dipukul"],["Suling","Alat musik tiup"],
    ["Kecak","Tari Bali dengan koor cak"],["Saman","Tari kompak Aceh"],["Piring","Tari Minangkabau"],["Jaipong","Tari Sunda"],
    ["Kawung","Motif batik"],["Mega Mendung","Motif batik Cirebon"],["Parang","Motif batik"],["Rumah Gadang","Rumah adat Minangkabau"],
    ["Wayang","Seni pertunjukan boneka"],["Gong","Alat musik pukul besar"],["Seruling","Alat musik tiup tradisional"]
  ], function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+": "+b+"."; });

  // ---------- PJOK ----------
  pairs("pjok", [
    ["Sepak bola","11 pemain satu tim di lapangan"],["Bola basket","5 pemain satu tim"],["Bola voli","6 pemain satu tim"],["Bulu tangkis","Memakai kok dan raket"],
    ["Renang","Olahraga di air"],["Lari 100 m","Lari jarak pendek"],["Senam","Gerakan mengiringi irama"],["Pencak silat","Seni bela diri Indonesia"],
    ["Libero","Pemain bertahan voli dengan jersey berbeda"],["Kiper","Penjaga gawang sepak bola"]
  ], function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+": "+b+"."; });

  // ---------- Soal bervideo (GIF offline) ----------
  var VIDEO_POOL = [
    { s:"pjok", q:'Perhatikan gambar bergerak di atas: gerakan badan naik-tur/menempel lantai dengan tangan sebagai tumpuan ini disebut?',
      o:["Push-up","Duduk santai","Berlari","Tidur"], ok:0, ex:"Gerakan itu adalah push-up — tubuh diluruskan naik-turun dengan tumpuan tangan." },
    { s:"ipa", q:'Video pendek ini menunjukkan perputaran benda yang berpindah tempat saat dipanaskan (es → air → uap). Perubahan wujud es menjadi air disebut?',
      o:["Mencair / melebur","Mengembun","Menyublim","Membeku"], ok:0, ex:"Es berubah menjadi air = mencair/melebur." },
    { s:"seni-budaya", q:'Video ini memperlihatkan penari bergerak serentak dengan tangan bertepuk dan badan berputar — karya seni gerak ini disebut?',
      o:["Tari","Lukisan","Patung","Pementasan wayang"], ok:0, ex:"Gerakan berirama dengan tubuh adalah tari." },
    { s:"informatika", q:'Video ini menunjukkan kursor bergerak dan mengklik tombol pada layar — alat input untuk menggerakkan kursor itu adalah?',
      o:["Mouse","Printer","Speaker","Monitor"], ok:0, ex:"Mouse dipakai untuk menggerakkan kursor dan mengklik." }
  ];

  // Bungkus buildExam: sisipkan 2 soal video tiap ujian
  try{
    var oldBuild = window.buildExam;
    if(oldBuild){
      window.buildExam = function(grade, subject, difficulty){
        var ex = oldBuild(grade, subject, difficulty);
        // v6: tambahkan soal MTK statis dari BANK["matematika"] agar bank besar terpakai
        try{
          if(subject==="matematika" && ex && ex.mcq && BANK["matematika"] && BANK["matematika"].length>=8){
            var mpool = sh(BANK["matematika"].map(function(e){ return mkq(e[0], e[1], e[2], e[3]); }));
            var existM = new Set(ex.mcq.map(function(q){ return q.question; }));
            var toAdd=[];
            for(var mi=0; mi<mpool.length && toAdd.length<6; mi++){ if(!existM.has(mpool[mi].question)){ toAdd.push(mpool[mi]); existM.add(mpool[mi].question); } }
            if(toAdd.length>0){
              var keepIdx = sh(ex.mcq.map(function(_,i){ return i; })).slice(0, toAdd.length);
              keepIdx.forEach(function(pos,k){ ex.mcq[pos]=toAdd[k]; });
            }
          }
        }catch(e){}
        if(ex && ex.mcq && ex.mcq.length>=4){
          var pool = VIDEO_POOL.filter(function(v){ return v.s===subject; });
          var generic = VIDEO_POOL.filter(function(v){ return v.s!==subject; });
          var chosen = sh(pool.concat(generic)).slice(0,2);
          var idxs = sh(ex.mcq.map(function(_,i){ return i; })).slice(0, chosen.length);
          chosen.forEach(function(v, k){
            var q = mkq(v.q, sh(v.o.slice()), 0, v.ex);
            q.correctIndex = q.options.indexOf(v.o[v.ok]);
            q.video = "videos/" + (v.s==="pjok"?"pushup.gif":v.s==="ipa"?"water.gif":v.s==="seni-budaya"?"dance.gif":"mouse.gif");
            q.figure = "";
            ex.mcq[idxs[k]] = q;
          });
        }
        return ex;
      };
    }
  }catch(e){}

  try{
    var _c={}; Object.keys(BANK).forEach(function(k){ _c[k]=BANK[k].length; });
    window.__bankCounts=_c;
  }catch(e){}
  console.log('Expansion 5 (v6) selesai. Bank:', (typeof window!=="undefined"&&window.__bankCounts)||'(bank)');
})();
