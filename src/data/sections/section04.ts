import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 4: Mengulang Perintah Otomatis (Loop).
 * Hanya memakai for, while, do-while, break, continue, dan perintah Bagian 1-3.
 */
const content: Record<string, LessonContent> = {
  '4.1': {
    summary:
      'for mengulang perintah sebanyak jumlah yang sudah pasti. Isinya tiga bagian: mulai dari berapa, ulang selama apa, dan naik berapa.',
    keywords: ['for', 'loop', 'ulang', 'perulangan'],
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
        code: '    for (int i = 1; i <= 5; i++) {',
        note: 'Mulai i = 1, ulang selama i <= 5, dan i++ menaikkan i satu tiap putaran.',
      },
      {
        code: '        std::cout << i << "\\n";',
        note: 'Cetak angka putaran sekarang, hasilnya 1 sampai 5.',
      },
      {
        code: '    }',
        note: 'Penutup blok for; setelah i jadi 6 syaratnya salah dan loop berhenti.',
      },
      {
        code: '    for (int i = 0; i < 3; i++) {',
        note: 'Versi mulai dari 0; ulang selama i < 3.',
      },
      {
        code: '        std::cout << "Halo\\n";',
        note: 'Karena ulang 3 kali, Halo tampil 3 baris.',
      },
      {
        code: '    }',
        note: 'Penutup blok for kedua.',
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
      'Batas tanda penting: i <= 5 menghasilkan 5 putaran, sedangkan i < 5 hanya 4 putaran.',
      'Jangan lupa i++ (naik 1); kalau tidak, i tidak berubah dan loop jalan terus.',
    ],
    exercises: [
      {
        id: '4.1-predict',
        kind: 'predict-output',
        instruction: 'Perhatikan batas loop. Berapa angka terakhir yang tampil?',
        code: '#include <iostream>\nint main() {\n    for (int i = 1; i < 4; i++) {\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        options: ['3', '4', '1', 'Tidak tampil apa-apa'],
        answer: '3',
        hint: 'Loop berhenti saat i sudah tidak memenuhi i < 4.',
        explanation:
          'i berjalan 1, 2, 3 lalu berhenti karena 4 tidak lagi kurang dari 4.',
      },
      {
        id: '4.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi supaya angka 1 sampai 5 tampil semua: tulis tanda batas dan perintah naik 1.',
        code: '#include <iostream>\nint main() {\n    for (int i = 1; i ___ 5; i ___ ) {\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        blanks: [['<='], ['++']],
        hint: 'Pakai <= supaya angka 5 ikut tampil, lalu i++ untuk naik 1 tiap putaran.',
        explanation:
          'i <= 5 membuat loop berhenti setelah 5, dan i++ menambah i satu tiap putaran.',
      },
      {
        id: '4.1-fix',
        kind: 'fix-bug',
        instruction:
          'Loop ini tidak pernah berhenti karena i tidak pernah berubah. Tambahkan kenaikan i di bagian ketiga for.',
        buggyCode:
          '#include <iostream>\nint main() {\n    for (int i = 1; i <= 3;) {\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        hint: 'Tempat menaikkan i ada di bagian ketiga di dalam for, yaitu i++.',
        explanation:
          'Tanpa i++, nilai i tetap 1 sehingga syarat i <= 3 selalu benar dan loop jalan terus.',
      },
      {
        id: '4.1-mini',
        kind: 'mini-code',
        instruction:
          'Tulis for yang menampilkan angka 1 sampai 5, satu angka tiap baris.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Ada for dengan int i = 1 dan i <= 5',
          'Tampilkan i dengan std::cout di dalam loop',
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
            label: 'Ada for dari i = 1 sampai i <= 5',
            pattern:
              'for\\s*\\(\\s*int\\s+i\\s*=\\s*1\\s*;\\s*i\\s*<=\\s*5\\s*;\\s*i\\+\\+\\s*\\)',
          },
          {
            label: 'Tampilkan i dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bi\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        hint: 'Tulis for (int i = 1; i <= 5; i++) { std::cout << i << "\\n"; }',
        explanation:
          'i mulai 1 dan naik 1 tiap putaran sampai lewat 5, jadi angka 1 sampai 5 tercetak berurutan.',
      },
    ],
  },

  '4.2': {
    summary:
      'while mengulang selama syaratnya masih benar, dan syarat dicek sebelum tiap putaran. do-while menjalankan blok dulu sekali, baru mengecek syaratnya.',
    keywords: ['while', 'do-while', 'loop', 'perulangan'],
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
        code: '    int hitung = 1;',
        note: 'Nilai awal penghitung.',
      },
      {
        code: '    while (hitung <= 3) {',
        note: 'Cek syarat dulu; selama benar, blok diulang.',
      },
      {
        code: '        std::cout << hitung << "\\n";',
        note: 'Cetak angka sekarang, hasilnya 1, 2, 3.',
      },
      {
        code: '        hitung++;',
        note: 'Wajib naik supaya suatu saat syarat jadi salah.',
      },
      {
        code: '    }',
        note: 'Setelah i selesai, hitung bernilai 4.',
      },
      {
        code: '    do {',
        note: 'Blok di do dijalankan dulu sebelum syarat dicek.',
      },
      {
        code: '        std::cout << "Sekali\\n";',
        note: 'Tetap tampil sekali walau syaratnya sudah salah.',
      },
      {
        code: '    } while (hitung < 3);',
        note: 'Syarat dicek di akhir dan wajib diakhiri titik koma.',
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
      'Di dalam while, ubah variabel syaratnya (misal hitung++); kalau tidak, loop jalan tanpa henti.',
      'do-while wajib diakhiri titik koma setelah while (syarat).',
    ],
    exercises: [
      {
        id: '4.2-predict-while',
        kind: 'predict-output',
        instruction:
          'hitung mulai dari 1 dan naik 1 tiap putaran. Berapa angka terakhir yang tampil?',
        code: '#include <iostream>\nint main() {\n    int hitung = 1;\n    while (hitung <= 3) {\n        std::cout << hitung << "\\n";\n        hitung++;\n    }\n    return 0;\n}',
        options: ['3', '4', '1', 'Tidak tampil apa-apa'],
        answer: '3',
        hint: 'Loop berhenti saat hitung sudah lebih dari 3.',
        explanation:
          'Angka yang tampil 1, 2, 3; setelah hitung jadi 4 syaratnya salah dan loop berhenti.',
      },
      {
        id: '4.2-predict-dowhile',
        kind: 'predict-output',
        instruction:
          'Syarat do-while sudah salah sejak awal. Apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    int x = 5;\n    do {\n        std::cout << "Jalan\\n";\n    } while (x < 3);\n    return 0;\n}',
        options: ['Jalan sekali', 'Tidak tampil apa-apa', 'Jalan terus', 'Gagal di-compile'],
        answer: 'Jalan sekali',
        hint: 'do menjalankan blok dulu, baru mengecek syarat.',
        explanation:
          'Blok di dalam do selalu jalan sekali, lalu syarat x < 3 salah sehingga loop berhenti.',
      },
      {
        id: '4.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: tulis kata untuk loop cek di depan dan loop cek di belakang.',
        code: '#include <iostream>\nint main() {\n    int angka = 0;\n    ___ (angka < 5) {\n        angka++;\n    }\n    ___ {\n        angka++;\n    } ___ (angka < 5);\n    return 0;\n}',
        blanks: [['while'], ['do'], ['while']],
        hint: 'Loop yang mengecek syarat di depan memakai while; versi cek di belakang memakai do lalu while.',
        explanation:
          'while mengecek syarat sebelum masuk blok, sedangkan do-while menjalankan blok sekali dulu lalu mengecek di akhir.',
      },
      {
        id: '4.2-mini',
        kind: 'mini-code',
        instruction:
          'Tulis while yang menampilkan angka 1 sampai 4 memakai penghitung i.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat int i = 1;',
          'Ada while (i <= 4) yang mencetak i lalu menaikkan i dengan i++',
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
            label: 'Buat int i = 1;',
            pattern: 'int\\s+i\\s*=\\s*1\\s*;',
          },
          {
            label: 'Ada while (i <= 4)',
            pattern: 'while\\s*\\(\\s*i\\s*<=\\s*4\\s*\\)',
          },
          {
            label: 'Naikkan i dengan i++',
            pattern: 'i\\s*\\+\\+',
          },
          {
            label: 'Tampilkan i dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bi\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int i = 1;\n    while (i <= 4) {\n        std::cout << i << "\\n";\n        i++;\n    }\n    return 0;\n}',
        hint: 'Siapkan int i = 1; lalu while (i <= 4) { std::cout << i; i++; }',
        explanation:
          'while mengecek i <= 4 dulu sebelum tiap putaran, jadi angka 1 sampai 4 tercetak lalu berhenti.',
      },
    ],
  },

  '4.3': {
    summary:
      'break langsung menghentikan loop, sedangkan continue melompati sisa blok dan lanjut ke putaran berikutnya. Keduanya berguna untuk melewati data yang tidak perlu.',
    keywords: ['break', 'continue', 'berhenti', 'lompat', 'loop'],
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
        code: '    for (int i = 1; i <= 5; i++) {',
        note: 'Loop pertama untuk contoh break.',
      },
      {
        code: '        if (i == 3) break;',
        note: 'Saat i bernilai 3, break langsung menghentikan seluruh loop.',
      },
      {
        code: '        std::cout << i << "\\n";',
        note: 'Yang tampil hanya 1 dan 2 karena loop berhenti di i = 3.',
      },
      {
        code: '    }',
        note: 'Penutup loop pertama.',
      },
      {
        code: '    for (int i = 1; i <= 5; i++) {',
        note: 'Loop kedua untuk contoh continue.',
      },
      {
        code: '        if (i == 3) continue;',
        note: 'continue melompati sisa blok dan lanjut ke putaran berikutnya.',
      },
      {
        code: '        std::cout << i << "\\n";',
        note: 'Angka 3 dilewati, jadi yang tampil 1, 2, 4, 5.',
      },
      {
        code: '    }',
        note: 'Penutup loop kedua.',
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
      'break menghentikan seluruh loop, sedangkan continue hanya melewati satu putaran.',
      'Baris yang ditulis setelah continue di dalam blok yang sama tidak dijalankan pada putaran itu.',
    ],
    exercises: [
      {
        id: '4.3-predict-break',
        kind: 'predict-output',
        instruction: 'Ada break saat i bernilai 2. Angka apa saja yang tampil?',
        code: '#include <iostream>\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 2) break;\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        options: ['1', '1 lalu 2', '1 2 3 4 5', 'Tidak tampil apa-apa'],
        answer: '1',
        hint: 'break dijalankan sebelum angka 2 dicetak, jadi loop langsung berhenti.',
        explanation:
          'Putaran i = 1 mencetak 1, lalu pada i = 2 break menghentikan loop sebelum mencetak.',
      },
      {
        id: '4.3-predict-continue',
        kind: 'predict-output',
        instruction:
          'Ada continue saat i bernilai 2. Angka apa saja yang tampil?',
        code: '#include <iostream>\nint main() {\n    for (int i = 1; i <= 4; i++) {\n        if (i == 2) continue;\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        options: ['1, 3, 4', '1, 2, 3, 4', '1', '3, 4'],
        answer: '1, 3, 4',
        hint: 'continue hanya melewati putaran saat i = 2, loop tetap lanjut.',
        explanation:
          'Angka 2 dilewati karena continue, lalu loop lanjut mencetak 3 dan 4.',
      },
      {
        id: '4.3-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: perintah untuk menghentikan loop dan perintah untuk melewati satu putaran.',
        code: '#include <iostream>\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 4) ___;\n        if (i == 2) ___;\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        blanks: [['break'], ['continue']],
        hint: 'Untuk berhenti total pakai break; untuk melewati satu putaran pakai continue.',
        explanation:
          'break menghentikan loop saat i = 4, sedangkan continue melompati i = 2 saja.',
      },
      {
        id: '4.3-mini',
        kind: 'mini-code',
        instruction:
          'Tulis for 1 sampai 6 yang melewati angka 3 memakai continue, lalu tampilkan sisanya.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Ada for dari 1 sampai 6',
          'Lewati angka 3 dengan if (i == 3) continue;',
          'Tampilkan i dengan std::cout',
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
            label: 'Ada for dari 1 sampai 6',
            pattern:
              'for\\s*\\(\\s*int\\s+i\\s*=\\s*1\\s*;\\s*i\\s*<=\\s*6\\s*;\\s*i\\+\\+\\s*\\)',
          },
          {
            label: 'Lewati angka 3 dengan continue',
            pattern: 'if\\s*\\(\\s*i\\s*==\\s*3\\s*\\)\\s*continue\\s*;',
          },
          {
            label: 'Tampilkan i dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bi\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    for (int i = 1; i <= 6; i++) {\n        if (i == 3) continue;\n        std::cout << i << "\\n";\n    }\n    return 0;\n}',
        hint: 'Letakkan if (i == 3) continue; sebelum baris std::cout.',
        explanation:
          'continue membuat putaran i = 3 dilewati sebelum sempat mencetak, jadi yang tampil 1, 2, 4, 5, 6.',
      },
    ],
  },

  '4.4': {
    summary:
      'Loop bisa ditaruh di dalam loop lain (nested). Loop luar mengatur baris dan loop dalam mengatur isi tiap baris.',
    keywords: ['nested', 'pola', 'baris kolom', 'loop bersarang'],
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
        code: '    for (int baris = 1; baris <= 3; baris++) {',
        note: 'Loop luar jalan 3 kali; satu putaran berarti satu baris.',
      },
      {
        code: '        for (int kolom = 1; kolom <= 4; kolom++) {',
        note: 'Loop dalam jalan 4 kali untuk setiap baris.',
      },
      {
        code: '            std::cout << "*";',
        note: 'Cetak satu bintang tanpa pindah baris.',
      },
      {
        code: '        }',
        note: 'Penutup loop dalam.',
      },
      {
        code: '        std::cout << "\\n";',
        note: 'Setelah 4 bintang, pindah baris untuk baris berikutnya.',
      },
      {
        code: '    }',
        note: 'Penutup loop luar.',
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
      'Loop dalam menyelesaikan semua putarannya dulu, baru loop luar naik satu langkah.',
      'Jumlah putaran loop dalam adalah baris dikali kolom; 3 x 4 berarti 12 kali.',
    ],
    exercises: [
      {
        id: '4.4-predict-pola',
        kind: 'predict-output',
        instruction:
          'Ada loop di dalam loop. Berapa baris dan berapa bintang tiap baris?',
        code: '#include <iostream>\nint main() {\n    for (int b = 1; b <= 2; b++) {\n        for (int k = 1; k <= 3; k++) {\n            std::cout << "*";\n        }\n        std::cout << "\\n";\n    }\n    return 0;\n}',
        options: [
          '2 baris, 3 bintang tiap baris',
          '3 baris, 2 bintang tiap baris',
          '1 baris, 6 bintang',
          'Tidak tampil apa-apa',
        ],
        answer: '2 baris, 3 bintang tiap baris',
        hint: 'Loop luar mengatur jumlah baris, loop dalam mengatur bintang di tiap baris.',
        explanation:
          'Loop b berjalan 2 kali dan untuk tiap baris loop k mencetak 3 bintang.',
      },
      {
        id: '4.4-predict-hitung',
        kind: 'predict-output',
        instruction: 'Berapa kali perintah hitung++ dijalankan di loop bersarang ini?',
        code: '#include <iostream>\nint main() {\n    int hitung = 0;\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 2; j++) {\n            hitung++;\n        }\n    }\n    std::cout << hitung << "\\n";\n    return 0;\n}',
        options: ['6', '5', '3', '2'],
        answer: '6',
        hint: 'Kalikan jumlah putaran loop luar dengan jumlah putaran loop dalam.',
        explanation:
          '3 putaran loop luar dikali 2 putaran loop dalam menghasilkan 6 kali hitung++.',
      },
      {
        id: '4.4-fill',
        kind: 'fill-blank',
        instruction: 'Lengkapi supaya terbentuk 2 baris dan 3 bintang tiap baris.',
        code: '#include <iostream>\nint main() {\n    for (int b = 1; b ___ 2; b++) {\n        for (int k = 1; k <= ___; k++) {\n            std::cout << "*";\n        }\n        std::cout << "\\n";\n    }\n    return 0;\n}',
        blanks: [['<='], ['3']],
        hint: 'b <= 2 membuat 2 baris, dan k <= 3 membuat 3 bintang tiap baris.',
        explanation:
          'Loop luar b <= 2 mengatur 2 baris, sedangkan loop dalam k <= 3 mengatur 3 bintang per baris.',
      },
      {
        id: '4.4-mini',
        kind: 'mini-code',
        instruction:
          'Tulis dua for bersarang yang membuat 3 baris, masing-masing berisi 3 tanda #.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Ada for luar dengan variabel b dari 1 sampai 3',
          'Ada for dalam dengan variabel k dari 1 sampai 3',
          'Cetak "#" di loop dalam lalu "\\n" setelah loop dalam selesai',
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
            label: 'Ada for luar b dari 1 sampai 3',
            pattern:
              'for\\s*\\(\\s*int\\s+b\\s*=\\s*1\\s*;\\s*b\\s*<=\\s*3\\s*;\\s*b\\+\\+\\s*\\)',
          },
          {
            label: 'Ada for dalam k dari 1 sampai 3',
            pattern:
              'for\\s*\\(\\s*int\\s+k\\s*=\\s*1\\s*;\\s*k\\s*<=\\s*3\\s*;\\s*k\\+\\+\\s*\\)',
          },
          {
            label: 'Cetak "#" di loop dalam',
            pattern: 'std::cout\\s*<<[^;]*"#"',
          },
          {
            label: 'Cetak pindah baris setelah loop dalam',
            pattern: 'std::cout\\s*<<[^;]*"\\\\n"',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    for (int b = 1; b <= 3; b++) {\n        for (int k = 1; k <= 3; k++) {\n            std::cout << "#";\n        }\n        std::cout << "\\n";\n    }\n    return 0;\n}',
        hint: 'Letakkan std::cout << "\\n"; di luar loop dalam, tapi masih di dalam loop luar.',
        explanation:
          'Loop dalam mencetak 3 tanda # untuk tiap baris, lalu baris baru dicetak setelah loop dalam selesai.',
      },
    ],
  },
}

/** Bagian 4: Mengulang Perintah Otomatis (Loop). Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 4,
  title: 'Mengulang Perintah Otomatis (Loop)',
  summary: 'Menjalankan perintah berkali-kali tanpa menulis kode berulang.',
  lessons: [
    {
      id: '4.1',
      slug: '4-1-loop-for',
      title: 'Perulangan for',
      keywords: ['for', 'loop', 'ulang'],
    },
    {
      id: '4.2',
      slug: '4-2-loop-while',
      title: 'Perulangan while dan do-while',
      keywords: ['while', 'do-while', 'loop'],
    },
    {
      id: '4.3',
      slug: '4-3-break-continue',
      title: 'Mengatur Loop',
      keywords: ['break', 'continue', 'berhenti', 'lompat'],
    },
    {
      id: '4.4',
      slug: '4-4-loop-bersarang',
      title: 'Loop di Dalam Loop',
      keywords: ['nested', 'pola', 'baris kolom'],
    },
  ],
  content,
}
