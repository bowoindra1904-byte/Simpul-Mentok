import { HistoryEvent, FoodItem } from "./types";

export const historyEvents: HistoryEvent[] = [
  {
    year: "1948 (Desember)",
    title: "Agresi Militer Belanda II & Pengasingan",
    location: "Bukit Menumbing, Muntok",
    description: "Setelah menangkap para pemimpin Republik di Yogyakarta, Belanda menerbangkan mereka ke Pulau Bangka. Mohammad Hatta, Mr. AG Pringgodigdo, Mr. Assaat, dan Komodor Udara Soerjadi Suryadarma dibawa ke wisma peristirahatan di puncak Bukit Menumbing yang sunyi guna memutus hubungan diplomatik mereka.",
    figures: ["Moh. Hatta", "Mr. Assaat", "Mr. AG Pringgodigdo", "Soerjadi Suryadarma"]
  },
  {
    year: "1949 (Februari)",
    title: "Satu Meja Pemimpin di Wisma Ranggam",
    location: "Wisma Ranggam, Muntok",
    description: "Ir. Soekarno (Presiden pertama RI) dan KH Agus Salim menyusul diasingkan ke Muntok dan ditempatkan di Wisma Ranggam. Di sinilah mereka kembali menyusun taktik bertahan. Masyarakat lokal Muntok menyambut mesra keberadaan mereka, memasok makanan, obat-obatan, dan berita radio luar negeri secara rahasia.",
    figures: ["Ir. Soekarno", "KH Agus Salim", "Ali Sastroamidjojo"]
  },
  {
    year: "1949 (April)",
    title: "Lahirnya Komitmen Penyerahan Kedaulatan",
    location: "Muntok, Bangka Barat",
    description: "Utusan PBB (UNCI) dan delegasi diplomatik berkunjung bolak-balik ke Muntok menemui Hatta di Menumbing dan Sukarno di Wisma Ranggam. Pertemuan intensif ini merumuskan draf penting yang kemudian ditandatangani dalam Perjanjian Roem-Royen, memaksa Belanda mengembalikan pemerintahan RI ke Yogyakarta.",
    figures: ["Moh. Hatta", "Ir. Soekarno", "Merle Cochran (PBB)"]
  },
  {
    year: "1949 (Juli)",
    title: "Kemenangan Diplomatik Muntok",
    location: "Pelabuhan Muntok ke Yogyakarta",
    description: "Bung Karno, Bung Hatta, dan rombongan dilepas dengan syukuran megah oleh seluruh masyarakat Bangka Barat di Muntok untuk kembali memimpin Indonesia dari Yogyakarta. Peristiwa pengasingan ini menobatkan Muntok sebagai salah satu 'Kawah Candradimuka' tempat berseminya kedaulatan tanah air.",
    figures: ["Ir. Soekarno", "Moh. Hatta", "Seluruh Rakyat Mentok"]
  }
];

