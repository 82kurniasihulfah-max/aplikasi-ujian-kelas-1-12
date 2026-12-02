# Aplikasi Ujian Kelas 1–12

Aplikasi ujian untuk kelas 1–12 dengan banyak pelajaran, level kesulitan, soal beda tiap ujian (diacak), serta pilihan ganda + uraian. Jawaban bisa diganti bebas sampai klik **Yakin**, setelah diklik langsung terkunci dan muncul pembahasan.

## Fitur
- Pilih kelas 1–12 (SD/SMP/SMA) + 12 pelajaran: Matematika, Bahasa Inggris, Bahasa Indonesia, PJOK, Bahasa Arab, IPA, IPS, Pendidikan Agama Islam, PPKn, Informatika, Seni Budaya, Sejarah
- Level: **Mudah / Sedang / Sulit** (Easy/Medium/Hard) — soal menyesuaikan level + jenjang
- **25 soal per ujian: 20 pilihan ganda + 5 uraian**
- Soal baru diacak tiap “Mulai Ujian” — beda tiap ujian (Matematika dibuat algoritmanya dan selalu terverifikasi benar)
- Uraian punya **kunci jawaban (sampleAnswer) + panduan penilaian**, penilaian otomatis kata kunci
- Nilai 0–100, status **Lulus/Remedial KKM 75**, review lengkap + riwayat tersimpan
- Jalur web (folder `web/`) + bungkus Android via **Capacitor**

## Cara pakai
1. Web: buka `web/index.html` di browser (offline, tanpa server). Atau jalankan lokal: `npx serve web`
2. Android (APK): lihat **Actions → Build APK** di GitHub. Workflow akan membuat **release APK bertanda tangan tetap** (keystore permanen `android/app/release.keystore` + signingConfigs di `android/app/build.gradle`) dan mengunggah sebagai artifact + release. Unduh dari run tersebut.
3. Build lokal (opsional): `npm i && (bila belum ada android/) npx cap add android && npx cap sync && cd android && ./gradlew assembleRelease` (perlu JDK 17 + Android SDK)

## Struktur
- `web/` — aplikasi web statis (offline)
- `source/` — source asli di Wabi (business-logic, store, types, UI) untuk referensi
- `.github/workflows/build-apk.yml` — GitHub Actions untuk build APK

## Catatan bank soal (offline APK)
Versi Wabi asli membuat soal baru lewat AI setiap “Mulai Ujian”. Versi APK/GitHub ini **offline penuh**: bank soal terverifikasi di `web/questions.js`.
- Matematika: digenerate algoritmanya (jawaban dihitung benar)
- Bahasa Inggris / Arab: dari daftar kosakata terverifikasi (PG diacak)
- Pelajaran lainnya: pool kurikuler Indonesia yang bisa kamu tambah sendiri di `web/questions.js` (format: `[soal, [A,B,C,D], indexBenar, penjelasan]`)
Bank bersifat tertutup agar APK bisa berjalan tanpa internet — jawaban dipastikan benar dari data/program, bukan tebakan saat ujian. Untuk bank lebih besar pilih pelajaran, tambahkan entri di `BANK` lalu push kembali.

## Terima kasih
Dibuat dengan Capacitor + GitHub Actions.
