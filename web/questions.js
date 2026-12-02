// Bank soal offline (jawaban terverifikasi). Matematika dibuat algoritmanya (dihitung benar),
// Bahasa Inggris / Arab dari daftar kosakata, sisanya dari soal kurikuler Indonesia.
// Format MCQ: [soal, [A,B,C,D], correctIndex, penjelasan]
const BANK = {
"bahasa-indonesia": [
["Kata baku dari 'ijin' adalah?",["Ijin","Izin","Izen","Ejin"],1,"Baku: izin."],
["Antonim dari 'gemar' adalah?",["suka","senang","benci","hobi"],2,"Gemar=suka, antonimnya benci."],
["Kalimat yang menggunakan huruf kapital benar adalah?",["jakarta adalah ibu kota","Jakarta adalah ibu kota.","jakarta adalah ibu kota.","JAKARTA ADALAH IBU KOTA"],1,"Awal kalimat dan nama tempat ditulis kapital."],
["Tanda baca yang benar untuk akhiran kalimat tanya adalah?",["Titik (.)","Tanda tanya (?)","Tanda seru (!)","Koma (,)"] ,1,"Kalimat tanya diakhiri ?."],
["Kata 'membaca' terdiri dari awalan?",["me-","ber-","-kan","di-"],0,"Membaca = me- + baca."],
["Kata turunan dari 'makan' yang berarti 'orang yang makan' adalah?",["pemakan","makanan","memakan","dimakan"],0,"Pemakan = orang yang makan."],
["Judul karangan yang benar ditulis?",["my house","My House","My house","my House"],1,"Tiap kata judul diawali kapital."],
["Persamaan kata dari 'cepat' adalah?",["kilat","lambat","tiba-tiba","pelan"],0,"Cepat sama artinya kilat."],
["Kalimat ajakan ditandai dengan?",["Tanda titik","Tanda seru","Tanda tanya","Tanda hubung"],1,"Kalimat ajakan/perintah sering pakai !."],
["Kata 'di mana' ditulis terpisah karena?",["'di' adalah kata depan","Satu kata","Jarang dipakai","Kata ganti"],0,"Kata depan di ditulis terpisah dari tempat."],
["Kata ganti orang kedua tunggal untuk resmi adalah?",["kamu","Anda","kau","engkau"],1,"Anda formal untuk orang kedua."],
["Kata 'buku' jamaknya?",["bukus","buku-buku","berbuku","bukuan"],1,"Pengulangan untuk jamak."],
["Kalimat 'lautan itu biru sekali' termasuk?",["Kalimat berita","Kalimat tanya","Kalimat seru","Kalimat ajakan"],0,"Menyampaikan informasi."],
["Fungsi tanda koma pada 'Ibu membeli sayur, buah, dan ikan.' adalah?",["Rincian","Tanya","Seru","Berhenti lama"],0,"Memisahkan rincian."],
["Kata 'foto' baku untuk 'poto' adalah?",["Poto","Foto","Koto","Phuto"],1,"Baku: foto."],
["Akhiran -nya pada 'mainnya' menunjukkan?",["Barang","Kebiasaan","Tempat","Waktu"],1,"Mainnya = kebiasaannya bermain."],
["Kalimat 'Ayah pergi ke pasar.' subjeknya?",["pergi","Ayah","pasar","ke pasar"],1,"Subjek = siapa yang melakukan."],
["Kata kerja dalam 'Anak itu sedang membaca.' adalah?",["Anak","itu","sedang","membaca"],3,"Membaca adalah perbuatannya."],
["Penulisan kata 'ke' sebagai kata depan yang benar adalah?",["ke sawah","kesawah","ke-sawah","keSawah"],0,"Kata depan ke ditulis terpisah."],
["Kata 'tidak' lawan katanya?",["bukan","jangan","ya","memang"],2,"Tidak lawan / antonimnya adalah ya (tidak-ya)."],
],
"pjok": [
["Game permainan rounders berasal dari negara?",["Amerika","Inggris","Jepang","Prancis"],1,"Rounders Inggris."],
["Jumlah pemain bola basket satu tim di lapangan?",["4 orang","5 orang","6 orang","7 orang"],1,"5 pemain."],
["Tujuan pemanasan sebelum berolahraga adalah?",["Membuat lelah","Mencegah cedera","Jantung berhenti","Tidak penting"],1,"Pemanasan mencegah cedera."],
["Gerakan mendorong bola dalam bola voli saat memulai servis dari belakang adalah?",["Servis","Smash","Blok","Passing atas"],0,"Servis memulai permainan."],
["Penjaga gawang dalam sepak bola tugasnya?",["Mencetak gol","Mencegah bola masuk gawang","Atur irama","Menendang sudut"],1,"Kiper mencegah gol."],
["Kecepatan termasuk komponen kebugaran?",["Ya","Tidak","Kadang","Hanya nyata"],0,"Kecepatan adalah unsur kebugaran."],
["Otot yang bekerja saat berlari adalah?",["Otot kaki","Otot telinga","Otot mata","Otot jari saja"],0,"Kaki utama."],
["Simbol dari permainan bulu tangkis adalah shuttlecock yang berbentuk?",["Bola karet","Bulu tangkis / kok","Bola voli","Bola basket"],1,"Kok bulu tangkis."],
["Olahraga yang melatih keseimbangan dengan satu kaki adalah?",["Bersepeda","Berdiri satu kaki","Berbaring","Duduk"],1,"Keseimbangan statis."],
["Tubuh perlu istirahat setelah berolahraga agar?",["Lemah","Pulih tenaga","Sering sakit","Tidak fit"],1,"Recovery/pemulihan."],
["Tendangan penalti dilakukan dari titik?",["Tengah lapangan","Titik penalti 11 meter","Sudut","Tengah gawang"],1,"11 meter dari gawang."],
["Pencak silat berasal dari?",["Jawa, Indonesia","China","Jepang","Korea"],0,"Pencak silat Indonesia."],
["Gerakan memasukkan bola ke ring basket disebut?",["Shooting","Passing","Dribbling","Rebound"],0,"Shooting = tembakan."],
["Jumlah poin 3 dalam basket terjadi dari?",["Lemparan bebas","Dari luar garis 3 poin","Lay up","Dari dalam garis 3 poin"],1,"Tembakan 3 angka."],
["Sebelum berenang kita pemanasan untuk?",["Takut air","Kesiapan otot","Tidak bisa","Tidak penting"],1,"Kesiapan tubuh."],
["Alat yang dipakai untuk memukul kok adalah?",["Tongkat","Raket","Bola","Batang"],1,"Raket bulu tangkis."],
["Atletik lari jarak jauh biasanya?",["100 m","1500 m+","50 m","Tongkat"],1,"Jarak jauh >1500m."],
["Gerakan meloncat memakai dua kaki adalah?",["Jumping","Skipping","Hopping 1 kaki","Walking"],0,"Jumping dua kaki."],
["Mandi setelah berolahraga bermanfaat untuk?",["Kebersihan","Kotoran saja","Lapar","Takut"],0,"Kebersihan tubuh."],
["Posisi libero dalam bola voli dicirikan dengan?",["Jersey berbeda warna","Nomor 1 selalu","Selalu di barisan depan","Tidak boleh diganti"],0,"Libero memakai jersey beda warna; nomornya tidak tetap."]
],
"ipa": [
["Satuan panjang dalam SI adalah?",["Mil","Meter","Inci","Kaki"],1,"Meter satuan SI."],
["Planet terdekat dari Matahari?",["Venus","Merkurius","Mars","Bumi"],1,"Merkurius terdekat."],
["Air mendidih pada suhu?",["80°C","100°C","90°C","120°C"],1,"Pada tekanan normal 100°C."],
["Bagian tumbuhan untuk fotosintesis?",["Akar","Batang","Daun","Bunga"],2,"Daun fotosintesis."],
["Benda yang dapat menarik paku besi adalah?",["Magnet","Kayu","Plastik","Kertas"],0,"Magnet menarik benda besi termasuk paku."],
["Alat untuk mengukur suhu?",["Barometer","Termometer","Higrometer","Jangka sorong"],1,"Termometer."],
["Magnet mempunyai dua kutub yaitu?",["Atas bawah","Utara Selatan","Biru merah","Depan belakang"],1,"Utara Selatan."],
["Hewan mamalia yang bisa terbang adalah?",["Burung","Kelelawar","Kupu-kupu","Ikan terbang"],1,"Kelelawar menyusui."],
["Tiga wujud benda adalah?",["Bulat, kotak, segitiga","Padat, cair, gas","Besar, kecil, sedang","Panas, dingin, hangat"],1,"Tiga wujud zat."],
["Udara yang kita hirup mengandung oksigen sekitar?",["5%","21%","50%","78%"],1,"Oksigen 21%."],
["Es mencair menjadi?",["Uap","Air","Gas","Batu"],1,"Es -> air."],
["Bumi berputar pada porosnya dalam waktu?",["24 jam","12 jam","1 tahun","1 jam"],0,"Rotasi 24 jam."],
["Daun hijau karena klorofil dan menangkap?",["Oksigen","Cahaya matahari","Angin","Hujan"],1,"Fotosintesis cahaya."],
["Hewan pemakan tumbuhan disebut?",["Karnivora","Herbivora","Omnivora","Insektivora"],1,"Herbivora."],
["Benda listrik yang menghasilkan cahaya?",["Setrika","Lampu","Kipas","Kulkas"],1,"Lampu."],
["Jumlah tulang rusuk manusia dewasa kira-kira per sisi?",["6","12","20","24"],1,"12 pasang."],
["Alat ukur massa?",["Penggaris","Neraca","Jangka","Bureng"],1,"Neraca."],
["Uap air berubah menjadi air disebut?",["Menguap","Mengembun","Mencair","Menyublim"],1,"Kondensasi."],
["Sumber energi utama Bumi?",["Bulan","Matahari","Bintang","Api"],1,"Matahari."],
["Energi kinetik adalah energi?",["Diam","Bergerak","Cahaya","Panas yang tersimpan"],1,"Energi gerak."],
],
"ips": [
["Ibukota Indonesia pada awal kemerdekaan adalah?",["Bandung","Jakarta","Surabaya","Medan"],1,"Jakarta menjadi ibukota pada awal kemerdekaan."],
["Bendera Indonesia merah putih berdasarkan UUD 1945 pasal?",["Pasal 35","Pasal 36","Pasal 33","Pasal 1"],0,"Pasal 35 bendera negara."],
["Suku terbesar di Sumatra utara berbahasa Batak adalah?",["Minangkabau","Batak","Melayu","Nias"],1,"Batak Sumatra Utara."],
["Sumber daya alam yang dapat diperbarui adalah?",["Batu bara","Hutan","Minyak bumi","Gas alam"],1,"Hutan dapat ditanam ulang."],
["Proklamasi kemerdekaan Indonesia pada tanggal?",["17 Agustus 1945","17 Agustus 1944","10 November 1945","17 Agustus 1946"],0,"17 Agustus 1945."],
["Pulau terbesar di Indonesia berdasarkan luas daratan?",["Jawa","Kalimantan","Sumatra","Sulawesi"],1,"Kalimantan terbesar."],
["Mata uang resmi Indonesia?",["Ringgit","Rupiah","Dolar","Yen"],1,"Rupiah."],
["Tokoh proklamator?",["Soekarno & Hatta","Ki Hajar Dewantara & Soekarno","Bung Karno & Bung Tomo","Soeharto & Hatta"],0,"Soekarno-Hatta."],
["Gunung tertinggi di Indonesia?",["Semeru","Jaya Wijaya (Carstensz)","Rinjani","Kerinci"],1,"Puncak Jaya Wijaya."],
["Negara yang wilayahnya di Semenanjung Malaysia dan bertetangga dengan Indonesia adalah?",["Malaysia","Thailand","Vietnam","Filipina"],0,"Malaysia di Semenanjung Malaysia."],
["Lembaga yang beranggotakan DPR dan DPD adalah?",["DPR","DPD","MPR","Presiden"],2,"MPR beranggotakan DPR dan DPD."],
["Lagu kebangsaan Indonesia adalah?",["Indonesia Raya","Garuda Pancasila","Halo-Halo Bandung","Maju Tak Gentar"],0,"Indonesia Raya."],
["Samudra terbesar di dunia adalah?",["Atlantik","Pasifik","Hindia","Arktik"],1,"Pasifik terluas."],
["Fosil homo sapiens ditemukan di?",["Sangiran","Ngandong","Wajak","Trinil"],2,"Wajak kediri."],
["Sungai terpanjang di Indonesia?",["Musi","Kapuas","Bengawan Solo","Barito"],1,"Kapuas terpanjang di Kalimantan."],
["Ibukota provinsi Jawa Barat?",["Cirebon","Bandung","Bekasi","Bogor"],1,"Bandung."],
["Negara terbesar di Asia Tenggara daratan?",["Indonesia","Myanmar","Vietnam","Malaysia"],1,"Myanmar daratan terluas; Indonesia kepulauan terbesar."],
["Simbol peta yang menunjukkan gunung?",["Segitiga","Lingkaran","Garis","Titik"],0,"Segitiga gunung."],
["UUD 1945 disahkan pada?",["18 Agustus 1945","17 Agustus 1945","1 Juni 1945","7 September 1945"],0,"18 Agustus 1945 PPKI."],
["Bunyi sila pertama Pancasila adalah?",["Ketuhanan Yang Maha Esa","Kemanusiaan","Persatuan","Demokrasi"],0,"Sila 1 Ketuhanan."],
],
"pai": [
["Rukun Islam yang ada 5, zakat adalah rukun ke-?",["1","2","3","4"],2,"Zakat rukun ke-3 (Syahadat, Salat, Zakat, Puasa, Haji)."],
["Niat shalat diucapkan?",["Dalam hati","Lisan","Keras","Berbisik"],0,"Niat di hati."],
["Surah Al-Fatihah jumlah ayatnya?",["5","6","7","8"],2,"7 ayat."],
["Kitab suci umat Islam?",["Al Quran","Alkitab","Taurat","Zabur"],0,"Al Quran."],
["Rukun iman ada?",["4","5","6","7"],2,"6 rukun iman."],
["Waktu shalat Subuh adalah?",["Pagi sebelum matahari terbit","Siang","Sore","Malam"],0,"Fajar sebelum terbit."],
["Nabi terakhir?",["Musa","Isa","Muhammad","Dawud"],2,"Muhammad SAW."],
["Berpuasa di bulan?",["Safar","Ramadan","Sawal","Dzulhijjah"],1,"Ramadan."],
["Sedekah yang hukumnya wajib?",["Zakat","Infaq","Wakaf","Hibah"],0,"Zakat wajib."],
["Rukun haji yang dilakukan di Arafah adalah wajib?",["Ihram","Wukuf di Arafah","Thawaf","Sa'i"],1,"Wukuf Arafah."],
["Iman kepada malaikat artinya?",["Malaikat adalah makhluk Allah","Malaikat manusia","Malaikat tidak ada","Malaikat jin"],0,"Percaya malaikat."],
["Kata 'salat' hukumnya?",["Wajib","Sunnah","Haram","Makruh"],0,"Salat wajib."],
["Siapa yang paling mengetahui hari akhir menurut agama Islam?",["Malaikat Jibril","Malaikat Raqib","Allah","Nabi"],2,"Allah yang menghitung amal."],
["Dua kalimat syahadat menyebut?",["Allah & Muhammad","Yesus & Maria","Musa & Firaun","Allah & Nabi lain"],0,"Allah & Muhammad."],
["Zakat fitrah diberikan?",["Setelah Idulfitri","Sebelum/bersamaan Idul Fitri","Awal Ramadan","Hari raya haji"],1,"Sebelum Idulfitri / saat fitri."],
["Buku-buku Allah kecuali Al Quran adalah?",["Taurat, Zabur, Injil","Alkitab","Tidak ada","Hanya Al Quran"],0,"Taurat Zabur Injil."],
["Air yang suci untuk bersuci?",["Air keruh","Air mutlak bersih","Air kotor","Air kopi"],1,"Air mutlak."],
["Doa setelah makan?",["Alhamdulillah","Bismillah","Amin","Barakallahu"] ,0,"Hamdalah setelah makan."],
["Kitab suci Nabi Isa adalah?",["Injil","Al Quran","Taurat","Zabur"],0,"Injil untuk Nabi Isa."],
["Makna 'Alhamdulillah' adalah?",["Segala puji bagi Allah","Maha Suci Allah","Allah Maha Pengasih","Allah Maha Besar hanya untuk takbir"],0,"Alhamdulillah arti pujian bagi Allah."],
["Jumlah shalat wajib dalam sehari?",["5 waktu","3 waktu","4 waktu","6 waktu"],0,"5 waktu: Subuh, Zuhur, Asar, Magrib, Isya."],
["Lailatul Qadar lebih baik dari?",["1000 bulan","100 bulan","10 bulan","1 tahun"],0,"Lebih baik dari 1000 bulan."],

],
"ppkn": [
["Dasar negara Indonesia?",["Pancasila","UUD 1945","Bhinneka Tunggal Ika","Garuda Pancasila"],0,"Pancasila."],
["Lambang negara Indonesia?",["Garuda Pancasila","Harimau","Banteng","Elang"],0,"Garuda Pancasila."],
["Bunyi sila kedua Pancasila?",["Ketuhanan Yang Maha Esa","Kemanusiaan yang adil dan beradab","Persatuan Indonesia","Kerakyatan yang dipimpin hikmat kebijaksanaan"],1,"Sila 2 kemanusiaan."],
["BHINNEKA TUNGGAL IKA artinya?",["Berbeda-beda tetapi tetap satu jua","Bersatu kita teguh","Berbeda tetap sama","Satu nusa satu bangsa"],0,"Bhinneka Tunggal Ika."],
["Presiden pertama Indonesia?",["Soeharto","Soekarno","Joko Widodo","Hatta"],1,"Soekarno."],
["Tanggal proklamasi?",["17-08-1945","17-08-1944","17-08-1946","17-08-1940"],0,"17 Agustus 1945."],
["Warna bendera Indonesia?",["Merah putih","Merah biru","Hijau putih","Merah kuning"],0,"Merah putih."],
["UUD 1945 terdiri dari Pembukaan dan?",["Pasal-pasal","Lagu","Bab","Cerita"],0,"Pembukaan & Pasal."],
["Lagu kebangsaan?",["Indonesia Raya","Garuda Pancasila","Bagimu Negeri","Halo-halo Bandung"],0,"Indonesia Raya."],
["Suku bangsa Indonesia ada?",["Banyak, berbeda-beda","Hanya Jawa","Hanya Sumatra","Tidak ada"],0,"200+ suku."],
["Hak asasi manusia Pasal?",["28","27","26","29"],0,"Pasal 28 HAM."],
["Lembaga legislatif Indonesia?",["DPR","MPR","Mahkamah Agung","Presiden"],0,"DPR."],
["Istilah Pancasila disampaikan pertama kali oleh?",["Soekarno 1 Juni 1945","Hatta","Colonel Sudirman","Ki Hajar"],0,"Soekarno 1 Juni 1945."],
["Idelologi negara?",["Pancasila","Komunisme","Liberalisme","Monarki"],0,"Pancasila."],
["Hari lahir Pancasila?",["1 Juni","17 Agustus","1 Januari","18 Agustus"],0,"1 Juni."],
["Kemanusiaan yang adil dan beradab pada sila ke-?",["1","2","3","4"],1,"Sila ke-2."],
["Gotong royong mencerminkan sila?",["3 Persatuan Indonesia","1","2","4"],0,"Sila 3."],
["Nama burung Garuda diambil dari?",["Kisah Ramayana","Mitologi","Sejarah","Kisah wayang kulit bali"],0,"Garuda mitologi."],
["Wajib bela negara bagi?",["Seluruh warga negara","Tentara saja","Polisi saja","Pegawai negeri saja"],0,"Seluruh warganegara."],
["Keputusan bersama penting dalam musyawarah harus?",["Mufakat","Paksaan","Sendiri","Votum orang tua"],0,"Mufakat."],
],
"informatika": [
["Otak komputer adalah?",["RAM","CPU (Processor)","Harddisk","Monitor"],1,"CPU prosesor."],
["Penyimpanan sementara adalah?",["ROM","RAM","DVD","Flashdisk"],1,"RAM sementara."],
["Biner 1010 dalam desimal adalah?",["2","10","5","8"],1,"1010 = 10."],
["Tombol untuk menghapus ke kiri adalah?",["Delete","Backspace","Enter","Esc"],1,"Backspace hapus kiri."],
["Software yang tidak bisa diubah disebut?",["Firmware","Middleware","Algorithm","Program"],0,"Firmware."],
["Bahasa pemrograman untuk web frontend?",["Python","HTML/CSS/JS","SQL","Java C Compiler"],1,"HTML/CSS/JS web."],
["Unit terkecil data digital?",["Byte","Bit","Kilobyte","Megabyte"],1,"Bit 0/1."],
["Internet kepanjangan dari?",["International Network","Interconnected Network","Internal Network","Intranet Network"],1,"Interconnected Network = jaringan yang saling terhubung."],
["Fungsi tombol Ctrl+C?",["Paste","Copy","Cut","Save"],1,"Copy."],
["1 byte = ? bit",["8 bit","10 bit","4 bit","16 bit"],0,"1 byte 8 bit."],
["Alat input utama?",["Monitor","Keyboard","Printer","Speaker"],1,"Keyboard input."],
["File berekstensi .exe adalah?",["File dokumen","Program Windows executable","Gambar","Audio"],1,"Executable Windows."],
["Algoritma yang tidak memiliki akhir adalah?",["Loop yang benar","Infinite loop","Function","Variable"],1,"Infinite loop."],
["HTTP adalah protokol untuk?",["Transfer web","Kirim email saja","File sharing saja","Bluetooth"],0,"Web transfer."],
["RAM bersifat?",["Permanen","Volatile/sementara","Optik","Magnetik saja"],1,"Volatile."],
["Untuk berbagi file secara umum biasa memakai?",["USB lokal","Cloud storage","Kabel","Disket"],1,"Cloud storage."],
["Simbol untuk logika DAN adalah?",["OR","AND (∧)","NOT","XOR"],1,"AND."],
["Program jahat yang merusak komputer disebut?",["Antivirus","Malware","Compiler","Browser"],1,"Malware adalah program jahat."],
["Ekstensi dokumen Word?",[".txt",".docx",".jpg",".mp3"],1,"docx."],
["JavaScript adalah bahasa untuk?",["Backend compiler","Interaktivitas web","Kalkulasi saja","Pembuatan musik"],1,"Interaktivitas web."],
],
"seni-budaya": [
["Tari tradisional Indonesia yang terkenal dari Bali adalah?",["Tari Kecak","Tari Piring","Tari Saman","Tari Jaipong"],0,"Kecak Bali."],
["Alat musik gamelan berasal dari?",["Jawa dan Bali","Sumatra","Kalimantan","Papua"],0,"Gamelan Jawa-Bali."],
["Warna primer adalah?",["Merah, biru, kuning","Hijau, ungu, oranye","Merah, hijau, biru saja","Hitam, putih, abu"],0,"Primer RYB."],
["Lukisan terkenal 'Sunflowers' oleh?",["Van Gogh","Picasso","Da Vinci","Mona Lisa"],0,"Van Gogh."],
["Wayang kulit berasal dari?",["Jawa","Bali saja","Sulawesi","Papua"],0,"Wayang Jawa."],
["Tari Saman berasal dari?",["Aceh","Jawa Barat","Minangkabau","Betawi"],0,"Saman Aceh."],
["Bahan utama batik adalah?",["Kapas & lilin malam","Plastik","Kaca","Kayu"],0,"Kain & malam batik."],
["Lagu daerah 'Yamko Rambe Yamko' dari?",["Papua","Jawa","Sumatra","Sulawesi"],0,"Papua."],
["Alat musik suling termasuk?",["Petik","Tiup","Pukul","Gesek"],1,"Tiup."],
["Candi Prambanan berlokasi di?",["Jawa Tengah","Jawa Barat","Bali","Sumatra"],0,"Prambanan Jateng."],
["Rumah adat Minangkabau?",["Gadang (Rumah Gadang)","Joglo","Tongkonan","Honai"],0,"Rumah Gadang."],
["Motif batik Mega Mendung berasal dari?",["Cirebon","Solo","Yogyakarta","Pekalongan"],0,"Cirebon."],
["Pementasan wayang memakai dalang sebagai?",["Sang penari","Pencerita/pemain boneka","Penyanyi","Pelukis"],1,"Dalang."],
["Tari Piring berasal dari?",["Minangkabau, Sumatra Barat","Bali","Jawa","Betawi"],0,"Piring Minang."],
["Warna sekunder dihasilkan dari campuran primer?",["Hijau dari biru+kuning","Merah dari biru+kuning","Ungu dari merah+kuning","Oranye dari biru+kuning"],0,"Hijau biru+kuning."],
["Alat musik angklung dari bambu asal?",["Sunda, Jawa Barat","Mandailing","Jawa Timur","Maluku"],0,"Angklung Sunda."],
["Monas berada di?",["Jakarta","Surabaya","Medan","Makassar"],0,"Monas Jakarta."],
["Lagu daerah 'Ampar-Ampar Pisang' dari?",["Kalimantan Selatan","Jawa","Bali","Papua"],0,"Kalsel."],
["Seni rupa dua dimensi contohnya?",["Patung","Lukisan","Ukiran","Anyaman 3D"],1,"Lukisan."],
["Kecak menggunakan suara?",["Orang cak bersama","Gendang saja","Gamelan saja","Suling saja"],0,"Chanting cak."],
],
"sejarah": [
["Kerajaan Hindu tertua di Indonesia?",["Kutai Martadipura","Majapahit","Sriwijaya","Mataram Kuno","Pajajaran"],0,"Kutai Martadipura di Kalimantan Timur, abad ke-4 M, kerajaan Hindu tertua."],
["Proklamasi 17 Agustus 1945 di jalan?",["Pegangsaan Timur no 56 Jakarta","Merdeka Timur","Sudirman No 5","Thamrin"],0,"Pegangsaan Timur."],
["Perang Diponegoro tahun?",["1825-1830","1800-1810","1850-1860","1900-1910"],0,"1825-1830."],
["Candi Borobudur oleh dinasti?",["Sailendra","Mataram Kuno saja","Majapahit","Singasari","Sriwijaya"],0,"Sailendra abad 9."],
["Tokoh pahlawan dari Aceh?",["Cut Nyak Dien","Ki Hajar Dewantara","Diponegoro","Pattimura","Gajah Mada"],0,"Cut Nyak Dien."],
["Raja Majapahit saat mencapai puncak kejayaannya adalah?",["Raden Wijaya","Hayam Wuruk","Airlangga","Kertanegara","Jayanagara"],1,"Hayam Wuruk (1350-1389), dibantu Mahapatih Gajah Mada."],
["Kerajaan Sriwijaya berpusat di?",["Palembang, Sumatra","Jawa Timur","Kalimantan","Sulawesi"],0,"Sriwijaya Palembang."],
["Perang Padri 1803-1837 diawali konflik antara kaum Padri dengan?",["Kaum Adat","Belanda","Inggris","Mataram"],0,"Kaum Adat; Belanda ikut campur kemudian."],
["Tokoh pahlawan Maluku?",["Pattimura","Diponegoro","Imam Bonjol","Sisingamangaraja","Kartini"],0,"Pattimura."],
["Bendera Belanda dikibarkan kembali di Surabaya setelah merdeka?",["1945 (insiden Hotel Yamato)","1946","1944","1947"],0,"Insiden Hotel Yamato Surabaya 1945."],
["Kongres Pemuda 1928 menghasilkan Sumpah Pemuda di?",["Jakarta","Bandung","Surabaya","Jogja","Semarang"],0,"Jakarta (Kongres Pemuda II)."],
["Tokoh emansipasi wanita?",["R.A. Kartini","Cut Meutia","Martha Christina Tiahahu","K.H. Dewantara","Bung Hatta"],0,"Kartini."],
["Pertempuran 10 November 1945 di?",["Surabaya","Bandung","Jakarta","Semarang","Medan"],0,"Surabaya."],
["Agresi militer Belanda 1 dimulai?",["1947","1945","1946","1944"],0,"1947."],
["Kongres Perempuan Indonesia kedua 1935 diselenggarakan di?",["Jakarta","Bali","Surabaya","Bandung","Medan"],0,"Jakarta (Batavia)."],
["Serangan Umum 1 Maret 1949 di?",["Yogyakarta","Jakarta","Bandung","Surabaya","Semarang"],0,"Yogyakarta."],
["Perang Banjar dipimpin Antasari dalam rangka?",["Melawan Belanda","Jepang","Inggris","SPRI"],0,"Melawan Belanda."],
["Gerakan 30 September pengkhianatan dicatat tahun?",["1965","1966","1964","1967"],0,"1965."],
["Candi Penataran terletak di?",["Blitar (Kab. Blitar, Jawa Timur)","Trowulan, Mojokerto","Borobudur, Magelang","Prambanan, Klaten"],0,"Penataran di Desa Penataran, Kec. Nglegok, Kab. Blitar."],
["Lawang Sewu berada di?",["Semarang","Yogyakarta","Bandung","Surabaya","Malang"],0,"Semarang."],
],
"bahasa-inggris": [],
"bahasa-arab": []
};
const EN_VOCAB = [
["cat","kucing"],["dog","anjing"],["house","rumah"],["school","sekolah"],["water","air"],["book","buku"],["apple","apel"],["sun","matahari"],["moon","bulan"],["friend","teman"],["mother","ibu"],["father","ayah"],["sister","kakak/perempuan"],["brother","kakak laki-laki"],["table","meja"],["chair","kursi"],["door","pintu"],["window","jendela"],["big","besar"],["small","kecil"],["happy","senang"],["sad","sedih"],["good","baik"],["bad","buruk"],["new","baru"],["old","tua/lama"],["hot","panas"],["cold","dingin"],["run","lari"],["read","membaca"]
];
const AR_VOCAB = [
["كتاب","kitab/buku"],["قلم","pena"],["باب","pintu"],["مدرسة","sekolah"],["طالب","murid"],["معلم","guru"],["ماء","air"],["شمس","matahari"],["قمر","bulan"],["بنت","anak perempuan"],["ولد","anak laki-laki"],["أم","ibu"],["أب","ayah"],["سيارة","mobil"],["حصان","kuda"],["قطة","kucing"],["كلب","anjing"],["كرة","bola"],["حديقة","kebun"],["مسجد","masjid"]
];
function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function pick(arr,n){return shuffle(arr).slice(0,n);}
function bandOf(g){return g<=6?"sd":g<=9?"smp":"sma";}
function mkq(q,opts,ok,ex,fig){return {kind:"mcq",question:q,options:opts,correctIndex:ok,explanation:ex,sampleAnswer:"",gradingGuide:"",figure:fig||""};}
function mke(q,sa,gg,ex){return {kind:"essay",question:q,options:[],correctIndex:-1,explanation:ex||"",sampleAnswer:sa,gradingGuide:gg||"Nilai penuh: mencakup poin kunci dan jelas. Sebagian: sebagian poin benar."};}

