Aplikasi Ujian Kelas 1-12 — Source Wabi asli (referensi)
App ID: b3c357887065c68a56ff39fa
Versi: 3
Source digest: 2c286faf8ab6851bd97fd9b7a33a82adba5a6ad73b7adbd8e6a956374a49a36a
Entrypoint Wabi: web/screens/index.tsx

File-file asli (9 file):
- business-logic.ts (shuffle, skor, label pelajaran/level, cek uraian)
- store/index.ts (startExam 25 soal, chooseAnswer, confirmAnswer kunci setelah Yakin, nextQuestion, finishExam)
- store/migrations/index.ts (skema v0)
- types/index.ts (ExamQuestion, ExamSet, ExamAttempt, ExamSession)
- types/entity-config.yaml (prompt generasi 25 soal: 20 PG + 5 uraian, 12 pelajaran, level mudah/sedang/sulit)
- web/screens/HomeScreen.tsx (pemilih kelas 1-12, 12 pelajaran, level, UI ujian & hasil)
- web/screens/index.tsx
- web/styles/index.css
- web/fonts.ts

Catatan: Folder ini adalah ringkasan/arsip struktur. Kode aktif yang dibungkus jadi APK adalah di ../web/ (versi offline dengan bank soal terverifikasi) karena versi Wabi memakai runtime AI (agentClient.run) yang tidak ada di luar Wabi. Logika, fitur, dan UI web mengikuti source ini sedekat mungkin; daftar lengkap fitur ada di ../README.md.
