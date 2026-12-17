/* data.js - Database Keluhan, Panduan P3K, Kotak P3K, dan Kuis */

const KELUHAN_DATA = [
  {
    id: "K001",
    nama: "Demam",
    kategori: "Umum",
    keyword: ["panas", "meriang", "badan panas", "suhu tinggi", "greges"],
    info: "Demam adalah peningkatan suhu tubuh di atas normal (biasanya di atas 37,5°C) sebagai respons alami tubuh melawan infeksi.",
    gejala: ["Suhu tubuh meningkat di atas 37,5°C", "Badan terasa hangat atau panas saat disentuh", "Menggigil atau berkeringat", "Lemas dan kurang nafsu makan"],
    penanganan: ["Istirahat yang cukup di ruangan yang sejuk", "Minum banyak air putih untuk mencegah dehidrasi", "Kompres dahi dengan air hangat atau suam-suam kuku", "Gunakan pakaian yang tipis dan menyerap keringat"],
    obat: [
      { nama: "Paracetamol", info: "Membantu menurunkan demam dan meredakan nyeri ringan. Baca aturan pakai pada kemasan." },
      { nama: "Ibuprofen", info: "Alternatif penurun demam dan antiinflamasi. Konsultasikan dengan apoteker sebelum digunakan." }
    ],
    waspada: ["Demam tinggi di atas 39°C atau tidak turun setelah 3 hari", "Disertai kejang, kaku leher, atau sesak napas", "Muncul ruam kulit yang menyebar", "Tampak sangat lemas atau sulit dibangunkan"],
    sumber: [
      { nama: "Kemenkes RI", url: "https://ayosehat.kemkes.go.id/" },
      { nama: "WHO", url: "https://www.who.int/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K002",
    nama: "Batuk",
    kategori: "Pernapasan",
    keyword: ["batuk kering", "batuk berdahak", "gatal tenggorokan", "uhuk"],
    info: "Batuk adalah refleks alami tubuh untuk membersihkan saluran pernapasan dari debu, lendir, atau iritasi.",
    gejala: ["Batuk kering tanpa lendir atau batuk berdahak", "Tenggorokan terasa gatal atau kering", "Suara serak", "Dada terasa tidak nyaman saat batuk terus-menerus"],
    penanganan: ["Minum air hangat secara rutin", "Konsumsi madu (untuk usia di atas 1 tahun) guna melegakan tenggorokan", "Hindari asap rokok, debu, dan minuman terlalu dingin", "Istirahat cukup dan gunakan masker agar tidak menular"],
    obat: [
      { nama: "Obat Batuk Hitam / Sirup Herbal", info: "Membantu meredakan batuk dan melegakan tenggorokan. Baca kemasan untuk penggunaan yang tepat." },
      { nama: "Pengencer Dahak (Mukolitik)", info: "Digunakan untuk batuk berdahak. Tanyakan apoteker jenis yang sesuai." }
    ],
    waspada: ["Batuk berlangsung lebih dari 2 minggu", "Batuk disertai darah atau dahak berwarna hijau pekat", "Sesak napas atau nyeri dada saat bernapas", "Demam tinggi yang menyertai batuk"],
    sumber: [
      { nama: "Halodoc", url: "https://www.halodoc.com/" },
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K003",
    nama: "Pilek",
    kategori: "Pernapasan",
    keyword: ["flu", "meler", "ingusan", "hidung tersumbat", "bersin"],
    info: "Pilek atau common cold adalah infeksi virus ringan pada saluran pernapasan atas (hidung dan tenggorokan).",
    gejala: ["Hidung berair atau tersumbat", "Sering bersin-bersin", "Tenggorokan sedikit gatal", "Badan terasa agak pegal"],
    penanganan: ["Perbanyak istirahat di rumah", "Minum cairan hangat seperti teh hangat atau sup", "Hirup uap air hangat untuk melegakan hidung tersumbat", "Rajin mencuci tangan dengan sabun"],
    obat: [
      { nama: "Semprot Hidung Salin (NaCl)", info: "Membantu membilas lendir dan melembapkan rongga hidung tanpa efek samping obat keras." },
      { nama: "Dekongestan / Antihistamin", info: "Membantu mengurangi hidung tersumbat dan bersin. Baca peringatan pada kemasan." }
    ],
    waspada: ["Gejala memburuk atau tidak membaik setelah 10 hari", "Disertai nyeri hebat di telinga atau dahi (sinus)", "Demam tinggi dan menggigil", "Kesulitan bernapas"],
    sumber: [
      { nama: "NHS", url: "https://www.nhs.uk/" },
      { nama: "Kemenkes RI", url: "https://ayosehat.kemkes.go.id/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K004",
    nama: "Nyeri Haid",
    kategori: "Umum",
    keyword: ["dismenore", "kram perut", "sakit perut haid", "datang bulan", "menstruasi"],
    info: "Nyeri haid (dismenore) adalah rasa kram atau nyeri di perut bagian bawah yang sering terjadi sebelum atau selama menstruasi.",
    gejala: ["Kram atau nyeri tumpul di perut bagian bawah", "Nyeri menjalar ke punggung bawah atau paha", "Perut terasa kembung", "Mual ringan atau mudah lelah"],
    penanganan: ["Kompres hangat pada perut bagian bawah", "Istirahat dengan posisi nyaman", "Lakukan peregangan ringan atau jalan santai", "Hindari minuman berkafein dan perbanyak air putih hangat"],
    obat: [
      { nama: "Paracetamol", info: "Membantu meredakan nyeri ringan hingga sedang saat haid." },
      { nama: "Ibuprofen / Asam Mefenamat", info: "Pereda nyeri antiinflamasi. Sebaiknya dikonsumsi setelah makan dan sesuai saran apoteker." }
    ],
    waspada: ["Nyeri sangat hebat hingga tidak bisa beraktivitas sama sekali", "Pendarahan sangat banyak (ganti pembalut setiap jam)", "Demam atau keputihan berbau", "Nyeri terus berlanjut di luar masa haid"],
    sumber: [
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" },
      { nama: "Halodoc", url: "https://www.halodoc.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K005",
    nama: "Sakit Maag",
    kategori: "Pencernaan",
    keyword: ["asam lambung", "perih perut", "kembung", "mual lambung", "gerd", "ulcer"],
    info: "Sakit maag adalah rasa tidak nyaman atau perih pada perut bagian atas akibat iritasi atau meningkatnya asam lambung.",
    gejala: ["Nyeri atau rasa panas di ulu hati", "Perut terasa penuh atau kembung", "Sering bersendawa", "Mual ringan setelah makan atau saat telat makan"],
    penanganan: ["Makan dalam porsi kecil namun lebih sering", "Hindari makanan pedas, asam, berlemak, dan kafein", "Jangan langsung berbaring setelah makan (tunggu minimal 2 jam)", "Kelola stres dan istirahat cukup"],
    obat: [
      { nama: "Antasida", info: "Membantu menetralkan asam lambung dengan cepat. Baca aturan pakai pada kemasan." }
    ],
    waspada: ["Nyeri perut sangat hebat dan tiba-tiba", "Muntah darah atau berwarna seperti bubuk kopi", "Tinja berwarna hitam pekat", "Berat badan turun tanpa sebab jelas"],
    sumber: [
      { nama: "Kemenkes RI", url: "https://ayosehat.kemkes.go.id/" },
      { nama: "MSD Manual", url: "https://www.msdmanuals.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K006",
    nama: "Luka Jatuh (Lecet)",
    kategori: "Luka & Cedera",
    keyword: ["babak belur", "tergores", "lecet", "parut", "jatuh", "terjatuh"],
    info: "Luka lecet terjadi ketika lapisan luar kulit terkelupas akibat gesekan dengan permukaan kasar seperti aspal atau lantai.",
    gejala: ["Kulit memerah, terkelupas, dan terasa perih", "Terdapat sedikit perdarahan atau cairan bening", "Kemungkinan ada kotoran atau kerikil kecil menempel"],
    penanganan: ["Cuci tangan sebelum menyentuh luka", "Bersihkan luka dengan air mengalir bersih atau cairan infus NaCl 0,9%", "Singkirkan kerikil kecil dengan lembut", "Oleskan cairan antiseptik dan tutup dengan plester atau kasa steril"],
    obat: [
      { nama: "Povidone Iodine / Antiseptik", info: "Membantu mencegah infeksi pada luka terbuka ringan." },
      { nama: "Salep Antibiotik Topikal", info: "Dapat dioleskan tipis sesuai saran petugas UKS atau apoteker." }
    ],
    waspada: ["Luka sangat kotor dan sulit dibersihkan", "Muncul tanda infeksi: bengkak, nanah, atau nyeri makin hebat", "Luka terlalu lebar atau dalam", "Belum mendapat vaksin tetanus dalam 5–10 tahun terakhir"],
    sumber: [
      { nama: "WHO", url: "https://www.who.int/" },
      { nama: "NHS", url: "https://www.nhs.uk/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K007",
    nama: "Luka Sayatan",
    kategori: "Luka & Cedera",
    keyword: ["teriris", "terpotong", "berdarah", "kena pisau", "kena cutter", "sobek"],
    info: "Luka sayatan adalah luka terbuka berbentuk garis lurus akibat benda tajam seperti pisau, gunting, atau pecahan kaca.",
    gejala: ["Kulit terbelah rapi", "Perdarahan ringan hingga sedang", "Rasa perih di sekitar sayatan"],
    penanganan: ["Tekan perlahan area luka dengan kasa bersih atau kain selama beberapa menit hingga darah berhenti", "Setelah darah berhenti, bilas dengan air mengalir bersih", "Keringkan perlahan dengan tepukan lembut", "Tutup dengan plester atau perban steril agar tetap bersih"],
    obat: [
      { nama: "Cairan Antiseptik", info: "Oleskan di sekitar luka untuk mencegah bakteri masuk." }
    ],
    waspada: ["Darah memancar atau tidak berhenti setelah ditekan 10 menit", "Luka sangat dalam, menganga lebar, atau di area wajah", "Benda tajam masih tertancap di dalam luka", "Mati rasa di sekitar area luka"],
    sumber: [
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" },
      { nama: "MSD Manual", url: "https://www.msdmanuals.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K008",
    nama: "Sakit Kepala",
    kategori: "Umum",
    keyword: ["pusing", "pening", "nyeri kepala", "migren", "cenat cenut"],
    info: "Sakit kepala adalah rasa nyeri atau tekanan di area kepala yang sering dipicu kelelahan, kurang tidur, dehidrasi, atau ketegangan otot.",
    gejala: ["Nyeri seperti ditekan di kedua sisi kepala atau dahi", "Sensitif ringan terhadap cahaya atau suara", "Rasa tegang di leher dan bahu"],
    penanganan: ["Istirahat di ruangan yang tenang dan sedikit redup", "Minum 1–2 gelas air putih untuk mencegah dehidrasi", "Kompres dahi atau leher dengan kain dingin atau hangat", "Batasi menatap layar HP atau komputer"],
    obat: [
      { nama: "Paracetamol", info: "Pereda sakit kepala ringan yang umum digunakan. Baca kemasan sebelum minum." },
      { nama: "Ibuprofen", info: "Alternatif pereda nyeri jika tidak ada riwayat sakit maag." }
    ],
    waspada: ["Sakit kepala muncul tiba-tiba dan terasa sangat hebat", "Disertai demam tinggi, leher kaku, atau pandangan kabur", "Terjadi setelah cedera atau benturan kepala", "Disertai muntah menyemprot atau lemas separuh badan"],
    sumber: [
      { nama: "NHS", url: "https://www.nhs.uk/" },
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K009",
    nama: "Diare",
    kategori: "Pencernaan",
    keyword: ["mencret", "bab cair", "sakit perut", "mulut perut", "perut mulas"],
    info: "Diare adalah buang air besar dengan tinja encer atau cair lebih dari 3 kali dalam sehari.",
    gejala: ["BAB cair lebih dari 3 kali sehari", "Perut mulas atau kram", "Perut terasa kembung", "Tubuh terasa lemas dan haus"],
    penanganan: ["Ganti cairan yang hilang dengan minum oralit atau air putih hangat", "Makan makanan lunak dan mudah dicerna (seperti bubur atau pisang)", "Hindari makanan pedas, berminyak, dan produk susu sementara waktu", "Cuci tangan pakai sabun setelah dari toilet"],
    obat: [
      { nama: "Oralit (Garam Rehidrasi)", info: "Langkah utama mencegah dehidrasi akibat kehilangan cairan tubuh." },
      { nama: "Attapulgite / Karbon Aktif", info: "Membantu memadatkan tinja. Tanyakan apoteker sebelum digunakan pada anak." }
    ],
    waspada: ["Tanda dehidrasi: jarang buang air kecil, mulut sangat kering, pusing berat", "Diare disertai darah atau lendir", "Demam tinggi di atas 38,5°C", "Tidak membaik setelah 2 hari"],
    sumber: [
      { nama: "WHO", url: "https://www.who.int/" },
      { nama: "Kemenkes RI", url: "https://ayosehat.kemkes.go.id/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K010",
    nama: "Sakit Tenggorokan",
    kategori: "Pernapasan",
    keyword: ["radang tenggorokan", "sakit menelan", "tenggorokan kering", "serak", "panas dalam"],
    info: "Sakit tenggorokan umumnya disebabkan oleh infeksi virus (seperti flu) atau iritasi udara kering dan berteriak terlalu keras.",
    gejala: ["Tenggorokan terasa perih, panas, atau gatal", "Nyeri saat menelan makanan atau minuman", "Suara menjadi serak"],
    penanganan: ["Kumur dengan air garam hangat secara perlahan", "Minum banyak air hangat atau teh dengan sedikit madu", "Hindari makanan berminyak, pedas, dan asap rokok", "Istirahatkan suara Anda"],
    obat: [
      { nama: "Permen Pelega Tenggorokan (Lozenges)", info: "Membantu menjaga kelembapan tenggorokan sementara." },
      { nama: "Paracetamol", info: "Dapat membantu meredakan rasa nyeri saat menelan." }
    ],
    waspada: ["Sangat sulit menelan atau bernapas", "Muncul bercak putih atau nanah di amandel", "Demam tinggi dan nyeri telinga", "Berlangsung lebih dari 1 minggu"],
    sumber: [
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" },
      { nama: "Halodoc", url: "https://www.halodoc.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K011",
    nama: "Mimisan",
    kategori: "Luka & Cedera",
    keyword: ["hidung berdarah", "keluar darah dari hidung", "epistaksis"],
    info: "Mimisan adalah perdarahan ringan dari pembuluh darah halus di bagian dalam hidung yang sering terjadi akibat udara kering, pilek, atau mengorek hidung.",
    gejala: ["Darah mengalir dari satu atau kedua lubang hidung", "Terkadang terasa cairan mengalir di belakang tenggorokan"],
    penanganan: ["Duduk tegak dan condongkan tubuh sedikit ke depan (JANGAN menengadah ke atas)", "Bernapas melalui mulut", "Jepit bagian lunak hidung (di bawah tulang hidung) selama 10 menit terus-menerus", "Tempelkan kompres dingin di pangkal hidung"],
    obat: [
      { nama: "Petroleum Jelly / Gel Hidung", info: "Setelah sembuh, bisa membantu mencegah hidung kering (atas saran apoteker/dokter)." }
    ],
    waspada: ["Darah tidak berhenti setelah ditekan 15–20 menit", "Mimisan terjadi akibat benturan keras di kepala atau wajah", "Darah yang keluar sangat banyak", "Disertai pusing berat atau sesak napas"],
    sumber: [
      { nama: "NHS", url: "https://www.nhs.uk/" },
      { nama: "Kemenkes RI", url: "https://ayosehat.kemkes.go.id/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K012",
    nama: "Gigitan Serangga",
    kategori: "Kulit & Mata",
    keyword: ["digigit nyamuk", "disengat lebah", "bentol", "digigit semut", "gatal gigitan"],
    info: "Gigitan serangga menimbulkan reaksi kulit ringan berupa bentol kemerahan dan rasa gatal akibat zat yang disuntikkan serangga.",
    gejala: ["Benjolan kecil (bentol) kemerahan", "Rasa gatal atau sedikit perih", "Bengkak ringan di area gigitan"],
    penanganan: ["Jika ada sengat lebah yang tertinggal, cabut perlahan dengan benda tumpul/pinset bersih", "Cuci area gigitan dengan air bersih dan sabun", "Kompres dingin selama 10 menit untuk mengurangi bengkak dan gatal", "Jangan menggaruk area gigitan agar tidak infeksi"],
    obat: [
      { nama: "Losion Calamine", info: "Membantu menyejukkan kulit dan meredakan rasa gatal." },
      { nama: "Gel Antihistamin Topikal", info: "Dapat digunakan tipis-tipis sesuai saran apoteker." }
    ],
    waspada: ["Muncul reaksi alergi berat: bengkak di wajah/bibir/lidah", "Sesak napas atau pusing mendadak", "Area gigitan makin merah, panas, dan bernanah", "Muncul demam beberapa hari kemudian"],
    sumber: [
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" },
      { nama: "MSD Manual", url: "https://www.msdmanuals.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K013",
    nama: "Sakit Gigi",
    kategori: "Umum",
    keyword: ["gigi berlubang", "nyeri gigi", "gusi bengkak", "ngilu"],
    info: "Sakit gigi biasanya disebabkan oleh gigi berlubang, sisa makanan yang terselip, atau peradangan pada gusi.",
    gejala: ["Nyeri berdenyut atau tajam pada gigi atau rahang", "Gusi di sekitar gigi tampak merah atau bengkak", "Gigi sensitif terhadap panas atau dingin"],
    penanganan: ["Kumur dengan air garam hangat untuk membersihkan sisa makanan", "Kompres dingin pada pipi di area yang sakit dari luar", "Sikat gigi dengan lembut", "Hindari makanan terlalu manis, keras, atau dingin"],
    obat: [
      { nama: "Paracetamol / Ibuprofen", info: "Membantu meredakan nyeri sementara sebelum periksa ke dokter gigi. Baca kemasan." }
    ],
    waspada: ["Pembengkakan meluas ke pipi, leher, atau mata", "Disertai demam dan sulit membuka mulut", "Nyeri berlangsung lebih dari 2 hari"],
    sumber: [
      { nama: "NHS", url: "https://www.nhs.uk/" },
      { nama: "Halodoc", url: "https://www.halodoc.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K014",
    nama: "Mata Merah",
    kategori: "Kulit & Mata",
    keyword: ["belekan", "konjungtivitis", "mata gatal", "mata berair", "iritasi mata"],
    info: "Mata merah bisa disebabkan oleh iritasi debu, kelelahan layar, alergi, atau infeksi ringan (konjungtivitis).",
    gejala: ["Bagian putih mata tampak kemerahan", "Mata terasa gatal, perih, atau berpasir", "Berair atau mengeluarkan kotoran mata (belek)"],
    penanganan: ["Jangan mengucek mata dengan tangan", "Cuci tangan dengan sabun sebelum dan sesudah menyentuh area wajah", "Kompres lembut dengan kain bersih yang dibasahi air dingin/hangat", "Istirahatkan mata dari layar gadget dan jangan berbagi handuk"],
    obat: [
      { nama: "Tetes Mata Air Mata Buatan (Artificial Tears)", info: "Membantu melembapkan dan membilas iritasi ringan." }
    ],
    waspada: ["Penglihatan tiba-tiba kabur atau silau berat", "Nyeri mata yang sangat tajam", "Mata terkena bahan kimia atau benda tajam", "Tidak membaik setelah 3 hari"],
    sumber: [
      { nama: "Kemenkes RI", url: "https://ayosehat.kemkes.go.id/" },
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K015",
    nama: "Alergi Kulit",
    kategori: "Kulit & Mata",
    keyword: ["biduran", "kaligata", "gatal gatal", "ruam merah", "bentol alergi"],
    info: "Alergi kulit atau biduran (urtikaria) adalah reaksi kulit berupa bentol kemerahan yang gatal akibat paparan pemicu seperti makanan, debu, atau suhu dingin.",
    gejala: ["Bercak atau bentol merah timbul di kulit", "Rasa gatal yang cukup mengganggu", "Ruam bisa berpindah atau menyatu"],
    penanganan: ["Jauhi pemicu alergi jika diketahui", "Mandi air sejuk dan kenakan pakaian longgar berbahan katun", "Kompres dingin pada bagian kulit yang gatal", "Hindari menggaruk terlalu keras"],
    obat: [
      { nama: "Losion Calamine", info: "Meredakan rasa gatal pada kulit secara topikal." },
      { nama: "Antihistamin Oral", info: "Membantu meredakan reaksi alergi ringan. Konsultasikan dengan apoteker." }
    ],
    waspada: ["Bengkak pada bibir, kelopak mata, atau lidah", "Sesak napas atau suara mengi (tanda darurat)", "Pusing atau hendak pingsan", "Ruam menyebar cepat disertai demam"],
    sumber: [
      { nama: "NHS", url: "https://www.nhs.uk/" },
      { nama: "Halodoc", url: "https://www.halodoc.com/" }
    ],
    ditinjau: "15 Oktober 2026"
  },
  {
    id: "K016",
    nama: "Mual dan Muntah",
    kategori: "Pencernaan",
    keyword: ["eneg", "mau muntah", "masuk angin", "mabuk perjalanan", "mual"],
    info: "Mual dan muntah adalah gejala yang bisa dipicu oleh mabuk perjalanan, salah makan, telat makan, atau infeksi ringan.",
    gejala: ["Perut terasa tidak nyaman dan ingin muntah", "Keluar keringat dingin", "Kehilangan nafsu makan sementara"],
    penanganan: ["Duduk tenang dan hirup udara segar", "Minum air putih atau air jahe hangat sedikit demi sedikit (seteguk demi seteguk)", "Hindari bau menyengat dan makanan berlemak", "Istirahat dengan kepala sedikit ditinggikan"],
    obat: [
      { nama: "Oralit", info: "Membantu mengganti cairan jika muntah terjadi lebih dari sekali." },
      { nama: "Antimual / Obat Mabuk Perjalanan", info: "Gunakan sesuai saran apoteker atau kemasan." }
    ],
    waspada: ["Tidak bisa minum sama sekali selama lebih dari 12 jam", "Muntah darah atau berwarna hijau gelap", "Disertai nyeri perut kanan bawah yang hebat", "Tampak sangat lemas atau bingung"],
    sumber: [
      { nama: "MSD Manual", url: "https://www.msdmanuals.com/" },
      { nama: "Mayo Clinic", url: "https://www.mayoclinic.org/" }
    ],
    ditinjau: "15 Oktober 2026"
  }
];

const P3K_GUIDES = [
  {
    id: "pingsan",
    judul: "Pertolongan Pertama Pingsan",
    ringkasan: "Hilangnya kesadaran sementara akibat aliran darah ke otak berkurang sesaat.",
    langkah: [
      "Baringkan korban di tempat yang aman, teduh, dan memiliki sirkulasi udara baik.",
      "Posisikan kaki korban lebih tinggi sekitar 30 cm (ganjal dengan tas atau bantal) agar darah mengalir ke otak.",
      "Longgarkan pakaian yang ketat seperti kerah baju, dasi, atau ikat pinggang.",
      "Bila korban mulai sadar, jangan langsung disuruh berdiri; biarkan istirahat beberapa menit.",
      "Berikan air minum hanya jika korban sudah benar-benar sadar penuh."
    ],
    larangan: [
      "Jangan memberi makan atau minum saat korban masih setengah sadar atau belum sadar.",
      "Jangan menampar wajah korban atau mengguncang tubuhnya terlalu keras.",
      "Jangan mengerumuni korban agar udara tetap segar."
    ],
    darurat: "Segera panggil guru, petugas UKS, atau hubungi 112/119 jika korban tidak sadar lebih dari 1–2 menit, bernapas tidak normal, atau pingsan akibat benturan kepala.",
    sumber: "Palang Merah Remaja / NHS"
  },
  {
    id: "keseleo",
    judul: "Pertolongan Pertama Keseleo (Terkilir)",
    ringkasan: "Cedera pada ligamen (jaringan penghubung tulang) akibat gerakan memutar atau salah tumpu.",
    langkah: [
      "Hentikan aktivitas dan istirahatkan bagian tubuh yang cedera (Rest).",
      "Kompres dengan es yang dibungkus kain selama 15–20 menit setiap 2–3 jam (Ice).",
      "Balut perlahan dengan perban elastis untuk mengurangi bengkak, jangan terlalu kencang (Compression).",
      "Posisikan bagian yang cedera lebih tinggi dari jantung saat beristirahat (Elevation)."
    ],
    larangan: [
      "Jangan memijat atau mengurut bagian yang keseleo secara paksa.",
      "Jangan mengoleskan balsem panas pada 24–48 jam pertama.",
      "Jangan memaksa korban berjalan atau menumpu berat badan pada kaki yang cedera."
    ],
    darurat: "Segera bawa ke fasilitas kesehatan jika bentuk sendi tampak bengkok, nyeri sangat hebat, atau tidak bisa digerakkan sama sekali.",
    sumber: "Mayo Clinic / Kemenkes RI"
  },
  {
    id: "luka-bakar",
    judul: "Pertolongan Pertama Luka Bakar Ringan",
    ringkasan: "Cedera kulit akibat panas api, air panas, atau benda panas derajat ringan (kemerahan dan perih).",
    langkah: [
      "Jauhkan korban dari sumber panas secepat dan seaman mungkin.",
      "Alirkan air keran bersih bersuhu ruang (sejuk, bukan es) ke area luka selama 10–20 menit.",
      "Lepaskan perhiasan atau jam tangan di sekitar luka sebelum kulit membengkak.",
      "Tutup luka secara longgar dengan kasa steril atau plastik pembungkus makanan bersih."
    ],
    larangan: [
      "JANGAN mengoleskan pasta gigi, mentega, kecap, minyak, atau es batu langsung ke luka.",
      "JANGAN memecahkan gelembung/lepuhan yang muncul pada kulit."
    ],
    darurat: "Segera hubungi bantuan medis (112/119) jika luka bakar lebih lebar dari telapak tangan, mengenai wajah/sendi/tangan, atau disebabkan oleh listrik dan bahan kimia.",
    sumber: "WHO / NHS"
  },
  {
    id: "tersedak",
    judul: "Pertolongan Pertama Tersedak (Sadar)",
    ringkasan: "Kondisi saluran napas tersumbat makanan atau benda kecil sehingga sulit bernapas atau batuk.",
    langkah: [
      "Jika korban masih bisa batuk kuat, dorong korban untuk terus batuk agar benda keluar sendiri.",
      "Jika tidak bisa bicara/batuk/bernapas, berdiri di belakang korban dan condongkan tubuhnya ke depan.",
      "Berikan hingga 5 tepukan mantap di antara tulang belikat dengan tumit telapak tangan (back blows).",
      "Jika belum berhasil, lakukan dorongan perut (Heimlich maneuver): kepalkan tangan sedikit di atas pusar, tarik ke dalam dan ke atas secara cepat hingga 5 kali.",
      "Ulangi 5 tepukan punggung dan 5 dorongan perut secara bergantian sampai benda keluar atau bantuan tiba."
    ],
    larangan: [
      "Jangan menepuk punggung saat korban masih berdiri tegak (benda bisa masuk makin dalam).",
      "Jangan memasukkan jari ke mulut korban secara membabi buta jika benda tidak terlihat jelas."
    ],
    darurat: "Segera hubungi 112/119 jika korban tidak sadarkan diri atau benda tidak kunjung keluar.",
    sumber: "Mayo Clinic / MSD Manual"
  }
];

const KOTAK_P3K_ITEMS = [
  "Kasa steril berbagai ukuran",
  "Perban / pembalut gulung (lebar 5 cm dan 10 cm)",
  "Plester cepat (hansaplast/sejenisnya)",
  "Plester gulung / mikropor",
  "Kapas bersih",
  "Kain segitiga (mitella)",
  "Gunting tumpul & pinset",
  "Sarung tangan sekali pakai (nitril/lateks)",
  "Cairan antiseptik (Povidone Iodine / alkohol 70%)",
  "Cairan pencuci luka (NaCl 0,9%)",
  "Senter kecil & termometer",
  "Masker sekali pakai",
  "Buku panduan P3K & daftar nomor darurat (112 / 119)"
];

const QUIZ_QUESTIONS = [
  {
    tanya: "Apa posisi terbaik saat menolong teman yang mengalami mimisan?",
    pilihan: ["Menengadahkan kepala ke atas", "Duduk tegak dan sedikit menunduk ke depan", "Berbaring telentang tanpa bantal", "Lari-lari kecil agar darah turun"],
    benar: 1,
    penjelasan: "Menunduk ke depan mencegah darah mengalir masuk ke tenggorokan atau tersedak, lalu jepit bagian lunak hidung selama 10 menit."
  },
  {
    tanya: "Apa yang TIDAK BOLEH dilakukan pada luka bakar ringan?",
    pilihan: ["Mengalirkan air sejuk selama 10–20 menit", "Mengoleskan pasta gigi atau mentega", "Melepas jam tangan di sekitar luka", "Menutup longgar dengan kasa steril"],
    benar: 1,
    penjelasan: "Pasta gigi, mentega, atau minyak dapat memerangkap panas di dalam kulit dan meningkatkan risiko infeksi."
  },
  {
    tanya: "Saat teman pingsan, apa langkah pertama yang tepat untuk posisi kakinya?",
    pilihan: ["Ditinggikan sekitar 30 cm dari jantung", "Ditekuk rapat ke dada", "Dibiarkan menggantung ke bawah", "Dipijat kuat-kuat dengan balsem"],
    benar: 0,
    penjelasan: "Meninggikan posisi kaki membantu melancarkan kembali aliran darah menuju otak."
  },
  {
    tanya: "Nomor layanan darurat medis (ambulans) di Indonesia yang dapat dihubungi adalah...",
    pilihan: ["14045", "119 dan 112", "108", "123"],
    benar: 1,
    penjelasan: "119 adalah layanan darurat medis/ambulans (PSC) Kemenkes RI, sedangkan 112 adalah nomor panggilan darurat terpadu."
  },
  {
    tanya: "Apa tindakan utama yang harus diingat sebelum minum obat di sekolah atau di rumah?",
    pilihan: ["Langsung minum dua kali lipat agar cepat sembuh", "Meminta izin orang tua atau petugas UKS dan membaca kemasan", "Meminum obat milik teman tanpa bertanya", "Mencampur semua obat menjadi satu"],
    benar: 1,
    penjelasan: "Selalu minta izin orang tua atau petugas UKS dan ikuti aturan pada kemasan atau saran apoteker."
  },
  {
    tanya: "Ketika baru saja mengalami keseleo di pergelangan kaki, apa yang harus dihindari?",
    pilihan: ["Mengistirahatkan kaki", "Kompres es dibungkus kain", "Memijat kuat dan mengoleskan balsem panas", "Meninggikan posisi kaki"],
    benar: 2,
    penjelasan: "Memijat paksa atau memberi panas pada 48 jam pertama dapat memperparah pembengkakan dan cedera ligamen."
  },
  {
    tanya: "Apa pertolongan utama di rumah untuk mencegah dehidrasi saat mengalami diare?",
    pilihan: ["Minum kopi hitam", "Minum oralit atau air putih hangat", "Tidak minum air sama sekali", "Makan makanan pedas"],
    benar: 1,
    penjelasan: "Oralit membantu menggantikan cairan dan elektrolit yang hilang akibat diare."
  },
  {
    tanya: "Luka lecet akibat jatuh di halaman sekolah sebaiknya dibersihkan pertama kali menggunakan...",
    pilihan: ["Air mengalir bersih atau cairan NaCl 0,9%", "Minyak tanah", "Air panas mendidih", "Daun sembarangan"],
    benar: 0,
    penjelasan: "Air mengalir bersih atau cairan salin (NaCl 0,9%) efektif membuang debu dan kotoran tanpa merusak jaringan kulit."
  },
  {
    tanya: "Apa yang harus dilakukan jika teman tersedak dan TIDAK BISA batuk, bicara, atau bernapas?",
    pilihan: ["Menyuruhnya minum air banyak-banyak", "Memberikan 5 tepukan punggung dan 5 dorongan perut (Heimlich)", "Menepuk punggungnya sambil berdiri tegak", "Menunggunya tidur"],
    benar: 1,
    penjelasan: "Mencondongkan tubuh ke depan lalu melakukan 5 tepukan punggung dan 5 dorongan perut membantu mendorong benda keluar dari saluran napas."
  },
  {
    tanya: "Sikap yang benar ketika mata terasa merah, gatal, dan belekan adalah...",
    pilihan: ["Mengucek mata sampai tidak gatal", "Meminjam handuk teman", "Tidak mengucek mata dan mencuci tangan dengan sabun", "Meneteskan cairan pembersih lantai"],
    benar: 2,
    penjelasan: "Mengucek mata memperparah iritasi dan dapat menularkan infeksi; mencuci tangan mencegah penyebaran kuman."
  }
];
