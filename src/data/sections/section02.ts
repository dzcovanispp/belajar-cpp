import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 2: Menyimpan Data & Hitungan Dasar.
 * Hanya memakai perintah dari Bagian 1 dan bagian ini (belum ada if atau loop).
 */
const content: Record<string, LessonContent> = {
  '2.1': {
    summary:
      'Variabel adalah kotak bernama untuk menyimpan data. Isinya bisa diganti kapan saja saat program berjalan.',
    keywords: ['variable', 'tempat simpan', 'assignment'],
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
        code: '    int umur = 17;',
        note: 'Buat variabel bernama umur bertipe int (angka bulat) dan isi 17.',
      },
      {
        code: '    umur = 18;',
        note: 'Ganti isi umur jadi 18; isi lama tertimpa.',
      },
      {
        code: '    int harga = 2500;',
        note: 'Buat variabel lain bernama harga dan isi 2500.',
      },
      {
        code: '    std::cout << "Umur: " << umur << "\\n";',
        note: 'Tampilkan isi umur, hasilnya 18.',
      },
      {
        code: '    std::cout << "Harga: " << harga << "\\n";',
        note: 'Tampilkan isi harga, hasilnya 2500.',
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
      'Nama variabel tidak boleh ada spasi atau diawali angka; pakai umur_saya, bukan umur saya atau 1umur.',
      'Huruf besar-kecil dibedakan: umur dan Umur dianggap dua variabel berbeda.',
    ],
    exercises: [
      {
        id: '2.1-predict',
        kind: 'predict-output',
        instruction:
          'Isi poin diubah dua kali. Angka apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    int poin = 10;\n    poin = 25;\n    std::cout << poin << "\\n";\n    return 0;\n}',
        options: ['25', '10', '1025', '35'],
        answer: '25',
        hint: 'Baris poin = 25 menimpa isi lama di kotak poin.',
        explanation:
          'Variabel hanya menyimpan satu isi terakhir, jadi 10 sudah terganti oleh 25.',
      },
      {
        id: '2.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi kode: buat variabel angka bernama nilai, lalu tampilkan isinya.',
        code: '#include <iostream>\nint main() {\n    ___ nilai = 90;\n    nilai = 100;\n    std::cout << ___ << "\\n";\n    return 0;\n}',
        blanks: [['int'], ['nilai']],
        hint: 'Untuk angka bulat pakai int, lalu cetak variabel yang sama dengan namanya.',
        explanation:
          'int nilai membuat kotak angka bernama nilai, dan std::cout << nilai mencetak isi terakhirnya, yaitu 100.',
      },
      {
        id: '2.1-fix',
        kind: 'fix-bug',
        instruction: 'Nama variabel tidak boleh ada spasi. Perbaiki namanya.',
        buggyCode:
          '#include <iostream>\nint main() {\n    int total harga = 5000;\n    std::cout << total_harga << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int total_harga = 5000;\n    std::cout << total_harga << "\\n";\n    return 0;\n}',
        hint: 'Ganti spasi di nama variabel jadi garis bawah (_).',
        explanation:
          'Spasi memisahkan nama jadi dua kata, jadi compiler bingung; garis bawah membuatnya satu nama utuh.',
      },
      {
        id: '2.1-mini',
        kind: 'mini-code',
        instruction:
          'Buat variabel angka bernama skor berisi 100, lalu tampilkan isinya dengan std::cout.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat variabel int skor = 100;',
          'Tampilkan skor dengan std::cout',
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
            label: 'Buat variabel int skor = 100;',
            pattern: 'int\\s+skor\\s*=\\s*100\\s*;',
          },
          {
            label: 'Tampilkan skor dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*skor',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int skor = 100;\n    std::cout << "Skor: " << skor << "\\n";\n    return 0;\n}',
        hint: 'Tulis int skor = 100; di dalam main, lalu std::cout << skor << "\\n";',
        explanation:
          'Variabel dibuat dengan bentuk tipe nama = isi; lalu namanya dipakai lagi untuk menampilkan isi.',
      },
    ],
  },

  '2.2': {
    summary:
      'Setiap data punya jenis: angka bulat, desimal, huruf, benar/salah, atau teks. Salah pilih jenis bikin hasil program keliru.',
    keywords: ['int', 'double', 'char', 'bool', 'string', 'tipe data'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: '#include <string>',
        note: 'Ambil alat teks supaya std::string bisa dipakai.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int jumlah = 3;',
        note: 'int untuk angka bulat, misal umur atau jumlah.',
      },
      {
        code: '    double harga = 2.5;',
        note: 'double untuk angka desimal; pakai titik (2.5), bukan koma.',
      },
      {
        code: "    char nilai = 'A';",
        note: 'char untuk satu huruf, ditulis di antara kutip tunggal.',
      },
      {
        code: '    bool lulus = true;',
        note: 'bool hanya berisi true (benar) atau false (salah).',
      },
      {
        code: '    std::string nama = "Budi";',
        note: 'std::string untuk teks, ditulis di antara kutip dua.',
      },
      {
        code: '    std::cout << nama << " " << nilai << " " << jumlah << " " << harga << " " << lulus << "\\n";',
        note: 'Semua isi dicetak berurutan; bool tampil 1 untuk true dan 0 untuk false.',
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
      "char pakai kutip tunggal ('A'), sedangkan string pakai kutip ganda (\"Budi\").",
      'Angka desimal pakai titik (2.5), bukan koma (2,5).',
    ],
    exercises: [
      {
        id: '2.2-predict',
        kind: 'predict-output',
        instruction:
          'Perhatikan jenis variabelnya. Apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    int angka = 2.9;\n    std::cout << angka << "\\n";\n    return 0;\n}',
        options: ['2', '3', '2.9', 'Gagal di-compile'],
        answer: '2',
        hint: 'int hanya bisa menyimpan angka bulat, jadi bagian desimalnya dibuang.',
        explanation:
          'int memotong bagian desimal (bukan membulatkan), jadi 2.9 disimpan sebagai 2.',
      },
      {
        id: '2.2-fill',
        kind: 'fill-blank',
        instruction:
          'Pilih jenis data yang cocok untuk tiap variabel: angka bulat, teks, dan benar/salah.',
        code: '#include <iostream>\n#include <string>\nint main() {\n    ___ umur = 20;\n    ___ nama = "Sari";\n    ___ aktif = true;\n    return 0;\n}',
        blanks: [['int'], ['std::string'], ['bool']],
        hint: 'Angka bulat pakai int, teks pakai std::string, benar/salah pakai bool.',
        explanation:
          'int untuk angka bulat, std::string untuk teks berkutip ganda, dan bool untuk true/false.',
      },
      {
        id: '2.2-mini',
        kind: 'mini-code',
        instruction:
          'Buat tiga variabel: int umur, double tinggi, std::string nama. Isi dengan nilai bebas lalu tampilkan salah satunya.',
        requirements: [
          'Ada #include <iostream> dan #include <string>',
          'Ada fungsi int main()',
          'Buat int umur, double tinggi, std::string nama',
          'Tampilkan dengan std::cout',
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
          { label: 'Buat variabel int umur', pattern: 'int\\s+umur\\s*=' },
          {
            label: 'Buat variabel double tinggi',
            pattern: 'double\\s+tinggi\\s*=',
          },
          {
            label: 'Buat variabel std::string nama',
            pattern: 'std::string\\s+nama\\s*=',
          },
          { label: 'Tampilkan dengan std::cout', pattern: 'std::cout' },
        ],
        sampleAnswer:
          '#include <iostream>\n#include <string>\nint main() {\n    int umur = 20;\n    double tinggi = 170.5;\n    std::string nama = "Sari";\n    std::cout << nama << " " << umur << " " << tinggi << "\\n";\n    return 0;\n}',
        hint: 'Ingat kutip tunggal untuk char, kutip ganda untuk string, dan titik untuk desimal.',
        explanation:
          'Tiap jenis data punya bentuk penulisan sendiri: int tanpa titik, double pakai titik, std::string pakai kutip ganda.',
      },
    ],
  },

  '2.3': {
    summary:
      'const adalah penanda bahwa isi variabel tidak boleh diubah. Cocok untuk nilai tetap seperti harga pajak atau phi.',
    keywords: ['const', 'konstanta', 'tetap'],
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
        code: '    const double PI = 3.14;',
        note: 'const di depan berarti nilai PI dikunci sejak dibuat.',
      },
      {
        code: '    const int BATAS_UMUR = 17;',
        note: 'Kebiasaan rapi: nama nilai tetap ditulis huruf besar semua.',
      },
      {
        code: '    std::cout << "PI = " << PI << "\\n";',
        note: 'Tampilkan PI, hasilnya 3.14.',
      },
      {
        code: '    std::cout << "Batas umur = " << BATAS_UMUR << "\\n";',
        note: 'Tampilkan batas umur, hasilnya 17.',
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
      'Mengubah nilai const bikin program gagal di-compile; ini disengaja agar nilai penting tidak rusak.',
      'Nilai const tetap diisi saat dibuat, jadi tulis const int batas = 70; bukan const int batas;',
    ],
    exercises: [
      {
        id: '2.3-predict',
        kind: 'predict-output',
        instruction: 'Apa yang terjadi saat program ini di-compile?',
        code: '#include <iostream>\nint main() {\n    const int harga = 5000;\n    harga = 6000;\n    std::cout << harga << "\\n";\n    return 0;\n}',
        options: [
          'Gagal di-compile karena harga tidak boleh diubah',
          '6000',
          '5000',
          'Tidak tampil apa-apa',
        ],
        answer: 'Gagal di-compile karena harga tidak boleh diubah',
        hint: 'Lihat baris harga = 6000; harga di atasnya bertanda const.',
        explanation:
          'Variabel const dikunci, jadi baris yang mencoba mengubahnya ditolak compiler.',
      },
      {
        id: '2.3-fix',
        kind: 'fix-bug',
        instruction:
          'Nilai batas ingin diubah jadi 80, tapi kode gagal di-compile. Hapus kata yang mengunci nilainya.',
        buggyCode:
          '#include <iostream>\nint main() {\n    const int batas = 70;\n    batas = 80;\n    std::cout << batas << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int batas = 70;\n    batas = 80;\n    std::cout << batas << "\\n";\n    return 0;\n}',
        hint: 'Kata const membuat nilai tidak boleh diubah setelah dibuat.',
        explanation:
          'Tanpa const, batas jadi variabel biasa dan boleh diganti isinya menjadi 80.',
      },
      {
        id: '2.3-mini',
        kind: 'mini-code',
        instruction:
          'Buat nilai tetap bernama PAJAK berisi 0.11 dengan tipe double, lalu tampilkan.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat const double PAJAK = 0.11;',
          'Tampilkan PAJAK dengan std::cout',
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
            label: 'Buat const double PAJAK = 0.11;',
            pattern: 'const\\s+double\\s+PAJAK\\s*=\\s*0\\.11',
          },
          {
            label: 'Tampilkan PAJAK dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*PAJAK',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    const double PAJAK = 0.11;\n    std::cout << "Pajak: " << PAJAK << "\\n";\n    return 0;\n}',
        hint: 'Tulis const double PAJAK = 0.11; lalu cetak PAJAK memakai std::cout.',
        explanation:
          'Kata const dipasang di depan tipe data, dan nilainya harus langsung diisi saat dibuat.',
      },
    ],
  },

  '2.4': {
    summary:
      'std::cin mengambil data yang diketik pengguna ke dalam variabel. Untuk teks panjang yang ada spasinya, pakai std::getline.',
    keywords: ['cin', 'getline', 'input', 'keyboard'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cin dan std::cout bisa dipakai.',
      },
      {
        code: '#include <string>',
        note: 'Ambil alat teks untuk std::string dan std::getline.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    int umur;',
        note: 'Siapkan kotak angka bernama umur.',
      },
      {
        code: '    std::cin >> umur;',
        note: 'Tunggu ketikan pengguna lalu simpan angkanya ke umur.',
      },
      {
        code: '    std::cin.ignore();',
        note: 'Buang sisa Enter setelah angka supaya getline tidak membaca baris kosong.',
      },
      {
        code: '    std::string nama;',
        note: 'Siapkan kotak teks bernama nama.',
      },
      {
        code: '    std::getline(std::cin, nama);',
        note: 'Baca satu baris penuh, termasuk spasi, ke dalam nama.',
      },
      {
        code: '    std::cout << nama << " " << umur << "\\n";',
        note: 'Tampilkan nama lalu umur.',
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
      'std::cin >> hanya mengambil sampai spasi; untuk nama lengkap pakai std::getline.',
      'Setelah std::cin >>, panggil std::cin.ignore() sebelum getline; kalau tidak, nama terbaca kosong.',
    ],
    exercises: [
      {
        id: '2.4-predict',
        kind: 'predict-output',
        instruction:
          'Pengguna mengetik: 4 6 lalu Enter. Angka apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    int a;\n    int b;\n    std::cin >> a >> b;\n    std::cout << a + b << "\\n";\n    return 0;\n}',
        options: ['10', '46', '4 6', 'Gagal di-compile'],
        answer: '10',
        hint: 'cin >> a >> b mengambil dua angka yang dipisah spasi, lalu keduanya dijumlahkan.',
        explanation:
          'a berisi 4 dan b berisi 6, jadi a + b menghasilkan 10.',
      },
      {
        id: '2.4-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: baca angka dulu, buang sisa Enter, lalu baca nama lengkap dengan getline.',
        code: '#include <iostream>\n#include <string>\nint main() {\n    int umur;\n    std::cin ___ umur;\n    std::cin.ignore();\n    std::string nama;\n    std::___(std::cin, nama);\n    std::cout << nama << " " << umur << "\\n";\n    return 0;\n}',
        blanks: [['>>'], ['getline']],
        hint: 'Tanda >> mengisi variabel dari ketikan; getline untuk membaca satu baris teks.',
        explanation:
          'cin >> umur membaca angka, lalu getline(std::cin, nama) membaca satu baris nama lengkap.',
      },
      {
        id: '2.4-mini',
        kind: 'mini-code',
        instruction:
          'Tulis program yang membaca satu angka ke variabel umur dengan std::cin, lalu menampilkannya kembali.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat variabel int umur',
          'Baca umur dengan std::cin >> umur',
          'Tampilkan umur dengan std::cout',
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
          { label: 'Buat variabel int umur', pattern: 'int\\s+umur' },
          {
            label: 'Baca umur dengan std::cin >> umur',
            pattern: 'std::cin\\s*>>\\s*umur',
          },
          {
            label: 'Tampilkan umur dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*umur',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int umur;\n    std::cin >> umur;\n    std::cout << "Umur kamu " << umur << "\\n";\n    return 0;\n}',
        hint: 'Siapkan int umur; dulu, lalu std::cin >> umur; dan terakhir std::cout << umur;',
        explanation:
          'cin mengisi variabel dari ketikan, cout menampilkan isinya kembali ke layar.',
      },
    ],
  },

  '2.5': {
    summary:
      'C++ bisa menghitung memakai +, -, *, /, dan % (sisa bagi). Pembagian dua angka bulat selalu membuang koma.',
    keywords: ['matematika', 'modulo', 'sisa bagi', 'operator'],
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
        code: '    int a = 7;',
        note: 'Simpan 7 di variabel a.',
      },
      {
        code: '    int b = 2;',
        note: 'Simpan 2 di variabel b.',
      },
      {
        code: '    std::cout << "Tambah: " << a + b << "\\n";',
        note: '7 + 2 = 9.',
      },
      {
        code: '    std::cout << "Bagi: " << a / b << "\\n";',
        note: '7 / 2 = 3, karena int membuang koma (bukan 3.5).',
      },
      {
        code: '    std::cout << "Sisa: " << a % b << "\\n";',
        note: '7 % 2 = 1, yaitu sisa pembagian.',
      },
      {
        code: '    double desimal = 7.0 / 2;',
        note: 'Pakai 7.0 (double) supaya hasilnya boleh desimal.',
      },
      {
        code: '    std::cout << "Desimal: " << desimal << "\\n";',
        note: 'Tampilkan hasil 3.5.',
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
      'Pembagian dengan angka 0 bikin program crash; pastikan pembagi tidak nol.',
      '% hanya untuk angka bulat; memakai % pada double bikin gagal compile.',
    ],
    exercises: [
      {
        id: '2.5-predict',
        kind: 'predict-output',
        instruction:
          'Dua angka bulat dibagi. Apa yang tampil di layar?',
        code: '#include <iostream>\nint main() {\n    std::cout << 9 / 2 << "\\n";\n    return 0;\n}',
        options: ['4', '4.5', '5', 'Gagal di-compile'],
        answer: '4',
        hint: 'Pembagian angka bulat membuang bagian koma, bukan membulatkan.',
        explanation:
          '9 / 2 sebenarnya 4.5, tapi karena keduanya int, komanya dibuang sehingga tampil 4.',
      },
      {
        id: '2.5-fill',
        kind: 'fill-blank',
        instruction: 'Isi operator yang menghasilkan sisa bagi.',
        code: '#include <iostream>\nint main() {\n    int sisa = 10 ___ 3;\n    std::cout << sisa << "\\n";\n    return 0;\n}',
        blanks: [['%']],
        hint: 'Simbol sisa bagi adalah tanda persen (%).',
        explanation:
          '10 % 3 adalah sisa pembagian 10 dibagi 3, yaitu 1.',
      },
      {
        id: '2.5-mini',
        kind: 'mini-code',
        instruction:
          'Buat int panjang = 8; dan int lebar = 5; lalu tampilkan hasil panjang * lebar.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat int panjang = 8; dan int lebar = 5;',
          'Tampilkan panjang * lebar dengan std::cout',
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
            label: 'Buat int panjang = 8;',
            pattern: 'int\\s+panjang\\s*=\\s*8\\s*;',
          },
          {
            label: 'Buat int lebar = 5;',
            pattern: 'int\\s+lebar\\s*=\\s*5\\s*;',
          },
          {
            label: 'Hitung panjang * lebar',
            pattern: 'panjang\\s*\\*\\s*lebar',
          },
          { label: 'Tampilkan dengan std::cout', pattern: 'std::cout' },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int panjang = 8;\n    int lebar = 5;\n    std::cout << "Luas: " << panjang * lebar << "\\n";\n    return 0;\n}',
        hint: 'Tanda * artinya kali; cetak langsung panjang * lebar di dalam std::cout.',
        explanation:
          'Operator * menghitung perkalian, dan hasilnya bisa langsung ditampilkan lewat std::cout.',
      },
    ],
  },
}

/** Bagian 2: Menyimpan Data & Hitungan Dasar. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 2,
  title: 'Menyimpan Data & Hitungan Dasar',
  summary: 'Belajar membuat tempat simpan data, minta input, dan berhitung.',
  lessons: [
    {
      id: '2.1',
      slug: '2-1-variabel',
      title: 'Variabel',
      keywords: ['variable', 'tempat simpan'],
    },
    {
      id: '2.2',
      slug: '2-2-jenis-data',
      title: 'Jenis-Jenis Data',
      keywords: ['int', 'double', 'char', 'bool', 'string', 'tipe data'],
    },
    {
      id: '2.3',
      slug: '2-3-konstanta',
      title: 'Data Tetap (const)',
      keywords: ['const', 'konstanta', 'tetap'],
    },
    {
      id: '2.4',
      slug: '2-4-input-keyboard',
      title: 'Menerima Input dari Keyboard',
      keywords: ['cin', 'getline', 'input'],
    },
    {
      id: '2.5',
      slug: '2-5-hitungan-matematika',
      title: 'Hitungan Matematika',
      keywords: ['matematika', 'modulo', 'sisa bagi', 'operator'],
    },
  ],
  content,
}
