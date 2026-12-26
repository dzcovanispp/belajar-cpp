import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 6: Menyimpan Banyak Data Sekaligus.
 * Hanya memakai perintah Bagian 1-5 ditambah array, std::vector, dan std::string.
 */
const content: Record<string, LessonContent> = {
  '6.1': {
    summary:
      'Array menyimpan banyak data bertipe sama dalam satu nama, dan ukurannya tetap. Isinya diakses dengan nomor indeks yang dimulai dari 0.',
    keywords: ['array', 'daftar', 'indeks', 'kurung siku'],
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
        code: '    int nilai[3] = {70, 85, 90};',
        note: 'Array berisi 3 angka; angka di kurung kurawal mengisi mulai indeks 0.',
      },
      {
        code: '    std::cout << nilai[0] << "\\n";',
        note: 'Indeks 0 adalah isi pertama, jadi yang tampil 70.',
      },
      {
        code: '    std::cout << nilai[2] << "\\n";',
        note: 'Indeks 2 adalah isi terakhir, jadi yang tampil 90.',
      },
      {
        code: '    nilai[1] = 100;',
        note: 'Mengganti isi kedua (85) menjadi 100.',
      },
      {
        code: '    for (int i = 0; i < 3; i++) {',
        note: 'Loop dari 0 sampai 2 supaya semua indeks terlewati.',
      },
      {
        code: '        std::cout << nilai[i] << "\\n";',
        note: 'Mencetak isi array sesuai nomor i, hasilnya 70, 100, 90.',
      },
      {
        code: '    }',
        note: 'Penutup blok for.',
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
      'Indeks dimulai dari 0, jadi array berukuran 3 punya indeks 0, 1, dan 2 (bukan 1 sampai 3).',
      'Mengakses nilai[3] pada array berukuran 3 salah karena di luar batas dan bisa membuat program error.',
    ],
    exercises: [
      {
        id: '6.1-predict',
        kind: 'predict-output',
        instruction: 'Ingat indeks mulai dari 0. Berapa hasil angka[1] + angka[3]?',
        code: '#include <iostream>\nint main() {\n    int angka[4] = {5, 10, 15, 20};\n    std::cout << angka[1] + angka[3] << "\\n";\n    return 0;\n}',
        options: ['30', '25', '35', '15'],
        answer: '30',
        hint: 'angka[1] adalah isi kedua dan angka[3] adalah isi keempat.',
        explanation:
          'angka[1] bernilai 10 dan angka[3] bernilai 20, jadi jumlahnya 30.',
      },
      {
        id: '6.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi indeks supaya baris pertama mencetak isi terakhir (30), lalu baris kedua mengganti isi pertama jadi 50.',
        code: '#include <iostream>\nint main() {\n    int nilai[3] = {10, 20, 30};\n    std::cout << nilai[___] << "\\n";\n    nilai[___] = 50;\n    return 0;\n}',
        blanks: [['2'], ['0']],
        hint: 'Isi terakhir ada di indeks 2, dan isi pertama ada di indeks 0.',
        explanation:
          'nilai[2] berisi 30, sedangkan nilai[0] adalah isi pertama yang diganti jadi 50.',
      },
      {
        id: '6.1-fix',
        kind: 'fix-bug',
        instruction:
          'Loop ini mulai dari indeks 1 dan sampai 3, padahal array berukuran 3 hanya punya indeks 0 sampai 2. Perbaiki baris for-nya.',
        buggyCode:
          '#include <iostream>\nint main() {\n    int nilai[3] = {70, 80, 90};\n    for (int i = 1; i <= 3; i++) {\n        std::cout << nilai[i] << "\\n";\n    }\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int nilai[3] = {70, 80, 90};\n    for (int i = 0; i < 3; i++) {\n        std::cout << nilai[i] << "\\n";\n    }\n    return 0;\n}',
        hint: 'Ubah menjadi for (int i = 0; i < 3; i++) supaya semua indeks yang sah terlewati.',
        explanation:
          'Dengan i mulai 0 dan syarat i < 3, loop mencetak indeks 0, 1, 2 tanpa keluar batas.',
      },
      {
        id: '6.1-mini',
        kind: 'mini-code',
        instruction:
          'Buat array int umur[3] = {18, 20, 22}; lalu tampilkan semua isinya memakai for.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat array int umur[3] = {18, 20, 22};',
          'Ada for dari i = 0 sampai i < 3',
          'Tampilkan umur[i] dengan std::cout di dalam loop',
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
            label: 'Buat array int umur[3] = {18, 20, 22};',
            pattern:
              'int\\s+umur\\s*\\[\\s*3\\s*\\]\\s*=\\s*\\{\\s*18\\s*,\\s*20\\s*,\\s*22\\s*\\}',
          },
          {
            label: 'Ada for dari i = 0 sampai i < 3',
            pattern:
              'for\\s*\\(\\s*int\\s+i\\s*=\\s*0\\s*;\\s*i\\s*<\\s*3\\s*;\\s*i\\+\\+\\s*\\)',
          },
          {
            label: 'Tampilkan umur[i] dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*umur\\s*\\[\\s*i\\s*\\]',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int umur[3] = {18, 20, 22};\n    for (int i = 0; i < 3; i++) {\n        std::cout << umur[i] << "\\n";\n    }\n    return 0;\n}',
        hint: 'Tulis int umur[3] = {18, 20, 22}; lalu for (int i = 0; i < 3; i++) { std::cout << umur[i] << "\\n"; }',
        explanation:
          'Array menyimpan 3 angka, dan loop dengan i dari 0 sampai 2 mencetak semuanya berurutan.',
      },
    ],
  },

  '6.2': {
    summary:
      'std::vector adalah daftar yang ukurannya bisa bertambah atau menyusut saat program jalan. Pakai push_back untuk menambah isi di bagian belakang.',
    keywords: ['vector', 'push_back', 'pop_back', 'size', 'dinamis'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: '#include <vector>',
        note: 'Ambil alat std::vector supaya daftar dinamis bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    std::vector<int> angka = {3, 5};',
        note: 'Vector berisi angka bulat (int), awalnya 2 isi.',
      },
      {
        code: '    angka.push_back(7);',
        note: 'Menambah 7 di belakang; isinya sekarang 3, 5, 7.',
      },
      {
        code: '    std::cout << angka[0] << "\\n";',
        note: 'Isi pertama diakses dengan indeks seperti array, hasilnya 3.',
      },
      {
        code: '    std::cout << angka.size() << "\\n";',
        note: 'size() memberi jumlah isi sekarang, yaitu 3.',
      },
      {
        code: '    angka.pop_back();',
        note: 'Membuang isi terakhir (7); isinya kembali 3, 5.',
      },
      {
        code: '    std::cout << angka.size() << "\\n";',
        note: 'Jumlah isinya sekarang 2.',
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
      'vector butuh #include <vector>; kalau lupa, program gagal di-compile.',
      'Jangan menambah isi dengan tanda kurung siku; pakai push_back supaya ukurannya ikut bertambah.',
    ],
    exercises: [
      {
        id: '6.2-predict',
        kind: 'predict-output',
        instruction: 'push_back dipanggil dua kali. Berapa jumlah isi vector di akhir?',
        code: '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> daftar = {1, 2};\n    daftar.push_back(3);\n    daftar.push_back(4);\n    std::cout << daftar.size() << "\\n";\n    return 0;\n}',
        options: ['4', '3', '2', '6'],
        answer: '4',
        hint: 'Hitung isi awal lalu tambah satu untuk tiap push_back.',
        explanation:
          'Awalnya ada 2 isi, lalu 2 kali push_back menambah 2 lagi sehingga size() bernilai 4.',
      },
      {
        id: '6.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: tambah 30 ke belakang daftar, lalu tampilkan jumlah isinya.',
        code: '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> daftar = {10, 20};\n    daftar.___(30);\n    std::cout << daftar.___() << "\\n";\n    return 0;\n}',
        blanks: [['push_back'], ['size']],
        hint: 'Untuk menambah pakai push_back, untuk menghitung jumlah isi pakai size().',
        explanation:
          'push_back(30) menambah isi jadi 3, dan size() mencetak jumlahnya.',
      },
      {
        id: '6.2-fix',
        kind: 'fix-bug',
        instruction:
          'Program ini tidak bisa mengenali std::vector. Tambahkan #include <vector> di bagian atas kode.',
        buggyCode:
          '#include <iostream>\nint main() {\n    std::vector<int> angka = {1, 2, 3};\n    std::cout << angka.size() << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> angka = {1, 2, 3};\n    std::cout << angka.size() << "\\n";\n    return 0;\n}',
        hint: 'Tambahkan baris #include <vector> tepat di bawah #include <iostream>.',
        explanation:
          'std::vector ada di dalam file <vector>, jadi tanpa include itu program tidak bisa di-compile.',
      },
      {
        id: '6.2-mini',
        kind: 'mini-code',
        instruction:
          'Buat vector angka berisi {2, 4}. Tambahkan 6 dengan push_back, lalu tampilkan jumlah isinya.',
        requirements: [
          'Ada #include <iostream>',
          'Ada #include <vector>',
          'Ada fungsi int main()',
          'Buat std::vector<int> angka = {2, 4};',
          'Tambah 6 dengan angka.push_back(6);',
          'Tampilkan angka.size() dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada #include <vector>',
            pattern: '#include\\s*<vector>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat vector angka berisi 2 dan 4',
            pattern:
              'std::vector\\s*<\\s*int\\s*>\\s+angka\\s*=\\s*\\{\\s*2\\s*,\\s*4\\s*\\}',
          },
          {
            label: 'Tambah 6 dengan angka.push_back(6)',
            pattern: 'angka\\s*\\.\\s*push_back\\s*\\(\\s*6\\s*\\)',
          },
          {
            label: 'Tampilkan angka.size() dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*angka\\s*\\.\\s*size\\s*\\(\\s*\\)',
          },
        ],
        sampleAnswer:
          '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> angka = {2, 4};\n    angka.push_back(6);\n    std::cout << angka.size() << "\\n";\n    return 0;\n}',
        hint: 'Tulis std::vector<int> angka = {2, 4}; lalu angka.push_back(6); lalu cetak angka.size().',
        explanation:
          'Vector mulai dengan 2 isi, push_back menambah 1 isi, jadi size() bernilai 3.',
      },
    ],
  },

  '6.3': {
    summary:
      'Range-based for menulis loop tanpa indeks: untuk setiap isi di dalam daftar. Cocok kalau semua isi mau dibaca dari awal sampai akhir.',
    keywords: ['range', 'for each', 'foreach', 'range-based for'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: '#include <vector>',
        note: 'Ambil alat std::vector supaya daftar dinamis bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    std::vector<int> angka = {4, 8, 12};',
        note: 'Daftar berisi 3 angka.',
      },
      {
        code: '    for (int x : angka) {',
        note: 'Untuk setiap isi di angka, salin satu per satu ke x.',
      },
      {
        code: '        std::cout << x << "\\n";',
        note: 'Mencetak 4, 8, 12 karena x berganti tiap putaran.',
      },
      {
        code: '    }',
        note: 'Penutup blok range-for.',
      },
      {
        code: '    int total = 0;',
        note: 'Tempat menyimpan jumlah, mulai dari 0.',
      },
      {
        code: '    for (int x : angka) total = total + x;',
        note: 'Versi satu baris; semua isi dijumlahkan sehingga total jadi 24.',
      },
      {
        code: '    std::cout << total << "\\n";',
        note: 'Yang tampil 24.',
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
      'x hanya salinan; mengubah x di dalam loop tidak mengubah isi daftar aslinya.',
      'Kalau butuh nomor indeks i, tetap pakai for biasa karena range-for tidak menyediakan i.',
    ],
    exercises: [
      {
        id: '6.3-predict',
        kind: 'predict-output',
        instruction: 'Semua isi data dijumlahkan ke total. Berapa angka yang tampil?',
        code: '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> data = {2, 4, 6};\n    int total = 0;\n    for (int x : data) {\n        total = total + x;\n    }\n    std::cout << total << "\\n";\n    return 0;\n}',
        options: ['12', '6', '3', '24'],
        answer: '12',
        hint: 'Range-for mengambil isi data satu per satu: 2, lalu 4, lalu 6.',
        explanation:
          'total dijumlah dengan 2, 4, dan 6 sehingga hasil akhirnya 12.',
      },
      {
        id: '6.3-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi tipe variabel dan nama daftar supaya semua isi data tercetak.',
        code: '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> data = {5, 6, 7};\n    for (___ x : ___) {\n        std::cout << x << "\\n";\n    }\n    return 0;\n}',
        blanks: [['int'], ['data']],
        hint: 'Tipe x sama dengan isi daftarnya (int), dan nama daftarnya data.',
        explanation:
          'x bertipe int karena isi data adalah int, dan range-for membaca dari daftar bernama data.',
      },
      {
        id: '6.3-fix',
        kind: 'fix-bug',
        instruction:
          'Ada satu tanda berlebih di dalam kurung for sehingga gagal di-compile. Perbaiki baris for itu.',
        buggyCode:
          '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> data = {5, 6, 7};\n    for (int x :: data) {\n        std::cout << x << "\\n";\n    }\n    return 0;\n}',
        solution:
          '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> data = {5, 6, 7};\n    for (int x : data) {\n        std::cout << x << "\\n";\n    }\n    return 0;\n}',
        hint: 'Range-for hanya memakai satu titik dua, jadi tulis for (int x : data).',
        explanation:
          'Satu titik dua (:) adalah pemisah yang benar antara variabel dan nama daftar pada range-for.',
      },
      {
        id: '6.3-mini',
        kind: 'mini-code',
        instruction:
          'Buat vector berisi {1, 2, 3, 4} lalu cetak semua isinya memakai range-for.',
        requirements: [
          'Ada #include <iostream>',
          'Ada #include <vector>',
          'Ada fungsi int main()',
          'Buat std::vector<int> bernama daftar berisi 1, 2, 3, 4',
          'Ada range-for for (int x : daftar)',
          'Tampilkan x dengan std::cout di dalam loop',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada #include <vector>',
            pattern: '#include\\s*<vector>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat std::vector<int> daftar berisi 1, 2, 3, 4',
            pattern:
              'std::vector\\s*<\\s*int\\s*>\\s+daftar\\s*=\\s*\\{\\s*1\\s*,\\s*2\\s*,\\s*3\\s*,\\s*4\\s*\\}',
          },
          {
            label: 'Ada range-for for (int x : daftar)',
            pattern: 'for\\s*\\(\\s*int\\s+x\\s*:\\s*daftar\\s*\\)',
          },
          {
            label: 'Tampilkan x dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bx\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> daftar = {1, 2, 3, 4};\n    for (int x : daftar) {\n        std::cout << x << "\\n";\n    }\n    return 0;\n}',
        hint: 'Tulis for (int x : daftar) { std::cout << x << "\\n"; } tanpa indeks.',
        explanation:
          'Range-for mengambil setiap isi daftar secara berurutan, jadi 1 sampai 4 tercetak tanpa perlu i.',
      },
    ],
  },

  '6.4': {
    summary:
      'std::string menyimpan teks dan bisa diolah: dicek panjangnya, digabung, atau diambil potongannya. Huruf di dalamnya juga punya indeks mulai 0 seperti array.',
    keywords: ['string', 'teks', 'length', 'substr', 'gabung'],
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
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    std::string nama = "Budi";',
        note: 'Teks ditulis di antara kutip ganda.',
      },
      {
        code: '    std::cout << nama.length() << "\\n";',
        note: 'length() memberi panjang teks dalam huruf; "Budi" panjangnya 4.',
      },
      {
        code: '    std::cout << nama[0] << "\\n";',
        note: 'Huruf pertama ada di indeks 0, yaitu B.',
      },
      {
        code: '    std::string halo = "Halo " + nama;',
        note: 'Dua teks digabung dengan tanda +, hasilnya "Halo Budi".',
      },
      {
        code: '    std::cout << halo << "\\n";',
        note: 'Menampilkan hasil gabungan tadi.',
      },
      {
        code: '    std::cout << nama.substr(0, 2) << "\\n";',
        note: 'substr(0, 2) mengambil 2 huruf mulai indeks 0, hasilnya Bu.',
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
      'Teks memakai kutip ganda; kutip tunggal hanya untuk satu huruf bertipe char.',
      'string butuh #include <string>; panjang teks pakai length() dan potongannya pakai substr().',
    ],
    exercises: [
      {
        id: '6.4-predict',
        kind: 'predict-output',
        instruction: 'Berapa panjang teks yang ditampilkan length()?',
        code: '#include <iostream>\n#include <string>\nint main() {\n    std::string kata = "Halo";\n    std::cout << kata.length() << "\\n";\n    return 0;\n}',
        options: ['4', '5', '3', 'Halo'],
        answer: '4',
        hint: 'Hitung jumlah huruf di dalam "Halo".',
        explanation:
          'length() menghitung banyaknya huruf, dan "Halo" punya 4 huruf.',
      },
      {
        id: '6.4-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi nama perintah: yang pertama untuk panjang teks, yang kedua untuk mengambil potongan teks.',
        code: '#include <iostream>\n#include <string>\nint main() {\n    std::string kata = "Belajar";\n    std::cout << kata.___() << "\\n";\n    std::cout << kata.___(0, 3) << "\\n";\n    return 0;\n}',
        blanks: [
          ['length', 'size'],
          ['substr'],
        ],
        hint: 'Panjang teks pakai length(), sedangkan potongan mulai indeks tertentu pakai substr().',
        explanation:
          'length() mencetak 7 (jumlah huruf "Belajar") dan substr(0, 3) mengambil 3 huruf pertama, yaitu Bel.',
      },
      {
        id: '6.4-fix',
        kind: 'fix-bug',
        instruction:
          'Teks multi huruf tidak boleh memakai kutip tunggal. Ganti kutipnya menjadi kutip ganda pada baris nama.',
        buggyCode:
          "#include <iostream>\n#include <string>\nint main() {\n    std::string nama = 'Budi';\n    std::cout << nama << \"\\n\";\n    return 0;\n}",
        solution:
          '#include <iostream>\n#include <string>\nint main() {\n    std::string nama = "Budi";\n    std::cout << nama << "\\n";\n    return 0;\n}',
        hint: 'Ubah \'Budi\' menjadi "Budi" supaya dibaca sebagai teks.',
        explanation:
          'Kutip tunggal hanya untuk satu karakter, sedangkan teks beberapa huruf harus memakai kutip ganda.',
      },
      {
        id: '6.4-mini',
        kind: 'mini-code',
        instruction:
          'Buat string nama berisi "Siti", lalu tampilkan panjangnya, huruf pertamanya, dan gabungan "Hai " + nama.',
        requirements: [
          'Ada #include <iostream>',
          'Ada #include <string>',
          'Ada fungsi int main()',
          'Buat std::string nama = "Siti";',
          'Tampilkan nama.length() dengan std::cout',
          'Tampilkan nama[0] dengan std::cout',
          'Buat gabungan "Hai " + nama lalu tampilkan dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada #include <string>',
            pattern: '#include\\s*<string>',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat std::string nama = "Siti";',
            pattern: 'std::string\\s+nama\\s*=\\s*"Siti"\\s*;',
          },
          {
            label: 'Tampilkan panjang teks',
            pattern: 'std::cout\\s*<<[^;]*nama\\s*\\.\\s*(length|size)\\s*\\(\\s*\\)',
          },
          {
            label: 'Tampilkan huruf pertama nama[0]',
            pattern: 'std::cout\\s*<<[^;]*nama\\s*\\[\\s*0\\s*\\]',
          },
          {
            label: 'Gabungkan "Hai " + nama lalu tampilkan',
            pattern: '"Hai\\s*"\\s*\\+\\s*nama|nama\\s*\\+\\s*"\\s*Hai',
          },
        ],
        sampleAnswer:
          '#include <iostream>\n#include <string>\nint main() {\n    std::string nama = "Siti";\n    std::cout << nama.length() << "\\n";\n    std::cout << nama[0] << "\\n";\n    std::string sapa = "Hai " + nama;\n    std::cout << sapa << "\\n";\n    return 0;\n}',
        hint: 'Tampilkan nama.length(), nama[0], lalu std::string sapa = "Hai " + nama; dan cetak sapa.',
        explanation:
          '"Siti" panjangnya 4, huruf pertamanya S, dan gabungannya menjadi "Hai Siti".',
      },
    ],
  },
}

/** Bagian 6: Menyimpan Banyak Data Sekaligus. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 6,
  title: 'Menyimpan Banyak Data Sekaligus',
  summary: 'Menyimpan daftar angka atau teks tanpa membuat banyak variabel.',
  lessons: [
    {
      id: '6.1',
      slug: '6-1-array',
      title: 'Array Dasar',
      keywords: ['array', 'daftar', 'indeks'],
    },
    {
      id: '6.2',
      slug: '6-2-vector',
      title: 'std::vector',
      keywords: ['vector', 'dinamis', 'push_back'],
    },
    {
      id: '6.3',
      slug: '6-3-range-for',
      title: 'Membaca Semua Isi Daftar dengan Cepat',
      keywords: ['range', 'for each', 'foreach'],
    },
    {
      id: '6.4',
      slug: '6-4-string',
      title: 'Mengolah Teks std::string',
      keywords: ['string', 'teks', 'length', 'substr'],
    },
  ],
  content,
}