// MTK generator (terverifikasi dengan hitung)
function genMath(grade,diff){
  const out=[]; const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
  const band=bandOf(grade);
  const add=(q,opts,ok,ex)=>out.push(mkq(q,opts,ok,ex));
  const dist=(ans,span)=>{const s=new Set([ans]);while(s.size<4)s.add(ans+R(-span,span));return shuffle([...s]).map(String).indexOf(String(ans));};
  function doMCQ(){
    const kind = band==="sd"? R(1,4) : band==="smp"? R(2,6) : R(4,8);
    let q,o,ok,ex;
    if(kind===1){const a=R(2,9),b=R(2,9),ans=a+b;q=`${a} + ${b} = ?`;o=pickNumOpts(ans,10);ok=o.indexOf(String(ans));ex=`${a}+${b}=${ans}.`;}
    else if(kind===2){const a=R(10,50),b=R(2,a-1),ans=a-b;q=`${a} - ${b} = ?`;o=pickNumOpts(ans,10);ok=o.indexOf(String(ans));ex=`${a}-${b}=${ans}.`;}
    else if(kind===3){const a=R(3,9),b=R(3,9),ans=a*b;q=`${a} × ${b} = ?`;o=pickNumOpts(ans,12);ok=o.indexOf(String(ans));ex=`${a}×${b}=${ans}.`;}
    else if(kind===4){const b=R(3,9),ans=R(2,9),a=b*ans;q=`${a} : ${b} = ?`;o=pickNumOpts(ans,5);ok=o.indexOf(String(ans));ex=`${a}:${b}=${ans} karena ${b}×${ans}=${a}.`;}
    else if(kind===5){const a=R(2,12),b=R(2,9),c=R(2,9),ans=a*b*c;q=`${a} × ${b} × ${c} = ?`;o=pickNumOpts(ans,30);ok=o.indexOf(String(ans));ex=`${a}×${b}=${a*b}, ×${c}=${ans}.`;}
    else if(kind===6){const a=R(3,15),b=R(2,9),ans=a*b+1;q=`Jika x = ${a}, hitung ${b}x + 1 = ?`;o=pickNumOpts(ans,20);ok=o.indexOf(String(ans));ex=`${b}×${a}+1=${ans}.`;}
    else if(kind===7){const s=R(3,12),ans=s*s;q=`${s}² = ?`;o=pickNumOpts(ans,20);ok=o.indexOf(String(ans));ex=`${s}²=${s}×${s}=${ans}.`;}
    else {const a=R(20,99),b=R(2,9),ans=a+100*b;q=`${a} + ${b}00 = ?`;o=pickNumOpts(ans,50);ok=o.indexOf(String(ans));ex=`${a}+${b*100}=${ans}.`;}
    add(q,o,ok,ex);
  }
  function pickNumOpts(ans,span){const s=new Set([ans]);let tries=0;while(s.size<4&&tries<100){s.add(ans+R(-span,span));tries++;}return shuffle([...s]).map(String);}
  for(let i=0;i<20;i++) doMCQ();
  // 5 uraian MTK
  const essays=[
    mke("Jelaskan langkah menyelesaikan 125 + 47, lalu tulis hasilnya.","Contoh: 125+47=172. Jumlah puluhan 20+40=60, satuan 5+7=12, total 172.","Penuh: langkah benar dan hasil 172. Sebagian: langkah sebagian benar.","Jumlah satuan 5+7=12, puluhan 20+40=60, total 172."),
    mke("Cerita: Budi punya 3 kotak pensil, isi tiap kotak 6 pensil. Berapa jumlah pensil? Jelaskan.","3×6=18 pensil.","Penuh: 18 dan penjelasan perkalian. Sebagian: operasi benar.","3×6=18."),
    mke("Tuliskan pengertian bilangan ganjil dan beri 3 contoh.","Ganjil: bilangan yang tidak habis dibagi 2 (sisa 1). Contoh: 1, 3, 5.","Penuh: definisi + 3 contoh ganjil. Sebagian: salah satu benar.","Sisa bagi 2 adalah 1."),
    mke("Ubah 1 meter menjadi sentimeter. Tunjukkan cacikannya.","1 m = 100 cm, karena 1 m = 100 cm.","Penuh: 100 cm + satuan benar. Sebagian: hanya konversi.","1 m = 100 cm."),
    mke("Sederhanakan pecahan 6/8 menjadi paling sederhana. Jelaskan.","6/8 = 3/4 (dibagi 2).","Penuh: 3/4 + langkah GCD. Sebagian: 6/8 disederhanakan sebagian.","Bagi pembilang penyebut dengan 2."),
  ];
  // variasi sesuai band/level: untuk sma tambahkan aljabar uraian
  if(band==="sma"){essays[4]=mke("Selesaikan 2x + 4 = 12 untuk x. Tunjukkan langkahnya.","2x=8, x=4.","Penuh: x=4 + langkah. Sebagian: 2x=8 benar.","2x+4=12 → 2x=8 → x=4.");}
  if(band==="smp"){essays[4]=mke("Luas segitiga dengan alas 10 cm dan tinggi 6 cm = ? Jelaskan rumus dan hasilnya.","L=½×10×6=30 cm².","Penuh: rumus + 30 cm². Sebagian: rumus benar.","½×alas×tinggi.");}
  return [...out,...essays];
}
function genVocab(pairs,wordLabel,qTpl){
  const out=[]; const wrongs=pairs.map(p=>p[1]);
  const list=pick(pairs,20);
  for(const [w,ans] of list){
    const opts=new Set([ans]);let t=0;while(opts.size<4&&t<50){opts.add(wrongs[Math.floor(Math.random()*wrongs.length)]);t++;}
    const arr=shuffle([...opts]); out.push(mkq(qTpl(w),arr,arr.indexOf(ans),`Artinya: ${ans}.`));
  }
  const essays=pick(pairs,5).map(([w,ans])=>mke(`Buat kalimat sederhana menggunakan kata "${w}" (${ans}).`,`Contoh: ${w} — ${ans}.`,`Penuh: kalimat benar dan sesuai makna. Sebagian: kalimat kurang tepat.`,`Makna ${w} adalah ${ans}.`));
  return [...out,...essays];
}
function genCurated(subject,grade,diff){
  const pool=(BANK[subject]||[]).map(([q,o,ok,ex])=>mkq(q,o,ok,ex));
  const essays=ESSAYS[subject]||[];
  return [...pick(pool,20),...pick(essays.map(e=>mke(...e)),5)];
}
const ESSAYS={
"bahasa-indonesia":[["Jelaskan perbedaan kata 'di' dan 'ke' dalam kalimat. Tulis contoh masing-masing.","Di = kata depan tempat (di rumah), ke = arah/tujuan (ke sekolah).","Penuh: definisi + 2 contoh benar.","Di terpisah dari kata tempat."],["Karangkan kalimat ajakan!","Contoh: Ayo kita belajar bersama!","Penuh: kalimat ajakan + tanda seru.","Mulai dengan Ayo/Mari."],["Jelaskan fungsi tanda tanya dan beri contoh.","Tanda tanya mengakhiri kalimat tanya. Contoh: Berapa harga buku itu?","Penuh: fungsi + contoh.","Digunakan di akhir kalimat tanya."],["Apa itu sinonim? Beri contoh.","Sinonim = kata semakna. Contoh cepat = kilat.","Penuh: definisi + 2 contoh.","Kata sinonim mirip makna."],["Jelaskan cara membaca teks dengan baik.","Baca dengan intonasi, jelas, sesuai tanda baca.","Penuh: 3 cara + penjelasan.","Jelas & intonasi sesuai tanda."],["Tuliskan 3 kata kerja beserta contoh kalimatnya.","Membaca: saya membaca buku. Menulis: ia menulis surat. Bermain: mereka bermain.","Penuh: 3 kata kerja + kalimat.","Kata kerja adalah perbuatan."],["Jelaskan perbedaan fakta dan opini dengan contoh.","Fakta bisa dibuktikan. Opini pendapat. Contoh fakta: Jakarta ibu kota. Opini: kota terbaik.","Penuh: definisi + contoh.","Fakta terbukti, opini pendapat."],["Buat pertanyaan dari jawaban 'Saya pergi ke pasar.'","Ke mana kamu pergi?","Penuh: pertanyaan sesuai jawaban.","Pertanyaan untuk keterangan tujuan."]],
"pjok":[["Jelaskan pemanasan 3 gerakan sebelum berolahraga.","Contoh: lari kecil, peregangan kaki, gerakan tangan.","Penuh: 3 gerakan benar.","Persiapan otot & sendi."],["Apa manfaat bola basket bagi kesehatan? Jelaskan.","Melatih jantung, kebugaran, kerja sama tim.","Penuh: minimal 2 manfaat.","Olahraga tim & jantung."],["Jelaskan cara melakukan servis bawah voli.","Berdiri di belakang garis, pukul bola dari bawah ke arah lapangan.","Penuh: posisi + pukulan benar.","Servis bawah."],["Cerita: mengapa harus istirahat setelah olahraga?","Agar otot pulih dan tubuh tidak cedera.","Penuh: pemulihan + alasan.","Recovery otot."],["Jelaskan aturan dasar sepak bola (offside tidak perlu). Sebutkan tujuan dan jumlah pemain.","Tujuan mencetak gol, 11 pemain per tim.","Penuh: tujuan + 11 pemain.","11 pemain, cetak gol."],["Buat rencana pemanasan 5 menit untuk kelas.","Lari kecil 1 mnt, senam mengikuti.","Penuh: daftar 5 menit.","Rangkaian pemanasan."],["Jelaskan manfaat berenang.","Melatih seluruh tubuh, jantung, pernapasan.","Penuh: 2-3 manfaat.","Olahraga air seluruh tubuh."],["Apa yang dilakukan saat kram kaki saat olahraga?","Berhenti, peregangan lembut, jangan dipaksakan.","Penuh: langkah aman.","Hentikan & regangkan."]],
"ipa":[["Jelaskan fotosintesis dan bahan-bahannya.","Fotosintesis: proses daun membuat makanan dari cahaya, air, CO2 menghasilkan oksigen dan glukosa.","Penuh: bahan + produk benar.","Cahaya+air+CO2→glukosa+O2."],["Apa fungsi akar, batang, daun pada tumbuhan?","Akar menyerap air, batang menopang/angkut, daun fotosintesis.","Penuh: ketiga fungsi benar.","Akar serap, daun fotosintesis."],["Jelaskan wujud benda padat, cair, gas dengan contoh.","Padat bentuk tetap (batu), cair (air), gas (udara oksigen).","Penuh: definisi + contoh.","Padat cair gas."],["Mengapa es berubah menjadi air saat dipanaskan? Jelaskan.","Pemanasan meningkatkan energi molekul sehingga es mencair.","Penuh: energi termal.","Mencair karena kalor."],["Jelaskan gaya magnet dan contohnya.","Magnet menarik logam besi. Contoh: paku tertarik magnet.","Penuh: gaya tarik + contoh.","Magnet menarik besi."],["Tuliskan 3 contoh energi yang kamu temui.","Energi cahaya matahari, energi gerak sepeda, energi panas api.","Penuh: 3 contoh benar.","Cahaya, gerak, panas."],["Jelaskan perbedaan hewan karnivora, herbivora, omnivora.","Karnivora pemakan daging, herbivora tumbuhan, omnivora keduanya.","Penuh: ketiga definisi.","Karnivora daging, herbivora tumbuhan."],["Bagaimana cara menghemat air di sekolah? Jelaskan.","Matikan keran, tampung air hujan, tidak buang-buang air.","Penuh: minimal 2 cara.","Matikan keran, hemat air."]],
"ips":[["Jelaskan suku-suku di Indonesia minimal 3 dan asalnya.","Jawa, Sunda, Batak, Minangkabau, Melayu, dll.","Penuh: 3 suku + asal.","Beragam suku Indonesia."],["Mengapa Indonesia disebut negara maritim?","Karena sebagian besar wilayahnya lautan.","Penuh: alasan maritim.","2/3 lautan."],["Jelaskan gotong royong dan contohnya.","Kerja bersama untuk kepentingan bersama, contoh membersihkan lingkungan.","Penuh: definisi + contoh.","Kerja bersama."],["Tuliskan 3 pulau besar di Indonesia.","Kalimantan, Sumatra, Jawa, Sulawesi, Papua.","Penuh: 3 pulau besar.","Kalimantan terbesar."],["Jelaskan fungsi Pancasila sebagai dasar negara.","Menjadi pedoman hidup berbangsa dan bernegara.","Penuh: fungsi dasar negara.","Dasar negara."],["Apa manfaat peta dalam kehidupan?","Membantu melihat lokasi, jarak, arah.","Penuh: 2 manfaat.","Menunjukkan lokasi."],["Ceritakan singkat Proklamasi 17 Agustus 1945.","Soekarno-Hatta memproklamasikan kemerdekaan di Pegangsaan Timur Jakarta.","Penuh: tanggal + tokoh + tempat.","17 Agustus 1945."],["Jelaskan perbedaan kota dan desa.","Kota padat kegiatan, desa pertanian/lingkungan.","Penuh: perbedaan utama.","Kota vs desa."]],
"pai":[["Jelaskan rukun Islam dan sebutkan kelimanya.","Syahadat, salat, zakat, puasa, haji.","Penuh: 5 rukun benar.","5 rukun Islam."],["Bagaimana cara berwudu yang benar? Jelaskan langkahnya.","Niat, cuci tangan, kumur, hidung, wajah 3x, tangan, kepala, kaki.","Penuh: urutan utama benar.","Wudu sesuai sunnah."],["Jelaskan sikap hormat kepada orang tua.","Berkata lembut, membantu, tidak membantah.","Penuh: 2-3 sikap.","Birrul walidain."],["Apa itu puasa dan kapan wajib?","Puasa menahan diri dari makan minum dll pada siang Ramadan.","Penuh: definisi + Ramadan.","Puasa Ramadan."],["Sebutkan 3 adab makan menurut Islam.","Basmalh, makan dengan tangan kanan, tidak berlebih.","Penuh: 3 adab.","Makan islami."],["Jelaskan arti Al-Fatihah secara umum.","Surah pembuka Al Quran, 7 ayat, pokok ajaran.","Penuh: definisi + jumlah ayat.","Fatihah pembuka."],["Bagaimana bersikap jujur di sekolah? Beri contoh.","Tidak mencontek, mengakui kesalahan.","Penuh: contoh jujur.","Jujur = berkata benar."],["Jelaskan manfaat sedekah.","Menghapus dosa, membantu sesama, pahala.","Penuh: minimal 2 manfaat.","Sedekah pahala."]],
"ppkn":[["Sebutkan lima sila Pancasila secara urut.","Ketuhanan, Kemanusiaan, Persatuan, Kerakyatan, Keadilan.","Penuh: 5 sila urut.","Pancasila sila 1-5."],["Jelaskan arti Bhinneka Tunggal Ika.","Berbeda-beda tetapi tetap satu jua (berbeda tapi bersatu).","Penuh: arti benar.","Bhinneka Tunggal Ika."],["Mengapa UUD 1945 penting? Jelaskan.","Sebagai hukum dasar negara Indonesia.","Penuh: hukum dasar.","Undang-undang dasar."],["Jelaskan musyawarah dan mufakat.","Musyawarah diskusi untuk keputusan bersama secara mufakat.","Penuh: definisi + mufakat.","Musyawarah."],["Apa tugas presiden menurut UUD 1945?","Kepala negara dan kepala pemerintahan.","Penuh: dua peran.","Kepala negara + pemerintahan."],["Jelaskan mengapa harus menghormati bendera Merah Putih.","Sebagai simbol negara, menghormati pahlawan.","Penuh: simbol negara.","Bendera negara."],["Sebutkan 3 kewajiban warga negara.","Belajar, menjaga lingkungan, bela negara.","Penuh: 3 kewajiban.","Kewajiban warga negara."],["Apa fungsi gotong royong di masyarakat?","Memperkuat persatuan, membantu sesama.","Penuh: fungsi gotong royong.","Gotong royong guna."]],
"informatika":[["Jelaskan perbedaan RAM dan ROM.","RAM sementara volatile, ROM permanen (tidak berubah).","Penuh: dua perbedaan.","RAM volatile, ROM permanen."],["Apa itu flowchart? Jelaskan simbol persegi panjang.","Flowchart bagan alur, persegi panjang untuk proses.","Penuh: pengertian + simbol.","Flowchart proses."],["Jelaskan fungsi internet.","Sumber informasi, komunikasi, belajar.","Penuh: 2-3 fungsi.","Internet fungsi."],["Buat pseudocode perulangan 1-3?","Contoh: for i=1 to 3 print(i)","Penuh: pseudocode logis.","Loop pseudocode."],["Apa itu algoritma? Beri contoh.","Algoritma langkah-langkah sistematis; contoh resep masak.","Penuh: definisi + contoh.","Algoritma sistematis."],["Jelaskan cara membuat folder baru di komputer.","Klik kanan > New > Folder, beri nama.","Penuh: langkah benar.","Buat folder."],["Apa kegunaan email? Jelaskan.","Mengirim pesan elektronik antar pengguna.","Penuh: fungsi email.","Surat elektronik."],["Jelaskan etika bermedia sosial.","Tidak hoaks, santun, tidak bermakna kasar.","Penuh: 2-3 etika.","Netiket."]],
"seni-budaya":[["Jelaskan tari tradisional dan beri contoh.","Tari yang diwariskan turun temurun, contoh Tari Kecak, Saman.","Penuh: definisi + contoh.","Tari tradisional."],["Apa itu batik? Jelaskan singkat.","Kain bergambar dengan malam/tinta perintang, warisan UNESCO.","Penuh: pengertian + malam.","Batik malam."],["Sebutkan 3 alat musik tradisional dan asal katanya.","Gamelan (Jawa/Bali), Angklung (Sunda), Sasando (Rote).","Penuh: 3 alat + daerah.","Alat tradisional."],["Jelaskan fungsi lagu daerah.","Sebagai identitas budaya dan kekayaan bangsa.","Penuh: fungsi lagu daerah.","Lagu daerah budaya."],["Apa itu seni rupa? Beri contoh.","Karya nyata yang dapat dilihat, contoh lukisan/patung.","Penuh: definisi + contoh.","Seni rupa visual."],["Jelaskan Tari Saman keunikannya.","Tari kompak tanpa musik, tepuk tangan.","Penuh: keunikan Saman.","Saman Aceh."],["Sebutkan 3 rumah adat Indonesia.","Rumah Gadang, Joglo, Tongkonan, Honai.","Penuh: 3 rumah adat.","Rumah adat."],["Jelaskan manfaat belajar seni budaya.","Mencintai budaya, melestarikan warisan bangsa.","Penuh: 2 manfaat.","Pelestarian budaya."]],
"sejarah":[["Ceritakan Sumpah Pemuda.","Tekad persatuan bahasa dan bangsa 1928.","Penuh: isi + tahun.","Sumpah Pemuda 1928."],["Siapa tokoh proklamasi? Jelaskan perannya.","Soekarno-Hatta memproklamasikan kemerdekaan.","Penuh: tokoh + peran.","Soekarno-Hatta."],["Jelaskan pertempuran 10 November 1945.","Pertempuran Surabaya mempertahankan kemerdekaan, Hari Pahlawan.","Penuh: kota + makna.","10 Nov Surabaya."],["Apa itu Kerajaan Majapahit? Jelaskan singkat.","Kerajaan Hindu di Jawa Timur, pusat Trowulan, Patih Gajah Mada.","Penuh: letak + Gajah Mada.","Majapahit."],["Sebutkan 3 pahlawan nasional dan jasanya.","Diponegoro, Cut Nyak Dien, Pattimura.","Penuh: 3 pahlawan + jasa.","Pahlawan nasional."],["Jelaskan Agresi Militer Belanda.","Usaha Belanda kembali menjajah 1947-1949.","Penuh: tujuan Belanda.","Agresi Belanda."],["Apa itu Candi Borobudur?","Candi Buddha terbesar di dunia oleh Sailendra.","Penuh: agama + dinasti.","Borobudur Buddha."],["Jelaskan peranan Kartini.","Memajukan pendidikan perempuan Indonesia.","Penuh: perjuangan Kartini.","Kartini emansipasi."]],
};
function buildExam(grade,subject,difficulty){
  let pool=[];
  if(subject==="matematika") pool=genMath(grade,difficulty);
  else if(subject==="bahasa-inggris") pool=pool=genVocab(EN_VOCAB,"English",w=>`What does "${w}" mean?`);
  else if(subject==="bahasa-arab") pool=pool=genVocab(AR_VOCAB,"Arab",w=>`Apa arti kata "${w}"?`);
  else pool=genCurated(subject,grade,difficulty);
  // tambah pula kosakata khusus agar PG cukup untuk semua band:
  // (BANK sudah 20 MCQ; genCurated pakai 20 pertama acak)
  const mcq=pool.filter(q=>q.kind==="mcq"); const essay=pool.filter(q=>q.kind==="essay");
  return {mcq:shuffle(mcq).slice(0,20), essay:shuffle(essay).slice(0,5)};
}

