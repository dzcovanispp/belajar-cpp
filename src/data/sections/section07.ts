import type { LessonContent, SectionModule } from '../../types/curriculum'

/**
 * Bagian 7: Mengenal Memori & Membuat Tipe Data Sendiri.
 * Hanya memakai perintah Bagian 1-6 ditambah reference, pointer, struct, dan enum.
 */
const content: Record<string, LessonContent> = {
  '7.1': {
    summary:
      'Setiap variabel disimpan di satu tempat di memori yang punya alamat. Reference (nama lain) memakai alamat yang sama, jadi mengubah reference sama dengan mengubah variabel aslinya.',
    keywords: ['memori', 'alamat', 'reference', 'ampersand', '&'],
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
        note: 'Variabel biasa; isinya disimpan di satu tempat di memori.',
      },
      {
        code: '    int &alias = umur;',
        note: 'alias adalah nama lain untuk umur, bukan variabel baru.',
      },
      {
        code: '    alias = 20;',
        note: 'Mengubah lewat alias ikut mengubah umur, jadi umur sekarang 20.',
      },
      {
        code: '    std::cout << umur << "\\n";',
        note: 'Yang tampil 20 karena umur dan alias menunjuk tempat yang sama.',
      },
      {
        code: '    std::cout << &umur << "\\n";',
        note: 'Tanda & di depan nama memberi alamat memorinya; angkanya beda tiap komputer.',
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
      'Tanda & di deklarasi (int &alias) berarti nama lain, sedangkan &umur di perintah biasa berarti alamat memorinya.',
      'Reference wajib langsung diberi nilai saat dibuat, misal int &alias = umur; kalau tidak, gagal di-compile.',
    ],
    exercises: [
      {
        id: '7.1-predict',
        kind: 'predict-output',
        instruction:
          'b adalah nama lain dari a. Berapa nilai a setelah b diubah?',
        code: '#include <iostream>\nint main() {\n    int a = 5;\n    int &b = a;\n    b = 10;\n    std::cout << a << "\\n";\n    return 0;\n}',
        options: ['10', '5', '0', 'Gagal di-compile'],
        answer: '10',
        hint: 'b menunjuk tempat yang sama dengan a, jadi mengubah b berarti mengubah a.',
        explanation:
          'Karena b adalah nama lain a, b = 10 membuat a juga bernilai 10.',
      },
      {
        id: '7.1-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi supaya alias jadi nama lain angka, lalu tampilkan variabel aslinya.',
        code: '#include <iostream>\nint main() {\n    int angka = 7;\n    int &alias = ___;\n    alias = 9;\n    std::cout << ___ << "\\n";\n    return 0;\n}',
        blanks: [['angka'], ['angka']],
        hint: 'Reference diisi variabel aslinya (angka), dan yang dicetak adalah variabel aslinya juga.',
        explanation:
          'alias menunjuk angka, jadi alias = 9 membuat angka jadi 9 dan mencetak angka menghasilkan 9.',
      },
      {
        id: '7.1-fix',
        kind: 'fix-bug',
        instruction:
          'Reference di kode ini dibuat dulu baru diisi di baris berikutnya, sehingga gagal di-compile. Perbaiki baris alias.',
        buggyCode:
          '#include <iostream>\nint main() {\n    int umur = 17;\n    int &alias;\n    alias = umur;\n    alias = 20;\n    std::cout << umur << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int umur = 17;\n    int &alias = umur;\n    alias = 20;\n    std::cout << umur << "\\n";\n    return 0;\n}',
        hint: 'Gabungkan baris alias jadi int &alias = umur; karena reference wajib langsung diisi saat dibuat.',
        explanation:
          'Reference tidak bisa dibuat kosong, jadi ia harus langsung diberi variabel yang ditunjuk saat dibuat.',
      },
      {
        id: '7.1-mini',
        kind: 'mini-code',
        instruction:
          'Buat int skor = 50 dan reference int &nilai = skor. Ubah nilai jadi 80, lalu tampilkan skor.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat int skor = 50;',
          'Buat reference int &nilai = skor;',
          'Ubah nilai jadi 80 dengan nilai = 80;',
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
            label: 'Buat int skor = 50;',
            pattern: 'int\\s+skor\\s*=\\s*50\\s*;',
          },
          {
            label: 'Buat reference int &nilai = skor;',
            pattern: 'int\\s*&\\s*nilai\\s*=\\s*skor\\s*;',
          },
          {
            label: 'Ubah nilai jadi 80 dengan nilai = 80;',
            pattern: 'nilai\\s*=\\s*80\\s*;',
          },
          {
            label: 'Tampilkan skor dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bskor\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int skor = 50;\n    int &nilai = skor;\n    nilai = 80;\n    std::cout << skor << "\\n";\n    return 0;\n}',
        hint: 'Tulis int &nilai = skor; lalu nilai = 80; lalu cetak skor.',
        explanation:
          'nilai adalah nama lain skor, jadi nilai = 80 membuat skor bernilai 80.',
      },
    ],
  },

  '7.2': {
    summary:
      'Pointer adalah variabel yang menyimpan alamat memori variabel lain. Ambil alamatnya dengan & dan baca isinya dengan tanda bintang (*).',
    keywords: ['pointer', 'bintang', 'alamat', 'dereference'],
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
        note: 'Variabel biasa berisi 17.',
      },
      {
        code: '    int *ptr = &umur;',
        note: 'ptr menyimpan alamat umur; tanda & berarti ambil alamatnya.',
      },
      {
        code: '    std::cout << *ptr << "\\n";',
        note: 'Tanda * membuka isi alamat itu, hasilnya 17.',
      },
      {
        code: '    *ptr = 20;',
        note: 'Mengubah isi lewat pointer sama dengan mengubah umur.',
      },
      {
        code: '    std::cout << umur << "\\n";',
        note: 'Yang tampil 20 karena umur sudah diubah lewat ptr.',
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
      'Pointer harus diberi alamat variabel bertipe sama, misal int *ptr = &umur; bukan int *ptr = umur;.',
      'Jangan membaca *ptr sebelum ptr menunjuk variabel yang sah, karena program bisa crash.',
    ],
    exercises: [
      {
        id: '7.2-predict',
        kind: 'predict-output',
        instruction: 'p menyimpan alamat x. Berapa nilai x setelah *p diubah?',
        code: '#include <iostream>\nint main() {\n    int x = 3;\n    int *p = &x;\n    *p = 8;\n    std::cout << x << "\\n";\n    return 0;\n}',
        options: ['8', '3', '0', 'Gagal di-compile'],
        answer: '8',
        hint: '*p berarti isi di alamat yang ditunjuk p, yaitu x sendiri.',
        explanation:
          '*p = 8 mengubah isi alamat milik x, jadi x sekarang bernilai 8.',
      },
      {
        id: '7.2-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi: pointer menunjuk alamat angka, lalu tampilkan isi alamat itu.',
        code: '#include <iostream>\nint main() {\n    int angka = 12;\n    int *ptr = &___;\n    std::cout << ___ << "\\n";\n    return 0;\n}',
        blanks: [
          ['angka'],
          ['*ptr', '* ptr'],
        ],
        hint: 'Ambil alamat angka dengan &angka, lalu buka isinya dengan *ptr.',
        explanation:
          '&angka memberi alamat angka ke ptr, dan *ptr membaca isi alamat itu sehingga tampil 12.',
      },
      {
        id: '7.2-fix',
        kind: 'fix-bug',
        instruction:
          'Pointer ini diisi nilai 12, padahal seharusnya alamatnya. Perbaiki baris ptr.',
        buggyCode:
          '#include <iostream>\nint main() {\n    int angka = 12;\n    int *ptr = angka;\n    std::cout << *ptr << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nint main() {\n    int angka = 12;\n    int *ptr = &angka;\n    std::cout << *ptr << "\\n";\n    return 0;\n}',
        hint: 'Tambahkan tanda & di depan angka supaya yang disimpan adalah alamatnya.',
        explanation:
          'Pointer harus menyimpan alamat, jadi perlu &angka; tanpa & kode gagal di-compile.',
      },
      {
        id: '7.2-mini',
        kind: 'mini-code',
        instruction:
          'Buat int nilai = 25 dan pointer int *p = &nilai. Ubah *p jadi 40, lalu tampilkan nilai.',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat int nilai = 25;',
          'Buat pointer int *p = &nilai;',
          'Ubah isi lewat pointer dengan *p = 40;',
          'Tampilkan nilai dengan std::cout',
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
            label: 'Buat int nilai = 25;',
            pattern: 'int\\s+nilai\\s*=\\s*25\\s*;',
          },
          {
            label: 'Buat pointer int *p = &nilai;',
            pattern: 'int\\s*\\*\\s*p\\s*=\\s*&\\s*nilai\\s*;',
          },
          {
            label: 'Ubah isi lewat pointer dengan *p = 40;',
            pattern: '\\*\\s*p\\s*=\\s*40\\s*;',
          },
          {
            label: 'Tampilkan nilai dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*\\bnilai\\b',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nint main() {\n    int nilai = 25;\n    int *p = &nilai;\n    *p = 40;\n    std::cout << nilai << "\\n";\n    return 0;\n}',
        hint: 'Tulis int *p = &nilai; lalu *p = 40; lalu cetak nilai.',
        explanation:
          '*p = 40 mengubah isi alamat milik nilai, jadi nilai menjadi 40.',
      },
    ],
  },

  '7.3': {
    summary:
      'struct membungkus beberapa data berbeda tipe jadi satu paket. Isi tiap bagian diakses dengan tanda titik (.) seperti s.nama.',
    keywords: ['struct', 'paket data', 'siswa', 'titik'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: '#include <string>',
        note: 'Ambil tipe std::string supaya teks bisa disimpan di dalam struct.',
      },
      {
        code: 'struct Siswa {',
        note: 'Cetakan paket data bernama Siswa.',
      },
      {
        code: '    std::string nama;',
        note: 'Bagian pertama bertipe teks untuk nama.',
      },
      {
        code: '    int umur;',
        note: 'Bagian kedua bertipe angka bulat untuk umur.',
      },
      {
        code: '};',
        note: 'Penutup struct wajib diakhiri titik koma.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    Siswa s = {"Budi", 17};',
        note: 'Membuat satu Siswa; isi di kurung kurawal urut sesuai bagian struct.',
      },
      {
        code: '    s.umur = 18;',
        note: 'Mengganti umur saja lewat tanda titik, nama tidak ikut berubah.',
      },
      {
        code: '    std::cout << s.nama << " " << s.umur << "\\n";',
        note: 'Menampilkan isi paket: Budi 18.',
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
      'Penutup struct harus ditulis }; dengan titik koma, kalau tidak program gagal di-compile.',
      'Isi struct diakses dengan titik seperti s.nama, bukan dengan kurung siku.',
    ],
    exercises: [
      {
        id: '7.3-predict',
        kind: 'predict-output',
        instruction:
          'Titik t berisi x dan y. Berapa hasil t.x + t.y setelah t.x diubah?',
        code: '#include <iostream>\nstruct Titik { int x; int y; };\nint main() {\n    Titik t = {3, 5};\n    t.x = 10;\n    std::cout << t.x + t.y << "\\n";\n    return 0;\n}',
        options: ['15', '8', '10', '13'],
        answer: '15',
        hint: 't.x jadi 10 dan t.y tetap 5.',
        explanation:
          't.x bernilai 10 setelah diubah, t.y tetap 5, dan jumlahnya 15.',
      },
      {
        id: '7.3-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi nama bagian struct supaya baris pertama mencetak Budi dan baris kedua mencetak 17.',
        code: '#include <iostream>\n#include <string>\nstruct Siswa {\n    std::string nama;\n    int umur;\n};\nint main() {\n    Siswa s = {"Budi", 17};\n    std::cout << s.___ << "\\n";\n    std::cout << s.___ << "\\n";\n    return 0;\n}',
        blanks: [['nama'], ['umur']],
        hint: 'Bagian bertipe string adalah nama, bagian bertipe int adalah umur.',
        explanation:
          's.nama berisi "Budi" dan s.umur berisi 17, sesuai urutan pengisian di kurung kurawal.',
      },
      {
        id: '7.3-fix',
        kind: 'fix-bug',
        instruction:
          'Struct ini lupa ditutup dengan titik koma sehingga program gagal di-compile. Perbaiki baris penutup struct.',
        buggyCode:
          '#include <iostream>\nstruct Titik { int x; int y; }\nint main() {\n    Titik t = {2, 4};\n    std::cout << t.x << "\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nstruct Titik { int x; int y; };\nint main() {\n    Titik t = {2, 4};\n    std::cout << t.x << "\\n";\n    return 0;\n}',
        hint: 'Ubah penutup struct menjadi }; dengan titik koma setelah kurung kurawal.',
        explanation:
          'Setelah kurung kurawal penutup struct, C++ mewajibkan titik koma.',
      },
      {
        id: '7.3-mini',
        kind: 'mini-code',
        instruction:
          'Buat struct Buku berisi std::string judul dan int halaman. Isi dengan {"C++ Dasar", 120}, lalu tampilkan keduanya.',
        requirements: [
          'Ada #include <iostream>',
          'Ada #include <string>',
          'Buat struct Buku dengan std::string judul dan int halaman',
          'Buat Buku b = {"C++ Dasar", 120};',
          'Tampilkan b.judul dengan std::cout',
          'Tampilkan b.halaman dengan std::cout',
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
            label: 'Buat struct Buku dengan std::string judul dan int halaman',
            pattern:
              'struct\\s+Buku\\s*\\{[^}]*std::string\\s+judul\\s*;[^}]*int\\s+halaman\\s*;',
          },
          {
            label: 'Buat Buku b = {"C++ Dasar", 120};',
            pattern: 'Buku\\s+b\\s*=\\s*\\{\\s*"C\\+\\+ Dasar"\\s*,\\s*120\\s*\\}',
          },
          {
            label: 'Tampilkan b.judul dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*b\\s*\\.\\s*judul',
          },
          {
            label: 'Tampilkan b.halaman dengan std::cout',
            pattern: 'std::cout\\s*<<[^;]*b\\s*\\.\\s*halaman',
          },
        ],
        sampleAnswer:
          '#include <iostream>\n#include <string>\nstruct Buku {\n    std::string judul;\n    int halaman;\n};\nint main() {\n    Buku b = {"C++ Dasar", 120};\n    std::cout << b.judul << "\\n";\n    std::cout << b.halaman << "\\n";\n    return 0;\n}',
        hint: 'Setelah struct selesai, tulis Buku b = {"C++ Dasar", 120}; lalu cetak b.judul dan b.halaman.',
        explanation:
          'Struct membungkus dua data sekaligus, dan tiap bagian diakses lewat tanda titik.',
      },
    ],
  },

  '7.4': {
    summary:
      'enum membuat daftar nama pilihan tetap supaya kode mudah dibaca. Isinya hanya boleh dipilih dari nama yang sudah ditulis.',
    keywords: ['enum', 'pilihan tetap', 'konstanta'],
    codeLines: [
      {
        code: '#include <iostream>',
        note: 'Ambil alat input-output supaya std::cout bisa dipakai.',
      },
      {
        code: 'enum Warna { MERAH, KUNING, HIJAU };',
        note: 'Daftar pilihan tetap; penutupnya juga pakai titik koma.',
      },
      {
        code: 'int main() {',
        note: 'Pintu masuk program.',
      },
      {
        code: '    Warna w = HIJAU;',
        note: 'Variabel w hanya boleh diisi salah satu nama di enum.',
      },
      {
        code: '    if (w == HIJAU) {',
        note: 'Membandingkan pilihan pakai ==, sama seperti angka biasa.',
      },
      {
        code: '        std::cout << "Jalan!\\n";',
        note: 'Blok ini jalan karena w memang HIJAU.',
      },
      {
        code: '    }',
        note: 'Penutup blok if.',
      },
      {
        code: '    std::cout << MERAH << "\\n";',
        note: 'Enum punya nomor mulai 0, jadi MERAH dicetak sebagai 0.',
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
      'Nama pilihan enum ditulis tanpa kutip: tulis HIJAU, bukan "HIJAU".',
      'Isi enum berurutan otomatis mulai 0, jadi MERAH bernilai 0 dan KUNING bernilai 1.',
    ],
    exercises: [
      {
        id: '7.4-predict',
        kind: 'predict-output',
        instruction:
          'Ingat isi enum dimulai dari 0. Berapa angka yang tampil untuk SEDANG?',
        code: '#include <iostream>\nenum Level { RENDAH, SEDANG, TINGGI };\nint main() {\n    Level l = SEDANG;\n    std::cout << l << "\\n";\n    return 0;\n}',
        options: ['1', '2', '0', 'SEDANG'],
        answer: '1',
        hint: 'RENDAH = 0, lalu SEDANG mendapat nomor berikutnya.',
        explanation:
          'RENDAH bernilai 0 dan SEDANG bernilai 1, jadi yang tampil angka 1.',
      },
      {
        id: '7.4-fill',
        kind: 'fill-blank',
        instruction:
          'Lengkapi nama tipe enum dan salah satu pilihannya supaya blok if jalan.',
        code: '#include <iostream>\nenum Arah { UTARA, TIMUR, SELATAN, BARAT };\nint main() {\n    ___ arah = ___;\n    if (arah == TIMUR) std::cout << "Ke timur\\n";\n    return 0;\n}',
        blanks: [
          ['Arah', 'arah'],
          ['TIMUR'],
        ],
        hint: 'Tipe variabelnya adalah nama enum (Arah), dan pilihannya ditulis huruf besar tanpa kutip.',
        explanation:
          'Variabel bertipe Arah bisa diisi TIMUR, sehingga perbandingan arah == TIMUR bernilai benar.',
      },
      {
        id: '7.4-fix',
        kind: 'fix-bug',
        instruction:
          'Pilihan enum ditulis seperti teks berkutip sehingga gagal di-compile. Perbaiki baris w.',
        buggyCode:
          '#include <iostream>\nenum Warna { MERAH, KUNING, HIJAU };\nint main() {\n    Warna w = "HIJAU";\n    if (w == HIJAU) std::cout << "Jalan\\n";\n    return 0;\n}',
        solution:
          '#include <iostream>\nenum Warna { MERAH, KUNING, HIJAU };\nint main() {\n    Warna w = HIJAU;\n    if (w == HIJAU) std::cout << "Jalan\\n";\n    return 0;\n}',
        hint: 'Hapus kutip ganda di sekitar HIJAU supaya dibaca sebagai nama pilihan enum.',
        explanation:
          'Isi enum adalah nama, bukan teks, jadi ditulis HIJAU tanpa kutip.',
      },
      {
        id: '7.4-mini',
        kind: 'mini-code',
        instruction:
          'Buat enum Status { OFF, ON }. Buat Status s = ON, lalu kalau s == ON tampilkan "Nyala".',
        requirements: [
          'Ada #include <iostream>',
          'Ada fungsi int main()',
          'Buat enum Status { OFF, ON };',
          'Buat Status s = ON;',
          'Ada if (s == ON)',
          'Tampilkan "Nyala" dengan std::cout di dalam if',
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
            label: 'Buat enum Status { OFF, ON };',
            pattern: 'enum\\s+Status\\s*\\{\\s*OFF\\s*,\\s*ON\\s*\\}\\s*;',
          },
          {
            label: 'Buat Status s = ON;',
            pattern: 'Status\\s+s\\s*=\\s*ON\\s*;',
          },
          {
            label: 'Ada if (s == ON)',
            pattern: 'if\\s*\\(\\s*s\\s*==\\s*ON\\s*\\)',
          },
          {
            label: 'Tampilkan "Nyala" dengan std::cout di dalam if',
            pattern: 'std::cout\\s*<<[^;]*"Nyala',
          },
        ],
        sampleAnswer:
          '#include <iostream>\nenum Status { OFF, ON };\nint main() {\n    Status s = ON;\n    if (s == ON) {\n        std::cout << "Nyala\\n";\n    }\n    return 0;\n}',
        hint: 'Tulis enum Status { OFF, ON }; lalu Status s = ON; lalu if (s == ON) { std::cout << "Nyala\\n"; }',
        explanation:
          's berisi ON, jadi kondisi s == ON benar dan teks Nyala tercetak.',
      },
    ],
  },
}

/** Bagian 7: Mengenal Memori & Membuat Tipe Data Sendiri. Metadata + isi materi ada di satu file ini. */
export const section: SectionModule = {
  id: 7,
  title: 'Mengenal Memori & Membuat Tipe Data Sendiri',
  summary: 'Mengerti letak data di memori dan menggabungkan beberapa data jadi satu.',
  lessons: [
    {
      id: '7.1',
      slug: '7-1-alamat-memori',
      title: 'Alamat Memori & Reference',
      keywords: ['memori', 'alamat', 'reference', 'ampersand'],
    },
    {
      id: '7.2',
      slug: '7-2-pointer',
      title: 'Kenalan dengan Pointer',
      keywords: ['pointer', 'bintang', 'alamat'],
    },
    {
      id: '7.3',
      slug: '7-3-struct',
      title: 'struct',
      keywords: ['struct', 'paket data', 'siswa'],
    },
    {
      id: '7.4',
      slug: '7-4-enum',
      title: 'enum',
      keywords: ['enum', 'pilihan tetap'],
    },
  ],
  content,
}