export const foodItems: FoodItem[] = [
  {
    id: "cul-01",
    name: "Kue Pelite (Kudapan Pengasingan Utama)",
    category: "Camilan Manis / Kudapan",
    rating: 4.9,
    ingredients: "Tepung beras, santan kelapa murni, gula aren (gula kabung), garam, dan daun pisang sebagai wadah.",
    history: "Kue tradisional khas Muntok ini dikenal luas sebagai 'Kue Pengasingan' utama karena merupakan makanan manis kegemaran Ir. Soekarno (Bung Karno) selama masa pengasingan beliau di Wisma Ranggam 1949. Beliau sering meminta disajikan kue ini hangat-hangat di pagi hari saat sedang menulis gagasan dan melakukan perundingan politik.",
    description: "Kue lembut yang dikukus di dalam takir (wadah daun pisang persegi). Teksturnya sangat lembut meleleh di mulut dengan rasa gurih santan asin di bagian atas dan meletup manis karamel gula aren cair di bagian bawahnya.",
    imageAlt: "Kue Pelite khas Muntok di dalam mangkuk daun pisang"
  },
  {
    id: "cul-05",
    name: "Kue Bingka Kentang Muntok",
    category: "Camilan Manis / Kudapan",
    rating: 4.9,
    ingredients: "Kentang kukus halus, santan kental murni, telur ayam, gula pasir, margarin, vanili, dan taburan kenari panggang.",
    history: "Merupakan kue bangsawan Muntok yang sering disajikan kepada para delegasi perdamaian dan diplomat PBB (UNCI) saat melawat ke Wisma Ranggam dan Bukit Menumbing pada tahun 1949. Lembutnya kue bingka ini mencairkan suasana perundingan yang mulanya kaku antara pemimpin Republik dan pihak asing.",
    description: "Kue panggang tradisional bermateri kentang dengan cita rasa luar biasa legit, gurih, dan bertekstur padat-lembut (custard-like). Pinggirannya kecokelatan karamel dengan taburan kenari yang gurih renyah di atasnya.",
    imageAlt: "Kue Bingka Kentang khas Muntok"
  },
  {
    id: "cul-06",
    name: "Kue Yet-Yet",
    category: "Camilan Manis / Kudapan",
    rating: 4.7,
    ingredients: "Tepung terigu, tepung beras, gula kabung (gula aren lokal Bangka), kapur sirih, pandan, serta taburan kelapa parut setengah tua kukus gurih.",
    history: "Snack rakyat jelata Muntok yang kerap diantarkan secara rahasia oleh pemuda pejuang kemerdekaan ke Bukit Menumbing sebagai bentuk kepedulian rakyat kepada Mohammad Hatta dan Bung Karno saat persediaan makanan dari Belanda dibatasi secara ketat.",
    description: "Kue basah tradisional berwarna cokelat keemasan dari gula weren asli, bertekstur kenyal-lembut yang sangat adiktif. Dinikmati dengan lumuran kelapa parut asin gurih yang melimpah.",
    imageAlt: "Kue Yet-Yet kenyal manis dengan taburan kelapa"
  },
  {
    id: "cul-02",
    name: "Otak-Otak Muntok bumbu Tauco",
    category: "Kuliner Hasil Laut (Marine Culinary)",
    rating: 4.8,
    ingredients: "Daging ikan tenggiri segar pilihan, tepung sagu rumbia, santan kental, bawang merah, dan dibakar dalam daun pisang. Saus cocolan khas terbuat dari tauco (kedelai fermentasi), cabai rawit, dan asam jawa.",
    history: "Makanan ini melambangkan asimilasi budaya pesisir Melayu Bangka dan Tionghoa Muntok. Berabad-abad lamanya, perpaduan kelimpahan ikan tenggiri tangkapan nelayan lokal diterjemahkan menjadi adonan bakar harum yang dinikmati lintas suku.",
    description: "Otak-otak bakar yang kenyal, sangat tebal rasa ikan tenggirinya karena minim sagu. Berbeda dengan daerah lain, Otak-Otak Muntok lazimnya dinikmati bersama bumbu tauco merah beraroma fermentasi gurih-pedas yang hangat.",
    imageAlt: "Otak-otak ikan tenggiri bakar daun pisang hangat"
  },
  {
    id: "cul-07",
    name: "Lakso Muntok",
    category: "Makanan Utama Selera Lokal",
    rating: 4.8,
    ingredients: "Tepung beras murni, sagu rumbia, ikan tenggiri giling, santan kelapa, kunyit, ketumbar, kemiri, bawang merah, dan disajikan dengan taburan bawang goreng.",
    history: "Lakso Muntok dikembangkan oleh komunitas pesisir Melayu Muntok sebagai hidangan sarapan mewah bernutrisi tinggi. Tekstur mie yang menyerupai untaian kelopak bunga melambangkan keindahan alam Bangka Barat di pagi hari.",
    description: "Sajian mirip mie beras tebal berbentuk spiral yang dikukus, disiram kuah ikan kental gurih bercampur santan kelapa berwarna kekuningan dari bumbu kunyit. Cita rasanya gurih manis berlimpah kaldu ikan tenggiri.",
    imageAlt: "Lakso Muntok kuah ikan kuning gurih"
  },
  {
    id: "cul-08",
    name: "Lempah Kuning Nanas khas Bangka Barat",
    category: "Makanan Utama Selera Lokal",
    rating: 4.9,
    ingredients: "Ikan tenggiri atau ikan red snapper segar, nanas lokal asam manis, belacan (terasi Bangka premium), kunyit, lengkuas, cabai rawit merah, asam jawa, serai.",
    history: "Sup ikan legendaris kebanggaan masyarakat seantero Kepulauan Bangka Belitung. Di Bangka Barat, rasa kuahnya diperkaya perpaduan pedas cabai lokal dengan rasa manis menyegarkan asam nanas Muntok yang khas.",
    description: "Lauk utama terfavorit masyarakat lokal berupa sup ikan laut kuah kuning cerah yang bebas bau amis. Memadukan kombinasi rasa pedas yang membakar, asam segar dari buah nanas segar, dan aroma gurih terasi (belacan) Bangka murni.",
    imageAlt: "Sup Lempah Kuning Nanas asam pedas segar"
  },
  {
    id: "cul-03",
    name: "Bong Li Piang",
    category: "Kue Kering Tradisional",
    rating: 4.7,
    ingredients: "Tepung terigu, selai nanas segar renyah, gula pasir, ragi, santan kelapa.",
    history: "Berasal dari interaksi erat etnis Tionghoa Hakka dan warga Melayu di pertambangan timah masa lampau. 'Bong li' berarti nanas dalam bahasa Hakka Bangka. Kue ini menjadi hidangan wajib dalam perayaan silaturahmi bersama.",
    description: "Kue kering bertekstur empuk mirip roti bantal mini dengan isian selai nanas asli yang manis-asam legit. Memiliki permukaan kecokelatan yang harum karena panggangan tradisional oven tanah liat.",
    imageAlt: "Kue Bong Li Piang nanas manis gurih"
  },
  {
    id: "cul-04",
    name: "Pantiaw Babar",
    category: "Makanan Utama Selera Lokal",
    rating: 4.8,
    ingredients: "Mie beras pipih (kwetiau lokal), kuah kaldu rempah ikan tenggiri giling, bawang goreng murni, taburan tauge segar, seledri.",
    history: "Metode pembuatan mie beras yang diperkenalkan komoditas pekerja timah Tionghoa berpadu dengan kegemaran masyarakat lokal akan kuah seafood berbasis ikan laut melimpah dari Selat Bangka.",
    description: "Mie beras pipih yang kenyal disiram kuah kental ikan tenggiri gurih harum yang ditumis dengan seledri dan bawang merah goreng. Biasanya ditambah perasan jeruk kunci khas Bangka dan sambal cabai rawit rebus.",
    imageAlt: "Semangkuk mie Pantiaw kuah ikan hangat"
  }
];

