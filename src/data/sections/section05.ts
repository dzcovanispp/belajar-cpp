import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 5: Memecah Kode Jadi Fungsi.
 * Hanya memakai perintah Bagian 1-4 ditambah fungsi, parameter, return, dan reference (&).
 */
const content: Record<string, LessonContent> = {
  '5.1': {
    summary:
      'Fungsi membungkus beberapa baris kode dan memberinya nama supaya bisa dipanggil berulang. Fungsi void tidak memberi hasil, sedangkan fungsi dengan return mengembalikan nilai.',
    keywords: ['fungsi', 'function', 'void', 'return', 'memanggil'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'void sapa() {',
        note: 'Fungsi bernama sapa yang tidak mengembalikan hasil apa pun.',
      },
      {
        code: '    std::cout << "Halo\\n";',
        note: 'Perintah ini baru jalan saat sapa() dipanggil.',
      },
      {
        code: '}',
        note: 'Penutup fungsi sapa.',
      },
      {
        code: 'int tambah(int a, int b) { return a + b; }',
        note: 'Fungsi ini mengembalikan angka int; return mengirim hasil a + b ke pemanggil.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    sapa();',
        note: 'Memanggil fungsi sapa; kode di dalamnya langsung dijalankan.',
      },
      {
        code: '    std::cout << tambah(2, 3) << "\\n";',
        note: 'tambah(2, 3) dihitung dulu jadi 5, lalu dicetak.',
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
      'Fungsi void tidak punya hasil, jadi jangan dipakai di dalam std::cout.',
      'Tulis fungsi di atas main() supaya sudah dikenal saat dipanggil.',
    ],
    exercises: [
      {
        id: '5.1-predict',
        kind: 'predict-output',
        instruction: 'Fungsi kali mengembalikan x * 2. Berapa angka yang tampil?',
        code: '#include <iostream>\nint kali(int x) { return x * 2; }\nint main() {\n    std::cout << kali(4) << "\\n";\n    return 0;\n}',
        options: ['8', '4', '2', 'Gagal di-compile'],
        answer: '8',
        hint: 'Argumen 4 masuk ke parameter x, lalu hasilnya dikirim balik oleh return.',
        explanation:
          'x bernilai 4, jadi return x * 2 mengirim 8 dan angka 8 yang dicetak.',
      },
      {
        id: '5.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: tulis jenis fungsi yang tidak memberi hasil, lalu kata untuk mengirim hasil.',
        code: '#include <iostream>\n___ cetak(int x) {\n    std::cout << x << "\\n";\n}\nint duaKali(int x) {\n    ___ x * 2;\n}\nint main() {\n    cetak(duaKali(3));\n    return 0;\n}',
        blanks: [['void'], ['return']],
        hint: 'Fungsi yang hanya mencetak pakai void, sedangkan yang memberi hasil memakai return.',
        explanation:
          'cetak hanya mencetak jadi jenisnya void, sedangkan duaKali mengirim hasil dengan return.',
      },
      {
        id: '5.1-fix',
        kind: 'fix-bug',
        instruction:
          'Fungsi kali tidak mengirim hasil karena lupa menulis return. Tambahkan return sebelum x * 10.',
        buggyCode:
          '#include <iostream>\nint kali(int x) {\n    x * 10;\n}\nint main() {\n    std::cout << kali(2) << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint kali(int x) {\n    return x * 10;\n}\nint main() {\n    std::cout << kali(2) << "\\n";\n    return 0;\n}',
        hint: 'Tulis return di depan x * 10 supaya nilainya dikirim balik ke pemanggil.',
        explanation:
          'Tanpa return, fungsi berjenis int tidak mengirim nilai apa pun sehingga hasilnya tidak bisa dipakai.',
      },
      {
        id: '5.1-mini',
        kind: 'mini-code',
        instruction:
          'Tulis fungsi kuadrat yang mengembalikan x * x, lalu panggil dengan angka 5 di main.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int kuadrat(int x) yang berisi return x * x;',
          'Ada fungsi int main()',
          'Di main, tampilkan kuadrat(5) dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi int kuadrat(int x) dengan return x * x',
            pattern:
              'int\\s+kuadrat\\s*\\(\\s*int\\s+x\\s*\\)\\s*\\{[^}]*return\\s+x\\s*\\*\\s*x\\s*;',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Tampilkan kuadrat(5) dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*kuadrat\\s*\\(\\s*5\\s*\\)',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint kuadrat(int x) {\n    return x * x;\n}\nint main() {\n    std::cout << kuadrat(5) << "\\n";\n    return 0;\n}',
        hint: 'Tulis int kuadrat(int x) { return x * x; } di atas main, lalu cetak kuadrat(5).',
        explanation:
          'kuadrat(5) mengirim 5 ke x, lalu return x * x menghasilkan 25 yang dicetak di main.',
      },
    ],
  },

  '5.2': {
    summary:
      'Parameter adalah kotak isian di fungsi, sedangkan argumen adalah nilai yang dikirim saat memanggilnya. Nilai argumen disalin ke parameter, jadi fungsi bisa bekerja dengan data berbeda tiap dipanggil.',
    keywords: ['parameter', 'argumen', 'kirim data'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: '#include <string>',
        note: 'Ambil tipe std::string supaya teks bisa disimpan di variabel.',
      },
      {
        code: 'void salam(std::string nama, int umur) {',
        note: 'Parameter nama menerima teks dan parameter umur menerima angka.',
      },
      {
        code: '    std::cout << "Halo " << nama << ", " << umur << "\\n";',
        note: 'Mencetak gabungan teks dengan isi parameter.',
      },
      {
        code: '}',
        note: 'Penutup fungsi salam.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    salam("Budi", 17);',
        note: 'Argumen "Budi" masuk ke nama dan 17 masuk ke umur.',
      },
      {
        code: '    salam("Sari", 20);',
        note: 'Pemanggilan kedua mengisi parameter dengan data berbeda.',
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
      'Jumlah dan urutan argumen harus sama dengan parameter; salam(17, "Budi") salah urutan.',
      'Parameter hanya hidup di dalam fungsinya dan tidak bisa dipakai di main.',
    ],
    exercises: [
      {
        id: '5.2-predict',
        kind: 'predict-output',
        instruction: 'Perhatikan urutan argumen yang dikirim. Berapa angka yang tampil?',
        code: '#include <iostream>\nint kurang(int a, int b) { return a - b; }\nint main() {\n    std::cout << kurang(10, 4) << "\\n";\n    return 0;\n}',
        options: ['6', '4', '14', '-6'],
        answer: '6',
        hint: 'a menerima 10 dan b menerima 4, lalu keduanya dikurangkan.',
        explanation:
          'a = 10 dan b = 4, jadi return a - b mengirim 10 - 4 = 6.',
      },
      {
        id: '5.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi nama parameter supaya ulang(7, 3) mencetak angka 7 sebanyak 3 kali.',
        code: '#include <iostream>\nvoid ulang(int angka, int kali) {\n    for (int i = 1; i <= ___; i++) {\n        std::cout << ___ << "\\n";\n    }\n}\nint main() {\n    ulang(7, 3);\n    return 0;\n}',
        blanks: [['kali'], ['angka']],
        hint: 'Batas loop diambil dari parameter kali, sedangkan angka yang dicetak dari parameter angka.',
        explanation:
          'kali bernilai 3 sehingga loop jalan 3 putaran, dan angka bernilai 7 yang dicetak tiap putaran.',
      },
      {
        id: '5.2-fix',
        kind: 'fix-bug',
        instruction:
          'Urutan argumen terbalik sehingga tidak cocok dengan parameter. Perbaiki baris pemanggilan info.',
        buggyCode:
          '#include <iostream>\n#include <string>\nvoid info(std::string nama, int umur) {\n    std::cout << nama << " " << umur << "\\n";\n}\nint main() {\n    info(17, "Budi");\n    return 0;\n}',
        solution:
          '#include <iostream>\n#include <string>\nvoid info(std::string nama, int umur) {\n    std::cout << nama << " " << umur << "\\n";\n}\nint main() {\n    info("Budi", 17);\n    return 0;\n}',
        hint: 'Parameter pertama minta teks, parameter kedua minta angka, jadi tulis info("Budi", 17).',
        explanation:
          'Fungsi info menunggu teks dulu baru angka, jadi urutan argumen harus teks lalu angka.',
      },
      {
        id: '5.2-mini',
        kind: 'mini-code',
        instruction:
          'Tulis fungsi garis yang mencetak tanda - sebanyak n, lalu panggil garis(5) di main.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi void garis(int n)',
          'Di dalam garis, ada for dari 1 sampai n',
          'Cetak "-" dengan std::cout di dalam loop',
          'Di main, panggil garis(5)',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi void garis(int n)',
            pattern: 'void\\s+garis\\s*\\(\\s*int\\s+n\\s*\\)',
          },
          {
            label: 'Ada for dari 1 sampai n',
            pattern:
              'for\\s*\\(\\s*int\\s+i\\s*=\\s*1\\s*;\\s*i\\s*<=\\s*n\\s*;\\s*i\\+\\+\\s*\\)',
          },
          {
            label: 'Cetak "-" dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*"-"',
          },
          {
            label: 'Di main, panggil garis(5)',
            pattern: 'garis\\s*\\(\\s*5\\s*\\)\\s*;',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nvoid garis(int n) {\n    for (int i = 1; i <= n; i++) {\n        std::cout << "-";\n    }\n    std::cout << "\\n";\n}\nint main() {\n    garis(5);\n    return 0;\n}',
        hint: 'Di dalam garis, tulis for (int i = 1; i <= n; i++) { std::cout << "-"; }, lalu panggil garis(5).',
        explanation:
          'Argumen 5 masuk ke parameter n, jadi loop jalan 5 kali dan mencetak 5 tanda - dalam satu baris.',
      },
    ],
  },

  '5.3': {
    summary:
      'Variabel lokal dibuat di dalam fungsi dan hanya hidup di situ. Variabel global ditulis di luar semua fungsi sehingga bisa dibaca fungsi mana pun.',
    keywords: ['scope', 'lokal', 'global', 'wilayah'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'int skor = 10;',
        note: 'Variabel global; ditulis di luar fungsi dan bisa dilihat semua fungsi.',
      },
      {
        code: 'void tambahSkor() {',
        note: 'Fungsi yang mengubah skor global.',
      },
      {
        code: '    int bonus = 5;',
        note: 'Variabel lokal; hanya hidup di dalam tambahSkor.',
      },
      {
        code: '    skor = skor + bonus;',
        note: 'skor global dipakai dan ditambah bonus lokal, hasilnya 15.',
      },
      {
        code: '}',
        note: 'Setelah keluar dari fungsi, bonus hilang.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    tambahSkor();',
        note: 'Memanggil fungsi; skor global ikut berubah jadi 15.',
      },
      {
        code: '    std::cout << skor << "\\n";',
        note: 'Yang tampil 15 karena skor bisa dibaca dari main.',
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
      'Variabel lokal tidak bisa dipakai di fungsi lain; menulis bonus di main langsung gagal di-compile.',
      'Variabel global bisa diubah fungsi mana pun, jadi pakai seperlunya saja.',
    ],
    exercises: [
      {
        id: '5.3-predict',
        kind: 'predict-output',
        instruction: 'ubah() dipanggil dua kali. Berapa nilai x yang tampil di akhir?',
        code: '#include <iostream>\nint x = 2;\nvoid ubah() {\n    x = x + 3;\n}\nint main() {\n    ubah();\n    ubah();\n    std::cout << x << "\\n";\n    return 0;\n}',
        options: ['8', '5', '2', '3'],
        answer: '8',
        hint: 'x adalah variabel global, jadi tiap panggilan ubah() menambah 3 pada x yang sama.',
        explanation:
          'x mulai 2, ditambah 3 dua kali menjadi 2 + 3 + 3 = 8.',
      },
      {
        id: '5.3-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: variabel lokal hanya bisa dipakai di fungsinya, variabel global bisa dipakai di main.',
        code: '#include <iostream>\nint total = 0;\nvoid tambah() {\n    int lokal = 4;\n    total = total + ___;\n}\nint main() {\n    tambah();\n    std::cout << ___ << "\\n";\n    return 0;\n}',
        blanks: [['lokal'], ['total']],
        hint: 'Di dalam tambah, pakai lokal; di main hanya total yang bisa dilihat.',
        explanation:
          'lokal hidup di dalam tambah sehingga bisa dipakai di sana, sedangkan total global bisa dicetak di main.',
      },
      {
        id: '5.3-fix',
        kind: 'fix-bug',
        instruction:
          'Di dalam tambah ada int skor = 5; yang membuat variabel lokal baru. Hapus kata int supaya skor global yang diubah.',
        buggyCode:
          '#include <iostream>\nint skor = 0;\nvoid tambah() {\n    int skor = 5;\n}\nint main() {\n    tambah();\n    std::cout << skor << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint skor = 0;\nvoid tambah() {\n    skor = 5;\n}\nint main() {\n    tambah();\n    std::cout << skor << "\\n";\n    return 0;\n}',
        hint: 'Tanpa kata int, baris itu mengisi skor global, bukan membuat variabel lokal baru.',
        explanation:
          'Dengan int, skor di dalam tambah adalah variabel lokal sehingga skor global tetap 0.',
      },
      {
        id: '5.3-mini',
        kind: 'mini-code',
        instruction:
          'Buat variabel global int hitung = 0; lalu fungsi void tambah() yang menambah hitung 1. Panggil tambah() tiga kali di main lalu tampilkan hitung.',
        requirements: [
          'Ada #include <iostream>',
          'Ada variabel global int hitung = 0; di luar fungsi',
          'Ada fungsi void tambah()',
          'Di dalam tambah, hitung dinaikkan 1',
          'Di main, panggil tambah() tiga kali',
          'Tampilkan hitung dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada variabel global int hitung = 0;',
            pattern: 'int\\s+hitung\\s*=\\s*0\\s*;',
          },
          {
            label: 'Ada fungsi void tambah()',
            pattern: 'void\\s+tambah\\s*\\(\\s*\\)',
          },
          {
            label: 'Di dalam tambah, hitung dinaikkan 1',
            pattern:
              'hitung\\s*\\+\\+\\s*;|hitung\\s*\\+=\\s*1\\s*;|hitung\\s*=\\s*hitung\\s*\\+\\s*1\\s*;',
          },
          {
            label: 'tambah() dipanggil tiga kali',
            pattern: '(?:tambah\\s*\\(\\s*\\)\\s*;\\s*){3}',
          },
          {
            label: 'Tampilkan hitung dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bhitung\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint hitung = 0;\nvoid tambah() {\n    hitung++;\n}\nint main() {\n    tambah();\n    tambah();\n    tambah();\n    std::cout << hitung << "\\n";\n    return 0;\n}',
        hint: 'Tulis int hitung = 0; di atas fungsi tambah, lalu panggil tambah(); tiga kali di main.',
        explanation:
          'hitung global bisa diubah dari dalam tambah, jadi tiga panggilan menaikkannya dari 0 menjadi 3.',
      },
    ],
  },

  '5.4': {
    summary:
      'Tanpa tanda &, fungsi menerima salinan sehingga variabel asli tidak berubah. Dengan tanda &, fungsi memakai variabel aslinya sehingga perubahannya ikut terbawa.',
    keywords: ['reference', 'referensi', 'ampersand', 'salinan', '&'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'void ubahSalinan(int x) { x = 99; }',
        note: 'Tanpa &, x hanya salinan; mengubah x tidak menyentuh variabel asli.',
      },
      {
        code: 'void ubahAsli(int &x) { x = 99; }',
        note: 'Dengan &, x adalah nama lain dari variabel asli pemanggil.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int a = 1;',
        note: 'Variabel asli yang akan dicoba dikirim ke dua fungsi.',
      },
      {
        code: '    ubahSalinan(a);',
        note: 'Mengirim salinan a; nilai a tetap 1.',
      },
      {
        code: '    std::cout << a << "\\n";',
        note: 'Yang tampil 1 karena salinan tidak mengubah aslinya.',
      },
      {
        code: '    ubahAsli(a);',
        note: 'Mengirim variabel asli a; a sekarang jadi 99.',
      },
      {
        code: '    std::cout << a << "\\n";',
        note: 'Yang tampil 99 karena fungsi tadi mengubah a langsung.',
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
      'Tanda & ditulis di parameter fungsi, bukan di argumen saat memanggil.',
      'Pakai & hanya kalau fungsi memang perlu mengubah variabel aslinya.',
    ],
    exercises: [
      {
        id: '5.4-predict-salinan',
        kind: 'predict-output',
        instruction: 'Fungsi tambah tidak memakai tanda &. Berapa nilai a yang tampil?',
        code: '#include <iostream>\nvoid tambah(int x) { x++; }\nint main() {\n    int a = 5;\n    tambah(a);\n    std::cout << a << "\\n";\n    return 0;\n}',
        options: ['5', '6', '4', 'Gagal di-compile'],
        answer: '5',
        hint: 'Tanpa &, x hanya salinan sehingga a di main tidak ikut berubah.',
        explanation:
          'x adalah salinan dari a, jadi x++ hanya mengubah salinan dan a tetap 5.',
      },
      {
        id: '5.4-predict-reference',
        kind: 'predict-output',
        instruction: 'Sekarang parameternya memakai tanda &. Berapa nilai a yang tampil?',
        code: '#include <iostream>\nvoid tambah(int &x) { x++; }\nint main() {\n    int a = 5;\n    tambah(a);\n    std::cout << a << "\\n";\n    return 0;\n}',
        options: ['6', '5', '4', 'Gagal di-compile'],
        answer: '6',
        hint: 'Dengan &, x adalah nama lain untuk a sehingga x++ mengubah a.',
        explanation:
          'x menunjuk ke variabel a yang sama, jadi a naik dari 5 menjadi 6.',
      },
      {
        id: '5.4-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi tanda supaya kaliDua mengubah angka asli dari 7 menjadi 14.',
        code: '#include <iostream>\nvoid kaliDua(int ___n) {\n    n = n * 2;\n}\nint main() {\n    int angka = 7;\n    kaliDua(angka);\n    std::cout << angka << "\\n";\n    return 0;\n}',
        blanks: [['&']],
        hint: 'Supaya fungsi memakai variabel asli, parameter perlu tanda &.',
        explanation:
          'Dengan int &n, n menjadi nama lain untuk angka sehingga 7 dikali dua jadi 14.',
      },
      {
        id: '5.4-fix',
        kind: 'fix-bug',
        instruction:
          'Fungsi naik tidak mengubah a karena hanya menerima salinan. Tambahkan tanda & pada parameternya.',
        buggyCode:
          '#include <iostream>\nvoid naik(int x) {\n    x = x + 1;\n}\nint main() {\n    int a = 3;\n    naik(a);\n    std::cout << a << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nvoid naik(int &x) {\n    x = x + 1;\n}\nint main() {\n    int a = 3;\n    naik(a);\n    std::cout << a << "\\n";\n    return 0;\n}',
        hint: 'Ubah parameter menjadi int &x supaya x memakai variabel asli a.',
        explanation:
          'Tanpa &, x hanya salinan sehingga a tetap 3; dengan &, a ikut berubah menjadi 4.',
      },
      {
        id: '5.4-mini',
        kind: 'mini-code',
        instruction:
          'Tulis fungsi tambahSatu yang menerima int &x lalu menaikkan x satu. Panggil dengan a = 4 di main dan tampilkan a.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi void tambahSatu(int &x)',
          'Di dalam fungsi, naikkan x dengan x++',
          'Ada fungsi int main() dengan int a = 4;',
          'Panggil tambahSatu(a)',
          'Tampilkan a dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada fungsi void tambahSatu(int &x)',
            pattern: 'void\\s+tambahSatu\\s*\\(\\s*int\\s*&\\s*x\\s*\\)',
          },
          {
            label: 'Di dalam fungsi, x dinaikkan dengan x++',
            pattern: 'x\\s*\\+\\+\\s*;|x\\s*\\+=\\s*1\\s*;|x\\s*=\\s*x\\s*\\+\\s*1\\s*;',
          },
          {
            label: 'Ada int a = 4; di main',
            pattern: 'int\\s+a\\s*=\\s*4\\s*;',
          },
          {
            label: 'Panggil tambahSatu(a)',
            pattern: 'tambahSatu\\s*\\(\\s*a\\s*\\)\\s*;',
          },
          {
            label: 'Tampilkan a dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\ba\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nvoid tambahSatu(int &x) {\n    x++;\n}\nint main() {\n    int a = 4;\n    tambahSatu(a);\n    std::cout << a << "\\n";\n    return 0;\n}',
        hint: 'Parameter wajib int &x; di main tulis tambahSatu(a); lalu cetak a.',
        explanation:
          'Karena parameternya reference, x adalah a itu sendiri sehingga a naik dari 4 menjadi 5.',
      },
    ],
  },
}

/** Bagian 5: Memecah Kode Jadi Fungsi. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 5,
  title: 'Memecah Kode Jadi Fungsi',
  summary: 'Membungkus kode ke bagian kecil supaya rapi dan bisa dipakai lagi.',
  lessons: [
    {
      id: '5.1',
      slug: '5-1-membuat-fungsi',
      title: 'Membuat & Memanggil Fungsi',
      keywords: ['fungsi', 'function', 'void', 'return'],
    },
    {
      id: '5.2',
      slug: '5-2-parameter-fungsi',
      title: 'Mengirim Data ke Fungsi',
      keywords: ['parameter', 'argumen'],
    },
    {
      id: '5.3',
      slug: '5-3-lokal-global',
      title: 'Wilayah Hidup Variabel',
      keywords: ['scope', 'lokal', 'global'],
    },
    {
      id: '5.4',
      slug: '5-4-reference',
      title: 'Kirim Salinan vs Kirim Aslinya',
      keywords: ['reference', 'referensi', 'ampersand', 'salinan'],
    },
  ],
  content,
}
