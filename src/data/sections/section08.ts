import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 8: Dasar Class & Object (OOP).
 * Hanya memakai perintah Bagian 1-7 ditambah class, method, public/private, dan constructor.
 */
const content: Record<string, LessonContent> = {
  '8.1': {
    summary:
      'class adalah cetakan, sedangkan object adalah hasil jadinya yang benar-benar dipakai. Satu class bisa membuat banyak object dengan isi berbeda.',
    keywords: ['class', 'object', 'objek', 'oop', 'cetakan'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'class Kotak {',
        note: 'Cetakan bernama Kotak; huruf pertamanya biasanya besar.',
      },
      {
        code: 'public:',
        note: 'Bagian ini boleh dipakai dari luar class.',
      },
      {
        code: '    int panjang = 4;',
        note: 'Data milik Kotak, nilainya awal 4.',
      },
      {
        code: '    int lebar = 3;',
        note: 'Data kedua milik Kotak, nilainya awal 3.',
      },
      {
        code: '};',
        note: 'Penutup class wajib diakhiri titik koma.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    Kotak k;',
        note: 'Membuat satu object k dari cetakan Kotak.',
      },
      {
        code: '    std::cout << k.panjang * k.lebar << "\\n";',
        note: 'Isi object diakses dengan titik, hasilnya 12.',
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
      'Penutup class harus ditulis }; dengan titik koma, kalau tidak program gagal di-compile.',
      'Nama class biasanya diawali huruf besar (Kotak) dan nama object huruf kecil (k) supaya mudah dibedakan.',
    ],
    exercises: [
      {
        id: '8.1-predict',
        kind: 'predict-output',
        instruction:
          'a dan b adalah dua object dari class sama. Berapa hasil a.sisi + b.sisi?',
        code: '#include <iostream>\nclass Kotak {\npublic:\n    int sisi = 2;\n};\nint main() {\n    Kotak a;\n    Kotak b;\n    b.sisi = 5;\n    std::cout << a.sisi + b.sisi << "\\n";\n    return 0;\n}',
        options: ['7', '4', '10', '5'],
        answer: '7',
        hint: 'Mengubah b.sisi tidak mengubah a.sisi karena keduanya object berbeda.',
        explanation:
          'a.sisi tetap 2 dan b.sisi sudah 5, jadi jumlahnya 7.',
      },
      {
        id: '8.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi nama class dan nama data supaya program mencetak 6.',
        code: '#include <iostream>\nclass Kotak {\npublic:\n    int sisi = 2;\n};\nint main() {\n    ___ k;\n    k.___ = 6;\n    std::cout << k.sisi << "\\n";\n    return 0;\n}',
        blanks: [['Kotak'], ['sisi']],
        hint: 'Object k dibuat dari class Kotak, dan data yang diubah bernama sisi.',
        explanation:
          'Kotak k membuat object, lalu k.sisi = 6 mengganti isinya sehingga tercetak 6.',
      },
      {
        id: '8.1-fix',
        kind: 'fix-bug',
        instruction:
          'Class ini lupa ditutup dengan titik koma sehingga gagal di-compile. Perbaiki baris penutup class.',
        buggyCode:
          '#include <iostream>\nclass Kotak {\npublic:\n    int sisi = 2;\n}\nint main() {\n    Kotak k;\n    std::cout << k.sisi << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nclass Kotak {\npublic:\n    int sisi = 2;\n};\nint main() {\n    Kotak k;\n    std::cout << k.sisi << "\\n";\n    return 0;\n}',
        hint: 'Ubah penutup class menjadi }; dengan titik koma setelah kurung kurawal.',
        explanation:
          'Sama seperti struct, class wajib ditutup dengan titik koma.',
      },
      {
        id: '8.1-mini',
        kind: 'mini-code',
        instruction:
          'Buat class Buku dengan int halaman = 100 di bagian public. Buat object b, ubah b.halaman jadi 150, lalu tampilkan.',
        requirements: [
          'Ada #include <iostream>',
          'Ada class Buku dengan bagian public:',
          'Ada int halaman = 100; di dalam class',
          'Ada fungsi int main()',
          'Buat object dengan Buku b;',
          'Ubah b.halaman = 150; lalu tampilkan dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada class Buku dengan bagian public:',
            pattern: 'class\\s+Buku\\s*\\{[^}]*public\\s*:',
          },
          {
            label: 'Ada int halaman = 100; di dalam class',
            pattern: 'int\\s+halaman\\s*=\\s*100\\s*;',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat object dengan Buku b;',
            pattern: 'Buku\\s+b\\s*;',
          },
          {
            label: 'Ubah b.halaman = 150; lalu tampilkan dengan std::cout',
            pattern: 'b\\s*\\.\\s*halaman\\s*=\\s*150\\s*;[\\s\\S]*std::cout\\s*<<[^;]*b\\s*\\.\\s*halaman',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nclass Buku {\npublic:\n    int halaman = 100;\n};\nint main() {\n    Buku b;\n    b.halaman = 150;\n    std::cout << b.halaman << "\\n";\n    return 0;\n}',
        hint: 'Tulis class Buku { public: int halaman = 100; }; lalu Buku b; b.halaman = 150; lalu cetak b.halaman.',
        explanation:
          'b adalah object dari class Buku, dan b.halaman bisa diubah karena berada di bagian public.',
      },
    ],
  },

  '8.2': {
    summary:
      'class bisa berisi data dan fungsi sekaligus. Fungsi di dalam class disebut method dan bisa langsung memakai data miliknya sendiri.',
    keywords: ['method', 'atribut', 'fungsi class', 'class'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'class Siswa {',
        note: 'Cetakan bernama Siswa.',
      },
      {
        code: 'public:',
        note: 'Semua isi di bawah ini boleh dipakai dari luar class.',
      },
      {
        code: '    int nilai = 80;',
        note: 'Data milik Siswa, nilainya awal 80.',
      },
      {
        code: '    void cetak() { std::cout << nilai << "\\n"; }',
        note: 'Method yang langsung memakai data nilai tanpa parameter.',
      },
      {
        code: '};',
        note: 'Penutup class wajib diakhiri titik koma.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    Siswa s;',
        note: 'Membuat satu object s dari cetakan Siswa.',
      },
      {
        code: '    s.cetak();',
        note: 'Memanggil method cetak milik s; hasilnya 80.',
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
      'Method dipanggil dengan titik dan kurung, misal s.cetak(), bukan s.cetak.',
      'Method hanya bisa memakai data milik class-nya sendiri; data object lain tidak terlihat.',
    ],
    exercises: [
      {
        id: '8.2-predict',
        kind: 'predict-output',
        instruction:
          'Method tambah memakai data nilai milik object. Berapa hasil s.tambah(5)?',
        code: '#include <iostream>\nclass Siswa {\npublic:\n    int nilai = 70;\n    int tambah(int x) { return nilai + x; }\n};\nint main() {\n    Siswa s;\n    std::cout << s.tambah(5) << "\\n";\n    return 0;\n}',
        options: ['75', '5', '70', '65'],
        answer: '75',
        hint: 'nilai milik s bernilai 70, lalu ditambah angka yang dikirim yaitu 5.',
        explanation:
          'Method tambah mengembalikan nilai + x, yaitu 70 + 5 = 75.',
      },
      {
        id: '8.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: method kali memakai data class, lalu method itu dipanggil dari main.',
        code: '#include <iostream>\nclass Kalkulator {\npublic:\n    int angka = 10;\n    int kali(int x) {\n        return ___ * x;\n    }\n};\nint main() {\n    Kalkulator k;\n    std::cout << k.___(3) << "\\n";\n    return 0;\n}',
        blanks: [['angka'], ['kali']],
        hint: 'Data milik class bernama angka, dan method yang mengalikan bernama kali.',
        explanation:
          'angka * x menjadi 10 * 3, dan k.kali(3) mencetak hasilnya yaitu 30.',
      },
      {
        id: '8.2-fix',
        kind: 'fix-bug',
        instruction:
          'Method dipanggil tanpa kurung sehingga gagal di-compile. Perbaiki baris pemanggilan method.',
        buggyCode:
          '#include <iostream>\nclass Siswa {\npublic:\n    int nilai = 90;\n    void cetak() { std::cout << nilai << "\\n"; }\n};\nint main() {\n    Siswa s;\n    s.cetak;\n    return 0;\n}',
        solution:
          '#include <iostream>\nclass Siswa {\npublic:\n    int nilai = 90;\n    void cetak() { std::cout << nilai << "\\n"; }\n};\nint main() {\n    Siswa s;\n    s.cetak();\n    return 0;\n}',
        hint: 'Tambahkan kurung kosong setelah nama method: s.cetak();',
        explanation:
          'Method adalah fungsi, jadi pemanggilannya selalu memakai kurung.',
      },
      {
        id: '8.2-mini',
        kind: 'mini-code',
        instruction:
          'Buat class Nilai dengan int skor = 60 dan method int naik(int x) { return skor + x; }. Buat object n, lalu tampilkan n.naik(20).',
        requirements: [
          'Ada #include <iostream>',
          'Ada class Nilai dengan bagian public:',
          'Buat int skor = 60;',
          'Buat method int naik(int x) { return skor + x; }',
          'Ada fungsi int main()',
          'Buat Nilai n; lalu tampilkan n.naik(20) dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada class Nilai dengan bagian public:',
            pattern: 'class\\s+Nilai\\s*\\{[^}]*public\\s*:',
          },
          {
            label: 'Buat int skor = 60;',
            pattern: 'int\\s+skor\\s*=\\s*60\\s*;',
          },
          {
            label: 'Buat method int naik(int x) { return skor + x; }',
            pattern:
              'int\\s+naik\\s*\\(\\s*int\\s+x\\s*\\)\\s*\\{\\s*return\\s+skor\\s*\\+\\s*x\\s*;\\s*\\}',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat Nilai n; lalu tampilkan n.naik(20) dengan std::cout',
            pattern: 'Nilai\\s+n\\s*;[\\s\\S]*std::cout\\s*<<[^;]*n\\s*\\.\\s*naik\\s*\\(\\s*20\\s*\\)',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nclass Nilai {\npublic:\n    int skor = 60;\n    int naik(int x) { return skor + x; }\n};\nint main() {\n    Nilai n;\n    std::cout << n.naik(20) << "\\n";\n    return 0;\n}',
        hint: 'Tulis method di dalam class, lalu panggil n.naik(20) di dalam std::cout.',
        explanation:
          'n.naik(20) menghitung skor + 20 dari object n, jadi hasilnya 80.',
      },
    ],
  },

  '8.3': {
    summary:
      'public berarti boleh dipakai dari luar class, sedangkan private hanya boleh dipakai dari dalam class. Tanpa ditulis, isi class di C++ otomatis private.',
    keywords: ['public', 'private', 'akses', 'enkapsulasi'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'class Tabungan {',
        note: 'Cetakan yang menyimpan saldo.',
      },
      {
        code: '    int saldo = 100;',
        note: 'Ditulis sebelum public, jadi ini private (hanya untuk dalam class).',
      },
      {
        code: 'public:',
        note: 'Semua isi di bawah ini boleh dipakai dari luar class.',
      },
      {
        code: '    void tambah(int x) { saldo = saldo + x; }',
        note: 'Method ini boleh dipakai main dan tetap bisa mengubah saldo private.',
      },
      {
        code: '    int lihat() { return saldo; }',
        note: 'Cara resmi membaca saldo dari luar tanpa membukanya langsung.',
      },
      {
        code: '};',
        note: 'Penutup class wajib diakhiri titik koma.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    Tabungan t;',
        note: 'Membuat satu object Tabungan.',
      },
      {
        code: '    t.tambah(50);',
        note: 'Menambah saldo lewat method public, jadi saldo jadi 150.',
      },
      {
        code: '    std::cout << t.lihat() << "\\n";',
        note: 'Membaca saldo lewat method public; yang tampil 150.',
      },
      {
        code: '}',
        note: 'Penutup blok main; tanpa return pun program tetap selesai benar.',
      },
    ],
    cautions: [
      'Isi private tidak bisa diakses langsung dari main; menulis t.saldo = 0; membuat program gagal di-compile.',
      'Isi class yang ditulis sebelum kata public: otomatis bersifat private.',
    ],
    exercises: [
      {
        id: '8.3-predict',
        kind: 'predict-output',
        instruction:
          'pin ditulis sebelum public sehingga private. Apa yang terjadi saat program dijalankan?',
        code: '#include <iostream>\nclass Akun {\n    int pin = 123;\npublic:\n    int lihat() { return pin; }\n};\nint main() {\n    Akun a;\n    std::cout << a.pin << "\\n";\n    return 0;\n}',
        options: ['Gagal di-compile', '123', '0', 'pin'],
        answer: 'Gagal di-compile',
        hint: 'pin berada di bagian private, jadi main tidak boleh menyentuhnya langsung.',
        explanation:
          'Karena pin private, a.pin dari main ditolak compiler sehingga program gagal di-compile.',
      },
      {
        id: '8.3-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi satu kata kunci supaya method lihat() boleh dipanggil dari main.',
        code: '#include <iostream>\nclass Akun {\n    int pin = 123;\n___:\n    int lihat() { return pin; }\n};\nint main() {\n    Akun a;\n    std::cout << a.lihat() << "\\n";\n    return 0;\n}',
        blanks: [['public']],
        hint: 'Kata kunci untuk bagian yang boleh dipakai dari luar class adalah public.',
        explanation:
          'Dengan public:, method lihat() bisa dipanggil dari main dan mencetak 123.',
      },
      {
        id: '8.3-fix',
        kind: 'fix-bug',
        instruction:
          'saldo bersifat private, jadi tidak bisa disentuh langsung dari main. Ganti a.saldo menjadi pemanggilan method lihat().',
        buggyCode:
          '#include <iostream>\nclass Akun {\n    int saldo = 500;\npublic:\n    int lihat() { return saldo; }\n};\nint main() {\n    Akun a;\n    std::cout << a.saldo << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nclass Akun {\n    int saldo = 500;\npublic:\n    int lihat() { return saldo; }\n};\nint main() {\n    Akun a;\n    std::cout << a.lihat() << "\\n";\n    return 0;\n}',
        hint: 'Ganti a.saldo di baris cout dengan a.lihat() supaya lewat method public.',
        explanation:
          'saldo hanya bisa dibaca dari dalam class, jadi dari main kita memakai method public lihat().',
      },
      {
        id: '8.3-mini',
        kind: 'mini-code',
        instruction:
          'Buat class Kotak dengan private int sisi = 3 dan public method int luas() { return sisi * sisi; }. Buat object k lalu tampilkan k.luas().',
        requirements: [
          'Ada #include <iostream>',
          'Ada class Kotak dengan private: int sisi = 3;',
          'Ada public: di dalam class',
          'Buat method int luas() { return sisi * sisi; }',
          'Ada fungsi int main()',
          'Buat Kotak k; lalu tampilkan k.luas() dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada class Kotak dengan private: int sisi = 3;',
            pattern: 'class\\s+Kotak\\s*\\{(?:(?!public)[\\s\\S])*private\\s*:[^}]*int\\s+sisi\\s*=\\s*3\\s*;',
          },
          {
            label: 'Ada public: di dalam class',
            pattern: 'class\\s+Kotak\\s*\\{[\\s\\S]*public\\s*:',
          },
          {
            label: 'Buat method int luas() { return sisi * sisi; }',
            pattern:
              'int\\s+luas\\s*\\(\\s*\\)\\s*\\{\\s*return\\s+sisi\\s*\\*\\s*sisi\\s*;\\s*\\}',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat Kotak k; lalu tampilkan k.luas() dengan std::cout',
            pattern: 'Kotak\\s+k\\s*;[\\s\\S]*std::cout\\s*<<[^;]*k\\s*\\.\\s*luas\\s*\\(\\s*\\)',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nclass Kotak {\nprivate:\n    int sisi = 3;\npublic:\n    int luas() { return sisi * sisi; }\n};\nint main() {\n    Kotak k;\n    std::cout << k.luas() << "\\n";\n    return 0;\n}',
        hint: 'Taruh sisi di bawah private: dan method luas() di bawah public:, lalu panggil k.luas().',
        explanation:
          'sisi dilindungi private, dan main memakai method public luas() yang hasilnya 9.',
      },
    ],
  },

  '8.4': {
    summary:
      'Constructor adalah fungsi khusus yang otomatis jalan sekali saat object dibuat. Namanya sama dengan nama class dan tidak punya tipe kembalian.',
    keywords: ['constructor', 'inisialisasi', 'object baru'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: '#include <string>',
        note: 'Ambil tipe std::string supaya teks bisa disimpan.',
      },
      {
        code: 'class Siswa {',
        note: 'Cetakan bernama Siswa.',
      },
      {
        code: 'public:',
        note: 'Semua isi di bawah ini boleh dipakai dari luar class.',
      },
      {
        code: '    std::string nama;',
        note: 'Data untuk menyimpan nama.',
      },
      {
        code: '    Siswa(std::string n) { nama = n; }',
        note: 'Constructor: nama sama dengan class dan langsung mengisi nama.',
      },
      {
        code: '};',
        note: 'Penutup class wajib diakhiri titik koma.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    Siswa s("Budi");',
        note: 'Membuat object s; argumen "Budi" masuk ke constructor.',
      },
      {
        code: '    std::cout << s.nama << "\\n";',
        note: 'Yang tampil Budi karena constructor sudah mengisinya.',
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
      'Constructor tidak ditulis dengan tipe void atau int; cukup nama class lalu kurung parameter.',
      'Isi awal object dikirim lewat kurung saat object dibuat, jadi tulis Siswa s("Budi") dan bukan s.nama = "Budi".',
    ],
    exercises: [
      {
        id: '8.4-predict',
        kind: 'predict-output',
        instruction:
          'Constructor mengisi sisi dengan 4. Berapa hasil k.sisi * 2?',
        code: '#include <iostream>\nclass Kotak {\npublic:\n    int sisi;\n    Kotak(int s) { sisi = s; }\n};\nint main() {\n    Kotak k(4);\n    std::cout << k.sisi * 2 << "\\n";\n    return 0;\n}',
        options: ['8', '4', '2', '12'],
        answer: '8',
        hint: 'Kotak k(4) memberi 4 ke constructor, jadi sisi milik k bernilai 4.',
        explanation:
          'sisi terisi 4 lewat constructor, lalu 4 * 2 menghasilkan 8.',
      },
      {
        id: '8.4-fill',
        kind: 'fill-blank',
        instruction: 'Lengkapi nama constructor supaya sama dengan nama class.',
        code: '#include <iostream>\nclass Siswa {\npublic:\n    int umur;\n    ___(int u) { umur = u; }\n};\nint main() {\n    Siswa s(17);\n    std::cout << s.umur << "\\n";\n    return 0;\n}',
        blanks: [['Siswa']],
        hint: 'Constructor selalu memakai nama class itu sendiri, jadi tulis Siswa.',
        explanation:
          'Constructor harus bernama sama dengan class, sehingga Siswa(int u) mengisi umur dengan 17.',
      },
      {
        id: '8.4-fix',
        kind: 'fix-bug',
        instruction:
          'Constructor ini diberi tipe void sehingga gagal di-compile. Hapus tipe itu pada baris constructor.',
        buggyCode:
          '#include <iostream>\nclass Siswa {\npublic:\n    int umur;\n    void Siswa(int u) { umur = u; }\n};\nint main() {\n    Siswa s(17);\n    std::cout << s.umur << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nclass Siswa {\npublic:\n    int umur;\n    Siswa(int u) { umur = u; }\n};\nint main() {\n    Siswa s(17);\n    std::cout << s.umur << "\\n";\n    return 0;\n}',
        hint: 'Hapus kata void di depan Siswa(int u) supaya dibaca sebagai constructor.',
        explanation:
          'Constructor tidak punya tipe kembalian, jadi cukup ditulis Siswa(int u) { ... }.',
      },
      {
        id: '8.4-mini',
        kind: 'mini-code',
        instruction:
          'Buat class Buku dengan int halaman dan constructor Buku(int h) { halaman = h; }. Buat Buku b(120), lalu tampilkan b.halaman.',
        requirements: [
          'Ada #include <iostream>',
          'Ada class Buku dengan bagian public:',
          'Buat int halaman; di dalam class',
          'Buat constructor Buku(int h) { halaman = h; }',
          'Ada fungsi int main()',
          'Buat Buku b(120); lalu tampilkan b.halaman dengan std::cout',
        ],
        checks: [
          {
            label: 'Ada #include <iostream>',
            pattern: '#include\\s*<iostream>',
          },
          {
            label: 'Ada class Buku dengan bagian public:',
            pattern: 'class\\s+Buku\\s*\\{[^}]*public\\s*:',
          },
          {
            label: 'Buat int halaman; di dalam class',
            pattern: 'int\\s+halaman\\s*;',
          },
          {
            label: 'Buat constructor Buku(int h) { halaman = h; }',
            pattern:
              'Buku\\s*\\(\\s*int\\s+h\\s*\\)\\s*\\{\\s*halaman\\s*=\\s*h\\s*;\\s*\\}',
          },
          {
            label: 'Ada fungsi int main()',
            pattern: 'int\\s+main\\s*\\(\\s*\\)',
          },
          {
            label: 'Buat Buku b(120); lalu tampilkan b.halaman dengan std::cout',
            pattern: 'Buku\\s+b\\s*\\(\\s*120\\s*\\)\\s*;[\\s\\S]*std::cout\\s*<<[^;]*b\\s*\\.\\s*halaman',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nclass Buku {\npublic:\n    int halaman;\n    Buku(int h) { halaman = h; }\n};\nint main() {\n    Buku b(120);\n    std::cout << b.halaman << "\\n";\n    return 0;\n}',
        hint: 'Tulis Buku(int h) { halaman = h; } di dalam class, lalu buat Buku b(120); dan cetak b.halaman.',
        explanation:
          'Constructor langsung mengisi halaman dengan 120 saat object b dibuat.',
      },
    ],
  },
}

/** Bagian 8: Dasar Class & Object (OOP). Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 8,
  title: 'Dasar Class & Object (OOP)',
  summary: 'Mengenal cara penulisan C++ modern untuk bikin kode besar lebih teratur.',
  lessons: [
    {
      id: '8.1',
      slug: '8-1-class-object',
      title: 'Apa itu class dan object?',
      keywords: ['class', 'object', 'oop', 'cetakan'],
    },
    {
      id: '8.2',
      slug: '8-2-data-dan-fungsi-class',
      title: 'Data & Fungsi di Dalam class',
      keywords: ['method', 'atribut', 'class'],
    },
    {
      id: '8.3',
      slug: '8-3-public-private',
      title: 'Akses public dan private',
      keywords: ['public', 'private', 'akses', 'enkapsulasi'],
    },
    {
      id: '8.4',
      slug: '8-4-constructor',
      title: 'Constructor',
      keywords: ['constructor', 'inisialisasi'],
    },
  ],
  content,
}