export const safetyChecklist = [
  {
    id: "k3-01",
    title: "Kemiringan Dinding Kolong (Slope Safety)",
    importance: "Kritis",
    description: "Pastikan dinding lereng area pemotongan tanah galian timah minimal miring 45 derajat. Dinding tegak lurus 90 derajat dilarang keras karena sruktur pasir tailing sangat mudah mengalami longsoran mendadak akibat getaran pompa semprot air (monitor)."
  },
  {
    id: "k3-02",
    title: "Pengawasan Tanda Likuifaksi Pasir",
    importance: "Kritis",
    description: "Waspadai tanda-tanda retakan melingkar (slickenside) di atas tebing kolong, rintikan pasir kecil yang luruh, atau rembesan air bawah tanah baru (water seepage). Jika melihat tanda tersebut, segera bunyikan alarm peluit dan kosongkan dasar kolong secepatnya!"
  },
  {
    id: "k3-03",
    title: "Penggunaan APD Wajib Tambang",
    importance: "Sedang",
    description: "Gunakan helmet berstandar SNI untuk melindungi kepala dari reruntuhan batu, sepatu boot keselamatan anti selip untuk mendarat aman di lumpur berpasir tebal, dan pelampung badan jika mengoperasikan jet semprot apung (tambang selam/Inkon)."
  },
  {
    id: "k3-04",
    title: "Pencegahan Kebocoran Arus Pompa Air",
    importance: "Kritis",
    description: "Kabel sambungan dinamo listrik mesin diesel pompa air wajib dicek harian dari kemungkinan mengelupas akibat gesekan batu. Kebocoran arus listrik di air kolong pertambangan basah dapat mengakibatkan kecelakaan fatal tersetrum seketika."
  },
  {
    id: "k3-05",
    title: "Mitigasi Gas Beracun Sumur Dalam",
    importance: "Sedang",
    description: "Untuk tambang rakyat lubang dalam (pit shaft), sebelum pekerja masuk ke dasar lubang, gunakan blower udara atau lakukan pengetesan gas berbahaya menggunakan lilin menyala untuk memastikan pasokan kadar oksigen mencukupi."
  }
];

export const districtsInfo = [
  {
    name: "Muntok (Mentok)",
    capital: "Muntok",
    specialty: "Kota Pusaka, Sejarah Pengasingan, Otak-Otak & Pelite, Pelabuhan Tanjung Kalian",
    icon: "landmark"
  },
  {
    name: "Parittiga",
    capital: "Parittiga",
    specialty: "Ibu kota perdagangan logam timah rakyat modern, sentra kelapa sawit, pantai pasir kuning",
    icon: "shovel"
  },
  {
    name: "Jebus",
    capital: "Jebus",
    specialty: "Tambang timah legendaris tertua sejak dinasti Qing Cina abad ke-18, lada putih",
    icon: "pickaxe"
  },
  {
    name: "Kelapa",
    capital: "Kelapa",
    specialty: "Sentra perkebunan Kelapa Sawit rakyat paling subur, penghubung Trans-Bangka",
    icon: "leaf"
  },
  {
    name: "Tempilang",
    capital: "Tempilang",
    specialty: "Tradisi Pesta Adat Ruwah Tempilang, budaya perang ketupat pesisir pantai pasir kelapa",
    icon: "waves"
  },
  {
    name: "Simpang Teritip",
    capital: "Simpang Teritip",
    specialty: "Penghasil madu hutan alami manis pahit, lada putih Muntok unggulan, perkebunan karet",
    icon: "droplet"
  }
];
