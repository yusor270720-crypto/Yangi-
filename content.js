const MANNERS_QUESTIONS = [
  {
    q: "Ovqatlanishdan oldin qaysi so‘z aytiladi?",
    options: [
      { label: "Bismillah", img: "1_odam.jpeg", correct: true },
      { label: "Xayr", img: "2_idris.jpeg", correct: false },
      { label: "Kechirasiz", img: "3_nuh.jpeg", correct: false },
      { label: "Rahmat", img: "4_hud.jpeg", correct: false }
    ]
  },
  {
    q: "Ovqatlanib bo‘lgach qanday shukr aytiladi?",
    options: [
      { label: "Alhamdulillah", img: "1_odam.jpeg", correct: true },
      { label: "Astag‘firulloh", img: "5_solih.jpeg", correct: false },
      { label: "Subhanalloh", img: "6_ibrohim.jpeg", correct: false },
      { label: "Assalomu alaykum", img: "7_lut.jpeg", correct: false }
    ]
  },
  {
    q: "Musulmon kishi ko‘rishganda qanday salom beradi?",
    options: [
      { label: "Assalomu alaykum", img: "25_muhammad.jpeg", correct: true },
      { label: "Tez o‘tib ketadi", img: "8_ismoil.jpeg", correct: false },
      { label: "Qarab turadi", img: "9_ishoq.jpeg", correct: false },
      { label: "Indamaydi", img: "10_yaqub.jpeg", correct: false }
    ]
  },
  {
    q: "Ota-onaga qanday munosabatda bo‘lish kerak?",
    options: [
      { label: "Hurmat va itoat", img: "11_yusuf.jpeg", correct: true },
      { label: "Gap qaytarmoq", img: "12_ayyub.jpeg", correct: false },
      { label: "Eshitmaslik", img: "13_shuayb.jpeg", correct: false },
      { label: "Qochib ketish", img: "14_muso.jpeg", correct: false }
    ]
  },
  {
    q: "Yordam olganda nima deyiladi?",
    options: [
      { label: "Jazakallohu xoyron / Rahmat", img: "15_horun.jpeg", correct: true },
      { label: "Kechirasiz", img: "16_dovud.jpeg", correct: false },
      { label: "Xayr", img: "17_sulaymon.jpeg", correct: false },
      { label: "Bilmayman", img: "18_ilyos.jpeg", correct: false }
    ]
  },
  {
    q: "Xato qilib qo‘yganda nima deyiladi?",
    options: [
      { label: "Kechirasiz / Astag‘firulloh", img: "19_al_yasa.jpeg", correct: true },
      { label: "Kulish", img: "20_yunus.jpeg", correct: false },
      { label: "Boshqaga ag‘darish", img: "21_zul_kifl.jpeg", correct: false },
      { label: "Xafa bo‘lish", img: "22_zakariyo.jpeg", correct: false }
    ]
  },
  {
    q: "O‘yinchoqlarni o‘ynab bo‘lgach nima qilinadi?",
    options: [
      { label: "Joyiga yig‘ishtirish", img: "23_yahyo.jpeg", correct: true },
      { label: "Polga tashlash", img: "24_iso.jpeg", correct: false },
      { label: "Yashirish", img: "1_odam.jpeg", correct: false },
      { label: "Sindirish", img: "3_nuh.jpeg", correct: false }
    ]
  },
  {
    q: "Omonat berilsa nima qilinadi?",
    options: [
      { label: "Asrab, vaqtida qaytarish", img: "11_yusuf.jpeg", correct: true },
      { label: "Yo‘qotish", img: "5_solih.jpeg", correct: false },
      { label: "O‘ziniki qilib olish", img: "6_ibrohim.jpeg", correct: false },
      { label: "Unutish", img: "8_ismoil.jpeg", correct: false }
    ]
  },
  {
    q: "Do‘stlar bilan o‘ynaganda qanday bo‘lish kerak?",
    options: [
      { label: "Navbat kutish va bo‘lishish", img: "10_yaqub.jpeg", correct: true },
      { label: "Tortib olish", img: "12_ayyub.jpeg", correct: false },
      { label: "Urishtirish", img: "14_muso.jpeg", correct: false },
      { label: "Arazlash", img: "16_dovud.jpeg", correct: false }
    ]
  },
  {
    q: "Masjidga kirganda qanday odob saqlanadi?",
    options: [
      { label: "Tinch va odobli yurish", img: "25_muhammad.jpeg", correct: true },
      { label: "Yugurish va baqirish", img: "17_sulaymon.jpeg", correct: false },
      { label: "To‘p o‘ynash", img: "18_ilyos.jpeg", correct: false },
      { label: "Eshikni qarsillatish", img: "20_yunus.jpeg", correct: false }
    ]
  }
];

