import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 1: Kenalan & Program Pertama.
 * Aturan isi: paragraf maksimal 2 kalimat, tiap codeLines punya catatan 1 kalimat,
 * dan tidak memakai perintah yang belum dibahas (if, loop, variabel).
 */
const content: Record<string, LessonContent> = {
  '1.1': {
    summary:
      'C++ adalah bahasa untuk memberi perintah ke komputer. Kode yang kita tulis diubah dulu oleh compiler menjadi program yang bisa dijalankan.',
    keywords: ['cpp', 'compiler', 'source code', 'bahasa mesin', 'pengertian'],
    codeLines: [
      {
        code: '// file: halo.cpp',
        note: 'Kode yang kita tulis disimpan di file berakhiran .cpp.',
      },
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output; detailnya kita bahas di materi 1.2.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program: komputer mulai membaca dari sini.',
      },
      {
        code: '    std::cout << "Halo!\\n";',
        note: 'Perintah untuk menampilkan Halo ke layar.',
      },
      {
        code: '    return 0;',
        note: 'Tanda program selesai dengan aman.',
      },
      {
        code: '}',
        note: 'Kurung kurawal penutup blok main.',
      },
    ],
    cautions: [
      'File .cpp belum bisa dijalankan langsung; harus di-compile dulu oleh compiler.',
      'Salah ketik sedikit saja, misal huruf besar-kecil, bisa bikin compiler menolak program.',
    ],
    exercises: [
      {
        id: '1.1-predict-compiler',
        kind: 'predict-output',
        instruction:
          'File .cpp belum bisa dijalankan komputer sebelum diubah. Apa nama alat pengubahnya?',
        code: '#include <iostream>\nint main() {\n    std::cout << "Halo!\\n";\n    return 0;\n}',
        options: ['Compiler', 'Monitor', 'Mouse', 'Kalkulator'],
        answer: 'Compiler',
        hint: 'Alat ini bekerja seperti penerjemah bahasa.',
        explanation:
          'Compiler menerjemahkan kode C++ yang ditulis manusia menjadi bahasa mesin yang dipahami komputer.',
      },
      {
        id: '1.1-predict-output',
        kind: 'predict-output',
        instruction:
          'Program ini sudah di-compile lalu dijalankan. Teks apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    std::cout << "Halo, dunia!\\n";\n    return 0;\n}',
        options: [
          'Halo, dunia!',
          'std::cout',
          'int main()',
          'Tidak tampil apa-apa',
        ],
        answer: 'Halo, dunia!',
        hint: 'Tanda kutip dua hanya pembatas teks, tidak ikut dicetak.',
        explanation:
          'Perintah std::cout mencetak isi di antara kutip dua, tanpa tanda kutipnya.',
      },
      {
        id: '1.1-predict-urutan',
        kind: 'predict-output',
        instruction:
          'Mana urutan yang benar dari menulis kode sampai program bisa jalan?',
        code: '// 1. tulis kode di halo.cpp\n// 2. ???\n// 3. program berjalan',
        options: [
          'Tulis kode -> compile -> jalankan',
          'Compile -> tulis kode -> jalankan',
          'Jalankan -> compile -> tulis kode',
          'Tulis kode -> jalankan -> compile',
        ],
        answer: 'Tulis kode -> compile -> jalankan',
        hint: 'Compiler butuh kode yang sudah ditulis duluan.',
        explanation:
          'Kita tulis kode di file .cpp, compiler mengubahnya jadi program, lalu program dijalankan.',
      },
    ],
  },

  '1.2': {
    summary:
      'Setiap program C++ wajib punya kerangka yang sama. Kerangka ini terdiri dari include, fungsi main, kurung kurawal, dan titik koma.',
    keywords: [
      'include',
      'iostream',
      'main',
      'int main',
      'kerangka',
      'titik koma',
    ],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya program bisa memakai std::cout.',
      },
      {
        code: 'int main() {',
        note: 'Titik awal program: komputer mulai membaca dari fungsi main.',
      },
      {
        code: '    std::cout << "Halo, dunia!\\n";',
        note: 'Tampilkan teks ke layar, lalu pindah baris dengan \\n.',
      },
      {
        code: '    return 0;',
        note: 'Tanda program selesai dengan aman, tanpa error.',
      },
      {
        code: '}',
        note: 'Kurung kurawal penutup untuk blok main tadi.',
      },
    ],
    cautions: [
      'Lupa titik koma (;) di akhir baris perintah bikin program gagal di-compile.',
      'Nama main harus huruf kecil semua; Main() dengan M besar tidak dijalankan.',
    ],
    exercises: [
      {
        id: '1.2-predict',
        kind: 'predict-output',
        instruction: 'Perhatikan kode ini. Teks apa yang muncul di layar?',
        code: '#include <iostream>\nint main() {\n    std::cout << "Belajar C++";\n    return 0;\n}',
        options: [
          'Belajar C++',
          '"Belajar C++"',
          'Belajar',
          'Tidak tampil apa-apa',
        ],
        answer: 'Belajar C++',
        hint: 'Tanda kutip dua hanya pembatas teks, tidak ikut dicetak.',
        explanation:
          'std::cout mencetak isi di antara kutip dua persis seperti yang ditulis, tanpa tanda kutipnya.',
      },
      {
        id: '1.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi kerangka program: isi perintah pengambil alat dan nama fungsi utama.',
        code: '___ <iostream>\nint ___() {\n    std::cout << "Halo\\n";\n    return 0;\n}',
        blanks: [['#include'], ['main']],
        hint: 'Baris paling atas selalu #include, dan fungsi pertama yang dijalankan bernama main.',
        explanation:
          '#include <iostream> mengambil alat cout, lalu int main() jadi pintu masuk program.',
      },
      {
        id: '1.2-fix',
        kind: 'fix-bug',
        instruction:
          'Ada satu titik koma yang hilang di kode ini. Perbaiki barisnya.',
        buggyCode:
          '#include <iostream>\nint main() {\n    std::cout << "Halo\\n"\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    std::cout << "Halo\\n";\n    return 0;\n}',
        hint: 'Lihat baris perintah std::cout, apakah sudah diakhiri titik koma?',
        explanation:
          'Tanpa titik koma, compiler menganggap baris belum selesai dan menolak program.',
      },
      {
        id: '1.2-mini',
        kind: 'mini-code',
        instruction:
          'Tulis program C++ yang menampilkan teks "Halo" ke layar memakai std::cout.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Pakai std::cout untuk menampilkan "Halo"',
          'Diakhiri return 0;',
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
          { label: 'Pakai std::cout', pattern: 'std::cout' },
          { label: 'Menampilkan teks Halo', pattern: '"Halo' },
          { label: 'Ada return 0;', pattern: 'return\\s+0\\s*;' },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    std::cout << "Halo\\n";\n    return 0;\n}',
        hint: 'Mulai dari kerangka wajib: include, int main(), lalu isi std::cout di dalam kurung kurawal.',
        explanation:
          'Kerangka itu sudah cukup untuk menampilkan teks. Tambahkan \\n di dalam kutip supaya kursor pindah baris.',
      },
    ],
  },

  '1.3': {
    summary:
      'Perintah std::cout menampilkan teks ke layar. Simbol \\n dipakai untuk pindah ke baris berikutnya.',
    keywords: ['cout', 'std', 'endl', 'pindah baris', 'print'],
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
        code: '    std::cout << "Halo, " << "kamu!" << "\\n";',
        note: 'Tanda << menyambung teks: "Halo, " lalu "kamu!", lalu pindah baris.',
      },
      {
        code: '    std::cout << "Sekarang di baris kedua\\n";',
        note: 'Perintah berikutnya mencetak di baris baru.',
      },
      {
        code: '    std::cout << "Pakai endl" << std::endl;',
        note: 'std::endl juga pindah baris; untuk pemula cukup pakai \\n.',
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
      'Teks wajib di antara kutip dua ("..."); tanpa itu compiler mengira itu nama variabel.',
      'Menulis satu < saja (bukan <<) bikin program gagal di-compile.',
    ],
    exercises: [
      {
        id: '1.3-predict',
        kind: 'predict-output',
        instruction:
          'Perhatikan teks yang disambung dengan <<. Apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    std::cout << "C++" << " " << "seru" << "\\n";\n    return 0;\n}',
        options: ['C++ seru', 'C++seru', 'C++  seru', 'Tidak tampil apa-apa'],
        answer: 'C++ seru',
        hint: 'Teks " " itu satu spasi yang ikut dicetak.',
        explanation:
          'Tanda << menyambung semua potongan teks berurutan, termasuk spasi di dalam kutip.',
      },
      {
        id: '1.3-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi kode: isi tanda penyambung teks dan nama perintah pencetak.',
        code: '#include <iostream>\nint main() {\n    std::cout ___ "Halo" << "\\n";\n    ___ << "Baris kedua\\n";\n    return 0;\n}',
        blanks: [['<<'], ['std::cout']],
        hint: 'Tanda untuk mengirim teks ke layar adalah <<, dan perintahnya selalu diawali std::cout.',
        explanation:
          'Kedua baris memakai std::cout dengan << untuk mengirim teks ke layar.',
      },
      {
        id: '1.3-typed',
        kind: 'predict-output',
        instruction: 'Program ini mencetak dua baris. Ketik isi baris kedua.',
        code: '#include <iostream>\nint main() {\n    std::cout << "Satu\\nDua\\n";\n    return 0;\n}',
        answer: 'Dua',
        acceptTyped: true,
        hint: 'Tanda \\n di tengah teks memindahkan Dua ke baris berikutnya.',
        explanation:
          '\\n memotong teks jadi dua baris: Satu di atas, Dua di bawahnya.',
      },
      {
        id: '1.3-mini',
        kind: 'mini-code',
        instruction:
          'Tulis program yang menampilkan dua baris: Halo di baris pertama, Dunia di baris kedua.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Pakai std::cout untuk "Halo"',
          'Pakai \\n untuk pindah baris',
          'Tampilkan juga "Dunia"',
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
          { label: 'Pakai std::cout', pattern: 'std::cout' },
          { label: 'Menampilkan teks Halo', pattern: '"Halo' },
          { label: 'Ada pindah baris \\n', pattern: '\\\\n' },
          { label: 'Menampilkan teks Dunia', pattern: '"Dunia' },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    std::cout << "Halo\\n";\n    std::cout << "Dunia\\n";\n    return 0;\n}',
        hint: 'Panggil std::cout dua kali, masing-masing diakhiri \\n di dalam kutip.',
        explanation:
          'Dua perintah std::cout dengan \\n di akhir teks membuat Halo dan Dunia tampil di baris berbeda.',
      },
    ],
  },

  '1.4': {
    summary:
      'Komentar adalah catatan untuk manusia, bukan perintah untuk komputer. Komputer mengabaikan semua tulisan setelah // atau di dalam /* */.',
    keywords: ['komentar', 'comment', 'catatan'],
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
        code: '    // Komentar satu baris: tidak dijalankan',
        note: 'Dua garis miring // membuat sisa baris itu jadi komentar.',
      },
      {
        code: '    std::cout << "Halo\\n"; // komentar di ujung baris',
        note: 'Perintah tetap jalan; komentar di ujung baris diabaikan.',
      },
      {
        code: '    /* Komentar',
        note: 'Tanda /* membuka komentar panjang yang bisa lebih dari satu baris.',
      },
      {
        code: '       lebih dari satu baris */',
        note: 'Tanda */ menutup komentar panjang tadi.',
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
      'Komentar /* wajib ditutup dengan */; kalau lupa, semua kode di bawahnya dianggap komentar.',
      'Tulisan di dalam kutip dua tetap dicetak, walau di dalamnya ada tanda //.',
    ],
    exercises: [
      {
        id: '1.4-predict',
        kind: 'predict-output',
        instruction: 'Teks apa yang tampil di layar setelah program ini jalan?',
        code: '#include <iostream>\nint main() {\n    // std::cout << "Salah\\n";\n    std::cout << "Benar\\n";\n    return 0;\n}',
        options: ['Benar', 'Salah', 'BenarSalah', 'Tidak tampil apa-apa'],
        answer: 'Benar',
        hint: 'Baris yang diawali // diabaikan komputer.',
        explanation:
          'Komputer melewati baris komentar, jadi hanya perintah aktif yang mencetak Benar.',
      },
      {
        id: '1.4-fix',
        kind: 'fix-bug',
        instruction:
          'Komentar panjang ini lupa ditutup sehingga program gagal di-compile. Tutup komentarnya.',
        buggyCode:
          '#include <iostream>\nint main() {\n    /* tampilkan salam\n    std::cout << "Halo\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    /* tampilkan salam */\n    std::cout << "Halo\\n";\n    return 0;\n}',
        hint: 'Komentar panjang selalu diawali /* dan ditutup dengan */.',
        explanation:
          'Tanpa penutup */, compiler mengira semua baris sesudahnya masih komentar, termasuk kurung kurawal penutup.',
      },
      {
        id: '1.4-mini',
        kind: 'mini-code',
        instruction:
          'Tulis program yang menampilkan "Halo" dan beri satu komentar penjelasan di dalamnya.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Pakai std::cout untuk "Halo"',
          'Ada satu komentar // atau /* */',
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
          { label: 'Pakai std::cout', pattern: 'std::cout' },
          { label: 'Menampilkan teks Halo', pattern: '"Halo' },
          { label: 'Ada komentar // atau /* */', pattern: '(?://|/\\*)' },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    // program pertama saya\n    std::cout << "Halo\\n";\n    return 0;\n}',
        hint: 'Letakkan // diikuti catatanmu di baris sendiri, sebelum atau sesudah std::cout.',
        explanation:
          'Komentar boleh ditulis di mana saja di dalam main, dan komputer tidak menjalankannya.',
      },
    ],
  },
}

/** Bagian 1: Kenalan & Program Pertama. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 1,
  title: 'Kenalan & Program Pertama',
  summary: 'Mengerti cara kerja C++ dan bisa menampilkan tulisan di layar.',
  lessons: [
    {
      id: '1.1',
      slug: '1-1-apa-itu-cpp',
      title: 'Apa itu C++ & Compiler?',
      keywords: ['compiler', 'pengertian'],
    },
    {
      id: '1.2',
      slug: '1-2-kerangka-program',
      title: 'Kerangka Wajib Program C++',
      keywords: ['include', 'iostream', 'main', 'int main'],
    },
    {
      id: '1.3',
      slug: '1-3-menampilkan-teks',
      title: 'Menampilkan Teks ke Layar',
      keywords: ['cout', 'std', 'endl', 'pindah baris', 'print'],
    },
    {
      id: '1.4',
      slug: '1-4-komentar',
      title: 'Menulis Catatan di Kode',
      keywords: ['komentar', 'comment', 'catatan'],
    },
  ],
  content,
}
