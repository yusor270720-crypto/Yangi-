const PROPHETS = [
  { id: 1, name: "Odam alayhissalom", label: "Bog‘", img: "assets/1_odam.jpeg", q: "Odam alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 2, name: "Idris alayhissalom", label: "Qalam", img: "assets/2_idris.jpeg", q: "Idris alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 3, name: "Nuh alayhissalom", label: "Kema", img: "assets/3_nuh.jpeg", q: "Nuh alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 4, name: "Hud alayhissalom", label: "Ustunlar", img: "assets/4_hud.jpeg", q: "Hud alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 5, name: "Solih alayhissalom", label: "Tuya", img: "assets/5_solih.jpeg", q: "Solih alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 6, name: "Ibrohim alayhissalom", label: "Ka’ba", img: "assets/6_ibrohim.jpeg", q: "Ibrohim alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 7, name: "Lut alayhissalom", label: "Shahar", img: "assets/7_lut.jpeg", q: "Lut alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 8, name: "Ismoil alayhissalom", label: "Zamzam", img: "assets/8_ismoil.jpeg", q: "Ismoil alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 9, name: "Ishoq alayhissalom", label: "Chodir", img: "assets/9_ishoq.jpeg", q: "Ishoq alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 10, name: "Yaqub alayhissalom", label: "Yusufning ko'ylagi", img: "assets/10_yaqub.jpeg", q: "Yaqub alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 11, name: "Yusuf alayhissalom", label: "Quduq", img: "assets/11_yusuf.jpeg", q: "Yusuf alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 12, name: "Ayyub alayhissalom", label: "Buloq", img: "assets/12_ayyub.jpeg", q: "Ayyub alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 13, name: "Shuayb alayhissalom", label: "Tarozi", img: "assets/13_shuayb.jpeg", q: "Shuayb alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 14, name: "Muso alayhissalom", label: "Dengiz", img: "assets/14_muso.jpeg", q: "Muso alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 15, name: "Horun alayhissalom", label: "Bitik", img: "assets/15_horun.jpeg", q: "Horun alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 16, name: "Dovud alayhissalom", label: "Sovut", img: "assets/16_dovud.jpeg", q: "Dovud alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 17, name: "Sulaymon alayhissalom", label: "saroy va hudhud", img: "assets/17_sulaymon.jpeg", q: "Sulaymon alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 18, name: "Ilyos alayhissalom", label: "Tog'", img: "assets/18_ilyos.jpeg", q: "Ilyos alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 19, name: "Al-Yasa alayhissalom", label: "zaytun bog'lari", img: "assets/19_al_yasa.jpeg", q: "Al-Yasa alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 20, name: "Yunus alayhissalom", label: "kit", img: "assets/20_yunus.jpeg", q: " Yunus alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 21, name: "Zulkifl alayhissalom", label: "adolat tarozisi", img: "assets/21_zul_kifl.jpeg", q: "Zulkifl alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 22, name: "Zakariyo alayhissalom", label: "Mehrob", img: "assets/22_zakariyo.jpeg", q: "Zakariyo alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 23, name: "Yahyo alayhissalom", label: "hikmat", img: "assets/23_yahyo.jpeg", q: "Yahyo alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 24, name: "Iso alayhissalom", label: "chaqaloq", img: "assets/24_iso.jpeg", q: "Iso alayhissalom qissasiga qaysi rasm mos keladi?" },
  { id: 25, name: "Muhammad sallallohu alayhi vasallam", label: "qur'on", img: "assets/25_muhammad.jpeg", q: "Muhammad sallallohu alayhi vasallam qissalariga qaysi rasm mos keladi?" }
];

const PRAYERS = [
  { name: "Bomdod", desc: "Tong yorishgandan quyosh chiqishidan oldingacha.", img: "assets/bomdod.jpeg" },
  { name: "Peshin", desc: "Quyosh zavoldan o‘tgandan keyin boshlanadi.", img: "assets/peshin.jpeg" },
  { name: "Asr", desc: "Kunning ikkinchi yarmidagi namoz vaqti.", img: "assets/asr.jpeg" },
  { name: "Shom", desc: "Quyosh botishi bilan kiradi.", img: "assets/shom.jpeg" },
  { name: "Xufton", desc: "Shom shafag‘i yo‘qolgach kiradi.", img: "assets/xufton.jpeg" }
];

const PILLARS = [
  { id: "shahodat", name: "Shahodat", desc: "Alloh yagona ekaniga va Muhammad sallallohu alayhi vasallam Uning rasuli ekaniga guvohlik berish.", img: "assets/shahodat.jpeg" },
  { id: "namoz", name: "Namoz", desc: "Har kuni besh vaqt namozni ado etish.", img: "assets/namoz.jpeg" },
  { id: "zakot", name: "Zakot", desc: "Muhtojlarga yordam va sadaqa berish.", img: "assets/zakot.jpeg" },
  { id: "roza", name: "Ro‘za", desc: "Ramazon oyida ro‘za tutish.", img: "assets/roza.jpeg" },
  { id: "haj", name: "Haj", desc: "Qodir bo‘lganda Ka’bani ziyorat qilish.", img: "assets/haj.jpeg" }
];

const MANNERS = [
  {
    id: 1,
    q: "Ovqatlanishdan oldin qaysi so‘z aytiladi?",
    options: [
      { label: "Bismillah", voice: "Bismillah", ok: true, img: "assets/1_odam.jpeg" },
      { label: "Xayr", voice: "Xayr", ok: false, img: "assets/2_idris.jpeg" },
      { label: "Kechirasiz", voice: "Kechirasiz", ok: false, img: "assets/3_nuh.jpeg" },
      { label: "Rahmat", voice: "Rahmat", ok: false, img: "assets/4_hud.jpeg" }
    ]
  },
  {
    id: 2,
    q: "Kattalarni ko‘rganda nima qilish kerak?",
    options: [
      { label: "Salom berish", voice: "Salom berish", ok: true, img: "assets/6_ibrohim.jpeg" },
      { label: "Indamay turish", voice: "Indamay turish", ok: false, img: "assets/7_lut.jpeg" },
      { label: "Qochib ketish", voice: "Qochib ketish", ok: false, img: "assets/8_ismoil.jpeg" },
      { label: "Baqirish", voice: "Baqirish", ok: false, img: "assets/9_ishoq.jpeg" }
    ]
  },
  {
    id: 3,
    q: "Birov yaxshilik qilsa nima deymiz?",
    options: [
      { label: "Rahmat", voice: "Rahmat", ok: true, img: "assets/10_yaqub.jpeg" },
      { label: "Kerak emas", voice: "Kerak emas", ok: false, img: "assets/11_yusuf.jpeg" },
      { label: "Indamay o‘tish", voice: "Indamay o‘tish", ok: false, img: "assets/12_ayyub.jpeg" },
      { label: "Yana ber", voice: "Yana ber", ok: false, img: "assets/13_shuayb.jpeg" }
    ]
  },
  {
    id: 4,
    q: "Uyqudan uyg‘onganda nima qilish yaxshi?",
    options: [
      { label: "Duo o‘qish", voice: "Duo o‘qish", ok: true, img: "assets/uygonganda.jpeg" },
      { label: "Yig‘lash", voice: "Yig‘lash", ok: false, img: "assets/14_muso.jpeg" },
      { label: "G‘azablanish", voice: "G‘azablanish", ok: false, img: "assets/15_horun.jpeg" },
      { label: "To‘polon qilish", voice: "To‘polon qilish", ok: false, img: "assets/16_zulkifl.jpeg" }
    ]
  },
  {
    id: 5,
    q: "Ota-onamiz chaqirsa qanday javob beramiz?",
    options: [
      { label: "Labbay", voice: "Labbay", ok: true, img: "assets/17_dovud.jpeg" },
      { label: "Hozir emas", voice: "Hozir emas", ok: false, img: "assets/18_sulaymon.jpeg" },
      { label: "Eshitmadim", voice: "Eshitmadim", ok: false, img: "assets/19_ilyos.jpeg" },
      { label: "Indamay turish", voice: "Indamay turish", ok: false, img: "assets/20_alyasa.jpeg" }
    ]
  },
  {
    id: 6,
    q: "Xato qilib qo‘ysak nima deymiz?",
    options: [
      { label: "Kechirasiz", voice: "Kechirasiz", ok: true, img: "assets/21_yunus.jpeg" },
      { label: "Men emas", voice: "Men emas", ok: false, img: "assets/22_zakariyo.jpeg" },
      { label: "Yashirinish", voice: "Yashirinish", ok: false, img: "assets/23_yahyo.jpeg" },
      { label: "Jahl qilish", voice: "Jahl qilish", ok: false, img: "assets/24_iso.jpeg" }
    ]
  },
  {
    id: 7,
    q: "Ovqatlanib bo‘lgach nima deyiladi?",
    options: [
      { label: "Alhamdulillah", voice: "Alhamdulillah", ok: true, img: "assets/25_muhammad.jpeg" },
      { label: "Xayrli tun", voice: "Xayrli tun", ok: false, img: "assets/xufton.jpeg" },
      { label: "Assalomu alaykum", voice: "Assalomu alaykum", ok: false, img: "assets/bomdod.jpeg" },
      { label: "Hech narsa", voice: "Hech narsa", ok: false, img: "assets/asr.jpeg" }
    ]
  },
  {
    id: 8,
    q: "O‘yinchoqlar bilan o‘ynab bo‘lgach nima qilamiz?",
    options: [
      { label: "Yig‘ishtiramiz", voice: "Yig‘ishtiramiz", ok: true, img: "assets/peshin.jpeg" },
      { label: "Sochib ketamiz", voice: "Sochib ketamiz", ok: false, img: "assets/shom.jpeg" },
      { label: "Sindiramiz", voice: "Sindiramiz", ok: false, img: "assets/4_hud.jpeg" },
      { label: "Tepib ketamiz", voice: "Tepib ketamiz", ok: false, img: "assets/5_solih.jpeg" }
    ]
  },
  {
    id: 9,
    q: "Aksa urganda nima deymiz?",
    options: [
      { label: "Alhamdulillah", voice: "Alhamdulillah", ok: true, img: "assets/12_ayyub.jpeg" },
      { label: "Bismillah", voice: "Bismillah", ok: false, img: "assets/1_odam.jpeg" },
      { label: "Xayr", voice: "Xayr", ok: false, img: "assets/2_idris.jpeg" },
      { label: "Salom", voice: "Salom", ok: false, img: "assets/3_nuh.jpeg" }
    ]
  },
  {
    id: 10,
    q: "Do‘stimiz yordam so‘rasa nima qilamiz?",
    options: [
      { label: "Yordam beramiz", voice: "Yordam beramiz", ok: true, img: "assets/zakot.jpeg" },
      { label: "Kulib ketamiz", voice: "Kulib ketamiz", ok: false, img: "assets/7_lut.jpeg" },
      { label: "Indamaymiz", voice: "Indamaymiz", ok: false, img: "assets/8_ismoil.jpeg" },
      { label: "Rad etamiz", voice: "Rad etamiz", ok: false, img: "assets/9_ishoq.jpeg" }
    ]
  }
];
