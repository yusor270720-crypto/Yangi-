const MANNERS_QUESTIONS = [
  { q: "Ovqatlanishdan oldin qaysi so‘z aytiladi?", options: [
    { label: "Bismillah", img: "1_odam.jpeg", correct: true },
    { label: "Xayr", img: "2_idris.jpeg", correct: false },
    { label: "Kechirasiz", img: "3_nuh.jpeg", correct: false },
    { label: "Rahmat", img: "4_hud.jpeg", correct: false }
  ]},
  { q: "Ovqatlanib bo‘lgach qanday shukr aytiladi?", options: [
    { label: "Alhamdulillah", img: "1_odam.jpeg", correct: true },
    { label: "Astağfirulloh", img: "5_solih.jpeg", correct: false },
    { label: "Subhanalloh", img: "6_ibrohim.jpeg", correct: false },
    { label: "Assalomu alaykum", img: "7_lut.jpeg", correct: false }
  ]},
  { q: "Musulmon kishi ko‘rishganda qanday salom beradi?", options: [
    { label: "Assalomu alaykum", img: "25_muhammad.jpeg", correct: true },
    { label: "Tez o‘tib ketadi", img: "8_ismoil.jpeg", correct: false },
    { label: "Qarab turadi", img: "9_isho q.jpeg", correct: false },
    { label: "Indamaydi", img: "10_yaqub.jpeg", correct: false }
  ]},
  { q: "Salomga qanday javob qaytariladi?", options: [
    { label: "Vaalaykum assalom", img: "25_muhammad.jpeg", correct: true },
    { label: "Yana ko‘rishamiz", img: "11_yusuf.jpeg", correct: false },
    { label: "Bilmayman", img: "12_ayyub.jpeg", correct: false },
    { label: "Yo‘q", img: "13_shuayb.jpeg", correct: false }
  ]},
  { q: "Ota-onaga qanday munosabatda bo‘linadi?", options: [
    { label: "Hurmat va itoat", img: "6_ibrohim.jpeg", correct: true },
    { label: "Gap qaytarmoq", img: "14_muso.jpeg", correct: false },
    { label: "Eshitmaslik", img: "15_horun.jpeg", correct: false },
    { label: "Xafa qilish", img: "16_zulkifl.jpeg", correct: false }
  ]},
  { q: "Kattalarga qanday muomala qilinadi?", options: [
    { label: "Odob va ehtirom", img: "10_yaqub.jpeg", correct: true },
    { label: "Baqirish", img: "17_dovid.jpeg", correct: false },
    { label: "Masxara qilish", img: "18_sulaymon.jpeg", correct: false },
    { label: "Yo‘lini to‘sish", img: "19_ilyos.jpeg", correct: false }
  ]},
  { q: "Kichiklarga qanday munosabat kerak?", options: [
    { label: "Mehribonlik", img: "25_muhammad.jpeg", correct: true },
    { label: "Urmoq", img: "20_alyasa.jpeg", correct: false },
    { label: "Chetlatmoq", img: "21_yunus.jpeg", correct: false },
    { label: "Qo‘rqitmoq", img: "22_zakariyo.jpeg", correct: false }
  ]},
  { q: "Yolg‘on gapirish odoblimi?", options: [
    { label: "Yo‘q, rost gapirish kerak", img: "11_yusuf.jpeg", correct: true },
    { label: "Ha, hazil uchun", img: "23_yahyo.jpeg", correct: false },
    { label: "Ba’zan mumkin", img: "24_iso.jpeg", correct: false },
    { label: "Foyda bo‘lsa", img: "3_nuh.jpeg", correct: false }
  ]},
  { q: "Omonatga nima qilinadi?", options: [
    { label: "Vaqtida va butun qaytariladi", img: "25_muhammad.jpeg", correct: true },
    { label: "Ishlatib yuboriladi", img: "4_hud.jpeg", correct: false },
    { label: "Yashiriladi", img: "5_solih.jpeg", correct: false },
    { label: "Unutiladi", img: "7_lut.jpeg", correct: false }
  ]},
  { q: "Va’da berilganda nima qilinadi?", options: [
    { label: "Va’daga vafo qilinadi", img: "8_ismoil.jpeg", correct: true },
    { label: "Buziladi", img: "9_isho q.jpeg", correct: false },
    { label: "Kechiktiriladi", img: "12_ayyub.jpeg", correct: false },
    { label: "E’tiborsiz qoldiriladi", img: "13_shuayb.jpeg", correct: false }
  ]},
  { q: "Yordam bergan insonga nima deyiladi?", options: [
    { label: "Jazakallohu xoyron / Rahmat", img: "6_ibrohim.jpeg", correct: true },
    { label: "Yana ber", img: "14_muso.jpeg", correct: false },
    { label: "Kam", img: "15_horun.jpeg", correct: false },
    { label: "Indamay ketish", img: "16_zulkifl.jpeg", correct: false }
  ]},
  { q: "Birovni xafa qilib qo‘ysak nima qilamiz?", options: [
    { label: "Uzr so‘raymiz", img: "17_dovid.jpeg", correct: true },
    { label: "Qochib ketamiz", img: "18_sulaymon.jpeg", correct: false },
    { label: "Aybni boshqaga qo‘yamiz", img: "19_ilyos.jpeg", correct: false },
    { label: "Kulamiz", img: "20_alyasa.jpeg", correct: false }
  ]},
  { q: "Aksirganda nima deyiladi?", options: [
    { label: "Alhamdulillah", img: "1_odam.jpeg", correct: true },
    { label: "Subhanalloh", img: "2_idris.jpeg", correct: false },
    { label: "Xayr", img: "3_nuh.jpeg", correct: false },
    { label: "Bismillah", img: "4_hud.jpeg", correct: false }
  ]},
  { q: "Aksirgan odam «Alhamdulillah» desa nima deyiladi?", options: [
    { label: "Yarhamukalloh", img: "25_muhammad.jpeg", correct: true },
    { label: "Sog‘ bo‘ling", img: "5_solih.jpeg", correct: false },
    { label: "Nima bo‘ldi", img: "6_ibrohim.jpeg", correct: false },
    { label: "Jim", img: "7_lut.jpeg", correct: false }
  ]},
  { q: "Qaysi qo‘l bilan ovqat yeyish afzal?", options: [
    { label: "O‘ng qo‘l bilan", img: "25_muhammad.jpeg", correct: true },
    { label: "Chap qo‘l bilan", img: "8_ismoil.jpeg", correct: false },
    { label: "Ikkala qo‘l birga", img: "9_isho q.jpeg", correct: false },
    { label: "Farqi yo‘q", img: "10_yaqub.jpeg", correct: false }
  ]},
  { q: "Suvni qanday ichish odobdan?", options: [
    { label: "O‘tirib, 3 qultumda", img: "11_yusuf.jpeg", correct: true },
    { label: "Yugurib, bir nafasda", img: "12_ayyub.jpeg", correct: false },
    { label: "Yotib", img: "13_shuayb.jpeg", correct: false },
    { label: "Idishga puflab", img: "14_muso.jpeg", correct: false }
  ]},
  { q: "Tozalik iymonga bog‘liqmi?", options: [
    { label: "Ha, poklik iymonning yarmi", img: "15_horun.jpeg", correct: true },
    { label: "Yo‘q", img: "16_zulkifl.jpeg", correct: false },
    { label: "Faqat bayramda", img: "17_dovid.jpeg", correct: false },
    { label: "Faqat uyda", img: "18_sulaymon.jpeg", correct: false }
  ]},
  { q: "Ko‘chaga chiqindi tashlash mumkinmi?", options: [
    { label: "Yo‘q, qutiga tashlanadi", img: "19_ilyos.jpeg", correct: true },
    { label: "Ha, ko‘chaga", img: "20_alyasa.jpeg", correct: false },
    { label: "Daraxt tagiga", img: "21_yunus.jpeg", correct: false },
    { label: "Qo‘shni hovliga", img: "22_zakariyo.jpeg", correct: false }
  ]},
  { q: "O‘yinchoqlar bilan o‘ynab bo‘lgach nima qilinadi?", options: [
    { label: "Joyiga yig‘ishtiriladi", img: "23_yahyo.jpeg", correct: true },
    { label: "Yerga sochib qo‘yiladi", img: "24_iso.jpeg", correct: false },
    { label: "Sindirib tashlanadi", img: "1_odam.jpeg", correct: false },
    { label: "Yashiriladi", img: "2_idris.jpeg", correct: false }
  ]},
  { q: "Kitob va Qur’onga qanday munosabatda bo‘linadi?", options: [
    { label: "Ehtiyotlab, toza qo‘lda", img: "25_muhammad.jpeg", correct: true },
    { label: "Yerga qo‘yib", img: "3_nuh.jpeg", correct: false },
    { label: "Varaqlarini buklab", img: "4_hud.jpeg", correct: false },
    { label: "Ustiga o‘tirib", img: "5_solih.jpeg", correct: false }
  ]},
  { q: "Dars vaqtida ustoz gapirganda nima qilinadi?", options: [
    { label: "Diqqat bilan tinglanadi", img: "6_ibrohim.jpeg", correct: true },
    { label: "Gaplashiladi", img: "7_lut.jpeg", correct: false },
    { label: "Telefon o‘ynaladi", img: "8_ismoil.jpeg", correct: false },
    { label: "Chiqib ketiladi", img: "9_isho q.jpeg", correct: false }
  ]},
  { q: "Savol berish uchun nima qilinadi?", options: [
    { label: "Qo‘l ko‘tarib ruxsat so‘raladi", img: "10_yaqub.jpeg", correct: true },
    { label: "Gap bo‘linadi", img: "11_yusuf.jpeg", correct: false },
    { label: "Qichqiriladi", img: "12_ayyub.jpeg", correct: false },
    { label: "Parta uriladi", img: "13_shuayb.jpeg", correct: false }
  ]},
  { q: "Do‘stlar bilan nima qilish yaxshi?", options: [
    { label: "Baham ko‘rish va yordamlashish", img: "14_muso.jpeg", correct: true },
    { label: "Xasis bo‘lish", img: "15_horun.jpeg", correct: false },
    { label: "Urishish", img: "16_zulkifl.jpeg", correct: false },
    { label: "G‘iybat qilish", img: "17_dovid.jpeg", correct: false }
  ]},
  { q: "G‘azab kelganda nima qilish tavsiya etiladi?", options: [
    { label: "Sokin bo‘lish, tahorat olish", img: "18_sulaymon.jpeg", correct: true },
    { label: "Narsalarni otish", img: "19_ilyos.jpeg", correct: false },
    { label: "Haqorat qilish", img: "20_alyasa.jpeg", correct: false },
    { label: "Arazlab yurish", img: "21_yunus.jpeg", correct: false }
  ]},
  { q: "Sabr qilish qanday fazilat?", options: [
    { label: "Eng go‘zal fazilat", img: "12_ayyub.jpeg", correct: true },
    { label: "Zaiflik", img: "22_zakariyo.jpeg", correct: false },
    { label: "Keraksiz odat", img: "23_yahyo.jpeg", correct: false },
    { label: "Xato", img: "24_iso.jpeg", correct: false }
  ]},
  { q: "Birovning gapini bo‘lish mumkinmi?", options: [
    { label: "Yo‘q, oxirigacha eshitiladi", img: "25_muhammad.jpeg", correct: true },
    { label: "Ha, har doim", img: "1_odam.jpeg", correct: false },
    { label: "Baland ovozda", img: "2_idris.jpeg", correct: false },
    { label: "Ko‘p gapirish kerak", img: "3_nuh.jpeg", correct: false }
  ]},
  { q: "Eshikni taqillatish odobi qanday?", options: [
    { label: "3 martagacha muloyim taqillatish", img: "4_hud.jpeg", correct: true },
    { label: "Tepib ochish", img: "5_solih.jpeg", correct: false },
    { label: "To‘xtovsiz urish", img: "6_ibrohim.jpeg", correct: false },
    { label: "So‘ramay kirish", img: "7_lut.jpeg", correct: false }
  ]},
  { q: "Mezbon bo‘lganda mehmonni qanday kutib olinadi?", options: [
    { label: "Ochq yuz va hurmat bilan", img: "8_ismoil.jpeg", correct: true },
    { label: "Qovoq solib", img: "9_isho q.jpeg", correct: false },
    { label: "Eshikni ochmay", img: "10_yaqub.jpeg", correct: false },
    { label: "Tez ketishini so‘rab", img: "11_yusuf.jpeg", correct: false }
  ]},
  { q: "Mehmonga borganda nima qilinadi?", options: [
    { label: "Odobli o‘tirish, berilganini yeyish", img: "12_ayyub.jpeg", correct: true },
    { label: "Hamma narsani titish", img: "13_shuayb.jpeg", correct: false },
    { label: "Injiqlik qilish", img: "14_muso.jpeg", correct: false },
    { label: "Xonalarni ko‘rish", img: "15_horun.jpeg", correct: false }
  ]},
  { q: "Qo‘shniga qanday munosabatda bo‘linadi?", options: [
    { label: "Yaxshilik va ozor bermaslik", img: "16_zulkifl.jpeg", correct: true },
    { label: "Shovqin solish", img: "17_dovid.jpeg", correct: false },
    { label: "Arazlash", img: "18_sulaymon.jpeg", correct: false },
    { label: "E’tiborsizlik", img: "19_ilyos.jpeg", correct: false }
  ]},
  { q: "Hayvonlarga qanday qaraladi?", options: [
    { label: "Rahm-shafqat, suv va yem berib", img: "20_alyasa.jpeg", correct: true },
    { label: "Tosh otib", img: "21_yunus.jpeg", correct: false },
    { label: "Qiynab", img: "22_zakariyo.jpeg", correct: false },
    { label: "Och qoldirib", img: "23_yahyo.jpeg", correct: false }
  ]},
  { q: "Daraxt va gullarga nima qilinadi?", options: [
    { label: "Asrab-avaylab, sug‘oriladi", img: "24_iso.jpeg", correct: true },
    { label: "Shoxlari sindiriladi", img: "1_odam.jpeg", correct: false },
    { label: "Yulib olinadi", img: "2_idris.jpeg", correct: false },
    { label: "Payhon qilinadi", img: "3_nuh.jpeg", correct: false }
  ]},
  { q: "Uxlashdan oldin nima qilinadi?", options: [
    { label: "Duo o‘qib, o‘ng yonboshda yotish", img: "25_muhammad.jpeg", correct: true },
    { label: "Telefon ko‘rib uxlash", img: "4_hud.jpeg", correct: false },
    { label: "Janjallashib yotish", img: "5_solih.jpeg", correct: false },
    { label: "Chiroqni o‘chirmay qo‘yish", img: "6_ibrohim.jpeg", correct: false }
  ]},
  { q: "Uyg‘onganda birinchi nima qilinadi?", options: [
    { label: "Shukr duosi o‘qiladi", img: "7_lut.jpeg", correct: true },
    { label: "Arazlanadi", img: "8_ismoil.jpeg", correct: false },
    { label: "Yana yotaveriladi", img: "9_isho q.jpeg", correct: false },
    { label: "Baqiriladi", img: "10_yaqub.jpeg", correct: false }
  ]},
  { q: "Navbat kutish odobi qanday?", options: [
    { label: "Sabr bilan navbatni kutish", img: "11_yusuf.jpeg", correct: true },
    { label: "Oldinga o‘tib olish", img: "12_ayyub.jpeg", correct: false },
    { label: "Itarish", img: "13_shuayb.jpeg", correct: false },
    { label: "Janjal qilish", img: "14_muso.jpeg", correct: false }
  ]},
  { q: "Birovning narsasini ruxsatsiz olish mumkinmi?", options: [
    { label: "Yo‘q, ruxsat so‘raladi", img: "15_horun.jpeg", correct: true },
    { label: "Ha, vaqtincha", img: "16_zulkifl.jpeg", correct: false },
    { label: "Kichik bo‘lsa", img: "17_dovid.jpeg", correct: false },
    { label: "Yashirincha", img: "18_sulaymon.jpeg", correct: false }
  ]},
  { q: "Xato qilgan odamga nima deyiladi?", options: [
    { label: "Yumshoq nasihat qilinadi", img: "19_ilyos.jpeg", correct: true },
    { label: "Masxara qilinadi", img: "20_alyasa.jpeg", correct: false },
    { label: "Yomon ko‘riladi", img: "21_yunus.jpeg", correct: false },
    { label: "Uriladi", img: "22_zakariyo.jpeg", correct: false }
  ]},
  { q: "Kamtarlik qanday sifat?", options: [
    { label: "Yaxshi va ulug‘ sifat", img: "23_yahyo.jpeg", correct: true },
    { label: "Yomon sifat", img: "24_iso.jpeg", correct: false },
    { label: "Kibr", img: "1_odam.jpeg", correct: false },
    { label: "Qo‘rqoqlik", img: "2_idris.jpeg", correct: false }
  ]},
  { q: "Kibrlanish nega yomon?", options: [
    { label: "Odamlarni past ko‘rsatadi", img: "3_nuh.jpeg", correct: true },
    { label: "Hurmat oshiradi", img: "4_hud.jpeg", correct: false },
    { label: "Do‘st ko‘paytiradi", img: "5_solih.jpeg", correct: false },
    { label: "Foyda beradi", img: "6_ibrohim.jpeg", correct: false }
  ]},
  { q: "Iloji boricha qanday gapirish kerak?", options: [
    { label: "Chiroyli va rost gapirish", img: "25_muhammad.jpeg", correct: true },
    { label: "Dag‘al gapirish", img: "7_lut.jpeg", correct: false },
    { label: "Yolg‘on qo‘shib", img: "8_ismoil.jpeg", correct: false },
    { label: "G‘iybat bilan", img: "9_isho q.jpeg", correct: false }
  ]},
  { q: "Masjidda o‘zini qanday tutish kerak?", options: [
    { label: "Sokin va hurmat bilan", img: "10_yaqub.jpeg", correct: true },
    { label: "Yugurib o‘ynash", img: "11_yusuf.jpeg", correct: false },
    { label: "Baland kulish", img: "12_ayyub.jpeg", correct: false },
    { label: "Shovqin solish", img: "13_shuayb.jpeg", correct: false }
  ]},
  { q: "Namozga tayyorlanishda nima qilinadi?", options: [
    { label: "Tahorat olinadi, toza kiyiladi", img: "14_muso.jpeg", correct: true },
    { label: "Shoshilib kiriladi", img: "15_horun.jpeg", correct: false },
    { label: "E’tiborsiz qilinadi", img: "16_zulkifl.jpeg", correct: false },
    { label: "Chalg‘iniladi", img: "17_dovid.jpeg", correct: false }
  ]},
  { q: "Rizqni isrof qilish mumkinmi?", options: [
    { label: "Yo‘q, isrof man etiladi", img: "18_sulaymon.jpeg", correct: true },
    { label: "Ha, ko‘p bo‘lsa", img: "19_ilyos.jpeg", correct: false },
    { label: "Nonni tashlash mumkin", img: "20_alyasa.jpeg", correct: false },
    { label: "Suvni ochiq qoldirish", img: "21_yunus.jpeg", correct: false }
  ]},
  { q: "Vaqtni qanday o‘tkazish foydali?", options: [
    { label: "Ilm, ibodat va foydali mashg‘ulot", img: "22_zakariyo.jpeg", correct: true },
    { label: "Bekorchi narsalarga", img: "23_yahyo.jpeg", correct: false },
    { label: "Vaqtni cho‘zib", img: "24_iso.jpeg", correct: false },
    { label: "E’tiborsiz", img: "1_odam.jpeg", correct: false }
  ]},
  { q: "Birov yiqilsa yoki qiynalsa nima qilinadi?", options: [
    { label: "Darhol yordam beriladi", img: "25_muhammad.jpeg", correct: true },
    { label: "Kulinadi", img: "2_idris.jpeg", correct: false },
    { label: "O‘tib ketiladi", img: "3_nuh.jpeg", correct: false },
    { label: "Videoga olinadi", img: "4_hud.jpeg", correct: false }
  ]},
  { q: "Tuhmat va g‘iybatdan nima qilinadi?", options: [
    { label: "Uzoq turiladi", img: "5_solih.jpeg", correct: true },
    { label: "Tarqatiladi", img: "6_ibrohim.jpeg", correct: false },
    { label: "Qo‘shib aytiladi", img: "7_lut.jpeg", correct: false },
    { label: "Eshitib yuriladi", img: "8_ismoil.jpeg", correct: false }
  ]},
  { q: "O‘rtoqning yutug‘iga qanday qaraladi?", options: [
    { label: "Quvonib, tabriklanadi", img: "9_isho q.jpeg", correct: true },
    { label: "Hasad qilinadi", img: "10_yaqub.jpeg", correct: false },
    { label: "Kamaytiriladi", img: "11_yusuf.jpeg", correct: false },
    { label: "Arazlanadi", img: "12_ayyub.jpeg", correct: false }
  ]},
  { q: "Yaxshi ko‘rgan narsani boshqaga ilinish qanday?", options: [
    { label: "Saxovat va mehr belgisi", img: "13_shuayb.jpeg", correct: true },
    { label: "Xato", img: "14_muso.jpeg", correct: false },
    { label: "Zarar", img: "15_horun.jpeg", correct: false },
    { label: "Shart emas", img: "16_zulkifl.jpeg", correct: false }
  ]},
  { q: "Xonaga kirishda nima qilinadi?", options: [
    { label: "Salom berib kiriladi", img: "17_dovid.jpeg", correct: true },
    { label: "Indamay kiriladi", img: "18_sulaymon.jpeg", correct: false },
    { label: "Yugurib kiriladi", img: "19_ilyos.jpeg", correct: false },
    { label: "Eshikni qattiq yopiladi", img: "20_alyasa.jpeg", correct: false }
  ]},
  { q: "Eng go‘zal axloq namunasini kimdan olamiz?", options: [
    { label: "Muhammad ﷺ dan", img: "25_muhammad.jpeg", correct: true },
    { label: "Tasodifiy filmdan", img: "21_yunus.jpeg", correct: false },
    { label: "Hech kimdan", img: "22_zakariyo.jpeg", correct: false },
    { label: "Faqat o‘yindan", img: "23_yahyo.jpeg", correct: false }
  ]}
];
