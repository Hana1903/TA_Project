export const GEJALA_BY_LOKASI = {
  anus: {
    label: "Anus / Dubur",
    subkategori: {
      "Iritasi, Gatal, Panas": [
        { id: "anus_gatal1", label: "gatal atau iritasi di sekitar anus", text: "gatal atau iritasi di sekitar anus" },
        { id: "anus_gatal2", label: "gatal pada anus", text: "gatal pada anus" },
	      { id: "anus_gatal3", label: "perih dan panas di sekitar anus", text: "perih dan panas di sekitar anus" },
      ],
      Nyeri: [
        { id: "anus_nyeri1", label: "nyeri di area anus", text: "nyeri diarea anus" },
        { id: "anus_nyeri2", label: "nyeri saat benjolan yang tergantung diluar anus tersentuh", text: "nyeri saat benjolan yang tergantung diluar anus tersentuh" },
        { id: "anus_nyeri3", label: "nyeri saat mengejan", text: "nyeri saat mengejan" },
        { id: "anus_nyeri4", label: "nyeri saat duduk terlalu lama", text: "nyeri saat duduk terlalu lama" },
      ],
      "Pembengkakan / Benjolan": [
        { id: "anus_benjol1", label: "bengkak di sekitar anus", text: "bengkak disekitar anus" },
        { id: "anus_benjol2", label: "benjolan keras di dekat anus", text: "benjolan keras di dekat anus" },
      ],
      Perdarahan: [
        { id: "anus_darah1", label: "pendarahan saat buang air besar", text: "pendarahan saat buang air besar" },
        { id: "anus_darah2", label: "BAB berdarah tanpa rasa sakit", text: "BAB berdarah tanpa ada rasa sakit" },
        { id: "anus_darah3", label: "darah menetes setelah buang air besar", text: "darah menetes setelah buang air besar" },
      ],
      Lendir: [
        { id: "anus_lendir1", label: "keluar lendir dari anus", text: "keluar lendir dari anus" },
      ],
      Ketidaknyamanan: [
        { id: "anus_ganggu1", label: "rasa tidak lega setelah buang air besar", text: "rasa tidak lega setelah buang air besar" },
        { id: "anus_ganggu2", label: "rasa berat di bagian dubur", text: "rasa berat di bagian dubur" },
      ],
    },
  },
  
  dada: {
    label: "Dada",
    subkategori: {
      "Gejala Umum": [
        { id: "flu_umum1", label: "tubuh panas disertai tidak enak badan", text: "tubuh panas disertai tidak enak badan" },
        { id: "flu_umum2", label: "kepala berat dan nyut nyutan", text: "kepala berat dan nyut nyutan" },
        { id: "flu_umum3", label: "seluruh badan terasa pegal dan sendi linu", text: "seluruh badan terasa pegal dan sendi linu" },
        { id: "flu_umum4", label: "meski cuaca tidak dingin terkadang menggigil", text: "meski cuaca tidak dingin terkadang menggigil" },
        { id: "flu_umum5", label: "bersin berulang di pagi hari", text: "bersin berulang di pagi hari" },
      ],
      "Batuk & Saluran Pernapasan": [
        { id: "flu_batuk1", label: "sering batuk kering atau berdahak ringan", text: "sering batuk kering atau berdahak ringan" },
        { id: "flu_batuk2", label: "sulit bernafas lega dan hidung tersumbat", text: "sulit bernafas lega dan hidung tersumbat" },
        { id: "flu_batuk3", label: "hidung terus mengeluarkan cairan bening", text: "hidung terus mengeluarkan cairan bening" },
      ],
      "Mual & Pencernaan": [
        { id: "flu_mual1", label: "saat makan sering mual", text: "saat makan sering mual" },
        { id: "flu_mual2", label: "muntah ringan terjadi beberapa kali sehari", text: "muntah ringan terjadi beberapa kali sehari" },
      ],
      "Keluhan Mata & Tenggorokan": [
        { id: "flu_mata1", label: "mata perih dan mengeluarkan air", text: "mata perih dan mengeluarkan air" },
        { id: "flu_mata2", label: "nyeri di sekitar bola mata", text: "nyeri di sekitar bola mata" },
        { id: "flu_mata3", label: "tenggorokan gatal dan kering", text: "tenggorokan gatal dan kering" },
        { id: "flu_mata4", label: "serak saat berbicara", text: "serak saat berbicara" },
        { id: "flu_mata5", label: "tidur terganggu karena hidung mampet", text: "tidur terganggu karena hidung mampet" },
      ],
      "Batuk & Saluran Pernapasan": [
        { id: "ispa_1", label: "sering batuk kering dan berdahak", text: "sering batuk kering dan berdahak" },
        { id: "ispa_2", label: "batuk berdahak disertai rasa nyeri didada", text: "batuk berdahak disertai rasa nyeri didada" },
        { id: "ispa_3", label: "tersedak saat batuk kuat", text: "tersedak saat batuk kuat" },
        { id: "ispa_4", label: "mengeluarkan dahak bercampur darah", text: "mengeluarkan dahak bercampur darah" },
      ],
      "Gangguan Tenggorokan & Suara": [
        { id: "ispa_suara1", label: "rasa terbakar ditenggorokan saat batuk", text: "rasa terbakar ditenggorokan saat batuk" },
        { id: "ispa_suara2", label: "suara terdengar serak dan hilang", text: "suara terdengar serak dan hilang" },
        { id: "ispa_suara3", label: "tenggorokan perih dan sakit saat menelan", text: "tenggorokan perih dan sakit saat menelan" },
      ],
      "Saluran Napas Atas": [
        { id: "ispa_napas1", label: "hidung mampet dan susah bernafas lega", text: "hidung mampet dan susah bernafas lega" },
        { id: "ispa_napas2", label: "keluar lendir dari hidung berwarna keruh", text: "keluar lendir dari hidung berwarna keruh" },
      ],
      "Dada & Pernapasan": [
        { id: "ispa_dada1", label: "terasa sesak dan berat di dada", text: "terasa sesak dan berat di dada" },
        { id: "ispa_dada2", label: "napas berbunyi saat menghembuskan udara", text: "napas berbunyi saat menghembuskan udara" },
        { id: "ispa_dada3", label: "suara mengi muncul saat menarik napas", text: "suara mengi muncul saat menarik napas" },
      ],
      Sistemik: [
        { id: "ispa_sistemik1", label: "badan sangat lemah", text: "badan sangat lemah" },
        { id: "ispa_sistemik2", label: "panas dingin bergantian", text: "panas dingin bergantian" },
        { id: "ispa_sistemik3", label: "sakit kepala ringan setiap batuk", text: "sakit kepala ringan setiap batuk" },
      ],
    },
  },

  kepala: {
    label: "Kepala",
    subkategori: {
      "Suhu & Panas Tubuh": [
        { id: "demam_suhu1", label: "suhu tubuh lebih dari 38 derajat celsius", text: "suhu tubuh lebih dari 38 derajat celsius" },
        { id: "demam_suhu2", label: "badan terasa panas dan berkeringat", text: "badan terasa panas dan berkeringat" },
        { id: "demam_suhu3", label: "tubuh menggigil meski tidak dingin", text: "tubuh menggigil meski tidak dingin" },
        { id: "demam_suhu4", label: "badan menggigil dimalam hari", text: "badan menggigil dimalam hari" },
        { id: "demam_suhu5", label: "berkeringat dingin meski suhu ruangan normal", text: "berkeringat dingin meski suhu ruangan normal" },
      ],
      "Kondisi Umum & Kelelahan": [
        { id: "demam_umum1", label: "badan tidak bertenaga dan lemas", text: "badan tidak bertenaga dan lemas" },
        { id: "demam_umum2", label: "otot pegal dan nyeri", text: "otot pegal dan nyeri" },
        { id: "demam_umum3", label: "nafsu makan menurun", text: "nafsu makan menurun" },
        { id: "demam_umum4", label: "tidur tidak nyenyak karena badan panas", text: "tidur tidak nyenyak karena badan panas" },
      ],
      "Gejala Kepala & Leher": [
        { id: "demam_kepala1 ", label: "kepala terasa berat dan pusing", text: "kepala terasa berat dan pusing" },
        { id: "demam_kepala2", label: "telinga terasa nyeri atau berdenging", text: "telinga terasa nyeri atau berdenging" },
        { id: "demam_kepala3", label: "leher sulit digerakkan dan tegang", text: "leher sulit digerakkan dan tegang" },
      ],
      "Gejala Lain": [
        { id: "demam_lain1", label: "tenggorokan sakit saat menelan", text: "tenggorokan sakit saat menelan" },
        { id: "demam_lain2", label: "mata berair dan wajah memerah", text: "mata berair dan wajah memerah" },
        { id: "demam_lain3", label: "demam tidak turun setelah 3 hari", text: "demam tidak turun setelah 3 hari" },
      ],
      "Lokasi & Intensitas Nyeri": [
        { id: "sakitpala_nyeri11", label: "kepala terasa nyut-nyutan disatu sisi", text: "kepala terasa nyut-nyutan disatu sisi" },
        { id: "sakitpala_nyeri12", label: "nyeri tajam disekitar pelipis sampai ke mata", text: "nyeri tajam disekitar pelipis sampai ke mata" },
        { id: "sakitpala_nyeri13", label: "kepala terasa ditekan kuat diseluruh bagian", text: "kepala terasa ditekan kuat diseluruh bagian" },
        { id: "sakitpala_nyeri14", label: "sakit kepala parah disertai muntah", text: "sakit kepala parah disertai muntah" },
        { id: "sakitpala_nyeri15", label: "nyeri berdenyut seirama detak jantung", text: "nyeri berdenyut seirama detak jantung" },
      ],

      "Leher & Otot Penunjang": [
        { id: "sakitpala_otot1", label: "leher tegang dan nyeri menular kebelakang leher", text: "leher tegang dan nyeri menular kebelakang leher" },
        { id: "sakitpala_otot2", label: "leher kaku dengan nyeri dikepala", text: "leher kaku dengan nyeri dikepala" },
        { id: "sakitpala_otot3", label: "saat menunduk sakit semakin parah", text: "saat menunduk sakit semakin parah" },
      ],

      "Kondisi Umum & Pusing": [
        { id: "sakitpala_umum1", label: "pusing disertai badan lemas", text: "pusing disertai badan lemas" },
        { id: "sakitpala_umum2", label: "kepala terasa berat dan sulit fokus", text: "kepala terasa berat dan sulit fokus" },
        { id: "sakitpala_umum3", label: "sakit kepala disertai mual", text: "sakit kepala disertai mual" },
        { id: "sakitpala_umum4", label: "pandangan buram saat pusing", text: "pandangan buram saat pusing" },
      ],

      "Gejala Mata & Telinga": [
        { id: "sakitpala_mata1", label: "mata panas dan kemerahan saat kepala sakit", text: "mata panas dan kemerahan saat kepala sakit" },
        { id: "sakitpala_mata2", label: "nyut-nyutan makin parah saat cahaya terang", text: "nyut-nyutan makin parah saat cahaya terang" },
        { id: "sakitpala_mata3", label: "telinga berdenging sebelum muncul nyeri", text: "telinga berdenging sebelum muncul nyeri" },
      ],
    },
  },

  kulit: {
    label: "Kulit",
    subkategori: {
      "Bentol & Ruam": [
        { id: "biduran_bentol1", label: "ada bentol merah di kulit", text: "ada bentol merah di kulit" },
        { id: "biduran_bentol2", label: "muncul bentol di satu atau seluruh tubuh", text: "muncul bentol di satu atau seluruh tubuh" },
        { id: "biduran_bentol3", label: "gatal menjalar ke berbagai tubuh", text: "gatal menjalar ke berbagai tubuh" },
        { id: "biduran_bentol4", label: "muncul ruam setelah makan makanan tertentu", text: "muncul ruam setelah makan makanan tertentu" },
      ],
      "Gatal": [
        { id: "biduran_gatal1", label: "rasa gatal pada bentol", text: "rasa gatal pada bentol" },
        { id: "biduran_gatal2", label: "gatal makin parah saat malam hari", text: "gatal makin parah saat malam hari" },
        { id: "biduran_gatal3", label: "gatal kambuh saat cuaca panas", text: "gatal kambuh saat cuaca panas" },
        { id: "biduran_gatal4", label: "gatal dan merah parah saat stres", text: "gatal dan merah parah saat stres" },
        { id: "biduran_gatal5", label: "rasa gatal berulang tiap bulan", text: "rasa gatal berulang tiap bulan" },
      ],
      "Pembengkakan": [
        { id: "biduran_pembengkakan1", label: "ada bengkak di bibir", text: "ada bengkak di bibir" },
      ],
      "Gejala Berat": [
        { id: "biduran_berat1", label: "sesak napas yang di sertai napas berbunyi", text: "sesak napas yang di sertai napas berbunyi" },
        { id: "biduran_berat2", label: "merasakan muntah", text: "merasakan muntah" },
        { id: "biduran_berat3", label: "adanya nyeri pada otot", text: "adanya nyeri pada otot" },
      ],
      "Infeksi atau Nanah": [
        { id: "biduran_infeksi1", label: "benjolan berisi nanah", text: "benjolan berisi nanah" },
        { id: "biduran_infeksi2", label: "panas dikulit sekitar benjolan", text: "panas dikulit sekitar benjolan" },
      ],
      "Benjolan & Perubahan Kulit": [
        { id: "bisul_benjolan1", label: "benjolan merah berisi nanah", text: "benjolan merah berisi nanah" },
        { id: "bisul_benjolan2", label: "benjolan nyeri terutama saat disentuh", text: "benjolan nyeri terutama saat disentuh" },
        { id: "bisul_benjolan3", label: "adanya titik putih atau kuning di puncak benjolan", text: "adanya titik putih atau kuning di puncak benjolan" },
        { id: "bisul_benjolan4", label: "area sekitar benjolan berdenyut", text: "area sekitar benjolan berdenyut" },
        { id: "bisul_benjolan5", label: "kulit sekitar benjolan memerah", text: "kulit sekitar benjolan memerah" },
        { id: "bisul_benjolan6", label: "kulit sekitar benjolan bengkak dan hangat saat disentuh", text: "kulit sekitar benjolan bengkak dan hangat saat disentuh" },
      ],
      "Perkembangan": [
        { id: "bisul_perkembangan1", label: "bisul membesar dengan cepat dan terasa sangat nyeri", text: "bisul membesar dengan cepat dan terasa sangat nyeri" },
        { id: "bisul_perkembangan2", label: "bisul tumbuh di telinga atau punggung atau wajah", text: "bisul tumbuh di telinga atau punggung atau wajah" },
        { id: "bisul_perkembangan3", label: "bisul tidak membaik meski sudah diobati", text: "bisul tidak membaik meski sudah diobati" },
        { id: "bisul_perkembangan4", label: "bisul tidak sembuh lebih dari 2 minggu", text: "bisul tidak sembuh lebih dari 2 minggu" },
      ],      
      "Gejala Penyerta": [
        { id: "bisul_penyerta1", label: "meriang atau demam disertai bisul", text: "meriang atau demam disertai bisul" },
        { id: "bisul_penyerta2", label: "tidak enak badan dan pusing saat ada bisul", text: "tidak enak badan dan pusing saat ada bisul" },
        { id: "bisul_penyerta3", label: "nyeri merambat ke area sekitar benjolan", text: "nyeri merambat ke area sekitar benjolan" },
        { id: "bisul_penyerta4", label: "muncul rasa gatal sebelum ada bisul", text: "muncul rasa gatal sebelum ada bisul" },
      ],      
      "Sisa Luka": [
        { id: "bisul_luka1", label: "luka hitam akibat bekas bisul", text: "luka hitam akibat bekas bisul" },
      ],
      "Ruam & Bintik": [
        { id: "cacarair_ruam1", label: "muncul bintik berisi cairan yang gatal", text: "muncul bintik berisi cairan yang gatal" },
        { id: "cacarair_ruam2", label: "ruam berisi air muncul di wajah atau badan", text: "ruam berisi air muncul di wajah atau badan" },
        { id: "cacarair_ruam3", label: "bintik berair menyebar ke seluruh tubuh", text: "bintik berair menyebar ke seluruh tubuh" },
        { id: "cacarair_ruam4", label: "ruam menyebar sampai ke kulit kepala dan kelopak mata", text: "ruam menyebar sampai ke kulit kepala dan kelopak mata" },
        { id: "cacarair_ruam5", label: "setelah kering ruam berubah menjadi koreng", text: "setelah kering ruam berubah menjadi koreng" },
        { id: "cacarair_ruam6", label: "ruam perih setelah pecah", text: "ruam perih setelah pecah" },
      ],
      Gatal: [
        { id: "cacarair_gatal1", label: "gatal parah di malam hari", text: "gatal parah di malam hari" },
      ],
      Sistemik: [
        { id: "cacarair_sistemik1", label: "ruam berair di kulit disertai demam", text: "ruam berair di kulit disertai demam" },
        { id: "cacarair_sistemik2", label: "sakit tenggorokan dan badan terasa panas", text: "sakit tenggorokan dan badan terasa panas" },
        { id: "cacarair_sistemik3", label: "demam tinggi lebih dari empat hari berturut-turut", text: "demam tinggi lebih dari empat hari berturut-turut" },
        { id: "cacarair_sistemik4", label: "batuk disertai sesak dan sulit bernapas", text: "batuk disertai sesak dan sulit bernapas" },
        { id: "cacarair_sistemik5", label: "sulit berjalan", text: "sulit berjalan" },
        { id: "cacarair_sistemik6", label: "jarang buang air kecil", text: "jarang buang air kecil" },
        { id: "cacarair_sistemik7", label: "leher terasa kaku dan sulit digerakkan", text: "leher terasa kaku dan sulit digerakkan" },
      ],
      "Kondisi Tubuh": [
        { id: "cacarair_kondisi1", label: "menurun nafsu makan selama adanya ruam", text: "menurun nafsu makan selama adanya ruam" },
      ],
      "Ruam & Perubahan Kulit": [
        { id: "dermatitis_ruam1", label: "ruam merah muncul di kulit", text: "ruam merah muncul di kulit" },
        { id: "dermatitis_ruam2", label: "kulit terasa kering dan mengelupas", text: "kulit terasa kering dan mengelupas" },
        { id: "dermatitis_ruam3", label: "kulit menebal dan menghitam akibat digaruk", text: "kulit menebal dan menghitam akibat digaruk" },
        { id: "dermatitis_ruam4", label: "ada sisik halus pada lipatan kulit", text: "ada sisik halus pada lipatan kulit" },
      ],
      "Iritasi & Alergi": [
        { id: "dermatitis_ir1", label: "kulit melepuh setelah menyentuh bahan iritan", text: "kulit melepuh setelah menyentuh bahan iritan" },
        { id: "dermatitis_ir2", label: "kulit merah dan gatal setelah terkena zat kimia", text: "kulit merah dan gatal setelah terkena zat kimia" },
        { id: "dermatitis_ir3", label: "ruam seperti luka bakar dikulit", text: "ruam seperti luka bakar dikulit" },
        { id: "dermatitis_ir4", label: "kulit kepala terasa berminyak dan gatal", text: "kulit kepala terasa berminyak dan gatal" },
      ],
      "Cairan Luka": [
        { id: "dermatitis_cairan1", label: "keluar cairan atau tampak basah pada ruam", text: "keluar cairan atau tampak basah pada ruam" },
        { id: "dermatitis_cairan2", label: "kulit perih saat terkena air", text: "kulit perih saat terkena air" },
      ],
      "Area Kepala": [
        { id: "dermatitis_kepala1", label: "muncul kerak kuning di kulit kepala", text: "muncul kerak kuning di kulit kepala" },
        { id: "dermatitis_kepala2", label: "ketombe sangat banyak dan susah hilang", text: "ketombe sangat banyak dan susah hilang" },
        { id: "dermatitis_kepala3", label: "kulit kepala terasa berminyak dan gatal", text: "kulit kepala terasa berminyak dan gatal" },
      ],
      "Pola Kambuh": [
        { id: "dermatitis_pola1", label: "ruam muncul berulang diarea yang sama", text: "ruam muncul berulang diarea yang sama" },
      ],
      "Benjolan & Nanah": [
        { id: "karbunkel_nanah1", label: "benjol merah kecil yang membesar tiap waktu", text: "benjol merah kecil yang membesar tiap waktu" },
        { id: "karbunkel_nanah2", label: "muncul titik putih kuning di atas benjolan", text: "muncul titik putih kuning di atas benjolan" },
        { id: "karbunkel_nanah3", label: "benjolan mengeluarkan cairan kental kekuningan dan kemerahan", text: "benjolan mengeluarkan cairan kental kekuningan dan kemerahan" },
        { id: "karbunkel_nanah4", label: "banyak benjolan dalam satu area", text: "banyak benjolan dalam satu area" },
      ],
      "Rasa Nyeri & Perubahan Kulit": [
        { id: "karbunkel_nyeri1", label: "kulit sekitar benjolan nyut-nyutan dan saat disentuh sakit", text: "kulit sekitar benjolan nyut-nyutan dan saat disentuh sakit" },
        { id: "karbunkel_nyeri2", label: "nyeri ke area sekitar benjolan", text: "nyeri ke area sekitar benjolan" },
        { id: "karbunkel_nyeri3", label: "kulit panas sekitar luka", text: "kulit panas sekitar luka" },
        { id: "karbunkel_nyeri4", label: "kulit sekitar benjolan berwarna keunguan", text: "kulit sekitar benjolan berwarna keunguan" },
      ],
      "Pembengkakan & Sistem Tubuh": [
        { id: "karbunkel_pembengkakan1", label: "bengkak pada kulit sekitar benjolan", text: "bengkak pada kulit sekitar benjolan" },
        { id: "karbunkel_pembengkakan2", label: "pembesaran kelenjer getah bening di ketiak dan leher", text: "pembesaran kelenjer getah bening di ketiak dan leher" },
        { id: "karbunkel_pembengkakan3", label: "tubuh menggigil serta panas", text: "tubuh menggigil serta panas" },
      ],
      "Kondisi Umum": [
        { id: "karbunkel_umum1", label: "tidak melakukan aktivitas berat tapi mudah lelah", text: "tidak melakukan aktivitas berat tapi mudah lelah" },
        { id: "karbunkel_umum2", label: "otot lemah dan tidak bertenaga", text: "otot lemah dan tidak bertenaga" },
      ],
      "Bau & Luka": [
        { id: "karbunkel_bau1", label: "bau tidak sedap dari luka", text: "bau tidak sedap dari luka" },
        { id: "karbunkel_bau2", label: "luka bekas benjolan menjadi korengan", text: "luka bekas benjolan menjadi korengan" },
      ],
    },
  },

    mata: {
    label: "Mata",
    subkategori: {
      "Gejala Awal": [
        { id: "bintitan_awal1", label: "bisul kecil di kelopak mata", text: "bisul kecil di kelopak mata" },
        { id: "bintitan_awal2", label: "mata berair disertai rasa gatal", text: "mata berair disertai rasa gatal" },
        { id: "bintitan_awal3", label: "adanya rasa panas di kelopak mata", text: "adanya rasa panas di kelopak mata" },
        { id: "bintitan_awal4", label: "perih di tepi kelopak mata", text: "perih di tepi kelopak mata" },
      ],
      "Peradangan & Pembengkakan": [
        { id: "bintitan_peradangan1", label: "kelopak mata bengkak dan terasa nyeri", text: "kelopak mata bengkak dan terasa nyeri" },
        { id: "bintitan_peradangan2", label: "bengkak di sekitar benjolan", text: "bengkak di sekitar benjolan" },
        { id: "bintitan_peradangan3", label: "benjolan keras saat disentuh", text: "benjolan keras saat disentuh" },
        { id: "bintitan_peradangan4", label: "sangat sensitif terhadap cahaya", text: "mata sangat sensitif terhadap cahaya" },
      ],
      "Kondisi Berat": [
        { id: "bintitan_berat1", label: "adanya bintitan berdarah disertai nanah", text: "adanya bintitan berdarah disertai nanah" },
        { id: "bintitan_berat2", label: "mata tidak bisa dibuka karena bengkak", text: "mata tidak bisa dibuka karena bengkak" },
        { id: "bintitan_berat3", label: "bengkak menyebar ke bagian wajah lain", text: "bengkak menyebar ke bagian wajah lain" },
        { id: "bintitan_berat4", label: "bintitan yang terus menerus kambuh", text: "bintitan yang terus menerus kambuh" },
        { id: "bintitan_berat5", label: "mata gelap saat berkedip", text: "mata gelap saat berkedip" },
        { id: "bintitan_berat6", label: "rasa gatal pada kelopak mata", text: "rasa gatal pada kelopak mata" },
        { id: "bintitan_berat7", label: "air mata keluar tidak wajar", text: "air mata keluar tidak wajar" },
      ],
      "Keluhan Ringan": [
        { id: "blefaritis_ringan1", label: "rasa nyeri ringan dan tidak nyaman pada kelopak mata", text: "rasa nyeri ringan dan tidak nyaman pada kelopak mata" },
        { id: "blefaritis_ringan2", label: "rasa gatal terus menerus pada area kelopak mata", text: "rasa gatal terus menerus pada area kelopak mata" },
        { id: "blefaritis_ringan3", label: "mata merah dan terasa lelah", text: "mata merah dan terasa lelah" },
        { id: "blefaritis_ringan4", label: "kelopak mata terasa berdenyut halus dan kedutan", text: "kelopak mata terasa berdenyut halus dan kedutan" },
        { id: "blefaritis_ringan5", label: "rasa perih dan menyengat disekitar kelopak mata", text: "rasa perih dan menyengat disekitar kelopak mata" },
      ],
      "Produksi Air Mata & Keluhan Mata": [
        { id: "blefaritis_airmata1", label: "saat pagi hari mata sering berair", text: "saat pagi hari mata sering berair" },
        { id: "blefaritis_airmata2", label: "mata terasa sangat kering dan perih", text: "mata terasa sangat kering dan perih" },
        { id: "blefaritis_airmata3", label: "mata terasa seperti ada pasir atau benda asing", text: "mata terasa seperti ada pasir atau benda asing" },
        { id: "blefaritis_airmata4", label: "pandangan kabur saat pagi hari", text: "pandangan kabur saat pagi hari" },
        { id: "blefaritis_airmata5", label: "berat di kelopak mata atas", text: "berat di kelopak mata atas" }
      ],
      "Perubahan Kelopak Mata & Bulu Mata": [
        { id: "blefaritis_perubahan1", label: "kelopak mata tampak bengkak tanpa benjolan", text: "kelopak mata tampak bengkak tanpa benjolan" },
        { id: "blefaritis_perubahan2", label: "kemerahan pada kelopak mata tanpa bisul", text: "kemerahan pada kelopak mata tanpa bisul" },
        { id: "blefaritis_perubahan3", label: "kulit sekitar mata tampak mengelupas atau bersisik", text: "kulit sekitar mata tampak mengelupas atau bersisik" },
        { id: "blefaritis_perubahan4", label: "bulu mata mudah rontok", text: "bulu mata mudah rontok" },
        { id: "blefaritis_perubahan5", label: "kelopak mata terasa lengket saat bangun tidur", text: "kelopak mata terasa lengket saat bangun tidur" },
      ],
      "Iritasi & Peradangan": [
        { id: "konjungtivitis_iritasi1", label: "bagian putih mata terlihat merah", text: "bagian putih mata terlihat merah" },
        { id: "konjungtivitis_iritasi2", label: "mata perih dan tidak nyaman", text: "mata perih dan tidak nyaman" },
        { id: "konjungtivitis_iritasi3", label: "gatal hebat di area mata", text: "gatal hebat di area mata" },
        { id: "konjungtivitis_iritasi4", label: "mata terasa panas dan terbakar", text: "mata terasa panas dan terbakar" },
        { id: "konjungtivitis_iritasi5", label: "sering mengucek mata karena gatal", text: "sering mengucek mata karena gatal" },
      ],
      "Produksi Cairan & Sekresi": [
        { id: "konjungtivitis_cairan1", label: "keluar cairan lengket dari sudut mata", text: "keluar cairan lengket dari sudut mata" },
        { id: "konjungtivitis_cairan2", label: "air mata keluar terus tanpa alasan jelas", text: "air mata keluar terus tanpa alasan jelas" },
        { id: "konjungtivitis_cairan3", label: "mata berair dan bengkak di sekitar kelopak", text: "mata berair dan bengkak di sekitar kelopak" },
        { id: "konjungtivitis_cairan4", label: "kelopak mata sulit terbuka saat bangun tidur", text: "kelopak mata sulit terbuka saat bangun tidur" },
      ],
      "Gangguan Penglihatan & Sensitivitas": [
        { id: "konjungtivitis_penglihatan1", label: "pandangan buram sementara", text: "pandangan buram sementara" },
        { id: "konjungtivitis_penglihatan2", label: "mata cepat silau terhadap cahaya terang", text: "mata cepat silau terhadap cahaya terang" },
        { id: "konjungtivitis_penglihatan3", label: "sulit membuka mata di tempat terang", text: "sulit membuka mata di tempat terang" },
        { id: "konjungtivitis_penglihatan4", label: "ada pasir terasa di dalam mata", text: "ada pasir terasa di dalam mata" },
        { id: "konjungtivitis_penglihatan5", label: "kelopak mata bengkak", text: "kelopak mata bengkak" },
      ],
      "Gejala Sistemik (Menyertai Infeksi)": [
        { id: "konjungtivitis_sistemik1", label: "suhu tubuh meningkat dengan tidak enak badan", text: "suhu tubuh meningkat dengan tidak enak badan" },
      ],
    },
  },
  
  mulut: {
    label: "Mulut",
    subkategori: {
      "Gejala Awal": [
        { id: "sariawan_awal1", label: "muncul luka kecil dibibir atau dimulut", text: "muncul luka kecil dibibir atau dimulut" },
        { id: "sariawan_awal2", label: "ada rasa kesemutan sebelum muncul luka", text: "ada rasa kesemutan sebelum muncul luka" },
        { id: "sariawan_awal3", label: "rasa terbakar dibibir dan lidah", text: "rasa terbakar dibibir dan lidah" },
        { id: "sariawan_awal4", label: "daerah sekitar luka berwarna merah", text: "daerah sekitar luka berwarna merah" },
        { id: "sariawan_awal5", label: "luka nyeri terutama saat disentuh", text: "luka nyeri terutama saat disentuh" }
      ],
      "Keluhan Nyeri & Peradangan": [
        { id: "sariawan_nyeri1", label: "luka berwarna putih kekuningan dengan bagian tepi warna merah", text: "luka berwarna putih kekuningan dengan bagian tepi warna merah" },
        { id: "sariawan_nyeri2", label: "gusi bengkak dan sakit", text: "gusi bengkak dan sakit" },
        { id: "sariawan_nyeri3", label: "sakit saat berbicara dan mengunyah", text: "sakit saat berbicara dan mengunyah" },
        { id: "sariawan_nyeri4", label: "nyeri saat minum dan menelan", text: "nyeri saat minum dan menelan" },
        { id: "sariawan_nyeri5", label: "sakit saat menyikat gigi", text: "sakit saat menyikat gigi" }
      ],
      "Gejala Berat / Komplikasi": [
        { id: "sariawan_berat1", label: "luka dimulut berukuran besar", text: "luka dimulut berukuran besar" },
        { id: "sariawan_berat2", label: "muncul luka ditempat yang sama", text: "muncul luka ditempat yang sama" },
        { id: "sariawan_berat3", label: "sulit makan dan minum karena nyeri", text: "sulit makan dan minum karena nyeri" },
        { id: "sariawan_berat4", label: "luka berwarna merah terang dan berdarah", text: "luka berwarna merah terang dan berdarah" },
        { id: "sariawan_berat5", label: "demam tinggi disertai luka dimulut", text: "demam tinggi disertai luka dimulut" }
      ],
    },
  },

  perut: {
    label: "Perut / Pencernaan",
    subkategori: {
      Tinja: [
        { id: "tinja1", label: "tinja terlihat cair dan berair", text: "tinja terlihat cair dan berair" },
        { id: "tinja2", label: "tinja bercampur darah", text: "tinja bercampur darah" },
      ],
      "Gangguan Perut": [
        { id: "gang_perut1", label: "perut kembung dan tidak nyaman", text: "perut kembung dan tidak nyaman" },
        { id: "gang_perut2", label: "kram perut muncul sebelum buang air besar", text: "kram perut muncul sebelum buang air besar" },
        { id: "gang_perut3", label: "perut bagian bawah mengalami nyeri hebat", text: "perut bagian bawah mengalami nyeri hebat" },
      ],
      BAB: [
        { id: "bab1", label: "sulit menahan buang air besar", text: "sulit menahan buang air besar" },
        { id: "bab2", label: "buang air encer yang disertai nyeri di dubur", text: "buang air encer yang disertai nyeri di dubur" },
      ],
      "Gejala Sistemik": [
        { id: "sistemik1", label: "mual dan muntah disertai buang air encer", text: "mual dan muntah disertai buang air encer" },
        { id: "sistemik2", label: "mulut kering dan bibir pecah-pecah", text: "mulut kering dan bibir pecah-pecah" },
        { id: "sistemik3", label: "kepala pusing dan melayang", text: "kepala pusing dan melayang" },
        { id: "sistemik4", label: "tubuh lemah karena kekurangan cairan", text: "tubuh lemah karena kekurangan cairan" },
        { id: "sistemik5", label: "nafsu makan menurun selama sering buang air", text: "nafsu makan menurun selama sering buang air" },
        { id: "sistemik6", label: "mata cekung karena dehidrasi", text: "mata cekung karena dehidrasi" },
        { id: "sistemik7", label: "tangan dan kaki terasa dingin", text: "tangan dan kaki terasa dingin" },
      ],
      Dehidrasi: [
        { id: "dehidrasi1", label: "urin berwarna lebih gelap dari biasanya", text: "urin berwarna lebih gelap dari biasanya" },
      ],
      "Keluhan Perut": [
        { id: "keluhan_perut1", label: "perut sering kembung dan begah dalam waktu lama", text: "perut sering kembung dan begah dalam waktu lama" },
        { id: "keluhan_perut2", label: "perut terasa melilit dan sakit berkepanjangan", text: "perut terasa melilit dan sakit berkepanjangan" },
        { id: "keluhan_perut3", label: "sakit perut parah setiap hari", text: "sakit perut parah setiap hari" },
        { id: "keluhan_perut4", label: "perut nyeri setiap selesai makan", text: "perut nyeri setiap selesai makan" },
        { id: "keluhan_perut5", label: "perut panas setelah makan makanan pedas", text: "perut panas setelah makan makanan pedas" },
      ],
      "Perubahan BAB": [
        { id: "perubahan_bab1", label: "buang air besar encer berlangsung lebih dari 2 minggu", text: "buang air besar encer berlangsung lebih dari 2 minggu" },
        { id: "perubahan_bab2", label: "buang air besar disertai lendir", text: "buang air besar disertai lendir" },
        { id: "perubahan_bab3", label: "sering buang air besar encer dalam jangka lama", text: "sering buang air besar encer dalam jangka lama" },
        { id: "perubahan_bab4", label: "keluarnya darah segar atau gelap saat buang air besar", text: "keluarnya darah segar atau gelap saat buang air besar" },
        { id: "perubahan_bab5", label: "sulit tidur karena perut terus nyeri", text: "sulit tidur karena perut terus nyeri" },
      ],
      "Gejala Sistematik": [
        { id: "gejala1", label: "sering mual tanpa alasan jelas", text: "sering mual tanpa alasan jelas" },
        { id: "gejala2", label: "tubuh cepat lelah", text: "tubuh cepat lelah" },
        { id: "gejala3", label: "tubuh lemah akibat sering BAB", text: "tubuh lemah akibat sering BAB" },
        { id: "gejala4", label: "menurun berat badan tanpa alasan jelas", text: "menurun berat badan tanpa alasan jelas" },
        { id: "gejala5", label: "nafsu makan hilang jangka panjang", text: "nafsu makan hilang jangka panjang" },
      ],
      "Gangguan Perut": [
        { id: "gangguan1", label: "buang air besar jadi sangat sering dan cair", text: "buang air besar jadi sangat sering dan cair" },
        { id: "gangguan2", label: "perut melilit dan kram tiba-tiba", text: "perut melilit dan kram tiba-tiba" },
        { id: "gangguan3", label: "perut kembung meski belum makan", text: "perut kembung meski belum makan" },
        { id: "gangguan4", label: "perih di ulu hati saat perut kosong", text: "perih di ulu hati saat perut kosong" },
      ],
      "Mual & Muntah": [
        { id: "mual1", label: "muntah berulang disertai perih", text: "muntah berulang disertai perih" },
        { id: "mual2", label: "muntahan bercampur darah", text: "muntahan bercampur darah" },
        { id: "mual3", label: "mual terus-menerus setelah makan", text: "mual terus-menerus setelah makan" },
      ],
      "Kondisi": [
        { id: "umum1", label: "suhu tubuh naik + menggigil", text: "suhu tubuh naik + menggigil" },
        { id: "umum2", label: "pegal seluruh tubuh & sendi", text: "pegal seluruh tubuh & sendi" },
        { id: "umum3", label: "kulit lembap karena keringat", text: "kulit lembap karena keringat" },
        { id: "umum4", label: "kelelahan meski istirahat", text: "kelelahan meski istirahat" },
        { id: "umum5", label: "mata sayu & tidak bertenaga", text: "mata sayu & tidak bertenaga" },
      ],
      "Dehidrasi": [
        { id: "haus1", label: "sering haus berlebihan", text: "sering haus berlebihan" },
        { id: "haus2", label: "mulut kering dan lengket", text: "mulut kering dan lengket" },
      ],
      "Rasa Panas & Asam": [
        { id: "rasa1", label: "panas di dada setelah makan", text: "panas di dada setelah makan" },
        { id: "rasa2", label: "rasa asam naik ke tenggorokan", text: "rasa asam naik ke tenggorokan" },
        { id: "rasa3", label: "mulut terasa pahit", text: "mulut terasa pahit" },
        { id: "rasa4", label: "mual + sensasi terbakar di dada", text: "mual + sensasi terbakar di dada" },
        { id: "rasa5", label: "asam tiba-tiba muncul di lidah", text: "asam tiba-tiba muncul di lidah" },
      ],
      "Gangguan Perut & Gas": [
        { id: "ganggu_gas1", label: "dada penuh seperti ada gas", text: "dada penuh seperti ada gas" },
        { id: "ganggu_gas2", label: "perut penuh meski makan sedikit", text: "perut penuh meski makan sedikit" },
        { id: "ganggu_gas3", label: "sering bersendawa, perut bengah", text: "sering bersendawa, perut bengah" },
      ],
      "Gangguan Tenggorokan": [
        { id: "tenggorokan1", label: "suara parau pagi hari", text: "suara parau pagi hari" },
        { id: "tenggorokan2", label: "sakit tenggorokan tanpa pilek", text: "sakit tenggorokan tanpa pilek" },
        { id: "tenggorokan3", label: "sulit menelan makanan padat", text: "sulit menelan makanan padat" },
      ],
      "Keluhan": [
        { id: "keluhan1", label: "mulut bau tidak sedap meski sudah sikat gigi", text: "mulut bau tidak sedap meski sudah sikat gigi" },
        { id: "keluhan2", label: "gigi ngilu tanpa sebab", text: "gigi ngilu tanpa sebab" },
        { id: "keluhan3", label: "panas menjalar sampai ke leher", text: "panas menjalar sampai ke leher" },
        { id: "keluhan4", label: "rasa sakit diulu hati hilang timbul", text: "rasa sakit diulu hati hilang timbul" },
      ],
      "Perubahan BAB": [
        { id: "ubahbab1", label: "buang air besar lebih jarang dari biasanya", text: "buang air besar lebih jarang dari biasanya" },
        { id: "ubahbab2", label: "kesulitan saat buang air besar", text: "kesulitan saat buang air besar" },
        { id: "ubahbab3", label: "harus mengejan kuat agar kotoran bisa keluar", text: "harus mengejan kuat agar kotoran bisa keluar" },
        { id: "ubahbab4", label: "tidak lega setelah buang air besar", text: "tidak lega setelah buang air besar" },
        { id: "ubahbab5", label: "kotoran berbentuk kecil dan mengumpal", text: "kotoran berbentuk kecil dan mengumpal" },
        { id: "ubahbab6", label: "keluar darah sedikit saat buang air besar", text: "keluar darah sedikit saat buang air besar" },
      ],
      "Keluhan Perut": [
        { id: "keluh_perut1", label: "perut penuh tapi belum bisa buang air besar", text: "perut penuh tapi belum bisa buang air besar" },
        { id: "keluh_perut2", label: "perut keras saat ditekan", text: "perut keras saat ditekan" },
        { id: "keluh_perut3", label: "nyeri dibawah perut setelah makan", text: "nyeri dibawah perut setelah makan" },
        { id: "keluh_perut4", label: "sering kentut tapi tidak buang air besar", text: "sering kentut tapi tidak buang air besar" },
      ],
      "Gejala Umum": [
        { id: "gejala_umum1", label: "sering mual tanpa alasan jelas", text: "sering mual tanpa alasan jelas" },
        { id: "gejala_umum2", label: "nafsu makan menurun karena perut penuh", text: "nafsu makan menurun karena perut penuh" },
        { id: "gejala_umum3", label: "menurun berat badan tanpa alasan jelas", text: "menurun berat badan tanpa alasan jelas" },
      ],
      "Keluhan Dubur": [
        { id: "keluh_dubur1", label: "ada yang mengganjal bagain dubur", text: "ada yang mengganjal bagain dubur" },
        { id: "keluh_dubur2", label: "perih dan sakit saat buang air besar", text: "perih dan sakit saat buang air besar" },
      ],
      "BAB & Muntah": [
        { id: "bab_muntah1", label: "buang air besar cair tidak nyaman di perut", text: "buang air besar cair tidak nyaman di perut" },
        { id: "bab_muntah2", label: "sering muntah setelah minum atau makan", text: "sering muntah setelah minum atau makan" },
        { id: "bab_muntah3", label: "muntah terus-menurus lebih 2 hari", text: "muntah terus-menurus lebih 2 hari" },
        { id: "bab_muntah4", label: "cairan muntah mengandung darah", text: "cairan muntah mengandung darah" },
      ],
      "Keluhan Perut": [
        { id: "perut_keluh1", label: "perut nyeri dan melilit terus-menerus", text: "perut nyeri dan melilit terus-menerus" },
        { id: "perut_keluh2", label: "tiba tiba hilang nafsu makan", text: "tiba tiba hilang nafsu makan" },
      ],
      "Demam & Tubuh": [
        { id: "demam_tubuh1", label: "sendi otot ngilu dan pegal", text: "sendi otot ngilu dan pegal" },
        { id: "demam_tubuh2", label: "badan panas dan menggigil", text: "badan panas dan menggigil" },
        { id: "demam_tubuh3", label: "kulit lembap dan dingin", text: "kulit lembap dan dingin" },
        { id: "demam_tubuh4", label: "nafas cepat dan pendek", text: "nafas cepat dan pendek" },
      ],
      "Dehidrasi": [
        { id: "kurang_minum1", label: "jarang buang air kecil dan bibir kering", text: "jarang buang air kecil dan bibir kering" },
        { id: "kurang_minum2", label: "mulut sangat haus", text: "mulut sangat haus" },
        { id: "kurang_minum3", label: "mata terlihat cekung karena kekurangan cairan", text: "mata terlihat cekung karena kekurangan cairan" },
      ],
      "Gejala Nyeri": [
        { id: "nyeri1", label: "perut mencengkram dan berdenyut pelan", text: "perut mencengkram dan berdenyut pelan" },
        { id: "nyeri2", label: "mulas disertai keringat dingin", text: "mulas disertai keringat dingin" },
        { id: "nyeri3", label: "rasa ditusuk dibagian tengah perut", text: "rasa ditusuk dibagian tengah perut" },
        { id: "nyeri4", label: "bagian perut terasa tidak nyaman dan kaku", text: "bagian perut terasa tidak nyaman dan kaku" },
        { id: "nyeri5", label: "nyeri makin parah saat berbaring", text: "nyeri makin parah saat berbaring" },
        { id: "nyeri6", label: "perut tertarik ke satu sisi", text: "perut tertarik ke satu sisi" },
      ],
      "Gas & Kembung": [
        { id: "gas1", label: "perut penuh dan bergas", text: "perut penuh dan bergas" },
        { id: "gas2", label: "sering bersendawa setelah makan", text: "sering bersendawa setelah makan" },
      ],
      "Keluhan Lain": [
        { id: "lain1", label: "mual muncul tanpa alasan", text: "mual muncul tanpa alasan" },
        { id: "lain2", label: "meningkat suhu tubuh saat perut sakit", text: "meningkat suhu tubuh saat perut sakit" },
        { id: "lain3", label: "muntah disertai dengan perih diulu hati", text: "muntah disertai dengan perih diulu hati" },
        { id: "lain4", label: "perut membesar dari biasanya", text: "perut membesar dari biasanya" },
        { id: "lain5", label: "sakit parah setelah makan pedas", text: "sakit parah setelah makan pedas" },
        { id: "lain6", label: "ada sensasi panas didalam perut", text: "ada sensasi panas didalam perut" },
        { id: "lain7", label: "kotoran berwarna gelap pekat bercampur darah", text: "kotoran berwarna gelap pekat bercampur darah" },
      ],
    },
  },

  sendi: {
    label: "Sendi",
    subkategori: {
      "Nyeri Sendi": [
        { id: "nyeri_sendi1", label: "sendi mendadak nyeri", text: "sendi mendadak nyeri" },
        { id: "nyeri_sendi2", label: "nyeri berdenyut dan tidak tertahankan", text: "nyeri berdenyut dan tidak tertahankan" },
        { id: "nyeri_sendi3", label: "nyeri merambat dari satu sendi ke sendi lain", text: "nyeri merambat dari satu sendi ke sendi lain" },
        { id: "nyeri_sendi4", label: "sering nyeri pada malam atau dini hari", text: "sering nyeri pada malam atau dini hari" },
        { id: "nyeri_sendi5", label: "nyeri saat digerakkan atau ditekan", text: "nyeri saat digerakkan atau ditekan" },
      ],      
      Pembengkakan: [
        { id: "bengkak1", label: "bengkak pada sendi", text: "bengkak pada sendi" },
        { id: "bengkak2", label: "muncul benjolan padat sekitar sendi", text: "muncul benjolan padat sekitar sendi" },
        { id: "bengkak3", label: "kulit berwarna kemerahan atau keunguan sekitar sendi", text: "kulit berwarna kemerahan atau keunguan sekitar sendi" },
      ],
      Sensitivitas: [
        { id: "sensitivitas1", label: "jika disentuh sendi terasa panas dan hangat", text: "jika disentuh sendi terasa panas dan hangat" },
        { id: "sensitivitas2", label: "sendi sensitif terhadap sentuhan lembut", text: "sendi sensitif terhadap sentuhan lembut" },
      ],
      Kaku: [
        { id: "kaku1", label: "kaku dan sulit menggerakkan sendi", text: "kaku dan sulit menggerakkan sendi" },
        { id: "kaku2", label: "sendi berat saat bangun tidur", text: "sendi berat saat bangun tidur" },
        { id: "kaku3", label: "sulit berjalan karena nyeri dikaki", text: "sulit berjalan karena nyeri dikaki" },
      ],
      "Gejala Sendi": [
        { id: "gjla_sendi1", label: "nyeri berkepanjangan mengakibatkan lemas dan kelelahan", text: "nyeri berkepanjangan mengakibatkan lemas dan kelelahan" },
        { id: "gjla_sendi2", label: "kesemutan area sendi sebelum muncul nyeri", text: "kesemutan area sendi sebelum muncul nyeri" },
      ],
      "Tarikan Otot": [
        { id: "tarik_otot1", label: "kram mendadak pada otot tertentu", text: "kram mendadak pada otot tertentu" },
        { id: "tarik_otot2", label: "otot terasa tertarik saat digunakan", text: "otot terasa tertarik saat digunakan" },
        { id: "tarik_otot3", label: "otot terasa ditusuk jarum", text: "otot terasa ditusuk jarum" },
      ],
      Kekakuan: [
        { id: "kekakuan1", label: "otot kaku dan sulit digerakkan", text: "otot kaku dan sulit digerakkan" },
        { id: "kekakuan2", label: "gerak terbatas karena nyeri", text: "gerak terbatas karena nyeri" },
        { id: "kekakuan3", label: "sulit melakukan gerakan sederhana karena nyeri", text: "sulit melakukan gerakan sederhana karena nyeri" },
      ],
      "Rasa Berat": [
        { id: "rasa_berat1", label: "otot terasa berat dan tegang", text: "otot terasa berat dan tegang" },
        { id: "rasa_berat2", label: "sakit menyebar beberapa bagian tubuh", text: "sakit menyebar beberapa bagian tubuh" },
      ],
      Kelelahan: [
        { id: "kelelahan1", label: "kekuatan otot berkurang dan lemah", text: "kekuatan otot berkurang dan lemah" },
        { id: "kelelahan2", label: "otot lelah walaupun tidak melakukan aktivitas berat", text: "otot lelah walaupun tidak melakukan aktivitas berat" },
      ],
      "Nyeri Berkepanjangan": [
        { id: "nyeri_lama1", label: "nyeri berlangsung lama hingga berminggu-minggu", text: "nyeri berlangsung lama hingga berminggu-minggu" },
        { id: "nyeri_lama2", label: "nyeri tidak hilang meski sudah istirahat", text: "nyeri tidak hilang meski sudah istirahat" },
        { id: "nyeri_lama3", label: "muncul nyeri setelah melakukan aktivitas fisik", text: "muncul nyeri setelah melakukan aktivitas fisik" },
      ],
      Panas: [
        { id: "panas1", label: "otot bengkak pada area yang sakit", text: "otot bengkak pada area yang sakit" },
        { id: "panas2", label: "hangat diarea otot yang nyeri", text: "hangat diarea otot yang nyeri" }, 
      ],
      "Nyeri Sendi": [
        { id: "osteo_nyeri1", label: "sendi ngilu saat digerakkan", text: "sendi ngilu saat digerakkan" },
        { id: "osteo_nyeri2", label: "muncul rasa sakit perlahan pada persendian", text: "muncul rasa sakit perlahan pada persendian" },
        { id: "osteo_nyeri3", label: "muncul nyeri saat naik tangga dan berdiri lama", text: "muncul nyeri saat naik tangga dan berdiri lama" },
        { id: "osteo_nyeri4", label: "nyeri makin parah setelah banyak melakukan aktivitas", text: "nyeri makin parah setelah banyak melakukan aktivitas" },
      ],
      "Kekakuan": [
        { id: "osteo_kekakuan1", label: "sendi kaku setelah lama tidak digerakkan", text: "sendi kaku setelah lama tidak digerakkan" },
        { id: "osteo_kekakuan2", label: "saat mulai gerak sendi terasa berat", text: "saat mulai gerak sendi terasa berat" },
        { id: "osteo_kekakuan3", label: "sulit berjalan setelah duduk lama", text: "sulit berjalan setelah duduk lama" },
      ],
      "Gangguan Fungsi": [
        { id: "osteo_gangguan1", label: "sulit menggengam tangan karena sendi kaku", text: "sulit menggengam tangan karena sendi kaku" },
        { id: "osteo_gangguan2", label: "gerak sendi terkunci sesaat", text: "gerak sendi terkunci sesaat" },
      ],
      "Perubahan Struktur": [
        { id: "osteo_perubahan1", label: "bagian sekitar sendi menonjol", text: "bagian sekitar sendi menonjol" },
        { id: "osteo_perubahan2", label: "sendi jari berubah menekuk", text: "sendi jari berubah menekuk" },
        { id: "osteo_perubahan3", label: "otot sekitar sendi mengecil dari biasanya", text: "otot sekitar sendi mengecil dari biasanya" },
      ],
      "Sensasi Gerakan": [
        { id: "osteo_sensasi1", label: "ada bunyi gesekan halus saat sendi bergerak", text: "ada bunyi gesekan halus saat sendi bergerak" },
      ],
      "Pembengkakan & Panas": [
        { id: "osteo_pembengkakan1", label: "pembengkakan ringan di sendi", text: "pembengkakan ringan di sendi" },
        { id: "osteo_pembengkakan2", label: "sendi panas tanpa luka", text: "sendi panas tanpa luka" },
      ],
    },
  },

  tidur: {
    label: "Tidur",
    subkategori: {
      "Kesulitan Tidur Malam": [
        { id: "insomnia_tidur1", label: "sulit tidur dimalam hari meski tubuh lelah", text: "sulit tidur dimalam hari meski tubuh lelah" },
        { id: "insomnia_tidur2", label: "sering terbangun tengah malam dan susah tidur lagi", text: "sering terbangun tengah malam dan susah tidur lagi" },
        { id: "insomnia_tidur3", label: "bangun terlau cepat dipagii hari tanpa bisa tidur lagi", text: "bangun terlau cepat dipagii hari tanpa bisa tidur lagi" },
        { id: "insomnia_tidur4", label: "kurang tidur meski sudah baring lama", text: "kurang tidur meski sudah baring lama" },
        { id: "insomnia_tidur5", label: "gelisah tanpa sebab saat baring", text: "gelisah tanpa sebab saat baring" },
      ],

      "Kualitas Tidur Buruk & Efek Tubuh": [
        { id: "insomnia_kualitas1", label: "tubuh tetap lelah saat bangun tidur", text: "tubuh tetap lelah saat bangun tidur" },
        { id: "insomnia_kualitas2", label: "bangun tidur tanpa rasa segar atau bertenaga", text: "bangun tidur tanpa rasa segar atau bertenaga" },
        { id: "insomnia_kualitas3", label: "mata berat tapi sulit terpejam", text: "mata berat tapi sulit terpejam" },
        { id: "insomnia_kualitas4", label: "mengantuk disiang hari tapi sulit tidur dimalam hari", text: "mengantuk disiang hari tapi sulit tidur dimalam hari" },
        { id: "insomnia_kualitas5", label: "tidak bisa tidur siang meski lelah", text: "tidak bisa tidur siang meski lelah" },
      ],

      "Gangguan Konsentrasi & Kognisi": [
        { id: "insomnia_kognisi1", label: "sulit fokus dan konsentrasi", text: "sulit fokus dan konsentrasi" },
        { id: "insomnia_kognisi2", label: "kesulitan mengingat hal sederhana", text: "kesulitan mengingat hal sederhana" },
      ],

      "Perubahan Mood & Emosi": [
        { id: "insomnia_mood1", label: "sering merasa mudah marah dan sensitif", text: "sering merasa mudah marah dan sensitif" },
        { id: "insomnia_mood2", label: "cemas meningkat sebelum tidur", text: "cemas meningkat sebelum tidur" },
      ],

      "Perubahan Fisik & Suhu Tubuh": [
        { id: "insomnia_fisik1", label: "suhu tubuh panas dingin menjelang tidur", text: "suhu tubuh panas dingin menjelang tidur" },
      ],
    },
  },
};
