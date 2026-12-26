import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 3: Membuat Program Bisa Memilih (Percabangan).
 * Hanya memakai perintah dari Bagian 1-2 dan bagian ini (if, switch, perbandingan).
 */
const content: Record<string, LessonContent> = {
  '3.1': {
    summary:
      'Perbandingan menghasilkan nilai benar (true) atau salah (false). Hasil inilah yang dipakai program untuk memilih jalur.',
    keywords: ['perbandingan', 'sama dengan', 'operator', '==', '!=', 'true', 'false'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int umur = 20;',
        note: 'Simpan angka 20 di variabel umur.',
      },
      {
        code: '    std::cout << (umur == 20) << "\\n";',
        note: 'Cek apakah umur sama dengan 20; karena benar, hasilnya 1.',
      },
      {
        code: '    std::cout << (umur != 20) << "\\n";',
        note: 'Cek apakah umur tidak sama dengan 20; karena salah, hasilnya 0.',
      },
      {
        code: '    std::cout << (umur > 18) << "\\n";',
        note: 'Cek apakah umur lebih dari 18; hasilnya 1.',
      },
      {
        code: '    std::cout << (umur <= 20) << "\\n";',
        note: 'Cek apakah umur kurang dari atau sama dengan 20; hasilnya 1.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan aman.',
      },
      {
        code: '}',
        note: 'Penutup blok main.',
      },
    ],
    cautions: [
      'Dua tanda sama dengan (==) untuk membandingkan, satu tanda (=) untuk mengisi nilai.',
      'Hasil perbandingan bertipe bool; kalau dicetak std::cout, true tampil 1 dan false tampil 0.',
    ],
    exercises: [
      {
        id: '3.1-predict',
        kind: 'predict-output',
        instruction: 'Dua perbandingan dicetak berurutan. Apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    std::cout << (5 == 5) << "\\n";\n    std::cout << (5 == 6) << "\\n";\n    return 0;\n}',
        options: ['1 lalu 0', '0 lalu 1', '1 lalu 1', 'Gagal di-compile'],
        answer: '1 lalu 0',
        hint: 'Dua nilai yang sama menghasilkan true, yang berbeda menghasilkan false.',
        explanation:
          '5 == 5 benar sehingga tampil 1; 5 == 6 salah sehingga tampil 0.',
      },
      {
        id: '3.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: tulis operator "sama dengan" dan "tidak sama dengan".',
        code: '#include <iostream>\nint main() {\n    int a = 3;\n    int b = 3;\n    bool sama = (a ___ b);\n    bool beda = (a ___ b);\n    std::cout << sama << beda << "\\n";\n    return 0;\n}',
        blanks: [['=='], ['!=']],
        hint: 'Sama dengan memakai dua tanda =, tidak sama dengan memakai tanda seru lalu sama dengan.',
        explanation:
          'a == b benar dan a != b salah, jadi yang tampil adalah 10.',
      },
      {
        id: '3.1-fix',
        kind: 'fix-bug',
        instruction:
          'Program ini selalu menganggap benar. Perbaiki tanda di baris bool pass supaya benar-benar membandingkan.',
        buggyCode:
          '#include <iostream>\nint main() {\n    int umur = 17;\n    bool pass = umur = 17;\n    std::cout << pass << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int umur = 17;\n    bool pass = umur == 17;\n    std::cout << pass << "\\n";\n    return 0;\n}',
        hint: 'Satu tanda = berarti mengisi nilai, dua tanda == berarti membandingkan.',
        explanation:
          'Tanpa tanda ==, program mengisi 17 ke umur lalu menyimpannya ke pass, bukan membandingkan.',
      },
      {
        id: '3.1-mini',
        kind: 'mini-code',
        instruction:
          'Buat int nilai = 75; lalu tampilkan hasil perbandingan nilai > 70 dengan std::cout.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat variabel int nilai = 75;',
          'Tampilkan perbandingan nilai > 70 dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat variabel int nilai = 75;',
            pattern: 'int\\s+nilai\\s*=\\s*75\\s*;',
          },
          {
            label: 'Tampilkan perbandingan nilai > 70',
            pattern: 'std::cout\\s*<<[^;]*nilai\\s*>\\s*70',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int nilai = 75;\n    std::cout << (nilai > 70) << "\\n";\n    return 0;\n}',
        hint: 'Tulis int nilai = 75; lalu std::cout << (nilai > 70) << "\\n";',
        explanation:
          'nilai > 70 bernilai true (tampil 1), lalu hasilnya langsung dicetak dengan std::cout.',
      },
    ],
  },

  '3.2': {
    summary:
      'Dua kondisi bisa digabung dengan && (DAN) dan || (ATAU). Operator BUKAN (!) membalik hasilnya jadi true atau false.',
    keywords: ['dan', 'atau', 'bukan', 'logika', '&&', '||', '!'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int umur = 20;',
        note: 'Simpan umur 20 di variabel umur.',
      },
      {
        code: '    bool punya_tiket = true;',
        note: 'Variabel bool bernilai benar (punya tiket).',
      },
      {
        code: '    std::cout << (umur >= 18 && punya_tiket) << "\\n";',
        note: '&& butuh dua-duanya benar; di sini keduanya benar, jadi hasilnya 1.',
      },
      {
        code: '    std::cout << (umur < 18 || punya_tiket) << "\\n";',
        note: '|| cukup salah satu benar; punya_tiket benar, jadi hasilnya 1.',
      },
      {
        code: '    std::cout << (!punya_tiket) << "\\n";',
        note: '! membalik nilai; punya_tiket true jadi hasilnya 0.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan aman.',
      },
      {
        code: '}',
        note: 'Penutup blok main.',
      },
    ],
    cautions: [
      '&& butuh dua-duanya benar; || cukup salah satu benar.',
      'Tanda || adalah dua garis vertikal, bukan huruf L atau angka 1.',
    ],
    exercises: [
      {
        id: '3.2-predict-and',
        kind: 'predict-output',
        instruction: 'Dua syarat digabung dengan &&. Apa angka yang tampil?',
        code: '#include <iostream>\nint main() {\n    int umur = 16;\n    bool punya_tiket = true;\n    std::cout << (umur >= 18 && punya_tiket) << "\\n";\n    return 0;\n}',
        options: ['0', '1', 'true', 'Gagal di-compile'],
        answer: '0',
        hint: '&& butuh dua-duanya benar, sedangkan umur 16 belum memenuhi umur >= 18.',
        explanation:
          'Syarat pertama salah, jadi gabungan dengan && otomatis salah dan tampil 0.',
      },
      {
        id: '3.2-predict-not',
        kind: 'predict-output',
        instruction: 'Operator BUKAN (!) membalik nilai bool. Apa angka yang tampil?',
        code: '#include <iostream>\nint main() {\n    bool hujan = false;\n    std::cout << (!hujan) << "\\n";\n    return 0;\n}',
        options: ['1', '0', 'false', 'Gagal di-compile'],
        answer: '1',
        hint: '! membalik nilai bool: false menjadi true.',
        explanation:
          'hujan bernilai false, jadi !hujan menjadi true yang tampil sebagai 1.',
      },
      {
        id: '3.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: tulis operator untuk "harus dua-duanya benar" dan "cukup salah satu benar".',
        code: '#include <iostream>\nint main() {\n    int umur = 20;\n    bool tiket = true;\n    std::cout << (umur >= 18 ___ tiket) << "\\n";\n    std::cout << (umur < 10 ___ tiket) << "\\n";\n    return 0;\n}',
        blanks: [['&&'], ['||']],
        hint: 'DAN ditulis dua tanda dan (&&), ATAU ditulis dua garis vertikal (||).',
        explanation:
          'Baris pertama butuh dua-duanya benar sehingga memakai &&; baris kedua cukup salah satu benar sehingga memakai ||.',
      },
      {
        id: '3.2-mini',
        kind: 'mini-code',
        instruction:
          'Buat int umur = 20; dan bool tiket = true; lalu tampilkan hasil umur >= 18 && tiket.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat int umur = 20; dan bool tiket = true;',
          'Tampilkan umur >= 18 && tiket dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat int umur = 20;',
            pattern: 'int\\s+umur\\s*=\\s*20\\s*;',
          },
          {
            label: 'Buat bool tiket = true;',
            pattern: 'bool\\s+tiket\\s*=\\s*true\\s*;',
          },
          {
            label: 'Tampilkan umur >= 18 && tiket',
            pattern: 'std::cout\\s*<<[^;]*umur\\s*>=\\s*18\\s*&&\\s*tiket',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int umur = 20;\n    bool tiket = true;\n    std::cout << (umur >= 18 && tiket) << "\\n";\n    return 0;\n}',
        hint: 'Tulis (umur >= 18 && tiket) di dalam std::cout.',
        explanation:
          'Kedua syarat benar, jadi gabungan && menghasilkan true yang tampil sebagai 1.',
      },
    ],
  },

  '3.3': {
    summary:
      'if menjalankan blok kode hanya kalau kondisinya benar. Kalau salah, program memeriksa else if berikutnya lalu berhenti di else.',
    keywords: ['if', 'else', 'kondisi', 'percabangan'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int nilai = 75;',
        note: 'Simpan angka 75 untuk diuji.',
      },
      {
        code: '    if (nilai >= 80) {',
        note: 'Kalau nilai 80 ke atas, jalankan blok ini.',
      },
      {
        code: '        std::cout << "Bagus\\n";',
        note: 'Tampil hanya kalau syarat pertama benar.',
      },
      {
        code: '    } else if (nilai >= 60) {',
        note: 'Kalau syarat pertama salah, program mengecek syarat kedua ini.',
      },
      {
        code: '        std::cout << "Lulus\\n";',
        note: 'Untuk nilai 75, baris inilah yang tampil.',
      },
      {
        code: '    } else {',
        note: 'Kalau semua syarat di atas salah, blok ini yang jalan.',
      },
      {
        code: '        std::cout << "Belum lulus\\n";',
        note: 'Tampil untuk nilai di bawah 60.',
      },
      {
        code: '    }',
        note: 'Penutup blok if.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan aman.',
      },
      {
        code: '}',
        note: 'Penutup blok main.',
      },
    ],
    cautions: [
      'Jangan menulis titik koma setelah kurung syarat, misal if (nilai > 70); karena blok if jadi kosong.',
      'Di dalam syarat pakai == untuk membandingkan, bukan = yang berarti mengisi nilai.',
    ],
    exercises: [
      {
        id: '3.3-predict',
        kind: 'predict-output',
        instruction: 'Nilai 75 diperiksa dari atas ke bawah. Teks apa yang tampil?',
        code: '#include <iostream>\nint main() {\n    int nilai = 75;\n    if (nilai >= 80) {\n        std::cout << "Bagus\\n";\n    } else if (nilai >= 60) {\n        std::cout << "Lulus\\n";\n    } else {\n        std::cout << "Belum\\n";\n    }\n    return 0;\n}',
        options: ['Lulus', 'Bagus', 'Lulus lalu Belum', 'Tidak tampil apa-apa'],
        answer: 'Lulus',
        hint: '75 tidak memenuhi >= 80, tapi memenuhi >= 60.',
        explanation:
          'Syarat pertama salah, syarat kedua benar, jadi hanya Lulus yang tampil dan else dilewati.',
      },
      {
        id: '3.3-fill',
        kind: 'fill-blank',
        instruction: 'Lengkapi kata kunci untuk syarat kedua dan pilihan terakhir.',
        code: '#include <iostream>\nint main() {\n    int umur = 15;\n    if (umur >= 17) {\n        std::cout << "Dewasa\\n";\n    } ___ if (umur >= 13) {\n        std::cout << "Remaja\\n";\n    } ___ {\n        std::cout << "Anak\\n";\n    }\n    return 0;\n}',
        blanks: [['else'], ['else']],
        hint: 'Syarat tambahan ditulis else if, dan pilihan terakhir ditulis else.',
        explanation:
          'else if dipakai untuk syarat kedua, lalu else jadi blok cadangan kalau semua syarat salah.',
      },
      {
        id: '3.3-fix',
        kind: 'fix-bug',
        instruction:
          'Syarat ini selalu dianggap benar. Perbaiki tanda di dalam kurung if.',
        buggyCode:
          '#include <iostream>\nint main() {\n    int umur = 15;\n    if (umur = 18) {\n        std::cout << "Dewasa\\n";\n    }\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int umur = 15;\n    if (umur == 18) {\n        std::cout << "Dewasa\\n";\n    }\n    return 0;\n}',
        hint: 'Di dalam kurung kondisi, pakai == untuk membandingkan umur dengan 18.',
        explanation:
          'if (umur = 18) mengisi 18 ke umur sehingga dianggap benar; if (umur == 18) baru benar-benar membandingkan.',
      },
      {
        id: '3.3-mini',
        kind: 'mini-code',
        instruction:
          'Buat int nilai = 75; lalu tampilkan "Lulus" jika nilai >= 60, dan "Gagal" jika tidak.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat variabel int nilai = 75;',
          'Pakai if (nilai >= 60) untuk "Lulus" dan else untuk "Gagal"',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat variabel int nilai = 75;',
            pattern: 'int\\s+nilai\\s*=\\s*75\\s*;',
          },
          {
            label: 'Pakai if (nilai >= 60)',
            pattern: 'if\\s*\\(\\s*nilai\\s*>=\\s*60\\s*\\)',
          },
          {
            label: 'Ada blok else',
            pattern: 'else\\s*\\{',
          },
          {
            label: 'Tampilkan "Lulus"',
            pattern: 'std::cout\\s*<<[^;]*"Lulus',
          },
          {
            label: 'Tampilkan "Gagal"',
            pattern: 'std::cout\\s*<<[^;]*"Gagal',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int nilai = 75;\n    if (nilai >= 60) {\n        std::cout << "Lulus\\n";\n    } else {\n        std::cout << "Gagal\\n";\n    }\n    return 0;\n}',
        hint: 'Tulis if (nilai >= 60) untuk "Lulus", lalu blok else untuk "Gagal".',
        explanation:
          'if memilih satu blok saja: karena 75 >= 60 benar, blok Lulus yang jalan dan else dilewati.',
      },
    ],
  },

  '3.4': {
    summary:
      'switch memilih satu blok berdasarkan nilai yang cocok dengan case. Cocok untuk banyak pilihan dari satu variabel, misal menu angka 1 sampai 4.',
    keywords: ['switch', 'case', 'pilihan', 'default', 'break'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int pilihan = 2;',
        note: 'Pilihan yang mau diuji, misal nomor menu 2.',
      },
      {
        code: '    switch (pilihan) {',
        note: 'Program mencocokkan isi pilihan dengan tiap case di bawahnya.',
      },
      {
        code: '    case 1: std::cout << "Tambah\\n"; break;',
        note: 'Kalau pilihan 1: cetak Tambah, lalu break menghentikan switch.',
      },
      {
        code: '    case 2: std::cout << "Hapus\\n"; break;',
        note: 'Kalau pilihan 2: cetak Hapus, lalu break menghentikan switch.',
      },
      {
        code: '    default: std::cout << "Salah\\n"; break;',
        note: 'Blok cadangan kalau tidak ada case yang cocok.',
      },
      {
        code: '    }',
        note: 'Penutup blok switch.',
      },
      {
        code: '    return 0;',
        note: 'Program selesai dengan aman.',
      },
      {
        code: '}',
        note: 'Penutup blok main.',
      },
    ],
    cautions: [
      'Setiap case wajib diakhiri break; tanpa itu program ikut menjalankan case berikutnya.',
      'switch hanya bisa memeriksa angka bulat atau char, bukan teks std::string.',
    ],
    exercises: [
      {
        id: '3.4-predict-default',
        kind: 'predict-output',
        instruction:
          'Pilihan bernilai 3 dan tidak ada case 3. Teks apa yang tampil?',
        code: '#include <iostream>\nint main() {\n    int pilihan = 3;\n    switch (pilihan) {\n    case 1:\n        std::cout << "Tambah\\n"; break;\n    case 2:\n        std::cout << "Hapus\\n"; break;\n    default:\n        std::cout << "Salah\\n"; break;\n    }\n    return 0;\n}',
        options: ['Salah', 'Tambah', 'Hapus', 'Tidak tampil apa-apa'],
        answer: 'Salah',
        hint: 'Kalau tidak ada case yang cocok, blok default yang dijalankan.',
        explanation:
          'Nilai 3 tidak cocok dengan case 1 maupun case 2, jadi program masuk ke default.',
      },
      {
        id: '3.4-predict-break',
        kind: 'predict-output',
        instruction:
          'Case 1 tidak punya break. Apa yang tampil kalau pilihan bernilai 1?',
        code: '#include <iostream>\nint main() {\n    int pilihan = 1;\n    switch (pilihan) {\n    case 1:\n        std::cout << "Satu\\n";\n    case 2:\n        std::cout << "Dua\\n"; break;\n    }\n    return 0;\n}',
        options: ['Satu lalu Dua', 'Satu saja', 'Dua saja', 'Gagal di-compile'],
        answer: 'Satu lalu Dua',
        hint: 'Tanpa break, program ikut menjalankan baris case berikutnya.',
        explanation:
          'Setelah mencetak Satu, program tidak berhenti karena tidak ada break, jadi lanjut mencetak Dua.',
      },
      {
        id: '3.4-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: kata untuk blok cadangan dan perintah untuk menghentikan switch.',
        code: '#include <iostream>\nint main() {\n    int menu = 9;\n    switch (menu) {\n    case 1: std::cout << "Mulai\\n"; break;\n    ___: std::cout << "Salah\\n"; ___;\n    }\n    return 0;\n}',
        blanks: [['default'], ['break']],
        hint: 'Blok cadangan ditulis default, dan penghenti switch ditulis break.',
        explanation:
          'default dijalankan kalau tidak ada case yang cocok, dan break menghentikan switch setelah blok selesai.',
      },
      {
        id: '3.4-mini',
        kind: 'mini-code',
        instruction:
          'Buat int hari = 2; lalu pakai switch untuk mencetak "Senin" di case 1, "Selasa" di case 2, dan "Lain" di default.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat variabel int hari = 2;',
          'Ada switch (hari) dengan case 1 dan case 2',
          'Cetak "Senin" untuk case 1 dan "Selasa" untuk case 2',
          'Ada default untuk nilai lain',
          'Ada break setelah tiap case',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat variabel int hari = 2;',
            pattern: 'int\\s+hari\\s*=\\s*2\\s*;',
          },
          {
            label: 'Ada switch (hari)',
            pattern: 'switch\\s*\\(\\s*hari\\s*\\)',
          },
          {
            label: 'Ada case 1',
            pattern: 'case\\s+1\\s*:',
          },
          {
            label: 'Ada case 2',
            pattern: 'case\\s+2\\s*:',
          },
          {
            label: 'Tampilkan "Senin"',
            pattern: 'std::cout\\s*<<[^;]*"Senin',
          },
          {
            label: 'Tampilkan "Selasa"',
            pattern: 'std::cout\\s*<<[^;]*"Selasa',
          },
          {
            label: 'Ada default',
            pattern: 'default\\s*:',
          },
          {
            label: 'Ada break setelah tiap case',
            pattern: 'break\\s*;',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int hari = 2;\n    switch (hari) {\n    case 1: std::cout << "Senin\\n"; break;\n    case 2: std::cout << "Selasa\\n"; break;\n    default: std::cout << "Lain\\n"; break;\n    }\n    return 0;\n}',
        hint: 'Tulis switch (hari), lalu case 1 untuk "Senin", case 2 untuk "Selasa", dan default untuk "Lain".',
        explanation:
          'switch mencocokkan isi hari dengan tiap case; karena hari 2, blok case 2 yang dijalankan lalu break menghentikannya.',
      },
    ],
  },
}

/** Bagian 3: Membuat Program Bisa Memilih. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 3,
  title: 'Membuat Program Bisa Memilih',
  summary: 'Mengatur program agar melakukan hal berbeda sesuai kondisi.',
  lessons: [
    {
      id: '3.1',
      slug: '3-1-membandingkan-nilai',
      title: 'Membandingkan Nilai',
      keywords: ['perbandingan', 'sama dengan', 'operator'],
    },
    {
      id: '3.2',
      slug: '3-2-menggabungkan-kondisi',
      title: 'Menggabungkan Kondisi',
      keywords: ['dan', 'atau', 'bukan', 'logika'],
    },
    {
      id: '3.3',
      slug: '3-3-percabangan-if',
      title: 'Percabangan if, else if, dan else',
      keywords: ['if', 'else', 'kondisi'],
    },
    {
      id: '3.4',
      slug: '3-4-switch-case',
      title: 'Pilihan Cepat dengan switch-case',
      keywords: ['switch', 'case', 'pilihan'],
    },
  ],
  content,
}