const PROPHET_STORIES = [
  { id: "p1", name: "Odam", title: "Bog‘ va yaratilish", question: "Odam alayhissalom qissasiga qaysi rasm mos keladi?", correct: "1_odam.jpeg", options: [{ label: "Bog‘", img: "1_odam.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }] },
  { id: "p2", name: "Idris", title: "Rostgo‘ylik va ilm", question: "Idris alayhissalom qissasiga qaysi rasm mos keladi?", correct: "2_idris.jpeg", options: [{ label: "Kitob va qalam", img: "2_idris.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }, { label: "Baland tog‘", img: "14_muso.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }] },
  { id: "p3", name: "Nuh", title: "Kema va to‘fon", question: "Nuh alayhissalom qissasiga qaysi rasm mos keladi?", correct: "3_nuh.jpeg", options: [{ label: "Kema", img: "3_nuh.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Baland daraxt", img: "19_al_yasa.jpeg" }] },
  { id: "p4", name: "Hud", title: "Od qavmiga nasihat", question: "Hud alayhissalom qissasiga qaysi rasm mos keladi?", correct: "4_hud.jpeg", options: [{ label: "Qadimiy shahar", img: "4_hud.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }, { label: "Dengiz", img: "20_yunus.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }] },
  { id: "p5", name: "Solih", title: "Mo‘jiza tuya", question: "Solih alayhissalom qissasiga qaysi rasm mos keladi?", correct: "5_solih.jpeg", options: [{ label: "Tuya", img: "5_solih.jpeg" }, { label: "Qadimiy shahar", img: "4_hud.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }, { label: "Buloq", img: "8_ismoil.jpeg" }] },
  { id: "p6", name: "Ibrohim", title: "Tavhid va Ka’ba", question: "Ibrohim alayhissalom qissasiga qaysi rasm mos keladi?", correct: "6_ibrohim.jpeg", options: [{ label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }] },
  { id: "p7", name: "Lut", title: "Ogohlantirish", question: "Lut alayhissalom qissasiga qaysi rasm mos keladi?", correct: "7_lut.jpeg", options: [{ label: "Vodiy", img: "7_lut.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Kitob", img: "2_idris.jpeg" }] },
  { id: "p8", name: "Ismoil", title: "Zamzam bulog‘i", question: "Ismoil alayhissalom qissasiga qaysi rasm mos keladi?", correct: "8_ismoil.jpeg", options: [{ label: "Buloq", img: "8_ismoil.jpeg" }, { label: "Dengiz", img: "14_muso.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }] },
  { id: "p9", name: "Ishoq", title: "Baraka va bashorat", question: "Ishoq alayhissalom qissasiga qaysi rasm mos keladi?", correct: "9_ishoq.jpeg", options: [{ label: "Zaytun vodiysi", img: "9_ishoq.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }] },
  { id: "p10", name: "Yaqub", title: "Sabr va sog‘inch", question: "Yaqub alayhissalom qissasiga qaysi rasm mos keladi?", correct: "10_yaqub.jpeg", options: [{ label: "Cho‘pon yo‘li", img: "10_yaqub.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Buloq", img: "8_ismoil.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }] },
  { id: "p11", name: "Yusuf", title: "Sabr va omonat", question: "Yusuf alayhissalom qissasiga qaysi rasm mos keladi?", correct: "11_yusuf.jpeg", options: [{ label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }] },
  { id: "p12", name: "Ayyub", title: "Ulug‘ sabr", question: "Ayyub alayhissalom qissasiga qaysi rasm mos keladi?", correct: "12_ayyub.jpeg", options: [{ label: "Shifo bulog‘i", img: "12_ayyub.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Dengiz", img: "20_yunus.jpeg" }] },
  { id: "p13", name: "Shuayb", title: "Halollik va tarozi", question: "Shuayb alayhissalom qissasiga qaysi rasm mos keladi?", correct: "13_shuayb.jpeg", options: [{ label: "Bozor manzarasi", img: "13_shuayb.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }, { label: "Kitob", img: "2_idris.jpeg" }] },
  { id: "p14", name: "Muso", title: "Tavrot va yo‘l", question: "Muso alayhissalom qissasiga qaysi rasm mos keladi?", correct: "14_muso.jpeg", options: [{ label: "Dengiz yo‘li", img: "14_muso.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }] },
  { id: "p15", name: "Horun", title: "Yordamchi va nasihat", question: "Horun alayhissalom qissasiga qaysi rasm mos keladi?", correct: "15_horun.jpeg", options: [{ label: "Tog‘ etagi", img: "15_horun.jpeg" }, { label: "Dengiz yo‘li", img: "14_muso.jpeg" }, { label: "Buloq", img: "8_ismoil.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }] },
  { id: "p16", name: "Dovud", title: "Zabur va hikmat", question: "Dovud alayhissalom qissasiga qaysi rasm mos keladi?", correct: "16_dovud.jpeg", options: [{ label: "Qal’a va vodiy", img: "16_dovud.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }] },
  { id: "p17", name: "Sulaymon", title: "Adolat va saltanat", question: "Sulaymon alayhissalom qissasiga qaysi rasm mos keladi?", correct: "17_sulaymon.jpeg", options: [{ label: "Qushlar va saroy", img: "17_sulaymon.jpeg" }, { label: "Qal’a", img: "16_dovud.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }] },
  { id: "p18", name: "Ilyos", title: "Haqqa da’vat", question: "Ilyos alayhissalom qissasiga qaysi rasm mos keladi?", correct: "18_ilyos.jpeg", options: [{ label: "Tog‘ manzarasi", img: "18_ilyos.jpeg" }, { label: "Buloq", img: "12_ayyub.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Dengiz", img: "20_yunus.jpeg" }] },
  { id: "p19", name: "Al-Yasa", title: "Hidoyat yo‘li", question: "Al-Yasa alayhissalom qissasiga qaysi rasm mos keladi?", correct: "19_al_yasa.jpeg", options: [{ label: "Yashil vodiy", img: "19_al_yasa.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }] },
  { id: "p20", name: "Yunus", title: "Tavba va najot", question: "Yunus alayhissalom qissasiga qaysi rasm mos keladi?", correct: "20_yunus.jpeg", options: [{ label: "Dengiz va sohil", img: "20_yunus.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }] },
  { id: "p21", name: "Zul-Kifl", title: "Omonatdorlik", question: "Zul-Kifl alayhissalom qissasiga qaysi rasm mos keladi?", correct: "21_zul_kifl.jpeg", options: [{ label: "Tinch bog‘", img: "21_zul_kifl.jpeg" }, { label: "Bozor", img: "13_shuayb.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Dengiz", img: "14_muso.jpeg" }] },
  { id: "p22", name: "Zakariyo", title: "Duo va umid", question: "Zakariyo alayhissalom qissasiga qaysi rasm mos keladi?", correct: "22_zakariyo.jpeg", options: [{ label: "Mehrob va bog‘", img: "22_zakariyo.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Tuya", img: "5_solih.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }] },
  { id: "p23", name: "Yahyo", title: "Poklik va hikmat", question: "Yahyo alayhissalom qissasiga qaysi rasm mos keladi?", correct: "23_yahyo.jpeg", options: [{ label: "Daryo bo‘yi", img: "23_yahyo.jpeg" }, { label: "Mehrob", img: "22_zakariyo.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }, { label: "Saroy", img: "17_sulaymon.jpeg" }] },
  { id: "p24", name: "Iso", title: "Bashorat va shifo", question: "Iso alayhissalom qissasiga qaysi rasm mos keladi?", correct: "24_iso.jpeg", options: [{ label: "Zaytun daraxti", img: "24_iso.jpeg" }, { label: "Daryo bo‘yi", img: "23_yahyo.jpeg" }, { label: "Kema", img: "3_nuh.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }] },
  { id: "p25", name: "Muhammad ﷺ", title: "Rahmat payg‘ambari", question: "Muhammad ﷺ qissasiga qaysi rasm mos keladi?", correct: "25_muhammad.jpeg", options: [{ label: "Nurli masjid", img: "25_muhammad.jpeg" }, { label: "Ka’ba", img: "6_ibrohim.jpeg" }, { label: "Bog‘", img: "1_odam.jpeg" }, { label: "Quduq", img: "11_yusuf.jpeg" }] }
];