// expose
window.buildExam=buildExam;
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
      var opts=_opts(pairs,a,0);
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
  var antonymBi=_p("besar|kecil;tinggi|rendah;cepat|lambat;panas|dingin;terang|gelap;kaya|miskin;kuat|lemah;senang|sedih;baik|buruk;benar|salah;atas|bawah;depan|belakang;jauh|dekat;keras|lunak;berat|ringan;luas|sempit;panjang|pendek;bersih|kotor;baru|lama;tua|muda;hidup|mati;siang|malam;naik|turun;buka|tutup;menang|kalah;rajin|malas;pintar|bodoh;majemuk|tunggal|rusak|baik|awal|akhir;maju|mundur;dalam|luar;kiri|kanan;timur|barat;utara|selatan;sehat|sakit;asli|palsu;kaku|lentur;tajam|tumpul;halus|kasar;ramai|sepi;cerah|muram;murah|mahal;selamat|celaka;penuh|kosong;hadir|absen;pergi|pulang;tidur|bangun;damai|perang;suka|benci;berani|pengecut;manis|pahit;aktif|pasif;putih|hitam");
  antonymBi=antonymBi.filter(function(p,i,a){ return a.findIndex(function(q){return q[0]===p[0]&&q[1]===p[1];})===i; });
  _addPairs("bahasa-indonesia", antonymBi, function(a){ return 'Antonim dari "'+a+'" adalah?'; }, function(a,b){ return 'Antonim dari '+a+' adalah '+b+'.'; });
  _addPairsRev("bahasa-indonesia", antonymBi, function(a){ return 'Antonim dari "'+a+'" adalah?'; }, function(a,b){ return 'Antonim dari '+a+' adalah '+b+'.'; });

  var synonymBi=_p("cepat|kilat;besar|raksasa;kecil|mungil;senang|gembira;sedih|duka;pandai|cerdas;rajin|tekun;lambat|lelet;kaya|berada;miskin|melarat;gelap|kelam;kuat|kokoh;marah|murka;takut|gentar;wangi|harum;sehat|bugar;baru|anyar;lama|kuno;tahu|paham;lihat|tengok;pergi|berangkat;datang|hadir;bicara|berkata;rumah|kediaman;bohong|dusta;gembira|riang;terang|jelas;indah|elok;murah|terjangkau");
  synonymBi=synonymBi.filter(function(p){ return p[0] && p[1]; });
  _addPairs("bahasa-indonesia", synonymBi, function(a){ return 'Sinonim (kata semakna) dari "'+a+'" adalah?'; }, function(a,b){ return a+' mempunyai arti sama dengan '+b+'.'; });

  _addPairs("bahasa-indonesia", _p("ijin|izin;apotik|apotek;poto|foto;antri|antre;janjih|janji;praktek|praktik;nggak|tidak;gitu|begitu;pake|pakai;dikit|sedikit;tau|tahu;karna|karena;gimana|bagaimana;makasih|terima kasih|kalo|kalau|ngga|tidak"), function(a){ return 'Kata baku dari "'+a+'" adalah?'; }, function(a,b){ return 'Bentuk baku: '+b+'.'; });

  _addPairs("bahasa-indonesia", _p("membaca|me-;menulis|me-;melukis|me-;memasak|me-;memakai|me-;berlari|ber-;berenang|ber-;bermain|ber-;belajar|ber-;bertanya|ber-;dimakan|di-;ditulis|di-;dibaca|di-;dibeli|di-;kedua|ke-;kesatu|ke-;sekelas|se-;sekantor|se-;terdengar|ter-;terpecah|ter-;terjatuh|ter-;pembaca|pe-;pemakan|pe-;penulis|pe-;penjual|pe-;makanan|-an;minuman|-an;pakaian|-an;tuliskan|-kan;bacakan|-kan;buatkan|-kan"), function(a,b){ return 'Kata "'+a+'" mengandung afiks?'; }, function(a,b){ return 'Kata '+a+' mengandung afiks '+b+'.'; });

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
  _addPairs("ipa", _p("kucing|mamalia;kelelawar|mamalia;lumba-lumba|mamalia;paus|mamalia;manusia|mamalia;ikan|ikan;hiu|ikan;gurame|ikan;lele|ikan;katak|amfibi;salamander|amfibi;kodok|amfibi;ular|reptil;kadal|reptil"), function(a){ return 'Hewan "'+a+'" termasuk kelompok?'; }, function(a,b){ return a+' termasuk '+b+'.'; });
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
  _addPairs("ips", _p("Pasifik|Samudra terbesar di dunia;Atlantik|Samudra di timur benua Amerika dan barat benua Eropa-Afrika;Hindia|Samudra di selatan Asia;Arktik|Samudra terkecil di kutub utara;Asia|Benua terbesar di dunia;Afrika|Benua terbesar kedua;Indonesia|Negara kepulauan terbesar di dunia;Kalimantan|Pulau terbesar di Indonesia;Kapuas|Sungai terpanjang di Indonesia;Jaya Wijaya|Gunung tertinggi di Indonesia;Rupiah|Mata uang resmi Indonesia;Indonesia Raya|Lagu kebangsaan Indonesia;Merah Putih|Warna bendera Indonesia"), function(a){ return 'Fakta geografi "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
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
  _addPairs("ppkn", _p("Pasal 35|Bendera Negara;Pasal 36B|Lagu Kebangsaan;Pasal 36A|Lambang Negara;Pasal 28|Hak Asasi Manusia;Pasal 29|Kepercayaan kepada Tuhan Yang Maha Esa;Pasal 30|Bela negara;Pasal 31|Pendidikan;Pasal 33|Perekonomian;Pasal 34|Kesejahteraan sosial;Pasal 27|Kewarganegaraan"), function(a){ return '"'+a+'" mengatur tentang?'; }, function(a,b){ return a+' mengatur '+b+'.'; });
  _addPairs("ppkn", _p("DPR|Lembaga legislatif pembuat undang-undang;MPR|Lembaga beranggotakan DPR dan DPD;DPD|Dewan perwakilan daerah;Presiden|Kepala negara dan kepala pemerintahan;Mahkamah Agung|Kekuasaan kehakiman;Komisi Pemberantasan Korupsi|Lembaga pemberantasan korupsi"), function(a){ return 'Fungsi "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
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
  _addPairs("seni-budaya", _p("Bali|Tari Kecak;Jawa|Wayang kulit;Aceh|Tari Saman;Minangkabau|Tari Piring;Sunda|Angklung;Papua|Tifa;Batak|Gondang;Toraja|Tari Pa'gellu;Betawi|Tanjidor;Dayak|Tari Mandau;Bugis|Tari Pattenung"), function(a){ return 'Kesenian khas "'+a+'" adalah?'; }, function(a,b){ return b+' adalah kesenian khas '+a+'.'; });
  _addPairs("seni-budaya", _p("Bali|Tari Kecak (kearifan lokal: tari dengan tari Kecak);Aceh|Tari Saman;Minangkabau|Tari Piring (tari piring);Sunda|Angklung (alat musik angklung);Jawa Barat|Tari Jaipong;Jawa|Wayang kulit (pertunjukan wayang);Papua|Tifa (tifa untuk tari);Batak|Gondang (alat musik gondang)"), function(a){ return 'Kesenian "'+a+'" terkenal adalah?'; }, function(a,b){ return b+'.'; });
  _addPairs("seni-budaya", _p("Biru + kuning|Hijau;Merah + biru|Ungu;Merah + kuning|Oranye;Merah primer|Warna dasar;Biru primer|Warna dasar;Kuning primer|Warna dasar"), function(a){ return 'Hasil campuran warna "'+a+'" adalah?'; }, function(a,b){ return a+' menghasilkan '+b+'.'; });
  _addPairs("seni-budaya", _p("Suling|Alat tiup;Seruling|Alat tiup;Serunai|Alat tiup;Angklung|Alat pukul;Gendang|Alat pukul;Gamelan|Alat pukul;Kecapi|Alat petik;Gitar|Alat petik;Biola|Alat gesek"), function(a){ return 'Keluarga alat musik "'+a+'" adalah?'; }, function(a,b){ return a+' termasuk '+b+'.'; });

  // ==================================================================
  // 10) SEJARAH — tokoh, kerajaan, peristiwa
  // ==================================================================
  _addPairs("sejarah", _p("Tarumanegara|Kerajaan Hindu di Jawa Barat (358 M);Sriwijaya|Kerajaan Budha di Sumatra;Majapahit|Kerajaan Hindu di Jawa;Mataram Kuno|Kerajaan Budha di Jawa;Demak|Kerajaan Islam pertama di Jawa;Sailendra|Dinasti pendiri Borobudur"), function(a){ return 'Fakta sejarah "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("sejarah", _p("Gajah Mada|Mahapatih Majapahit;Diponegoro|Pahlawan Perang Diponegoro;Cut Nyak Dien|Pahlawan dari Aceh;Pattimura|Pahlawan dari Maluku;R.A. Kartini|Pahlawan emansipasi wanita;Ki Hajar Dewantara|Bapak Pendidikan Nasional;Soekarno|Proklamator Indonesia;Mohammad Hatta|Proklamator Indonesia;Sultan Hasanuddin|Pahlawan dari Sulawesi Selatan"), function(a){ return 'Tokoh "'+a+'" dikenal sebagai?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addPairs("sejarah", _p("1293|Berdirinya Majapahit oleh Raden Wijaya;1602|Berdirinya VOC;1945|Proklamasi Indonesia;1948|Agresi Militer Belanda II (di Yogyakarta);1949|Konferensi Meja Bundar;1950|Pembubaran Republik Indonesia Serikat (RIS)"), function(a){ return 'Peristiwa sejarah pada tahun "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });

  // ==================================================================
  // 11) PJOK — pemain, alat, tujuan, asal
  // ==================================================================
  _addPairs("pjok", _p("sepak bola|11;basket|5;voli indoor|6;handball|7;futsal|5;baseball|9"), function(a){ return 'Jumlah pemain satu tim "'+a+'" di lapangan adalah?'; }, function(a,b){ return b+' adalah jumlah pemain '+a+'.'; });
  _addPairs("pjok", _p("bulu tangkis|Raket dan kok;voli|Bola dan net;sepak bola|Bola dan gawang;basket|Bola dan ring;tenis|Raket dan net;golf|Tongkat golf"), function(a){ return 'Peralatan utama "'+a+'" adalah?'; }, function(a,b){ return b+' adalah peralatan utama '+a+'.'; });
  _addPairs("pjok", _p("rounders|Inggris;baseball|Amerika Serikat;basket|Amerika Serikat;voli|Amerika Serikat;karate|Jepang;taekwondo|Korea"), function(a){ return 'Olahraga "'+a+'" berasal dari?'; }, function(a,b){ return a+' berasal dari '+b+'.'; });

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
      else if(kind===13){ var p=rnd(3,20); ans=p*4; q='Keliling persegi dengan sisi '+p+' cm adalah?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='Keliling = 4×sisi = 4×'+p+'='+ans+' cm.'; }
      else if(kind===14){ var al=rnd(2,10)*2, t=rnd(4,15); ans=al*t/2; q='Luas segitiga dengan alas '+al+' cm dan tinggi '+t+' cm adalah?'; o=pickOpts(ans,20); ok=o.indexOf(String(ans)); ex='L = ½×'+al+'×'+t+' = '+ans+' cm².'; }
      else if(kind===15){ var r=rnd(2,14); ans=r*r; q='Luas persegi dengan sisi '+r+' cm adalah?'; o=pickOpts(ans,30); ok=o.indexOf(String(ans)); ex='L = s×s = '+r+'×'+r+'='+ans+' cm².'; }
      else if(kind===16){ var n=rnd(3,12); ans=n*(n+1)/2; q='Jumlah 1 sampai '+n+' adalah?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='S = n(n+1)/2 = '+n+'×'+(n+1)+'/2 = '+ans+'.'; }
      else if(kind===17){ var a=rnd(3,30); ans=a*a-1; q=a+'² - 1 = ?'; o=pickOpts(ans,30); ok=o.indexOf(String(ans)); ex=a+'²-1 = '+a*a+'-1 = '+ans+'.'; }
      else if(kind===18){ var a=rnd(5,25); ans=2*a; q='Dua kali '+a+' ditambah 0 adalah?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex='2×'+a+'='+ans+'.'; }
      else if(kind===19){ var a=rnd(10,99); ans=a-9; q='Angka satu kurang dari sembilan pada '+a+'? (hanya pengurangan 9)'; ans=a-9; q=a+' - 9 = ?'; o=pickOpts(ans,10); ok=o.indexOf(String(ans)); ex=a+'-9='+ans+'.'; }
      else if(kind===20){ var x=rnd(2,20), t=rnd(2,10); ans=x+t; q='Jika x = '+x+', hitung x + '+t+' = ?'; o=pickOpts(ans,5); ok=o.indexOf(String(ans)); ex=x+'+'+t+'='+ans+'.'; }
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
        var e1=rnd(2,9), e2=rnd(10,99), etot=a*e1+e2;
        out.push(mke('Cerita soal: Seorang penjual memiliki '+a+' bungkus permen, setiap bungkus berisi '+e1+' permen, lalu ia menambah '+e2+' permen. Berapa jumlah permen sekarang? Jelaskan langkahnya.', etot+'.', 'Penuh: hasil '+etot+' dan langkah × lalu + benar. Sebagian: hasil benar.', etot+' permen.'));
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
    while(arr.length<4){ arr.push(correct+' (variasi)'); }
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
      var opts=_opts(rows,a,0);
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
  var pjokEquip=_p("bulu tangkis|Raket dan kok;sepak bola|Bola dan gawang;basket|Bola dan ring;voli|Bola dan net;tenis|Raket dan net;tenis meja|Bet dan bola kecil;golf|Tongkat golf;renang|Kolam renang;senam|Matras");
  _add("pjok", pjokEquip, function(a){ return 'Peralatan utama "'+a+'" adalah?'; }, function(a,b){ return b+' adalah peralatan utama '+a+'.'; });
  _addRev("pjok", pjokEquip, function(a){ return 'Peralatan "'+a+'" digunakan dalam olahraga?'; }, function(a,b){ return a+' digunakan dalam '+b+'.'; });
  var pjokHealth=_p("Otot kaki|Membantu berjalan dan berlari;Otot dada|Membantu pernapasan;Otot perut|Menjaga keseimbangan tubuh;Otot punggung|Menopang postur tubuh;Vitamin C|Membantu daya tahan tubuh;Protein|Membantu pertumbuhan otot;Karbohidrat|Sebagai sumber energi utama;Lemak|Sebagai cadangan energi;Mineral|Membantu fungsi tubuh;Serat|Membantu pencernaan");
  _add("pjok", pjokHealth, function(a){ return 'Fungsi atau manfaat "'+a+'" yang tepat adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("pjok", pjokSports, {q:function(a,b){return 'Jelaskan cara bermain "'+a+'" dan jumlah pemainnya.';}, sa:function(a,b){return a+' dimainkan '+b+' pemain per tim.';}, gg:function(a,b){return 'Penuh: menjelaskan '+b+' pemain dan cara bermain dasar.';}, ex:function(a,b){return a+' '+b+' pemain.';}});

  // ---------- PPKn tambahan ----------
  _add("ppkn", _p("Pasal 28A|Hak untuk hidup;Pasal 28B|Hak untuk berkeluarga;Pasal 28C|Hak atas pendidikan;Pasal 28D|Hak atas pekerjaan;Pasal 28E|Hak atas kemerdekaan;Pasal 28F|Hak atas informasi;Pasal 28H|Hak atas lingkungan hidup;Pasal 28I|Hak atas perlindungan;Pasal 28J|Kewajiban menghormati hak orang lain"), function(a){ return '"'+a+'" mengatur tentang?'; }, function(a,b){ return a+' mengatur '+b+'.'; });
  _add("ppkn", _p("Bintang|Ketuhanan Yang Maha Esa;Rantai|Kemanusiaan yang adil dan beradab;Pohon Beringin|Persatuan Indonesia;Kepala Banteng|Kerakyatan yang dipimpin hikmat kebijaksaan;Padi dan Kapas|Keadilan sosial bagi seluruh rakyat Indonesia"), function(a){ return 'Lambang "'+a+'" pada Garuda Pancasila melambangkan?'; }, function(a,b){ return a+' melambangkan '+b+'.'; });
  _add("ppkn", _p("Berdoa|Contoh sila pertama;Menolong sesama|Contoh sila kedua;Gotong royong|Contoh sila ketiga;Musyawarah|Contoh sila keempat;Bekerja adil|Contoh sila kelima"), function(a){ return '"'+a+'" adalah contoh perilaku?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("ppkn", _p("Bintang|Ketuhanan Yang Maha Esa;Rantai|Kemanusiaan yang adil dan beradab;Pohon Beringin|Persatuan Indonesia;Kepala Banteng|Kerakyatan yang dipimpin hikmat kebijaksanaan;Padi dan Kapas|Keadilan sosial"), {q:function(a,b){return 'Jelaskan lambang "'+a+'" pada Garuda Pancasila ('+b+') beserta contoh perilaku yang sesuai.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: makna '+b+' dan contoh perilaku benar.';}, ex:function(a,b){return a+' melambangkan '+b+'.';}});

  // ---------- Sejarah tambahan ----------
  _add("sejarah", _p("Sriwijaya|Palembang;Mataram Kuno|Jawa Tengah;Majapahit|Trowulan (Jawa Timur);Demak|Demak (Jawa Tengah);Pajajaran|Pakuan (Jawa Barat);Banten|Banten;Aceh|Aceh;Matara Islam|Kuta Gede (Yogyakarta)"), function(a){ return 'Ibu kota atau pusat kerajaan "'+a+'" adalah?'; }, function(a,b){ return a+' berpusat di '+b+'.'; });
  _addRev("sejarah", _p("Sriwijaya|Kerajaan Budha terbesar di Sumatra;Majapahit|Kerajaan Hindu terakhir yang besar di Jawa;Demak|Kerajaan Islam pertama di Jawa;VOC|Perusahaan dagang Belanda"), function(a){ return 'Fakta "'+a+'" yang tepat adalah?'; }, function(a,b){ return b+'.'; });
  _add("sejarah", _p("Soekarno|Proklamator pertama;Ki Hajar Dewantara|Bapak Pendidikan Nasional;Joko Widodo|Presiden ke-7 Indonesia (2014-2024);Pattimura|Pahlawan Maluku;Cut Mutia|Pahlawan Aceh;Raden Ajeng Kartini|Pahlawan emansipasi wanita;Bung Hatta|Proklamator;Soedirman|Panglima Besar TNI"), function(a){ return 'Tokoh "'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("sejarah", _p("Sriwijaya|Kerajaan Budha di Sumatra;Majapahit|Kerajaan Hindu di Jawa;Mataram Kuno|Kerajaan Budha-Hindu di Jawa;VOC|Perusahaan dagang Belanda"), {q:function(a,b){return 'Ceritakan secara singkat kerajaan atau lembaga "'+a+'" ('+b+').';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: menjelaskan '+b+' dengan benar.';}, ex:function(a,b){return a+' : '+b+'.';}});

  // ---------- Seni tambahan ----------
  var seniRegions=_p("Bali|Tari Kecak;Aceh|Tari Saman;Minangkabau|Tari Piring;Sunda|Angklung;Jawa Barat|Tari Jaipong;Papua|Tari Tifa;Batak|Gondang;Toraja|Tari Pa'gellu;Betawi|Lenong;Banjar|Tari Baksa;Dayak|Tari Mandau;Sasak|Tari Perang Lombok;Bugis|Tari Baleganci;Melayu|Tari Zapin;Nias|Tari Maena");
  _add("seni-budaya", seniRegions, function(a){ return 'Kesenian khas dari "'+a+'" adalah?'; }, function(a,b){ return b+' berasal dari '+a+'.'; });
  _addRev("seni-budaya", seniRegions, function(a){ return 'Kesenian "'+a+'" berasal dari daerah?'; }, function(a,b){ return a+' berasal dari '+b+'.'; });
  _add("seni-budaya", _p("Kecak|Tari Bali;Saman|Tari Aceh;Piring|Tari Minangkabau;Jaipong|Tari Sunda;Tifa|Tari Papua;Gondang|Musik Batak"), function(a){ return '"'+a+'" adalah nama tari atau musik dari?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("seni-budaya", seniRegions, {q:function(a,b){return 'Jelaskan kesenian "'+b+'" dari daerah "'+a+'" dan nilainya.';}, sa:function(a,b){return b+' dari '+a+'.';}, gg:function(a,b){return 'Penuh: menjelaskan asal dan ciri khas '+b+'.';}, ex:function(a,b){return b+' dari '+a+'.';}});

  // ---------- PAI tambahan ----------
  _add("pai", _p("Al-Fatihah|7 ayat;Al-Baqarah|286 ayat;Ali Imran|200 ayat;An-Nisa|176 ayat;Al-Maidah|120 ayat;Al-Anam|165 ayat;Al-Araf|206 ayat;Al-Anfal|75 ayat;At-Taubah|129 ayat;Yunus|109 ayat;Hud|123 ayat;Yusuf|111 ayat;Yasin|83 ayat;Al-Mulk|30 ayat;Al-Ikhlas|4 ayat;Al-Falaq|5 ayat;An-Nas|6 ayat;Al-Kausar|3 ayat;Al-Asr|3 ayat;Al-Fil|5 ayat"), function(a){ return 'Jumlah ayat surah "'+a+'" adalah?'; }, function(a,b){ return a+' berjumlah '+b+'.'; });
  // rukun iman: generator lama dihapus (pertanyaan sama dengan kunci berbeda)
  // PAI: baris Allah dihapus (bukan Asmaul Husna)
  _add("pai", _p("Wudu|Bersuci dengan air untuk salat;Tayammum|Bersuci dengan debu apabila tidak ada air;Ghusl|Mandi wajib;Istinja|Mencuci kemaluan setelah buang air"), function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addEss("pai", _p("Syahadat|Rukun Islam pertama;Salat|Rukun Islam kedua;Zakat|Rukun Islam ketiga;Puasa|Rukun Islam keempat;Haji|Rukun Islam kelima"), {q:function(a,b){return 'Jelaskan "'+a+'" ('+b+') dengan bahasamu sendiri.';}, sa:function(a,b){return b;}, gg:function(a,b){return 'Penuh: penjelasan '+b+' jelas dan benar.';}, ex:function(a,b){return a+' : '+b+'.';}});

  // ---------- IPA tambahan ----------
  _add("ipa", _p("Tuas|Mesin sederhana untuk mengungkit;Katrol|Mesin sederhana untuk mengangkat;Bidang miring|Mesin sederhana untuk memindahkan benda berat;Roda|Mesin sederhana untuk memperkecil gesekan"), function(a){ return '"'+a+'" adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _add("ipa", _p("Gaya|Tarikan atau dorongan;Magnet|Menarik benda besi;Gesekan|Gaya yang memperlambat gerak;Berat|Gaya tarik Bumi kepada benda"), function(a){ return '"'+a+'" yang tepat adalah?'; }, function(a,b){ return a+' : '+b+'.'; });
  _addRev("ipa", _p("Magnetik|Tertarik magnet;Konduktor|Dapat menghantarkan listrik;Isolator|Tidak dapat menghantarkan listrik;Fleksibel|Mudah ditekuk"), function(a){ return '"'+a+'" berarti?'; }, function(a,b){ return a+' : '+b+'.'; });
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
  _addPairs("bahasa-indonesia", _p("besar|kecil;panjang|pendek;tinggi|rendah;luas|sempit;dalam|luar;berat|ringan;cepat|lambat;baru|lama;muda|tua;kaya|miskin;baik|buruk;jujur|curang;kuat|lemah;panas|dingin;cerah|muram;ramai|sepi;bersih|kotor;rapi|berantakan;terang|gelap;penuh|kosong;terbuka|tertutup;naik|turun;maju|mundur;atas|bawah;depan|belakang;bangkit|rebah;menang|kalah;hidup|mati;senang|sedih;manis|pahit;asam|manis;asin|tawar;basah|kering;keras|lunak;dingin|panas;sehat|sakit;lapar|kenyang;segar|layu;takut|berani;malas|rajin;pelit|dermawan;bodoh|pintar;sunyi|berisik"), function(a){ return 'Antonim dari "'+a+'" adalah?'; }, function(a,b){ return 'Antonim dari '+a+' adalah '+b+'.'; });
  _addPairsRev("bahasa-indonesia", _p("besar|kecil;panjang|pendek;tinggi|rendah;luas|sempit;dalam|luar;berat|ringan;cepat|lambat;baru|lama;muda|tua;kaya|miskin;baik|buruk;jujur|curang;kuat|lemah;cerah|muram;ramai|sepi;bersih|kotor;rapi|berantakan;terang|gelap;penuh|kosong;terbuka|tertutup;naik|turun;maju|mundur;atas|bawah;depan|belakang;bangkit|rebah;menang|kalah;hidup|mati;senang|sedih;manis|pahit;asam|manis;asin|tawar;basah|kering;keras|lunak;dingin|panas;sehat|sakit;lapar|kenyang;segar|layu;takut|berani;malas|rajin;pelit|dermawan;bodoh|pintar;sunyi|berisik"), function(a,b){ return 'Lawan kata dari "'+b+'" adalah?'; }, function(a,b){ return 'Antonim dari '+b+' adalah '+a+'.'; });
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
  // Informatika tujuan kategori — satu dimensi saja agar satu kunci (curated)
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


// =============================================================
// EXPANSION 4 — Soal bergambar (SVG inline, offline)
// Gambar sederhana & jelas: PJOK, Seni, IPA, IPS, MTK, Info, B.Indo,
// B.Inggris, B.Arab, PAI, PPKn, Sejarah. Jawaban terverifikasi umum.
// Format soal gambar: mkq(soal, opsi, kunci, pembahasan, svg)
// app.js me-render q.figure di atas pilihan jawaban.
// buildExam dibungkus agar tiap ujian selalu memuat soal gambar.
// =============================================================
;(function(){
  function _shuf(a){ var x=a.slice(); for(var i=x.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=x[i]; x[i]=x[j]; x[j]=t; } return x; }

  // ---- SVG dasar (viewBox 0 0 200 120) ----
  var S = {
    pushup:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="gerakan push up"><line x1="20" y1="90" x2="180" y2="90" stroke="#111" stroke-width="3"/><circle cx="35" cy="52" r="11" fill="#fff" stroke="#111" stroke-width="3"/><line x1="44" y1="58" x2="140" y2="30" stroke="#111" stroke-width="3"/><line x1="140" y1="30" x2="165" y2="90" stroke="#111" stroke-width="3"/><line x1="52" y1="60" x2="52" y2="90" stroke="#111" stroke-width="3"/><line x1="70" y1="56" x2="70" y2="90" stroke="#111" stroke-width="3"/></svg>',
    ball:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="bola sepak"><circle cx="100" cy="60" r="42" fill="#fff" stroke="#111" stroke-width="3"/><polygon points="100,38 120,52 112,76 88,76 80,52" fill="#111"/><line x1="100" y1="38" x2="100" y2="18" stroke="#111" stroke-width="3"/><line x1="120" y1="52" x2="140" y2="44" stroke="#111" stroke-width="3"/><line x1="112" y1="76" x2="126" y2="96" stroke="#111" stroke-width="3"/><line x1="88" y1="76" x2="74" y2="96" stroke="#111" stroke-width="3"/><line x1="80" y1="52" x2="60" y2="44" stroke="#111" stroke-width="3"/></svg>',
    hoop:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ring basket"><rect x="120" y="10" width="60" height="40" fill="#fff" stroke="#111" stroke-width="3"/><ellipse cx="150" cy="56" rx="22" ry="6" fill="none" stroke="#d35400" stroke-width="3"/><line x1="132" y1="62" x2="138" y2="80" stroke="#111" stroke-width="2"/><line x1="168" y1="62" x2="162" y2="80" stroke="#111" stroke-width="2"/><line x1="150" y1="62" x2="150" y2="82" stroke="#111" stroke-width="2"/><circle cx="105" cy="82" r="16" fill="#e67e22" stroke="#111" stroke-width="3"/><path d="M89 82 H121 M105 66 V98" stroke="#111" stroke-width="2"/></svg>',
    volley:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="net voli"><line x1="25" y1="20" x2="25" y2="100" stroke="#111" stroke-width="4"/><line x1="175" y1="20" x2="175" y2="100" stroke="#111" stroke-width="4"/><rect x="25" y="30" width="150" height="45" fill="#fff" stroke="#111" stroke-width="3"/><path d="M25 45 H175 M25 60 H175 M60 30 V75 M100 30 V75 M140 30 V75" stroke="#111" stroke-width="1.5"/><line x1="40" y1="100" x2="160" y2="100" stroke="#111" stroke-width="3"/></svg>',
    shuttlecock:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kok bulu tangkis"><path d="M100 100 L70 30 M100 100 L100 25 M100 100 L130 30" stroke="#111" stroke-width="3"/><path d="M70 30 L85 45 M100 25 L100 45 M130 30 L115 45" stroke="#111" stroke-width="2"/><path d="M82 100 Q100 112 118 100 L118 88 L82 88 Z" fill="#e74c3c" stroke="#111" stroke-width="3"/></svg>',
    track:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="lintasan lari"><rect x="20" y="25" width="160" height="70" rx="35" fill="#fff" stroke="#c0392b" stroke-width="4"/><rect x="35" y="40" width="130" height="40" rx="20" fill="none" stroke="#c0392b" stroke-width="2"/><line x1="100" y1="25" x2="100" y2="40" stroke="#111" stroke-width="3"/><line x1="100" y1="80" x2="100" y2="95" stroke="#111" stroke-width="3"/></svg>',
    warmup:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pemanasan"><circle cx="100" cy="28" r="10" fill="#fff" stroke="#111" stroke-width="3"/><line x1="100" y1="38" x2="100" y2="72" stroke="#111" stroke-width="3"/><line x1="100" y1="48" x2="70" y2="20" stroke="#111" stroke-width="3"/><line x1="100" y1="48" x2="130" y2="20" stroke="#111" stroke-width="3"/><line x1="100" y1="72" x2="82" y2="98" stroke="#111" stroke-width="3"/><line x1="100" y1="72" x2="118" y2="98" stroke="#111" stroke-width="3"/></svg>',
    dumbbell:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="dumbbell"><rect x="30" y="35" width="18" height="50" fill="#7f8c8d" stroke="#111" stroke-width="3"/><rect x="52" y="50" width="12" height="20" fill="#95a5a6" stroke="#111" stroke-width="3"/><line x1="64" y1="60" x2="136" y2="60" stroke="#111" stroke-width="5"/><rect x="136" y="50" width="12" height="20" fill="#95a5a6" stroke="#111" stroke-width="3"/><rect x="152" y="35" width="18" height="50" fill="#7f8c8d" stroke="#111" stroke-width="3"/></svg>',
    pool:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kolam renang"><rect x="15" y="25" width="170" height="70" fill="#85c1e9" stroke="#111" stroke-width="3"/><path d="M15 50 H185 M15 70 H185" stroke="#fff" stroke-width="2"/><path d="M50 25 V95 M100 25 V95 M150 25 V95" stroke="#fff" stroke-width="2"/><polyline points="60,40 75,30 90,40" fill="none" stroke="#111" stroke-width="3"/></svg>',
    glove:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="sarung tinju"><path d="M60 95 L60 45 Q60 15 95 15 Q130 15 130 45 L130 60 Q145 65 140 80 Q135 95 115 95 Z" fill="#e74c3c" stroke="#111" stroke-width="3"/><rect x="55" y="88" width="80" height="16" fill="#fff" stroke="#111" stroke-width="3"/></svg>',
    angklung:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="angklung"><line x1="30" y1="20" x2="170" y2="20" stroke="#111" stroke-width="4"/><line x1="45" y1="20" x2="45" y2="95" stroke="#111" stroke-width="3"/><line x1="155" y1="20" x2="155" y2="95" stroke="#111" stroke-width="3"/><rect x="65" y="30" width="16" height="55" fill="#f1c40f" stroke="#111" stroke-width="3"/><rect x="92" y="30" width="16" height="65" fill="#f1c40f" stroke="#111" stroke-width="3"/><rect x="119" y="30" width="16" height="48" fill="#f1c40f" stroke="#111" stroke-width="3"/></svg>',
    gong:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="gong"><circle cx="100" cy="60" r="45" fill="#f9e79f" stroke="#111" stroke-width="3"/><circle cx="100" cy="60" r="14" fill="#f1c40f" stroke="#111" stroke-width="3"/><line x1="100" y1="15" x2="100" y2="5" stroke="#111" stroke-width="3"/></svg>',
    kawung:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="motif kawung"><ellipse cx="70" cy="45" rx="28" ry="20" fill="#8e44ad" stroke="#111" stroke-width="3"/><ellipse cx="130" cy="45" rx="28" ry="20" fill="#8e44ad" stroke="#111" stroke-width="3"/><ellipse cx="70" cy="80" rx="28" ry="20" fill="#8e44ad" stroke="#111" stroke-width="3"/><ellipse cx="130" cy="80" rx="28" ry="20" fill="#8e44ad" stroke="#111" stroke-width="3"/></svg>',
    mega:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="mega mendung"><path d="M25 85 Q25 55 55 55 Q60 35 90 35 Q120 35 125 55 Q155 55 155 85 Z" fill="#85c1e9" stroke="#111" stroke-width="3"/><path d="M40 90 Q70 75 100 90 Q130 75 160 90" fill="none" stroke="#2471a3" stroke-width="3"/></svg>',
    saman:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tari saman"><g stroke="#111" stroke-width="3"><circle cx="40" cy="35" r="8" fill="#fff"/><circle cx="75" cy="35" r="8" fill="#fff"/><circle cx="110" cy="35" r="8" fill="#fff"/><circle cx="145" cy="35" r="8" fill="#fff"/><path d="M40 43 L40 68 M75 43 L75 68 M110 43 L110 68 M145 43 L145 68"/><path d="M40 50 L25 30 M40 50 L55 30 M75 50 L60 30 M75 50 L90 30 M110 50 L95 30 M110 50 L125 30 M145 50 L130 30 M145 50 L160 30"/></g></svg>',
    gadang:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="rumah gadang"><polygon points="30,55 60,20 90,55" fill="#c0392b" stroke="#111" stroke-width="3"/><polygon points="75,55 110,15 145,55" fill="#c0392b" stroke="#111" stroke-width="3"/><polygon points="120,55 150,28 180,55" fill="#c0392b" stroke="#111" stroke-width="3"/><rect x="45" y="55" width="120" height="40" fill="#f5b041" stroke="#111" stroke-width="3"/><line x1="70" y1="55" x2="70" y2="95" stroke="#111" stroke-width="2"/><line x1="105" y1="55" x2="105" y2="95" stroke="#111" stroke-width="2"/><line x1="140" y1="55" x2="140" y2="95" stroke="#111" stroke-width="2"/></svg>',
    wayang:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="wayang kulit"><circle cx="100" cy="28" r="14" fill="#7d6608" stroke="#111" stroke-width="3"/><polygon points="86,18 94,4 100,16 106,4 114,18" fill="#f1c40f" stroke="#111" stroke-width="2"/><path d="M100 42 L84 78 L92 78 L100 62 L108 78 L116 78 Z" fill="#7d6608" stroke="#111" stroke-width="3"/><line x1="88" y1="55" x2="55" y2="40" stroke="#111" stroke-width="3"/><line x1="112" y1="55" x2="145" y2="40" stroke="#111" stroke-width="3"/></svg>',
    kendang:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kendang"><path d="M60 30 L140 30 L125 90 L75 90 Z" fill="#a04000" stroke="#111" stroke-width="3"/><ellipse cx="100" cy="30" rx="40" ry="10" fill="#f5e6c8" stroke="#111" stroke-width="3"/><path d="M70 35 L85 85 M130 35 L115 85" stroke="#111" stroke-width="2"/></svg>',
    kecak:'<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tari kecak"><g stroke="#111" stroke-width="3"><circle cx="100" cy="26" r="8" fill="#fff"/><circle cx="45" cy="55" r="8" fill="#fff"/><circle cx="155" cy="55" r="8" fill="#fff"/><circle cx="45" cy="90" r="8" fill="#fff"/><circle cx="155" cy="90" r="8" fill="#fff"/><circle cx="100" cy="95" r="8" fill="#fff"/><path d="M45 62 L85 70 M155 62 L115 70 M45 97 L85 88 M155 97 L115 88 M100 34 L100 87"/></g></svg>'
  };
  S.thermo='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="termometer"><rect x="88" y="10" width="24" height="70" rx="12" fill="#fff" stroke="#111" stroke-width="3"/><rect x="94" y="40" width="12" height="40" fill="#e74c3c"/><circle cx="100" cy="92" r="16" fill="#e74c3c" stroke="#111" stroke-width="3"/><line x1="80" y1="25" x2="88" y2="25" stroke="#111" stroke-width="2"/><line x1="80" y1="45" x2="88" y2="45" stroke="#111" stroke-width="2"/></svg>';
  S.magnet='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="magnet"><path d="M60 20 V60 Q60 85 85 85 Q110 85 110 60 V20" fill="none" stroke="#e74c3c" stroke-width="18"/><path d="M60 20 V32 M110 20 V32" stroke="#fff" stroke-width="18"/><text x="52" y="16" font-size="16" font-weight="bold">N</text><text x="102" y="16" font-size="16" font-weight="bold">S</text></svg>';
  S.plant='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tumbuhan"><line x1="20" y1="100" x2="180" y2="100" stroke="#111" stroke-width="3"/><line x1="100" y1="100" x2="100" y2="45" stroke="#27ae60" stroke-width="4"/><path d="M100 60 Q75 45 70 30 Q95 35 100 60 M100 50 Q125 35 130 20 Q105 25 100 50" fill="#27ae60" stroke="#111" stroke-width="2"/><path d="M100 100 L80 112 M100 100 L120 112 M100 100 L100 115" stroke="#8d6e63" stroke-width="3"/><circle cx="100" cy="18" r="10" fill="#f39c12" stroke="#111" stroke-width="3"/></svg>';
  S.cycle='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="siklus air"><circle cx="35" cy="25" r="14" fill="#f1c40f" stroke="#111" stroke-width="3"/><path d="M145 25 Q145 12 160 12 Q175 12 175 25 Q185 25 185 35 L135 35 Q135 25 145 25" fill="#bdc3c7" stroke="#111" stroke-width="3"/><path d="M150 45 L145 58 M165 45 L160 58 M180 45 L175 58" stroke="#2471a3" stroke-width="3"/><polygon points="35,100 70,55 105,100" fill="#27ae60" stroke="#111" stroke-width="3"/><path d="M125 95 Q150 95 150 75 Q150 60 135 60" fill="none" stroke="#2471a3" stroke-width="3"/><polygon points="135,62 129,72 141,72" fill="#2471a3"/><rect x="130" y="88" width="55" height="18" fill="#85c1e9" stroke="#111" stroke-width="3"/></svg>';
  S.saturn='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="saturnus"><circle cx="100" cy="60" r="30" fill="#f9e79f" stroke="#111" stroke-width="3"/><ellipse cx="100" cy="60" rx="62" ry="16" fill="none" stroke="#c39bd3" stroke-width="6"/><path d="M85 55 Q100 50 115 55" stroke="#d4ac0d" stroke-width="3" fill="none"/></svg>';
  S.circuit='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="rangkaian listrik"><rect x="30" y="30" width="140" height="60" rx="8" fill="none" stroke="#111" stroke-width="3"/><rect x="85" y="22" width="30" height="16" fill="#e74c3c" stroke="#111" stroke-width="3"/><circle cx="100" cy="98" r="12" fill="#f9e79f" stroke="#111" stroke-width="3"/><line x1="100" y1="38" x2="100" y2="86" stroke="#111" stroke-width="3"/><text x="119" y="34" font-size="14">+</text><text x="122" y="33" font-size="12">-</text></svg>';
  S.scale='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="neraca"><line x1="20" y1="30" x2="180" y2="30" stroke="#111" stroke-width="3"/><polygon points="100,30 85,65 115,65" fill="#7f8c8d" stroke="#111" stroke-width="3"/><line x1="25" y1="30" x2="15" y2="55" stroke="#111" stroke-width="2"/><line x1="25" y1="30" x2="35" y2="55" stroke="#111" stroke-width="2"/><path d="M10 55 Q25 68 40 55" fill="#f5b041" stroke="#111" stroke-width="3"/><line x1="175" y1="30" x2="165" y2="55" stroke="#111" stroke-width="2"/><line x1="175" y1="30" x2="185" y2="55" stroke="#111" stroke-width="2"/><path d="M160 55 Q175 68 190 55" fill="#f5b041" stroke="#111" stroke-width="3"/></svg>';
  S.micro='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="mikroskop"><rect x="80" y="15" width="14" height="22" fill="#111"/><rect x="72" y="37" width="30" height="42" fill="#5dade2" stroke="#111" stroke-width="3"/><line x1="87" y1="79" x2="87" y2="92" stroke="#111" stroke-width="3"/><rect x="55" y="92" width="65" height="10" fill="#7f8c8d" stroke="#111" stroke-width="3"/><circle cx="87" cy="62" r="6" fill="#fff" stroke="#111" stroke-width="2"/></svg>';
  S.flask='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tabung reaksi"><path d="M85 15 H115 V55 L130 95 H70 L85 55 Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M78 70 H122 L127 90 H73 Z" fill="#85c1e9"/><circle cx="95" cy="80" r="4" fill="#fff"/><circle cx="108" cy="84" r="3" fill="#fff"/></svg>';
  S.leaf='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="fotosintesis"><circle cx="165" cy="30" r="16" fill="#f1c40f" stroke="#111" stroke-width="3"/><path d="M165 5 V-2 M165 14 V8 M165 52 V46 M140 30 H134 M146 30 H152 M184 30 H190" stroke="#f39c12" stroke-width="3"/><path d="M45 95 Q45 40 95 25 Q110 70 70 92 Q55 100 45 95" fill="#27ae60" stroke="#111" stroke-width="3"/><path d="M50 90 Q70 60 92 30" stroke="#111" stroke-width="2" fill="none"/><path d="M120 105 Q145 90 175 95" stroke="#2471a3" stroke-width="3" fill="none"/><polygon points="175,95 165,90 165,100" fill="#2471a3"/></svg>';
  S.mapID='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="peta indonesia"><polygon points="18,35 50,22 62,38 55,70 28,68 16,50" fill="#f9e79f" stroke="#111" stroke-width="2"/><polygon points="25,82 95,78 100,92 30,95" fill="#f5b041" stroke="#111" stroke-width="2"/><polygon points="110,28 145,28 150,68 118,75 108,50" fill="#a9dfbf" stroke="#111" stroke-width="2"/><polygon points="155,55 168,62 165,82 152,80" fill="#85c1e9" stroke="#111" stroke-width="2"/><polygon points="172,88 195,88 190,108 170,105" fill="#e6b0aa" stroke="#111" stroke-width="2"/></svg>';
  S.compass='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kompas"><circle cx="100" cy="60" r="42" fill="#fff" stroke="#111" stroke-width="3"/><polygon points="100,25 108,60 92,60" fill="#e74c3c" stroke="#111" stroke-width="2"/><polygon points="100,95 92,60 108,60" fill="#7f8c8d" stroke="#111" stroke-width="2"/><text x="93" y="20" font-size="16" font-weight="bold">N</text><text x="100" y="106" font-size="14">S</text><text x="150" y="65" font-size="14">E</text><text x="42" y="65" font-size="14">W</text></svg>';
  S.globe='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="globe"><circle cx="100" cy="60" r="42" fill="#85c1e9" stroke="#111" stroke-width="3"/><ellipse cx="100" cy="60" rx="42" ry="14" fill="none" stroke="#27ae60" stroke-width="3"/><line x1="100" y1="18" x2="100" y2="102" stroke="#27ae60" stroke-width="2"/><ellipse cx="100" cy="60" rx="14" ry="42" fill="none" stroke="#27ae60" stroke-width="2"/></svg>';
  S.volcano='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="gunung berapi"><polygon points="40,100 85,42 115,42 160,100" fill="#7f8c8d" stroke="#111" stroke-width="3"/><path d="M85 42 L100 58 L115 42" fill="#e74c3c" stroke="#111" stroke-width="2"/><path d="M92 35 Q88 20 96 15 Q104 8 112 14" fill="none" stroke="#7f8c8d" stroke-width="4"/></svg>';
  S.river='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="sungai"><polygon points="20,100 55,35 90,100" fill="#a9dfbf" stroke="#111" stroke-width="3"/><path d="M55 40 Q70 70 95 75 Q125 80 150 70" fill="none" stroke="#2471a3" stroke-width="4"/><rect x="150" y="55" width="40" height="45" fill="#85c1e9" stroke="#111" stroke-width="3"/><circle cx="160" cy="22" r="10" fill="#f1c40f" stroke="#111" stroke-width="2"/></svg>';
  S.terraces='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="sawah bertingkat"><path d="M10 95 L60 75 L110 85 L190 60" fill="none" stroke="#27ae60" stroke-width="4"/><path d="M10 105 L70 92 L120 100 L190 78" fill="none" stroke="#27ae60" stroke-width="4"/><path d="M10 115 L80 108 L130 115 L190 98" fill="none" stroke="#27ae60" stroke-width="4"/><circle cx="165" cy="25" r="12" fill="#f1c40f" stroke="#111" stroke-width="3"/></svg>';
  S.ship='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kapal"><path d="M40 75 L160 75 L145 100 L55 100 Z" fill="#5dade2" stroke="#111" stroke-width="3"/><rect x="75" y="48" width="50" height="27" fill="#fff" stroke="#111" stroke-width="3"/><rect x="85" y="32" width="30" height="16" fill="#f5b041" stroke="#111" stroke-width="3"/><path d="M15 108 Q35 100 55 108 Q75 116 95 108 Q115 100 135 108 Q155 116 175 108" fill="none" stroke="#2471a3" stroke-width="3"/></svg>';
  S.triR='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="segitiga siku siku"><polygon points="40,95 40,30 150,95" fill="#d6eaf8" stroke="#111" stroke-width="3"/><rect x="40" y="80" width="15" height="15" fill="none" stroke="#111" stroke-width="3"/></svg>';
  S.circleR='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="lingkaran"><circle cx="100" cy="60" r="42" fill="#fef9e7" stroke="#111" stroke-width="3"/><circle cx="100" cy="60" r="5" fill="#111"/><line x1="100" y1="60" x2="135" y2="35" stroke="#e74c3c" stroke-width="4"/></svg>';
  S.bars='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="diagram batang"><line x1="25" y1="100" x2="175" y2="100" stroke="#111" stroke-width="3"/><line x1="25" y1="100" x2="25" y2="15" stroke="#111" stroke-width="3"/><rect x="45" y="55" width="28" height="45" fill="#5dade2" stroke="#111" stroke-width="2"/><rect x="85" y="25" width="28" height="75" fill="#e74c3c" stroke="#111" stroke-width="2"/><rect x="125" y="65" width="28" height="35" fill="#27ae60" stroke="#111" stroke-width="2"/></svg>';
  S.square='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="persegi"><rect x="55" y="20" width="90" height="80" fill="#d6eaf8" stroke="#111" stroke-width="3"/></svg>';
  S.clock='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="jam"><circle cx="100" cy="60" r="42" fill="#fff" stroke="#111" stroke-width="3"/><line x1="100" y1="60" x2="100" y2="28" stroke="#111" stroke-width="4"/><line x1="100" y1="60" x2="128" y2="60" stroke="#e74c3c" stroke-width="4"/><circle cx="100" cy="60" r="4" fill="#111"/><line x1="100" y1="22" x2="100" y2="30" stroke="#111" stroke-width="2"/><line x1="100" y1="90" x2="100" y2="98" stroke="#111" stroke-width="2"/><line x1="62" y1="60" x2="70" y2="60" stroke="#111" stroke-width="2"/><line x1="130" y1="60" x2="138" y2="60" stroke="#111" stroke-width="2"/></svg>';
  S.cube='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kubus"><polygon points="60,35 110,15 160,35 160,85 110,105 60,85" fill="#d6eaf8" stroke="#111" stroke-width="3"/><polyline points="60,35 110,55 160,35" fill="none" stroke="#111" stroke-width="3"/><line x1="110" y1="55" x2="110" y2="105" stroke="#111" stroke-width="3"/></svg>';
  S.kbd='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="keyboard"><rect x="25" y="38" width="150" height="50" rx="8" fill="#fff" stroke="#111" stroke-width="3"/><path d="M40 50 H160 M40 64 H160 M40 78 H160" stroke="#7f8c8d" stroke-width="2"/><path d="M60 50 V78 M85 50 V78 M110 50 V78 M135 50 V78" stroke="#7f8c8d" stroke-width="2"/><rect x="70" y="66" width="60" height="9" fill="#7f8c8d"/></svg>';
  S.mouse='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="mouse"><path d="M80 25 Q100 15 120 25 L125 85 Q100 100 75 85 Z" fill="#fff" stroke="#111" stroke-width="3"/><line x1="100" y1="25" x2="100" y2="50" stroke="#111" stroke-width="2"/><rect x="95" y="32" width="10" height="14" fill="#7f8c8d"/><path d="M100 25 Q100 10 120 10" fill="none" stroke="#111" stroke-width="2"/></svg>';
  S.monitor='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="monitor"><rect x="45" y="20" width="110" height="70" fill="#000" stroke="#111" stroke-width="3"/><rect x="52" y="27" width="96" height="56" fill="#85c1e9"/><rect x="135" y="92" width="30" height="10" fill="#7f8c8d" stroke="#111" stroke-width="2"/><rect x="160" y="15" width="18" height="65" fill="#5dade2" stroke="#111" stroke-width="2"/></svg>';
  S.folder='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="folder"><path d="M30 35 H80 L95 50 H170 V95 H30 Z" fill="#f1c40f" stroke="#111" stroke-width="3"/></svg>';
  S.bookO='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="buku terbuka"><path d="M30 35 Q65 22 100 35 L100 90 Q65 77 30 90 Z" fill="#fff" stroke="#111" stroke-width="3"/><path d="M170 35 Q135 22 100 35 L100 90 Q135 77 170 90 Z" fill="#fff" stroke="#111" stroke-width="3"/><line x1="100" y1="35" x2="100" y2="90" stroke="#111" stroke-width="3"/></svg>';
  S.qt='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tanda tanya"><rect x="35" y="20" width="130" height="60" rx="12" fill="#d6eaf8" stroke="#111" stroke-width="3"/><polygon points="85,80 115,80 100,100" fill="#d6eaf8" stroke="#111" stroke-width="3"/><text x="82" y="66" font-size="42" font-weight="bold">?</text></svg>';
  S.apple='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="apel"><circle cx="100" cy="68" r="38" fill="#e74c3c" stroke="#111" stroke-width="3"/><path d="M100 30 Q105 15 120 22 Q115 32 100 30" fill="#27ae60" stroke="#111" stroke-width="2"/><line x1="100" y1="30" x2="100" y2="14" stroke="#111" stroke-width="3"/></svg>';
  S.cat='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kucing"><circle cx="100" cy="62" r="38" fill="#f9e79f" stroke="#111" stroke-width="3"/><polygon points="70,35 75,12 92,28" fill="#f9e79f" stroke="#111" stroke-width="3"/><polygon points="130,35 125,12 108,28" fill="#f9e79f" stroke="#111" stroke-width="3"/><circle cx="85" cy="58" r="4" fill="#111"/><circle cx="115" cy="58" r="4" fill="#111"/><path d="M92 72 Q100 78 108 72" fill="none" stroke="#111" stroke-width="2"/></svg>';
  S.house='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="rumah"><polygon points="50,55 100,20 150,55" fill="#c0392b" stroke="#111" stroke-width="3"/><rect x="62" y="55" width="76" height="45" fill="#f5b041" stroke="#111" stroke-width="3"/><rect x="88" y="75" width="24" height="25" fill="#8d6e63" stroke="#111" stroke-width="2"/></svg>';
  S.sun='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="matahari"><circle cx="100" cy="60" r="28" fill="#f1c40f" stroke="#111" stroke-width="3"/><path d="M100 12 V26 M100 94 V108 M52 60 H66 M134 60 H148 M66 26 L76 36 M124 84 L134 94 M134 26 L124 36 M76 84 L66 94" stroke="#f39c12" stroke-width="4"/></svg>';
  S.fish='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ikan"><ellipse cx="95" cy="60" rx="52" ry="26" fill="#5dade2" stroke="#111" stroke-width="3"/><polygon points="145,60 175,40 175,80" fill="#5dade2" stroke="#111" stroke-width="3"/><circle cx="75" cy="55" r="5" fill="#111"/><path d="M55 62 Q65 66 75 62" stroke="#111" stroke-width="2" fill="none"/></svg>';
  S.book2='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="buku"><rect x="55" y="20" width="90" height="80" fill="#27ae60" stroke="#111" stroke-width="3"/><rect x="55" y="20" width="14" height="80" fill="#1e8449" stroke="#111" stroke-width="2"/><line x1="82" y1="38" x2="130" y2="38" stroke="#fff" stroke-width="3"/><line x1="82" y1="52" x2="130" y2="52" stroke="#fff" stroke-width="3"/></svg>';
  S.mosque='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="masjid"><path d="M70 95 V60 Q100 20 130 60 V95 Z" fill="#fff" stroke="#111" stroke-width="3"/><rect x="30" y="70" width="12" height="25" fill="#fff" stroke="#111" stroke-width="3"/><polygon points="36,58 42,70 30,70" fill="#27ae60" stroke="#111" stroke-width="2"/><rect x="158" y="70" width="12" height="25" fill="#fff" stroke="#111" stroke-width="3"/><polygon points="164,58 170,70 158,70" fill="#27ae60" stroke="#111" stroke-width="2"/><path d="M100 18 A10 10 0 1 0 100 38 A8 8 0 1 1 100 18" fill="#f1c40f" stroke="#111" stroke-width="2"/></svg>';
  S.pen='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pena"><polygon points="115,20 145,50 80,95 55,100 60,75" fill="#e74c3c" stroke="#111" stroke-width="3"/><line x1="115" y1="20" x2="145" y2="50" stroke="#111" stroke-width="3"/><circle cx="130" cy="35" r="5" fill="#fff" stroke="#111" stroke-width="2"/></svg>';
  S.kaaba='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kab bump"><rect x="55" y="25" width="90" height="70" fill="#111" stroke="#111" stroke-width="3"/><rect x="55" y="40" width="90" height="12" fill="#f1c40f"/></svg>';
  S.tasbih='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="tasbih"><g fill="#27ae60" stroke="#111" stroke-width="2"><circle cx="100" cy="25" r="8"/><circle cx="130" cy="35" r="8"/><circle cx="150" cy="58" r="8"/><circle cx="145" cy="85" r="8"/><circle cx="120" cy="100" r="8"/><circle cx="80" cy="100" r="8"/><circle cx="55" cy="85" r="8"/><circle cx="50" cy="58" r="8"/><circle cx="70" cy="35" r="8"/></g></svg>';
  S.lantern='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="lentera"><path d="M45 30 A18 18 0 1 0 45 66 A14 14 0 1 1 45 30" fill="#f1c40f" stroke="#111" stroke-width="3"/><rect x="115" y="28" width="28" height="42" rx="6" fill="#e74c3c" stroke="#111" stroke-width="3"/><line x1="129" y1="28" x2="129" y2="14" stroke="#111" stroke-width="3"/><rect x="112" y="70" width="34" height="8" fill="#f1c40f" stroke="#111" stroke-width="2"/></svg>';
  S.star='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="bintang"><circle cx="100" cy="60" r="42" fill="#fff" stroke="#111" stroke-width="3"/><polygon points="100,28 109,52 134,52 114,67 122,92 100,76 78,92 86,67 66,52 91,52" fill="#111"/></svg>';
  S.flag='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="bendera"><line x1="40" y1="15" x2="40" y2="105" stroke="#111" stroke-width="4"/><rect x="40" y="18" width="110" height="24" fill="#e74c3c" stroke="#111" stroke-width="3"/><rect x="40" y="42" width="110" height="24" fill="#fff" stroke="#111" stroke-width="3"/></svg>';
  S.ballot='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kotak suara"><rect x="55" y="45" width="90" height="55" fill="#5dade2" stroke="#111" stroke-width="3"/><rect x="82" y="28" width="36" height="22" fill="#fff" stroke="#111" stroke-width="3"/><line x1="95" y1="45" x2="105" y2="45" stroke="#111" stroke-width="3"/></svg>';
  S.monas='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="monas"><polygon points="90,105 96,35 104,35 110,105" fill="#f1c40f" stroke="#111" stroke-width="3"/><path d="M92 35 Q100 10 108 35 Z" fill="#e74c3c" stroke="#111" stroke-width="2"/><rect x="70" y="105" width="60" height="8" fill="#7f8c8d" stroke="#111" stroke-width="3"/></svg>';
  S.pinisi='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="kapal pinisi"><path d="M45 80 L155 80 L140 102 L60 102 Z" fill="#8d6e63" stroke="#111" stroke-width="3"/><line x1="100" y1="80" x2="100" y2="18" stroke="#111" stroke-width="3"/><polygon points="100,22 132,70 100,70" fill="#fff" stroke="#111" stroke-width="2"/><polygon points="100,30 72,70 100,70" fill="#f5b041" stroke="#111" stroke-width="2"/><path d="M15 110 Q35 102 55 110 Q75 118 95 110 Q115 102 135 110 Q155 118 175 110" fill="none" stroke="#2471a3" stroke-width="3"/></svg>';
  S.timeline='<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="garis waktu"><line x1="20" y1="65" x2="175" y2="65" stroke="#111" stroke-width="4"/><polygon points="175,65 160,58 160,72" fill="#111"/><circle cx="50" cy="65" r="9" fill="#e74c3c" stroke="#111" stroke-width="3"/><circle cx="100" cy="65" r="9" fill="#f1c40f" stroke="#111" stroke-width="3"/><circle cx="150" cy="65" r="9" fill="#27ae60" stroke="#111" stroke-width="3"/><line x1="50" y1="56" x2="50" y2="35" stroke="#111" stroke-width="2"/><line x1="100" y1="56" x2="100" y2="95" stroke="#111" stroke-width="2"/><line x1="150" y1="56" x2="150" y2="35" stroke="#111" stroke-width="2"/></svg>';
  // ---- Data soal gambar: [stem, opsi, kunci, pembahasan, svg] ----
  function R(stem,opts,ok,ex,svg){ return [stem,opts,ok,ex,svg]; }
  var IMG_RAW = {
    "pjok":[
      R("Gambar ini menunjukkan gerakan tubuh dengan posisi badan lurus dan bertumpu pada tangan, mendorong badan naik-turun. Gerakan tersebut adalah?",["Push-up","Sit-up","Squat","Pull-up"],0,"Push-up dilakukan dengan bertumpu pada tangan dan mendorong badan naik-turun.",S.pushup),
      R("Bola pada gambar mempunyai pola segi lima hitam dan dipakai dalam olahraga lapangan 11 lawan 11. Bola tersebut adalah bola?",["Sepak bola","Bola basket","Bola voli","Bulu tangkis"],0,"Bola berpola segi lima adalah bola sepak.",S.ball),
      R("Gambar ini menunjukkan papan dan ring untuk memasukkan bola ke keranjang. Peralatan tersebut dipakai dalam olahraga?",["Bola basket","Bola voli","Sepak bola","Futsal"],0,"Ring dan papan adalah peralatan bola basket.",S.hoop),
      R("Gambar jaring/net yang membagi lapangan menjadi dua sisi ini dipakai dalam olahraga?",["Bola voli","Sepak bola","Bola basket","Karate"],0,"Net membagi lapangan voli menjadi dua sisi.",S.volley),
      R("Gambar ini menunjukkan kok dengan bulu dan penutup karet yang dipukul dengan raket. Peralatan tersebut dipakai dalam olahraga?",["Bulu tangkis","Tenis meja","Tenis lapangan","Golf"],0,"Kok bulu tangkis dipukul dengan raket.",S.shuttlecock),
      R("Gambar lintasan berbentuk oval dengan garis lari ini dipakai untuk olahraga?",["Atletik lari","Renang","Senam lantai","Angkat besi"],0,"Lintasan oval dipakai untuk lari atletik.",S.track),
      R("Gambar orang berdiri dengan kedua tangan terangkat ke atas menunjukkan aktivitas sebelum berolahraga yang bertujuan menyiapkan tubuh. Aktivitas tersebut adalah?",["Pemanasan","Makan siang","Tidur siang","Menonton TV"],0,"Gerakan tangan terangkat adalah pemanasan sebelum olahraga.",S.warmup),
      R("Gambar alat ini dengan batang dan beban di kedua ujung dipakai untuk melatih?",["Kekuatan otot","Kelenturan saja tanpa otot","Hafalan","Keseimbangan menimbang"],0,"Barbel/dumbbell melatih kekuatan otot.",S.dumbbell),
      R("Gambar kolam dengan garis tali pembatas ini dipakai untuk olahraga?",["Renang","Sepak bola","Bola basket","Bola voli"],0,"Kolam dengan tali pembatas dipakai untuk renang.",S.pool),
      R("Gambar sarung tangan besar berwarna merah ini dipakai untuk melindungi tangan dalam olahraga?",["Tinju","Renang","Senam","Lari"],0,"Sarung tinju melindungi tangan petinju.",S.glove)
    ],
    "seni-budaya":[
      R("Alat musik pada gambar terbuat dari bambu yang digantung dan digoyang, berasal dari Jawa Barat. Alat tersebut adalah?",["Angklung","Gong","Suling","Kecapi"],0,"Angklung terbuat dari bambu dan digoyang.",S.angklung),
      R("Alat musik pukul berbentuk lingkaran besar dengan tonjolan di tengah pada gambar adalah?",["Gong","Suling","Terompet","Kecapi"],0,"Gong adalah alat pukul berbentuk lingkaran.",S.gong),
      R("Motif batik pada gambar berbentuk empat bulatan seperti bunga adalah motif?",["Kawung","Mega Mendung","Parang","Truntum"],0,"Motif empat bulatan adalah Kawung.",S.kawung),
      R("Motif batik asal Cirebon yang berbentuk awan berlapis pada gambar adalah?",["Mega Mendung","Parang","Kawung","Sekar Jagad"],0,"Motif awan Cirebon adalah Mega Mendung.",S.mega),
      R("Tarian kompak tanpa alat musik dengan tepukan tangan pada gambar berasal dari Aceh. Tarian tersebut adalah?",["Tari Saman","Tari Kecak","Tari Piring","Tari Pendet"],0,"Tari Saman Aceh kompak dengan tepuk tangan.",S.saman),
      R("Rumah adat Minangkabau dengan atap lancip bergonjong pada gambar adalah?",["Rumah Gadang","Joglo","Tongkonan","Honai"],0,"Rumah Gadang adalah rumah adat Minangkabau.",S.gadang),
      R("Pertunjukan seni tradisional Jawa yang menggunakan boneka kulit dan seorang dalang pada gambar adalah?",["Wayang kulit","Ludruk","Ketoprak","Lenong"],0,"Wayang kulit memakai boneka kulit dan dalang.",S.wayang),
      R("Alat musik pukul bentuk drum yang dimainkan dengan tangan pada gambar adalah?",["Kendang","Angklung","Suling","Bonang"],0,"Kendang adalah drum kecil dimainkan dengan tangan.",S.kendang),
      R("Tari dari Bali yang dilakukan banyak penari duduk melingkar sambil mengucapkan cak pada gambar adalah?",["Tari Kecak","Tari Saman","Tari Jaipong","Tari Topeng"],0,"Tari Kecak Bali dilakukan melingkar dengan ucapan cak.",S.kecak)
    ],
    "ipa":[
      R("Alat pada gambar dengan tabung kaca dan cairan merah dipakai untuk mengukur?",["Suhu","Tekanan udara","Jarak","Massa"],0,"Termometer mengukur suhu.",S.thermo),
      R("Gambar magnet berbentuk U mempunyai dua kutub yaitu?",["Utara dan Selatan","Atas dan bawah","Merah dan biru","Depan dan belakang"],0,"Magnet U mempunyai kutub Utara dan Selatan.",S.magnet),
      R("Bagian tumbuhan pada gambar yang berada di dalam tanah dan menyerap air adalah?",["Akar","Daun","Bunga","Buah"],0,"Akar berada di tanah dan menyerap air.",S.plant),
      R("Gambar ini menunjukkan matahari, awan, hujan, gunung, dan danau yang saling berhubungan. Gambar ini menunjukkan siklus?",["Air","Karbon","Oksigen","Makanan"],0,"Siklus air meliputi penguapan, awan, hujan, dan danau.",S.cycle),
      R("Planet pada gambar yang mempunyai cincin indah mengelilinginya adalah?",["Saturnus","Merkurius","Venus","Mars"],0,"Saturnus terkenal dengan cincinnya.",S.saturn),
      R("Komponen pada gambar yang berfungsi sebagai sumber energi listrik dalam rangkaian adalah?",["Baterai","Bohlam","Kabel","Dudukan"],0,"Baterai adalah sumber energi listrik.",S.circuit),
      R("Alat pada gambar dengan dua piringan gantung dipakai untuk mengukur?",["Massa","Suhu","Panjang","Waktu"],0,"Neraca mengukur massa.",S.scale),
      R("Alat pada gambar dipakai untuk melihat benda yang sangat kecil adalah?",["Mikroskop","Teropong","Kompas","Termometer"],0,"Mikroskop melihat benda sangat kecil.",S.micro),
      R("Gambar tabung berisi cairan pada gambar dipakai untuk?",["Mencampur dan menyimpan cairan","Mengukur jarak","Menimbang benda","Melihat jauh"],0,"Tabung reaksi untuk mencampur cairan.",S.flask),
      R("Gambar daun bersama matahari menunjukkan proses tumbuhan membuat makanan yang disebut?",["Fotosintesis","Respirasi hewan","Migrasi","Hibernasi"],0,"Daun dan matahari adalah fotosintesis.",S.leaf)
    ],
    "ips":[
      R("Gambar peta ini menunjukkan wilayah negara kepulauan dengan lima pulau besar yaitu Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua. Negara tersebut adalah?",["Indonesia","Malaysia","Filipina","Thailand"],0,"Lima pulau besar adalah wilayah Indonesia.",S.mapID),
      R("Pada kompas pada gambar, arah yang ditunjuk jarum merah ke atas dengan huruf N adalah arah?",["Utara","Selatan","Timur","Barat"],0,"Huruf N pada kompas adalah Utara.",S.compass),
      R("Garis pada gambar yang membagi bumi menjadi belahan utara dan selatan adalah?",["Garis khatulistiwa","Meridian","Sumbu bumi","Garis lintang kutub"],0,"Garis khatulistiwa membagi utara-selatan.",S.globe),
      R("Gambar gunung yang mengeluarkan asap dan magma adalah gunung?",["Berapi","Es","Pasir","Karang"],0,"Gunung berapi mengeluarkan magma.",S.volcano),
      R("Air sungai pada gambar mengalir dari pegunungan menuju ke?",["Laut","Gunung","Langit","Padang pasir"],0,"Sungai mengalir ke laut.",S.river),
      R("Gambar sawah bertingkat pada dataran tinggi menunjukkan kegiatan utama penduduk yaitu?",["Pertanian padi","Perikanan laut","Tambang batu","Perdagangan digital"],0,"Sawah bertingkat untuk pertanian padi.",S.terraces),
      R("Gambar kapal di pelabuhan dengan laut menunjukkan Indonesia sebagai negara?",["Maritim","Pedalaman","Gurun","Pegunungan"],0,"Kapal dan pelabuhan menunjukkan negara maritim.",S.ship)
    ],
    "matematika":[
      R("Segitiga pada gambar memiliki sudut 90 derajat. Jenis segitiga tersebut adalah?",["Siku-siku","Sama sisi","Sama kaki","Sembarang"],0,"Segitiga dengan sudut 90 derajat adalah segitiga siku-siku.",S.triR),
      R("Garis dari titik pusat ke tepi lingkaran pada gambar disebut?",["Jari-jari","Diameter","Keliling","Sisi"],0,"Garis pusat ke tepi adalah jari-jari.",S.circleR),
      R("Pada diagram batang pada gambar, batang yang paling tinggi menunjukkan data yang?",["Terbesar","Terkecil","Sama","Nol"],0,"Batang tertinggi menunjukkan data terbesar.",S.bars),
      R("Bangun datar pada gambar yang mempunyai 4 sisi sama panjang dan 4 sudut siku-siku adalah?",["Persegi","Segitiga","Lingkaran","Trapesium"],0,"Empat sisi sama panjang adalah persegi.",S.square),
      R("Jam pada gambar menunjukkan pukul?",["03.00","12.03","06.00","09.00"],0,"Jarum pendek di 3 dan panjang di 12 adalah pukul 03.00.",S.clock),
      R("Bangun ruang pada gambar yang semua sisinya berbentuk persegi adalah?",["Kubus","Tabung","Kerucut","Bola"],0,"Kubus semua sisinya persegi.",S.cube)
    ],
    "informatika":[
      R("Perangkat pada gambar yang dipakai untuk mengetik adalah?",["Keyboard","Mouse","Monitor","Printer"],0,"Keyboard dipakai untuk mengetik.",S.kbd),
      R("Perangkat pada gambar yang dipakai untuk menggerakkan kursor adalah?",["Mouse","Keyboard","Speaker","Kamera"],0,"Mouse menggerakkan kursor.",S.mouse),
      R("Perangkat pada gambar yang menampilkan gambar adalah?",["Monitor","Printer","Scanner","Speaker"],0,"Monitor menampilkan gambar.",S.monitor),
      R("Gambar ikon folder pada komputer dipakai untuk?",["Menyimpan file","Menghapus file","Menghidupkan komputer","Mencetak"],0,"Folder untuk menyimpan file.",S.folder)
    ],
    "bahasa-indonesia":[
      R("Gambar buku terbuka pada gambar menunjukkan kegiatan?",["Membaca","Berlari","Makan","Tidur"],0,"Buku terbuka menunjukkan kegiatan membaca.",S.bookO),
      R("Tanda baca pada gambar yang dipakai untuk mengakhiri kalimat tanya adalah?",["Tanda tanya (?)","Titik (.)","Tanda seru (!)","Koma (,)"] ,0,"Kalimat tanya diakhiri tanda tanya.",S.qt)
    ],
    "bahasa-inggris":[
      R("What is the fruit in the picture?",["Apple","Banana","Orange","Grape"],0,"The red fruit with a leaf is an apple.",S.apple),
      R("What animal is this?",["Cat","Dog","Bird","Fish"],0,"The animal with ears and whiskers is a cat.",S.cat),
      R("What is this building?",["House","School","Hospital","Office"],0,"The small building with a roof is a house.",S.house),
      R("What is this in the sky?",["Sun","Moon","Star","Cloud"],0,"The yellow ball with rays is the sun.",S.sun),
      R("What animal lives in water in the picture?",["Fish","Bird","Horse","Cat"],0,"The animal in the water with fins is a fish.",S.fish)
    ],
    "bahasa-arab":[
      R("Gambar buku ini dalam Bahasa Arab adalah?",["كتاب","قلم","باب","مدرسة"],0,"Buku dalam Bahasa Arab adalah كتاب.",S.book2),
      R("Gambar masjid ini dalam Bahasa Arab adalah?",["مسجد","مدرسة","مكتب","مستشفى"],0,"Masjid dalam Bahasa Arab adalah مسجد.",S.mosque),
      R("Gambar pena ini dalam Bahasa Arab adalah?",["قلم","كتاب","باب","ماء"],0,"Pena dalam Bahasa Arab adalah قلم.",S.pen)
    ],
    "pai":[
      R("Tempat ibadah umat Islam pada gambar adalah?",["Masjid","Gereja","Pura","Vihara"],0,"Tempat ibadah umat Islam adalah masjid.",S.mosque),
      R("Bangunan suci umat Islam pada gambar yang menjadi kiblat salat adalah?",["Ka'bah","Masjid","Candi","Gereja"],0,"Ka'bah adalah kiblat salat umat Islam.",S.kaaba),
      R("Benda pada gambar yang dipakai untuk bertasbih adalah?",["Tasbih","Sapu","Sendok","Kacamata"],0,"Tasbih dipakai untuk bertasbih.",S.tasbih),
      R("Bulan sabit dan lentera pada gambar biasanya menghiasi bulan?",["Ramadan","Januari","Maret","Desember"],0,"Lentera dan bulan sabit menghiasi Ramadan.",S.lantern)
    ],
    "ppkn":[
      R("Simbol bintang pada gambar adalah lambang sila pertama Pancasila yaitu?",["Ketuhanan Yang Maha Esa","Kemanusiaan yang adil dan beradab","Persatuan Indonesia","Keadilan sosial"],0,"Bintang adalah sila Ketuhanan Yang Maha Esa.",S.star),
      R("Bendera pada gambar adalah bendera negara?",["Indonesia","Malaysia","Singapura","Filipina"],0,"Bendera merah putih adalah bendera Indonesia.",S.flag),
      R("Gambar kotak suara pada gambar dipakai untuk kegiatan?",["Pemilihan umum","Ujian sekolah","Olahraga","Makan bersama"],0,"Kotak suara dipakai untuk pemilihan umum.",S.ballot)
    ],
    "sejarah":[
      R("Tugu monumen nasional (Monas) pada gambar berada di kota?",["Jakarta","Surabaya","Bandung","Medan"],0,"Monas berada di Jakarta.",S.monas),
      R("Kapal layar tradisional dari Sulawesi Selatan pada gambar adalah kapal?",["Pinisi","Titanic","Kapal perang","Kapal selam"],0,"Kapal Pinisi berasal dari Sulawesi Selatan.",S.pinisi),
      R("Gambar garis waktu pada gambar dipakai untuk menunjukkan?",["Urutan peristiwa sejarah","Cara memasak","Daftar belanja","Cara berenang"],0,"Garis waktu menunjukkan urutan peristiwa sejarah.",S.timeline)
    ]
  };

  // Perluas dengan varian prefix (3x kombinasi, teks soal berbeda)
  var PREFIXES=["", "Perhatikan gambar berikut. ", "Lihat gambar di bawah ini. "];
  var IMG = {};
  Object.keys(IMG_RAW).forEach(function(subj){
    IMG[subj]=[];
    IMG_RAW[subj].forEach(function(e){
      PREFIXES.forEach(function(pre){
        IMG[subj].push([pre+e[0], e[1], e[2], e[3], e[4]]);
      });
    });
  });
  // Uraian bergambar ringan: 1 per pelajaran yang cocok (5 essay total tetap dari pool lama bila kurang)
  var IMG_ESSAY = {
    "pjok":[[ "Perhatikan gambar pemanasan. Jelaskan tujuan pemanasan sebelum berolahraga dan beri 2 contoh gerakan pemanasan.", "Tujuan pemanasan menyiapkan otot dan sendi agar tidak cedera. Contoh: lari kecil dan peregangan.", "Penuh: tujuan benar + 2 gerakan.", "Pemanasan menyiapkan tubuh."]],
    "seni-budaya":[[ "Perhatikan gambar rumah adat pada soal bergambar. Jelaskan ciri khas rumah tersebut dan daerah asalnya.", "Rumah dengan atap bergonjong, berasal dari Minangkabau Sumatra Barat.", "Penuh: ciri + asal benar.", "Rumah Gadang Minangkabau."]],
    "ipa":[[ "Perhatikan gambar siklus air. Jelaskan tahapan siklus air dengan bahasamu sendiri.", "Air menguap dari laut, membentuk awan, turun sebagai hujan, mengalir ke gunung dan danau.", "Penuh: tahapan utama benar.", "Penguapan, awan, hujan."]],
    "ips":[[ "Perhatikan gambar peta Indonesia. Jelaskan mengapa Indonesia disebut negara maritim.", "Karena terdiri dari kepulauan dan dua pertiga wilayahnya laut, dengan banyak pelabuhan.", "Penuh: alasan maritim benar.", "Indonesia negara maritim."]],
    "matematika":[[ "Perhatikan gambar segitiga siku-siku. Jelaskan ciri-cirinya dan hitung luasnya jika alas 6 cm dan tinggi 8 cm.", "Siku-siku punya sudut 90 derajat. Luas = 1/2 x 6 x 8 = 24 cm2.", "Penuh: ciri + luas 24 cm2 benar.", "Luas 24 cm2."]]
  };

  // ---- Bungkus buildExam agar selalu ada soal gambar ----
  var _prevBuild = buildExam;
  buildExam = function(grade,subject,difficulty){
    var ex = _prevBuild(grade,subject,difficulty);
    var nImg = (difficulty==="mudah") ? 3 : (difficulty==="sulit" ? 5 : 4);
    var raw = IMG[subject] || [];
    if(raw.length===0) return ex;
    var pool = _shuf(raw.map(function(e){ return mkq(e[0], e[1], e[2], e[3], e[4]); }));
    // dedupe teks dengan soal yang sudah ada
    var exist = new Set(ex.mcq.map(function(q){return q.question;}));
    var imgs=[];
    for(var i=0;i<pool.length && imgs.length<nImg;i++){ if(!exist.has(pool[i].question)){ imgs.push(pool[i]); exist.add(pool[i].question);} }
    var rest = ex.mcq.slice(0, 20-imgs.length);
    var mcq = _shuf(rest.concat(imgs));
    // tambah uraian bergambar bila pelajaran mendukung (ganti 1 essay teks dengan essay gambar, tetap 5)
    var essay = ex.essay.slice();
    if(IMG_ESSAY[subject] && essay.length>=5){
      var ie = IMG_ESSAY[subject][0];
      var iq = mke(ie[0], ie[1], ie[2], ie[3]);
      iq.figure = S.mapID; // ilustrasi umum peta (tidak menentukan kunci)
      // simpan figure yang sesuai pelajaran
      if(subject==="pjok") iq.figure=S.warmup;
      else if(subject==="seni-budaya") iq.figure=S.gadang;
      else if(subject==="ipa") iq.figure=S.cycle;
      else if(subject==="ips") iq.figure=S.mapID;
      else if(subject==="matematika") iq.figure=S.triR;
      essay[essay.length-1]=iq;
    }
    return {mcq: mcq, essay: essay};
  };
  window.buildExam = buildExam;

  try{
    var _c={}; Object.keys(IMG).forEach(function(k){ _c[k]=IMG[k].length; });
    window.__imageCounts=_c;
    window.__imageBaseCounts={};
    Object.keys(IMG_RAW).forEach(function(k){ window.__imageBaseCounts[k]=IMG_RAW[k].length; });
  }catch(e){}
})();
console.log('Expansion 4 selesai. Gambar:', (typeof window!=="undefined" && window.__imageCounts)||'(gambar)');
