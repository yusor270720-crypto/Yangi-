const MANNERS = [
  {
    "id": 1,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanishdan oldin qaysi so‘z aytiladi?",
    "options": [
      {
        "label": "Bismillah",
        "voice": "Bismillah",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 2,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanib bo‘lgach nima deyiladi?",
    "options": [
      {
        "label": "Alhamdulillah",
        "voice": "Alhamdulillah",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Xayrli tun",
        "voice": "Xayrli tun",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Salom",
        "voice": "Salom",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Hech narsa",
        "voice": "Hech narsa",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 3,
    "topic": "Ovqatlanish odobi",
    "q": "O‘ng qo‘l bilan nima qilinadi?",
    "options": [
      {
        "label": "Ovqatlaniladi",
        "voice": "Ovqatlaniladi",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Tepiladi",
        "voice": "Tepiladi",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Uriladi",
        "voice": "Uriladi",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yashiriladi",
        "voice": "Yashiriladi",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 4,
    "topic": "Ovqatlanish odobi",
    "q": "Dasturxonga qanday o‘tiriladi?",
    "options": [
      {
        "label": "To‘g‘ri va odob bilan",
        "voice": "To‘g‘ri va odob bilan",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Yotib",
        "voice": "Yotib",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Sakrab",
        "voice": "Sakrab",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 5,
    "topic": "Ovqatlanish odobi",
    "q": "Og‘izda luqma bor paytda nima qilinadi?",
    "options": [
      {
        "label": "Gapirilmaydi",
        "voice": "Gapirilmaydi",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Baqiriladi",
        "voice": "Baqiriladi",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Kulib yuboriladi",
        "voice": "Kulib yuboriladi",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Hushtak chalinadi",
        "voice": "Hushtak chalinadi",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 6,
    "topic": "Ovqatlanish odobi",
    "q": "O‘z oldidan olish qoidasi qanday?",
    "options": [
      {
        "label": "Oldindagidan olinadi",
        "voice": "Oldindagidan olinadi",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Boshqaning kosasiga qo‘l solinadi",
        "voice": "Boshqaning kosasiga qo‘l solinadi",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Eng kattasi tortib olinadi",
        "voice": "Eng kattasi tortib olinadi",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Sochiladi",
        "voice": "Sochiladi",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 7,
    "topic": "Ovqatlanish odobi",
    "q": "Suvni qanday ichish kerak?",
    "options": [
      {
        "label": "O‘tirib, 3 yutumda",
        "voice": "O‘tirib, 3 yutumda",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Bir ko‘tarishda",
        "voice": "Bir ko‘tarishda",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Qaytib",
        "voice": "Qaytib",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 8,
    "topic": "Ovqatlanish odobi",
    "q": "Nonni hurmat qilish deganda nima tushuniladi?",
    "options": [
      {
        "label": "Yerga tashlamaslik",
        "voice": "Yerga tashlamaslik",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "O‘ynash",
        "voice": "O‘ynash",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yirtish",
        "voice": "Yirtish",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Boshqaga otish",
        "voice": "Boshqaga otish",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 9,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatni isrof qilsak nima bo‘ladi?",
    "options": [
      {
        "label": "Yaxshi emas, kam olinadi",
        "voice": "Yaxshi emas, kam olinadi",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Ko‘p tashlanadi",
        "voice": "Ko‘p tashlanadi",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Tepiladi",
        "voice": "Tepiladi",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Yashiriladi",
        "voice": "Yashiriladi",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 10,
    "topic": "Ovqatlanish odobi",
    "q": "Mehmon bilan ovqatlanganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Xushmuomala",
        "voice": "Xushmuomala",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Xafa",
        "voice": "Xafa",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Qovog‘i soliq",
        "voice": "Qovog‘i soliq",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Indamas",
        "voice": "Indamas",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 11,
    "topic": "Salomlashish odobi",
    "q": "Kattalarni ko‘rganda nima qilish kerak?",
    "options": [
      {
        "label": "Salom berish",
        "voice": "Salom berish",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Indamay turish",
        "voice": "Indamay turish",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Qochib ketish",
        "voice": "Qochib ketish",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Baqirish",
        "voice": "Baqirish",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 12,
    "topic": "Salomlashish odobi",
    "q": "Uyga kirganda qanday so‘z aytiladi?",
    "options": [
      {
        "label": "Assalomu alaykum",
        "voice": "Assalomu alaykum",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 13,
    "topic": "Salomlashish odobi",
    "q": "Salomga qanday javob beriladi?",
    "options": [
      {
        "label": "Vaalaykum assalom",
        "voice": "Vaalaykum assalom",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Bilmayman",
        "voice": "Bilmayman",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Ket",
        "voice": "Ket",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yo‘q",
        "voice": "Yo‘q",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 14,
    "topic": "Salomlashish odobi",
    "q": "Ustozni ko‘rganda nima qilamiz?",
    "options": [
      {
        "label": "Salom berib hurmat qilamiz",
        "voice": "Salom berib hurmat qilamiz",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Orqa o‘giramiz",
        "voice": "Orqa o‘giramiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Shovqin solamiz",
        "voice": "Shovqin solamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Gap bermaymiz",
        "voice": "Gap bermaymiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 15,
    "topic": "Salomlashish odobi",
    "q": "Do‘stimiz bilan ko‘rishganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Tabassum bilan salomlashamiz",
        "voice": "Tabassum bilan salomlashamiz",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Qovoq uyyamiz",
        "voice": "Qovoq uyyamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Turtamiz",
        "voice": "Turtamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 16,
    "topic": "Salomlashish odobi",
    "q": "Xayrlashayotganda nima deymiz?",
    "options": [
      {
        "label": "Allohga omonat",
        "voice": "Allohga omonat",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Yana ko‘rishguncha yo‘q",
        "voice": "Yana ko‘rishguncha yo‘q",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Jim ketamiz",
        "voice": "Jim ketamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Qichqiramiz",
        "voice": "Qichqiramiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 17,
    "topic": "Salomlashish odobi",
    "q": "Qo‘shnini ko‘rganda nima qilamiz?",
    "options": [
      {
        "label": "Salom beramiz",
        "voice": "Salom beramiz",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Yashirinamiz",
        "voice": "Yashirinamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Eshikni yopamiz",
        "voice": "Eshikni yopamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Tosh otamiz",
        "voice": "Tosh otamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 18,
    "topic": "Salomlashish odobi",
    "q": "Kichik bolaga ham salom berish mumkinmi?",
    "options": [
      {
        "label": "Ha, albatta",
        "voice": "Ha, albatta",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yo‘q, mumkin emas",
        "voice": "Yo‘q, mumkin emas",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Faqat uyda",
        "voice": "Faqat uyda",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Faqat bayramda",
        "voice": "Faqat bayramda",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 19,
    "topic": "Salomlashish odobi",
    "q": "Telefonni olganda odob qanday?",
    "options": [
      {
        "label": "Assalomu alaykum deyish",
        "voice": "Assalomu alaykum deyish",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Kim u?",
        "voice": "Kim u?",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Jim turish",
        "voice": "Jim turish",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "O‘chirib qo‘yish",
        "voice": "O‘chirib qo‘yish",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 20,
    "topic": "Salomlashish odobi",
    "q": "Masjidga kirganda qanday odob saqlanadi?",
    "options": [
      {
        "label": "Sokin va odobli bo‘lish",
        "voice": "Sokin va odobli bo‘lish",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Yugurish",
        "voice": "Yugurish",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Baqirish",
        "voice": "Baqirish",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "O‘yinchoq otish",
        "voice": "O‘yinchoq otish",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 21,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-onamiz chaqirsa qanday javob beramiz?",
    "options": [
      {
        "label": "Labbay",
        "voice": "Labbay",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Hozir emas",
        "voice": "Hozir emas",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Eshitmadim",
        "voice": "Eshitmadim",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Indamay turish",
        "voice": "Indamay turish",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 22,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-onaga qanday gapiramiz?",
    "options": [
      {
        "label": "Muloyim va hurmat bilan",
        "voice": "Muloyim va hurmat bilan",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Qo‘pol",
        "voice": "Qo‘pol",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Baqirib",
        "voice": "Baqirib",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Buyruq berib",
        "voice": "Buyruq berib",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 23,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Onamizga uyda qanday yordam beramiz?",
    "options": [
      {
        "label": "Narsalarni joyiga qo‘yamiz",
        "voice": "Narsalarni joyiga qo‘yamiz",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Sochib qo‘yamiz",
        "voice": "Sochib qo‘yamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Eshitmaymiz",
        "voice": "Eshitmaymiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 24,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Dadamiz ishdan kelsa nima qilamiz?",
    "options": [
      {
        "label": "Kutib olib salom beramiz",
        "voice": "Kutib olib salom beramiz",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Xonaga qochamiz",
        "voice": "Xonaga qochamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Eshikni qulflaymiz",
        "voice": "Eshikni qulflaymiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 25,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Bobo va buvimizga qanday munosabatda bo‘lamiz?",
    "options": [
      {
        "label": "E’tibor va mehr bilan",
        "voice": "E’tibor va mehr bilan",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Mensimay",
        "voice": "Mensimay",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Turtib",
        "voice": "Turtib",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Gapirmay",
        "voice": "Gapirmay",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 26,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Kattalar gapirayotganda nima qilamiz?",
    "options": [
      {
        "label": "Diqqat bilan tinglaymiz",
        "voice": "Diqqat bilan tinglaymiz",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Gapini bo‘lamiz",
        "voice": "Gapini bo‘lamiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Shovqin qilamiz",
        "voice": "Shovqin qilamiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 27,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Kattalardan oldin yurish odoblimi?",
    "options": [
      {
        "label": "Yo‘q, orqaroqda yoki yonma-yon",
        "voice": "Yo‘q, orqaroqda yoki yonma-yon",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Ha, itarib o‘tamiz",
        "voice": "Ha, itarib o‘tamiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yugurib yiqitamiz",
        "voice": "Yugurib yiqitamiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "To‘sib turamiz",
        "voice": "To‘sib turamiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 28,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-onamiz duo qilsa nima deymiz?",
    "options": [
      {
        "label": "Omin",
        "voice": "Omin",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Kerakmas",
        "voice": "Kerakmas",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Bo‘ldi",
        "voice": "Bo‘ldi",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 29,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ularning ruxsatisiz narsa olish mumkinmi?",
    "options": [
      {
        "label": "Yo‘q, avval so‘raymiz",
        "voice": "Yo‘q, avval so‘raymiz",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Ha, yashirincha",
        "voice": "Ha, yashirincha",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Ha, o‘g‘irlab",
        "voice": "Ha, o‘g‘irlab",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Ha, sindirib",
        "voice": "Ha, sindirib",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 30,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Kasal bo‘lgan yaqinimizni qanday ko‘ramiz?",
    "options": [
      {
        "label": "Hol so‘rab, duo qilamiz",
        "voice": "Hol so‘rab, duo qilamiz",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Kirmaymiz",
        "voice": "Kirmaymiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Bezovta qilamiz",
        "voice": "Bezovta qilamiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 31,
    "topic": "Shukr va uzr so‘rash",
    "q": "Birov yaxshilik qilsa nima deymiz?",
    "options": [
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Kerak emas",
        "voice": "Kerak emas",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Indamay o‘tish",
        "voice": "Indamay o‘tish",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Yana ber",
        "voice": "Yana ber",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 32,
    "topic": "Shukr va uzr so‘rash",
    "q": "Xato qilib qo‘ysak nima deymiz?",
    "options": [
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Men emas",
        "voice": "Men emas",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Yashirinish",
        "voice": "Yashirinish",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Jahl qilish",
        "voice": "Jahl qilish",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 33,
    "topic": "Shukr va uzr so‘rash",
    "q": "Aksa urganda nima deymiz?",
    "options": [
      {
        "label": "Alhamdulillah",
        "voice": "Alhamdulillah",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Bismillah",
        "voice": "Bismillah",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Salom",
        "voice": "Salom",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 34,
    "topic": "Shukr va uzr so‘rash",
    "q": "Birov aksa urganda nima deyiladi?",
    "options": [
      {
        "label": "Yarhamukalloh",
        "voice": "Yarhamukalloh",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Jim",
        "voice": "Jim",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Qoch",
        "voice": "Qoch",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 35,
    "topic": "Shukr va uzr so‘rash",
    "q": "Yangi kiyim kiysak nima deymiz?",
    "options": [
      {
        "label": "Alhamdulillah, shukr",
        "voice": "Alhamdulillah, shukr",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Yomon",
        "voice": "Yomon",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Kichik",
        "voice": "Kichik",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Yoqmadi",
        "voice": "Yoqmadi",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 36,
    "topic": "Shukr va uzr so‘rash",
    "q": "Yomg‘ir yog‘sa qanday duo qilamiz?",
    "options": [
      {
        "label": "Foydali bo‘lsin deb so‘raymiz",
        "voice": "Foydali bo‘lsin deb so‘raymiz",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Yomonlaymiz",
        "voice": "Yomonlaymiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Qarg‘aymiz",
        "voice": "Qarg‘aymiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 37,
    "topic": "Shukr va uzr so‘rash",
    "q": "Xursand bo‘lganda kimga shukr aytamiz?",
    "options": [
      {
        "label": "Allohga",
        "voice": "Allohga",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Hech kimga",
        "voice": "Hech kimga",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Devorga",
        "voice": "Devorga",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Toshga",
        "voice": "Toshga",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 38,
    "topic": "Shukr va uzr so‘rash",
    "q": "Sovg‘a olsak nima qilamiz?",
    "options": [
      {
        "label": "Rahmat aytib xursand bo‘lamiz",
        "voice": "Rahmat aytib xursand bo‘lamiz",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Otib yuboramiz",
        "voice": "Otib yuboramiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Noliymiz",
        "voice": "Noliymiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 39,
    "topic": "Shukr va uzr so‘rash",
    "q": "Bilmagan narsamizni so‘rasak qanday so‘raymiz?",
    "options": [
      {
        "label": "Odob bilan so‘raymiz",
        "voice": "Odob bilan so‘raymiz",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Do‘q urib",
        "voice": "Do‘q urib",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Majburlab",
        "voice": "Majburlab",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Yig‘lab",
        "voice": "Yig‘lab",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 40,
    "topic": "Shukr va uzr so‘rash",
    "q": "Xatoni tan olish qanday sifat?",
    "options": [
      {
        "label": "Yaxshi va mardona sifat",
        "voice": "Yaxshi va mardona sifat",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Yomon",
        "voice": "Yomon",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Qo‘rqoqlik",
        "voice": "Qo‘rqoqlik",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Ayb",
        "voice": "Ayb",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 41,
    "topic": "Tozalik va tartib",
    "q": "O‘yinchoqlar bilan o‘ynab bo‘lgach nima qilamiz?",
    "options": [
      {
        "label": "Yig‘ishtiramiz",
        "voice": "Yig‘ishtiramiz",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Sochib ketamiz",
        "voice": "Sochib ketamiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Tepib ketamiz",
        "voice": "Tepib ketamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 42,
    "topic": "Tozalik va tartib",
    "q": "Ovqatdan oldin qo‘lni nima qilamiz?",
    "options": [
      {
        "label": "Yuvamiz",
        "voice": "Yuvamiz",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Artmasdan yeymiz",
        "voice": "Artmasdan yeymiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Kirlatamiz",
        "voice": "Kirlatamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 43,
    "topic": "Tozalik va tartib",
    "q": "Ko‘chaga chiqishdan oldin kiyim qanday bo‘ladi?",
    "options": [
      {
        "label": "Toza va tartibli",
        "voice": "Toza va tartibli",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Kir",
        "voice": "Kir",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yirtiq",
        "voice": "Yirtiq",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Nam",
        "voice": "Nam",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 44,
    "topic": "Tozalik va tartib",
    "q": "Chiqindi qayerga tashlanadi?",
    "options": [
      {
        "label": "Qutiga",
        "voice": "Qutiga",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Yerga",
        "voice": "Yerga",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Derazadan",
        "voice": "Derazadan",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Yo‘lakka",
        "voice": "Yo‘lakka",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 45,
    "topic": "Tozalik va tartib",
    "q": "Tishlarni qachon yuvamiz?",
    "options": [
      {
        "label": "Ertalab va kechqurun",
        "voice": "Ertalab va kechqurun",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Hech qachon",
        "voice": "Hech qachon",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Faqat bayramda",
        "voice": "Faqat bayramda",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Yiliga bir",
        "voice": "Yiliga bir",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 46,
    "topic": "Tozalik va tartib",
    "q": "Kitob va daftarlarga qanday qaraymiz?",
    "options": [
      {
        "label": "Ehtiyotlab, toza saqlaymiz",
        "voice": "Ehtiyotlab, toza saqlaymiz",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Chizamiz",
        "voice": "Chizamiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Buklaymiz",
        "voice": "Buklaymiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 47,
    "topic": "Tozalik va tartib",
    "q": "Xonani toza tutish kimga foyda?",
    "options": [
      {
        "label": "Hamma oila a’zolariga",
        "voice": "Hamma oila a’zolariga",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Hech kimga",
        "voice": "Hech kimga",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Faqat mushukka",
        "voice": "Faqat mushukka",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Faqat shamolga",
        "voice": "Faqat shamolga",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 48,
    "topic": "Tozalik va tartib",
    "q": "Hojaratxonadan chiqqach nima qilamiz?",
    "options": [
      {
        "label": "Qo‘lni sovunlab yuvamiz",
        "voice": "Qo‘lni sovunlab yuvamiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Yuvmasdan chiqamiz",
        "voice": "Yuvmasdan chiqamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Devorga artamiz",
        "voice": "Devorga artamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yuguramiz",
        "voice": "Yuguramiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 49,
    "topic": "Tozalik va tartib",
    "q": "Daraxt va gullarga nima qilamiz?",
    "options": [
      {
        "label": "Sug‘orib, asraymiz",
        "voice": "Sug‘orib, asraymiz",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yulamiz",
        "voice": "Yulamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Tepkilaymiz",
        "voice": "Tepkilaymiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 50,
    "topic": "Tozalik va tartib",
    "q": "Suvni tejash deganda nima tushuniladi?",
    "options": [
      {
        "label": "Jo‘mrakni ochiq qoldirmaslik",
        "voice": "Jo‘mrakni ochiq qoldirmaslik",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Oqizib qo‘yish",
        "voice": "Oqizib qo‘yish",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Sovurish",
        "voice": "Sovurish",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Sochish",
        "voice": "Sochish",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 51,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stimiz yordam so‘rasa nima qilamiz?",
    "options": [
      {
        "label": "Yordam beramiz",
        "voice": "Yordam beramiz",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Kulib ketamiz",
        "voice": "Kulib ketamiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Indamaymiz",
        "voice": "Indamaymiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Rad etamiz",
        "voice": "Rad etamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 52,
    "topic": "Do‘stlik va hamkorlik",
    "q": "O‘yinda navbatni qanday saqlaymiz?",
    "options": [
      {
        "label": "Navbat bilan o‘ynaymiz",
        "voice": "Navbat bilan o‘ynaymiz",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Tortib olamiz",
        "voice": "Tortib olamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Yig‘latamiz",
        "voice": "Yig‘latamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Itaramiz",
        "voice": "Itaramiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 53,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stimiz yiqilsa nima qilamiz?",
    "options": [
      {
        "label": "Turishga yordam beramiz",
        "voice": "Turishga yordam beramiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Masxara qilamiz",
        "voice": "Masxara qilamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 54,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Yaxshi ko‘rgan narsamizni bo‘lishish qanday?",
    "options": [
      {
        "label": "Saxovatli ish",
        "voice": "Saxovatli ish",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Baxillik",
        "voice": "Baxillik",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Zarar",
        "voice": "Zarar",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 55,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stimizga qanday laqab qo‘ymaymiz?",
    "options": [
      {
        "label": "Yomon laqab qo‘ymaymiz",
        "voice": "Yomon laqab qo‘ymaymiz",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Masxara qilamiz",
        "voice": "Masxara qilamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Kamsitamiz",
        "voice": "Kamsitamiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 56,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Birga rasm chizganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Qalamlarni baham ko‘ramiz",
        "voice": "Qalamlarni baham ko‘ramiz",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Tortamiz",
        "voice": "Tortamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 57,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Janjallashmaslik uchun nima qilamiz?",
    "options": [
      {
        "label": "Kechirimli va sabrli bo‘lamiz",
        "voice": "Kechirimli va sabrli bo‘lamiz",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 58,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Yangi bola kelsa nima qilamiz?",
    "options": [
      {
        "label": "Tanishib, do‘stlashamiz",
        "voice": "Tanishib, do‘stlashamiz",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Chetlatamiz",
        "voice": "Chetlatamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Quvamiz",
        "voice": "Quvamiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 59,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Birovning sirini nima qilamiz?",
    "options": [
      {
        "label": "Saqlaymiz",
        "voice": "Saqlaymiz",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Tarqatamiz",
        "voice": "Tarqatamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "O‘zgartiramiz",
        "voice": "O‘zgartiramiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 60,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Yaxshi ishda kim bilan birgamiz?",
    "options": [
      {
        "label": "Yaxshi do‘stlar bilan",
        "voice": "Yaxshi do‘stlar bilan",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Yolg‘onchilar bilan",
        "voice": "Yolg‘onchilar bilan",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Buzg‘unchilar bilan",
        "voice": "Buzg‘unchilar bilan",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Hech kim bilan",
        "voice": "Hech kim bilan",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 61,
    "topic": "To‘g‘rilik va omonat",
    "q": "Yolg‘on gapirish yaxshimi?",
    "options": [
      {
        "label": "Yo‘q, doim rost gapiramiz",
        "voice": "Yo‘q, doim rost gapiramiz",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Ha, foydali",
        "voice": "Ha, foydali",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Ba’zan kerak",
        "voice": "Ba’zan kerak",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Mukofot bor",
        "voice": "Mukofot bor",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 62,
    "topic": "To‘g‘rilik va omonat",
    "q": "Birovning narsasi tushib qolsa nima qilamiz?",
    "options": [
      {
        "label": "Egasiga qaytaramiz",
        "voice": "Egasiga qaytaramiz",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Olib qolamiz",
        "voice": "Olib qolamiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Sotamiz",
        "voice": "Sotamiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 63,
    "topic": "To‘g‘rilik va omonat",
    "q": "Va’da bersak nima qilamiz?",
    "options": [
      {
        "label": "Bajaramiz",
        "voice": "Bajaramiz",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Unutamiz",
        "voice": "Unutamiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 64,
    "topic": "To‘g‘rilik va omonat",
    "q": "Omonatga qanday munosabatda bo‘lamiz?",
    "options": [
      {
        "label": "Asrab, vaqtida qaytaramiz",
        "voice": "Asrab, vaqtida qaytaramiz",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Yo‘qotamiz",
        "voice": "Yo‘qotamiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "E’tiborsiz qolamiz",
        "voice": "E’tiborsiz qolamiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 65,
    "topic": "To‘g‘rilik va omonat",
    "q": "Rostgo‘y bola qanday bo‘ladi?",
    "options": [
      {
        "label": "Ishonchli va hurmatli",
        "voice": "Ishonchli va hurmatli",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Shubhali",
        "voice": "Shubhali",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Yolg‘iz",
        "voice": "Yolg‘iz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Qo‘rqoq",
        "voice": "Qo‘rqoq",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 66,
    "topic": "To‘g‘rilik va omonat",
    "q": "Topib olingan qalamni nima qilamiz?",
    "options": [
      {
        "label": "Egasi kimligini so‘raymiz",
        "voice": "Egasi kimligini so‘raymiz",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Cho‘ntakka solamiz",
        "voice": "Cho‘ntakka solamiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Sindirib tashlaymiz",
        "voice": "Sindirib tashlaymiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 67,
    "topic": "To‘g‘rilik va omonat",
    "q": "Darsda javobni o‘zimiz topamizmi?",
    "options": [
      {
        "label": "Ha, halol harakat qilamiz",
        "voice": "Ha, halol harakat qilamiz",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Ko‘chiramiz",
        "voice": "Ko‘chiramiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Aldaymiz",
        "voice": "Aldaymiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 68,
    "topic": "To‘g‘rilik va omonat",
    "q": "Xatoimizni yashirsak nima bo‘ladi?",
    "options": [
      {
        "label": "Muammo kattalashadi",
        "voice": "Muammo kattalashadi",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Tugaydi",
        "voice": "Tugaydi",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Unutiladi",
        "voice": "Unutiladi",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Foyda beradi",
        "voice": "Foyda beradi",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 69,
    "topic": "To‘g‘rilik va omonat",
    "q": "O‘lchov va hisobda qanday bo‘lamiz?",
    "options": [
      {
        "label": "To‘g‘ri va adolatli",
        "voice": "To‘g‘ri va adolatli",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Aldab",
        "voice": "Aldab",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Kamaytirib",
        "voice": "Kamaytirib",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Chalkashtirib",
        "voice": "Chalkashtirib",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 70,
    "topic": "To‘g‘rilik va omonat",
    "q": "Sadoqatli inson qanday bo‘ladi?",
    "options": [
      {
        "label": "So‘zida turadi",
        "voice": "So‘zida turadi",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Qochadi",
        "voice": "Qochadi",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Aynidi",
        "voice": "Aynidi",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Aldaydi",
        "voice": "Aldaydi",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 71,
    "topic": "Sabr va xotirjamlik",
    "q": "Kutishga to‘g‘ri kelsa nima qilamiz?",
    "options": [
      {
        "label": "Sabr bilan kutamiz",
        "voice": "Sabr bilan kutamiz",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Jahl qilamiz",
        "voice": "Jahl qilamiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Tepamiz",
        "voice": "Tepamiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 72,
    "topic": "Sabr va xotirjamlik",
    "q": "G‘azab kelganda nima qilish kerak?",
    "options": [
      {
        "label": "Xotirjam bo‘lib, duo qilamiz",
        "voice": "Xotirjam bo‘lib, duo qilamiz",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Sindirib tashlaymiz",
        "voice": "Sindirib tashlaymiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 73,
    "topic": "Sabr va xotirjamlik",
    "q": "Qiyin mashq chiqmasa nima qilamiz?",
    "options": [
      {
        "label": "Yana urinib ko‘ramiz",
        "voice": "Yana urinib ko‘ramiz",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Tashlab ketamiz",
        "voice": "Tashlab ketamiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 74,
    "topic": "Sabr va xotirjamlik",
    "q": "Navbat uzun bo‘lsa qanday turamiz?",
    "options": [
      {
        "label": "Tartibli kutamiz",
        "voice": "Tartibli kutamiz",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Siqib kiramiz",
        "voice": "Siqib kiramiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Janjal qilamiz",
        "voice": "Janjal qilamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 75,
    "topic": "Sabr va xotirjamlik",
    "q": "Kichik ukamiz yig‘lasa nima qilamiz?",
    "options": [
      {
        "label": "Ovutamiz, sabr qilamiz",
        "voice": "Ovutamiz, sabr qilamiz",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Qo‘rqitamiz",
        "voice": "Qo‘rqitamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 76,
    "topic": "Sabr va xotirjamlik",
    "q": "Ob-havo buzilsa nima qilamiz?",
    "options": [
      {
        "label": "Sabr va shukr bilan qabul qilamiz",
        "voice": "Sabr va shukr bilan qabul qilamiz",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Norozilik bildiramiz",
        "voice": "Norozilik bildiramiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Qarg‘aymiz",
        "voice": "Qarg‘aymiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 77,
    "topic": "Sabr va xotirjamlik",
    "q": "O‘rganish jarayonida nima kerak?",
    "options": [
      {
        "label": "Sabr va davomiylik",
        "voice": "Sabr va davomiylik",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Shoshqaloqlik",
        "voice": "Shoshqaloqlik",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Dangasalik",
        "voice": "Dangasalik",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "G‘azab",
        "voice": "G‘azab",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 78,
    "topic": "Sabr va xotirjamlik",
    "q": "Birovning xatosiga qanday javob beramiz?",
    "options": [
      {
        "label": "Kechirim bilan",
        "voice": "Kechirim bilan",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Qasos bilan",
        "voice": "Qasos bilan",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Haqorat bilan",
        "voice": "Haqorat bilan",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Kulgili qilib",
        "voice": "Kulgili qilib",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 79,
    "topic": "Sabr va xotirjamlik",
    "q": "Charchaganda nima qilamiz?",
    "options": [
      {
        "label": "Dam olamiz",
        "voice": "Dam olamiz",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Jahl qilamiz",
        "voice": "Jahl qilamiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 80,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabrli bolani hamma nima qiladi?",
    "options": [
      {
        "label": "Yaxshi ko‘radi",
        "voice": "Yaxshi ko‘radi",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Qochadi",
        "voice": "Qochadi",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Haydaydi",
        "voice": "Haydaydi",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Unutadi",
        "voice": "Unutadi",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 81,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqudan uyg‘onganda nima qilish yaxshi?",
    "options": [
      {
        "label": "Duo o‘qish",
        "voice": "Duo o‘qish",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Yig‘lash",
        "voice": "Yig‘lash",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "G‘azablanish",
        "voice": "G‘azablanish",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "To‘polon qilish",
        "voice": "To‘polon qilish",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 82,
    "topic": "Uyqu va tong odobi",
    "q": "Yotishdan oldin nima deymiz?",
    "options": [
      {
        "label": "Bismilloh, Allohumma bismika amutu va ahya",
        "voice": "Bismilloh, Allohumma bismika amutu va ahya",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Hech narsa",
        "voice": "Hech narsa",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Yuguramiz",
        "voice": "Yuguramiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 83,
    "topic": "Uyqu va tong odobi",
    "q": "O‘rin-ko‘rpani ertalab nima qilamiz?",
    "options": [
      {
        "label": "Yig‘ishtirib tartiblaymiz",
        "voice": "Yig‘ishtirib tartiblaymiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Tashlab ketamiz",
        "voice": "Tashlab ketamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Sochamiz",
        "voice": "Sochamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 84,
    "topic": "Uyqu va tong odobi",
    "q": "Erta yotishning foydasi qanday?",
    "options": [
      {
        "label": "Ertalab tetik uyg‘onamiz",
        "voice": "Ertalab tetik uyg‘onamiz",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Charchaymiz",
        "voice": "Charchaymiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Kech qolamiz",
        "voice": "Kech qolamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Kasal bo‘lamiz",
        "voice": "Kasal bo‘lamiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 85,
    "topic": "Uyqu va tong odobi",
    "q": "Kechasi shovqin qilish mumkinmi?",
    "options": [
      {
        "label": "Yo‘q, qo‘shnilarni bezovta qilmaymiz",
        "voice": "Yo‘q, qo‘shnilarni bezovta qilmaymiz",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Ha, baland ovozda",
        "voice": "Ha, baland ovozda",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Ha, nog‘ora chalib",
        "voice": "Ha, nog‘ora chalib",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Ha, yugurib",
        "voice": "Ha, yugurib",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 86,
    "topic": "Uyqu va tong odobi",
    "q": "Tongda ilk nima qilinadi?",
    "options": [
      {
        "label": "Yuz-qo‘l yuvilib, shukr aytiladi",
        "voice": "Yuz-qo‘l yuvilib, shukr aytiladi",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Telefonga yopishiladi",
        "voice": "Telefonga yopishiladi",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Yana yig‘lanadi",
        "voice": "Yana yig‘lanadi",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Arazlanadi",
        "voice": "Arazlanadi",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 87,
    "topic": "Uyqu va tong odobi",
    "q": "Xayrli tun tilash qanday odob?",
    "options": [
      {
        "label": "Mehribonlik belgisi",
        "voice": "Mehribonlik belgisi",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Yomon odat",
        "voice": "Yomon odat",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Shart emas",
        "voice": "Shart emas",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 88,
    "topic": "Uyqu va tong odobi",
    "q": "Tush ko‘rganda yomon bo‘lsa nima qilamiz?",
    "options": [
      {
        "label": "Allohdan panoh so‘raymiz",
        "voice": "Allohdan panoh so‘raymiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Qo‘rqib baqiramiz",
        "voice": "Qo‘rqib baqiramiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Yolg‘on qo‘shamiz",
        "voice": "Yolg‘on qo‘shamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 89,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu oldidan xona qanday bo‘ladi?",
    "options": [
      {
        "label": "Yorug‘ligi kam, sokin",
        "voice": "Yorug‘ligi kam, sokin",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Shovqinli",
        "voice": "Shovqinli",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Kir",
        "voice": "Kir",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Tartibsiz",
        "voice": "Tartibsiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 90,
    "topic": "Uyqu va tong odobi",
    "q": "Bomdod vaqtida uyg‘onish qanday?",
    "options": [
      {
        "label": "Barakali va foydali",
        "voice": "Barakali va foydali",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Zararli",
        "voice": "Zararli",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Bema’ni",
        "voice": "Bema’ni",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Noto‘g‘ri",
        "voice": "Noto‘g‘ri",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 91,
    "topic": "Ilm va tinglash odobi",
    "q": "Dars boshlanishidan oldin nima deymiz?",
    "options": [
      {
        "label": "Robbi zidni ilma",
        "voice": "Robbi zidni ilma",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Zerikdim",
        "voice": "Zerikdim",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Jim",
        "voice": "Jim",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 92,
    "topic": "Ilm va tinglash odobi",
    "q": "Ustoz gapirganda nima qilamiz?",
    "options": [
      {
        "label": "Diqqat bilan eshitamiz",
        "voice": "Diqqat bilan eshitamiz",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Gaplashamiz",
        "voice": "Gaplashamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Uxlaymiz",
        "voice": "Uxlaymiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "O‘ynaymiz",
        "voice": "O‘ynaymiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 93,
    "topic": "Ilm va tinglash odobi",
    "q": "Yangi so‘z o‘rgansak nima qilamiz?",
    "options": [
      {
        "label": "Takrorlab mustahkamlaymiz",
        "voice": "Takrorlab mustahkamlaymiz",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Unutamiz",
        "voice": "Unutamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 94,
    "topic": "Ilm va tinglash odobi",
    "q": "Kitobni qanday o‘qiymiz?",
    "options": [
      {
        "label": "Tinch va tartibli joyda",
        "voice": "Tinch va tartibli joyda",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Yirtib",
        "voice": "Yirtib",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Chizib",
        "voice": "Chizib",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 95,
    "topic": "Ilm va tinglash odobi",
    "q": "Savol berish odobi qanday?",
    "options": [
      {
        "label": "Qo‘l ko‘tarib, muloyim so‘rash",
        "voice": "Qo‘l ko‘tarib, muloyim so‘rash",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Baqirib",
        "voice": "Baqirib",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Qo‘pol",
        "voice": "Qo‘pol",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "To‘xtatib",
        "voice": "To‘xtatib",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 96,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm o‘rgangan odam nima qiladi?",
    "options": [
      {
        "label": "Amal qiladi",
        "voice": "Amal qiladi",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Maqtanadi",
        "voice": "Maqtanadi",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Kibrlanadi",
        "voice": "Kibrlanadi",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Unutadi",
        "voice": "Unutadi",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 97,
    "topic": "Ilm va tinglash odobi",
    "q": "Xatoni tuzatgan ustozga nima deymiz?",
    "options": [
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Xafa bo‘lamiz",
        "voice": "Xafa bo‘lamiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 98,
    "topic": "Ilm va tinglash odobi",
    "q": "Kichik ukaga ham ilm o‘rgatish mumkinmi?",
    "options": [
      {
        "label": "Ha, mehr bilan o‘rgatamiz",
        "voice": "Ha, mehr bilan o‘rgatamiz",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Yo‘q, mumkin emas",
        "voice": "Yo‘q, mumkin emas",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Faqat kulib",
        "voice": "Faqat kulib",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Faqat urib",
        "voice": "Faqat urib",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 99,
    "topic": "Ilm va tinglash odobi",
    "q": "Har kuni oz-ozdan o‘qish qanday?",
    "options": [
      {
        "label": "Eng samarali usul",
        "voice": "Eng samarali usul",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Foydasiz",
        "voice": "Foydasiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Qiyin",
        "voice": "Qiyin",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 100,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm yo‘lida kim yordam beradi?",
    "options": [
      {
        "label": "Alloh taolo",
        "voice": "Alloh taolo",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Hech kim",
        "voice": "Hech kim",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Tosh",
        "voice": "Tosh",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Shamol",
        "voice": "Shamol",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 101,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (1): Ovqatlanishdan oldin qaysi so‘z aytiladi?",
    "options": [
      {
        "label": "Bismillah",
        "voice": "Bismillah",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 102,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (2): Ovqatlanib bo‘lgach nima deyiladi?",
    "options": [
      {
        "label": "Alhamdulillah",
        "voice": "Alhamdulillah",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Xayrli tun",
        "voice": "Xayrli tun",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Salom",
        "voice": "Salom",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Hech narsa",
        "voice": "Hech narsa",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 103,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (3): O‘ng qo‘l bilan nima qilinadi?",
    "options": [
      {
        "label": "Ovqatlaniladi",
        "voice": "Ovqatlaniladi",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Tepiladi",
        "voice": "Tepiladi",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Uriladi",
        "voice": "Uriladi",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Yashiriladi",
        "voice": "Yashiriladi",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 104,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (4): Dasturxonga qanday o‘tiriladi?",
    "options": [
      {
        "label": "To‘g‘ri va odob bilan",
        "voice": "To‘g‘ri va odob bilan",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Yotib",
        "voice": "Yotib",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Sakrab",
        "voice": "Sakrab",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 105,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (5): Og‘izda luqma bor paytda nima qilinadi?",
    "options": [
      {
        "label": "Gapirilmaydi",
        "voice": "Gapirilmaydi",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Baqiriladi",
        "voice": "Baqiriladi",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Kulib yuboriladi",
        "voice": "Kulib yuboriladi",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Hushtak chalinadi",
        "voice": "Hushtak chalinadi",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 106,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (6): O‘z oldidan olish qoidasi qanday?",
    "options": [
      {
        "label": "Oldindagidan olinadi",
        "voice": "Oldindagidan olinadi",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Boshqaning kosasiga qo‘l solinadi",
        "voice": "Boshqaning kosasiga qo‘l solinadi",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Eng kattasi tortib olinadi",
        "voice": "Eng kattasi tortib olinadi",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Sochiladi",
        "voice": "Sochiladi",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 107,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (7): Suvni qanday ichish kerak?",
    "options": [
      {
        "label": "O‘tirib, 3 yutumda",
        "voice": "O‘tirib, 3 yutumda",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Bir ko‘tarishda",
        "voice": "Bir ko‘tarishda",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Qaytib",
        "voice": "Qaytib",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 108,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (8): Nonni hurmat qilish deganda nima tushuniladi?",
    "options": [
      {
        "label": "Yerga tashlamaslik",
        "voice": "Yerga tashlamaslik",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "O‘ynash",
        "voice": "O‘ynash",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yirtish",
        "voice": "Yirtish",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Boshqaga otish",
        "voice": "Boshqaga otish",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 109,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (9): Ovqatni isrof qilsak nima bo‘ladi?",
    "options": [
      {
        "label": "Yaxshi emas, kam olinadi",
        "voice": "Yaxshi emas, kam olinadi",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Ko‘p tashlanadi",
        "voice": "Ko‘p tashlanadi",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Tepiladi",
        "voice": "Tepiladi",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Yashiriladi",
        "voice": "Yashiriladi",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 110,
    "topic": "Ovqatlanish odobi",
    "q": "Ovqatlanish odobi (10): Mehmon bilan ovqatlanganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Xushmuomala",
        "voice": "Xushmuomala",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Xafa",
        "voice": "Xafa",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Qovog‘i soliq",
        "voice": "Qovog‘i soliq",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Indamas",
        "voice": "Indamas",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 111,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (1): Kattalarni ko‘rganda nima qilish kerak?",
    "options": [
      {
        "label": "Salom berish",
        "voice": "Salom berish",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Indamay turish",
        "voice": "Indamay turish",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Qochib ketish",
        "voice": "Qochib ketish",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Baqirish",
        "voice": "Baqirish",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 112,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (2): Uyga kirganda qanday so‘z aytiladi?",
    "options": [
      {
        "label": "Assalomu alaykum",
        "voice": "Assalomu alaykum",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 113,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (3): Salomga qanday javob beriladi?",
    "options": [
      {
        "label": "Vaalaykum assalom",
        "voice": "Vaalaykum assalom",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Bilmayman",
        "voice": "Bilmayman",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Ket",
        "voice": "Ket",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Yo‘q",
        "voice": "Yo‘q",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 114,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (4): Ustozni ko‘rganda nima qilamiz?",
    "options": [
      {
        "label": "Salom berib hurmat qilamiz",
        "voice": "Salom berib hurmat qilamiz",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Orqa o‘giramiz",
        "voice": "Orqa o‘giramiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Shovqin solamiz",
        "voice": "Shovqin solamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Gap bermaymiz",
        "voice": "Gap bermaymiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 115,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (5): Do‘stimiz bilan ko‘rishganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Tabassum bilan salomlashamiz",
        "voice": "Tabassum bilan salomlashamiz",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Qovoq uyyamiz",
        "voice": "Qovoq uyyamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Turtamiz",
        "voice": "Turtamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 116,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (6): Xayrlashayotganda nima deymiz?",
    "options": [
      {
        "label": "Allohga omonat",
        "voice": "Allohga omonat",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Yana ko‘rishguncha yo‘q",
        "voice": "Yana ko‘rishguncha yo‘q",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Jim ketamiz",
        "voice": "Jim ketamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Qichqiramiz",
        "voice": "Qichqiramiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 117,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (7): Qo‘shnini ko‘rganda nima qilamiz?",
    "options": [
      {
        "label": "Salom beramiz",
        "voice": "Salom beramiz",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yashirinamiz",
        "voice": "Yashirinamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Eshikni yopamiz",
        "voice": "Eshikni yopamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Tosh otamiz",
        "voice": "Tosh otamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 118,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (8): Kichik bolaga ham salom berish mumkinmi?",
    "options": [
      {
        "label": "Ha, albatta",
        "voice": "Ha, albatta",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Yo‘q, mumkin emas",
        "voice": "Yo‘q, mumkin emas",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Faqat uyda",
        "voice": "Faqat uyda",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Faqat bayramda",
        "voice": "Faqat bayramda",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 119,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (9): Telefonni olganda odob qanday?",
    "options": [
      {
        "label": "Assalomu alaykum deyish",
        "voice": "Assalomu alaykum deyish",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Kim u?",
        "voice": "Kim u?",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Jim turish",
        "voice": "Jim turish",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "O‘chirib qo‘yish",
        "voice": "O‘chirib qo‘yish",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 120,
    "topic": "Salomlashish odobi",
    "q": "Salomlashish odobi (10): Masjidga kirganda qanday odob saqlanadi?",
    "options": [
      {
        "label": "Sokin va odobli bo‘lish",
        "voice": "Sokin va odobli bo‘lish",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Yugurish",
        "voice": "Yugurish",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Baqirish",
        "voice": "Baqirish",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "O‘yinchoq otish",
        "voice": "O‘yinchoq otish",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 121,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (1): Ota-onamiz chaqirsa qanday javob beramiz?",
    "options": [
      {
        "label": "Labbay",
        "voice": "Labbay",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Hozir emas",
        "voice": "Hozir emas",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Eshitmadim",
        "voice": "Eshitmadim",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Indamay turish",
        "voice": "Indamay turish",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 122,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (2): Ota-onaga qanday gapiramiz?",
    "options": [
      {
        "label": "Muloyim va hurmat bilan",
        "voice": "Muloyim va hurmat bilan",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Qo‘pol",
        "voice": "Qo‘pol",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Baqirib",
        "voice": "Baqirib",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Buyruq berib",
        "voice": "Buyruq berib",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 123,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (3): Onamizga uyda qanday yordam beramiz?",
    "options": [
      {
        "label": "Narsalarni joyiga qo‘yamiz",
        "voice": "Narsalarni joyiga qo‘yamiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Sochib qo‘yamiz",
        "voice": "Sochib qo‘yamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Eshitmaymiz",
        "voice": "Eshitmaymiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 124,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (4): Dadamiz ishdan kelsa nima qilamiz?",
    "options": [
      {
        "label": "Kutib olib salom beramiz",
        "voice": "Kutib olib salom beramiz",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Xonaga qochamiz",
        "voice": "Xonaga qochamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Eshikni qulflaymiz",
        "voice": "Eshikni qulflaymiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 125,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (5): Bobo va buvimizga qanday munosabatda bo‘lamiz?",
    "options": [
      {
        "label": "E’tibor va mehr bilan",
        "voice": "E’tibor va mehr bilan",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Mensimay",
        "voice": "Mensimay",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Turtib",
        "voice": "Turtib",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Gapirmay",
        "voice": "Gapirmay",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 126,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (6): Kattalar gapirayotganda nima qilamiz?",
    "options": [
      {
        "label": "Diqqat bilan tinglaymiz",
        "voice": "Diqqat bilan tinglaymiz",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Gapini bo‘lamiz",
        "voice": "Gapini bo‘lamiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Shovqin qilamiz",
        "voice": "Shovqin qilamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 127,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (7): Kattalardan oldin yurish odoblimi?",
    "options": [
      {
        "label": "Yo‘q, orqaroqda yoki yonma-yon",
        "voice": "Yo‘q, orqaroqda yoki yonma-yon",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Ha, itarib o‘tamiz",
        "voice": "Ha, itarib o‘tamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Yugurib yiqitamiz",
        "voice": "Yugurib yiqitamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "To‘sib turamiz",
        "voice": "To‘sib turamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 128,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (8): Ota-onamiz duo qilsa nima deymiz?",
    "options": [
      {
        "label": "Omin",
        "voice": "Omin",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Kerakmas",
        "voice": "Kerakmas",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Bo‘ldi",
        "voice": "Bo‘ldi",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 129,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (9): Ularning ruxsatisiz narsa olish mumkinmi?",
    "options": [
      {
        "label": "Yo‘q, avval so‘raymiz",
        "voice": "Yo‘q, avval so‘raymiz",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Ha, yashirincha",
        "voice": "Ha, yashirincha",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Ha, o‘g‘irlab",
        "voice": "Ha, o‘g‘irlab",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Ha, sindirib",
        "voice": "Ha, sindirib",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 130,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Ota-ona va kattalarga hurmat (10): Kasal bo‘lgan yaqinimizni qanday ko‘ramiz?",
    "options": [
      {
        "label": "Hol so‘rab, duo qilamiz",
        "voice": "Hol so‘rab, duo qilamiz",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Kirmaymiz",
        "voice": "Kirmaymiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Bezovta qilamiz",
        "voice": "Bezovta qilamiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 131,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (1): Birov yaxshilik qilsa nima deymiz?",
    "options": [
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Kerak emas",
        "voice": "Kerak emas",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Indamay o‘tish",
        "voice": "Indamay o‘tish",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yana ber",
        "voice": "Yana ber",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 132,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (2): Xato qilib qo‘ysak nima deymiz?",
    "options": [
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Men emas",
        "voice": "Men emas",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yashirinish",
        "voice": "Yashirinish",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Jahl qilish",
        "voice": "Jahl qilish",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 133,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (3): Aksa urganda nima deymiz?",
    "options": [
      {
        "label": "Alhamdulillah",
        "voice": "Alhamdulillah",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Bismillah",
        "voice": "Bismillah",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Salom",
        "voice": "Salom",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 134,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (4): Birov aksa urganda nima deyiladi?",
    "options": [
      {
        "label": "Yarhamukalloh",
        "voice": "Yarhamukalloh",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Jim",
        "voice": "Jim",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Qoch",
        "voice": "Qoch",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 135,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (5): Yangi kiyim kiysak nima deymiz?",
    "options": [
      {
        "label": "Alhamdulillah, shukr",
        "voice": "Alhamdulillah, shukr",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Yomon",
        "voice": "Yomon",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Kichik",
        "voice": "Kichik",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Yoqmadi",
        "voice": "Yoqmadi",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 136,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (6): Yomg‘ir yog‘sa qanday duo qilamiz?",
    "options": [
      {
        "label": "Foydali bo‘lsin deb so‘raymiz",
        "voice": "Foydali bo‘lsin deb so‘raymiz",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yomonlaymiz",
        "voice": "Yomonlaymiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Qarg‘aymiz",
        "voice": "Qarg‘aymiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 137,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (7): Xursand bo‘lganda kimga shukr aytamiz?",
    "options": [
      {
        "label": "Allohga",
        "voice": "Allohga",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Hech kimga",
        "voice": "Hech kimga",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Devorga",
        "voice": "Devorga",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Toshga",
        "voice": "Toshga",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 138,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (8): Sovg‘a olsak nima qilamiz?",
    "options": [
      {
        "label": "Rahmat aytib xursand bo‘lamiz",
        "voice": "Rahmat aytib xursand bo‘lamiz",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Otib yuboramiz",
        "voice": "Otib yuboramiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Noliymiz",
        "voice": "Noliymiz",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 139,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (9): Bilmagan narsamizni so‘rasak qanday so‘raymiz?",
    "options": [
      {
        "label": "Odob bilan so‘raymiz",
        "voice": "Odob bilan so‘raymiz",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Do‘q urib",
        "voice": "Do‘q urib",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Majburlab",
        "voice": "Majburlab",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Yig‘lab",
        "voice": "Yig‘lab",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 140,
    "topic": "Shukr va uzr so‘rash",
    "q": "Shukr va uzr so‘rash (10): Xatoni tan olish qanday sifat?",
    "options": [
      {
        "label": "Yaxshi va mardona sifat",
        "voice": "Yaxshi va mardona sifat",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Yomon",
        "voice": "Yomon",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Qo‘rqoqlik",
        "voice": "Qo‘rqoqlik",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Ayb",
        "voice": "Ayb",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 141,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (1): O‘yinchoqlar bilan o‘ynab bo‘lgach nima qilamiz?",
    "options": [
      {
        "label": "Yig‘ishtiramiz",
        "voice": "Yig‘ishtiramiz",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Sochib ketamiz",
        "voice": "Sochib ketamiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Tepib ketamiz",
        "voice": "Tepib ketamiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 142,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (2): Ovqatdan oldin qo‘lni nima qilamiz?",
    "options": [
      {
        "label": "Yuvamiz",
        "voice": "Yuvamiz",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Artmasdan yeymiz",
        "voice": "Artmasdan yeymiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Kirlatamiz",
        "voice": "Kirlatamiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 143,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (3): Ko‘chaga chiqishdan oldin kiyim qanday bo‘ladi?",
    "options": [
      {
        "label": "Toza va tartibli",
        "voice": "Toza va tartibli",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Kir",
        "voice": "Kir",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yirtiq",
        "voice": "Yirtiq",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Nam",
        "voice": "Nam",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 144,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (4): Chiqindi qayerga tashlanadi?",
    "options": [
      {
        "label": "Qutiga",
        "voice": "Qutiga",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Yerga",
        "voice": "Yerga",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Derazadan",
        "voice": "Derazadan",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Yo‘lakka",
        "voice": "Yo‘lakka",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 145,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (5): Tishlarni qachon yuvamiz?",
    "options": [
      {
        "label": "Ertalab va kechqurun",
        "voice": "Ertalab va kechqurun",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Hech qachon",
        "voice": "Hech qachon",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Faqat bayramda",
        "voice": "Faqat bayramda",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Yiliga bir",
        "voice": "Yiliga bir",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 146,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (6): Kitob va daftarlarga qanday qaraymiz?",
    "options": [
      {
        "label": "Ehtiyotlab, toza saqlaymiz",
        "voice": "Ehtiyotlab, toza saqlaymiz",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Chizamiz",
        "voice": "Chizamiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Buklaymiz",
        "voice": "Buklaymiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 147,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (7): Xonani toza tutish kimga foyda?",
    "options": [
      {
        "label": "Hamma oila a’zolariga",
        "voice": "Hamma oila a’zolariga",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Hech kimga",
        "voice": "Hech kimga",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Faqat mushukka",
        "voice": "Faqat mushukka",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Faqat shamolga",
        "voice": "Faqat shamolga",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 148,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (8): Hojaratxonadan chiqqach nima qilamiz?",
    "options": [
      {
        "label": "Qo‘lni sovunlab yuvamiz",
        "voice": "Qo‘lni sovunlab yuvamiz",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yuvmasdan chiqamiz",
        "voice": "Yuvmasdan chiqamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Devorga artamiz",
        "voice": "Devorga artamiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Yuguramiz",
        "voice": "Yuguramiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 149,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (9): Daraxt va gullarga nima qilamiz?",
    "options": [
      {
        "label": "Sug‘orib, asraymiz",
        "voice": "Sug‘orib, asraymiz",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Yulamiz",
        "voice": "Yulamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Tepkilaymiz",
        "voice": "Tepkilaymiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 150,
    "topic": "Tozalik va tartib",
    "q": "Tozalik va tartib (10): Suvni tejash deganda nima tushuniladi?",
    "options": [
      {
        "label": "Jo‘mrakni ochiq qoldirmaslik",
        "voice": "Jo‘mrakni ochiq qoldirmaslik",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Oqizib qo‘yish",
        "voice": "Oqizib qo‘yish",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Sovurish",
        "voice": "Sovurish",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Sochish",
        "voice": "Sochish",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 151,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (1): Do‘stimiz yordam so‘rasa nima qilamiz?",
    "options": [
      {
        "label": "Yordam beramiz",
        "voice": "Yordam beramiz",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Kulib ketamiz",
        "voice": "Kulib ketamiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Indamaymiz",
        "voice": "Indamaymiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Rad etamiz",
        "voice": "Rad etamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 152,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (2): O‘yinda navbatni qanday saqlaymiz?",
    "options": [
      {
        "label": "Navbat bilan o‘ynaymiz",
        "voice": "Navbat bilan o‘ynaymiz",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Tortib olamiz",
        "voice": "Tortib olamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Yig‘latamiz",
        "voice": "Yig‘latamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Itaramiz",
        "voice": "Itaramiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 153,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (3): Do‘stimiz yiqilsa nima qilamiz?",
    "options": [
      {
        "label": "Turishga yordam beramiz",
        "voice": "Turishga yordam beramiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Masxara qilamiz",
        "voice": "Masxara qilamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 154,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (4): Yaxshi ko‘rgan narsamizni bo‘lishish qanday?",
    "options": [
      {
        "label": "Saxovatli ish",
        "voice": "Saxovatli ish",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Baxillik",
        "voice": "Baxillik",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Zarar",
        "voice": "Zarar",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 155,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (5): Do‘stimizga qanday laqab qo‘ymaymiz?",
    "options": [
      {
        "label": "Yomon laqab qo‘ymaymiz",
        "voice": "Yomon laqab qo‘ymaymiz",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Masxara qilamiz",
        "voice": "Masxara qilamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Kamsitamiz",
        "voice": "Kamsitamiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 156,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (6): Birga rasm chizganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Qalamlarni baham ko‘ramiz",
        "voice": "Qalamlarni baham ko‘ramiz",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Tortamiz",
        "voice": "Tortamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 157,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (7): Janjallashmaslik uchun nima qilamiz?",
    "options": [
      {
        "label": "Kechirimli va sabrli bo‘lamiz",
        "voice": "Kechirimli va sabrli bo‘lamiz",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 158,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (8): Yangi bola kelsa nima qilamiz?",
    "options": [
      {
        "label": "Tanishib, do‘stlashamiz",
        "voice": "Tanishib, do‘stlashamiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Chetlatamiz",
        "voice": "Chetlatamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Quvamiz",
        "voice": "Quvamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 159,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (9): Birovning sirini nima qilamiz?",
    "options": [
      {
        "label": "Saqlaymiz",
        "voice": "Saqlaymiz",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Tarqatamiz",
        "voice": "Tarqatamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "O‘zgartiramiz",
        "voice": "O‘zgartiramiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 160,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Do‘stlik va hamkorlik (10): Yaxshi ishda kim bilan birgamiz?",
    "options": [
      {
        "label": "Yaxshi do‘stlar bilan",
        "voice": "Yaxshi do‘stlar bilan",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Yolg‘onchilar bilan",
        "voice": "Yolg‘onchilar bilan",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Buzg‘unchilar bilan",
        "voice": "Buzg‘unchilar bilan",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Hech kim bilan",
        "voice": "Hech kim bilan",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 161,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (1): Yolg‘on gapirish yaxshimi?",
    "options": [
      {
        "label": "Yo‘q, doim rost gapiramiz",
        "voice": "Yo‘q, doim rost gapiramiz",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Ha, foydali",
        "voice": "Ha, foydali",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Ba’zan kerak",
        "voice": "Ba’zan kerak",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Mukofot bor",
        "voice": "Mukofot bor",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 162,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (2): Birovning narsasi tushib qolsa nima qilamiz?",
    "options": [
      {
        "label": "Egasiga qaytaramiz",
        "voice": "Egasiga qaytaramiz",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Olib qolamiz",
        "voice": "Olib qolamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Sotamiz",
        "voice": "Sotamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 163,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (3): Va’da bersak nima qilamiz?",
    "options": [
      {
        "label": "Bajaramiz",
        "voice": "Bajaramiz",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Unutamiz",
        "voice": "Unutamiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 164,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (4): Omonatga qanday munosabatda bo‘lamiz?",
    "options": [
      {
        "label": "Asrab, vaqtida qaytaramiz",
        "voice": "Asrab, vaqtida qaytaramiz",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Yo‘qotamiz",
        "voice": "Yo‘qotamiz",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "E’tiborsiz qolamiz",
        "voice": "E’tiborsiz qolamiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 165,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (5): Rostgo‘y bola qanday bo‘ladi?",
    "options": [
      {
        "label": "Ishonchli va hurmatli",
        "voice": "Ishonchli va hurmatli",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Shubhali",
        "voice": "Shubhali",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Yolg‘iz",
        "voice": "Yolg‘iz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Qo‘rqoq",
        "voice": "Qo‘rqoq",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 166,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (6): Topib olingan qalamni nima qilamiz?",
    "options": [
      {
        "label": "Egasi kimligini so‘raymiz",
        "voice": "Egasi kimligini so‘raymiz",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Cho‘ntakka solamiz",
        "voice": "Cho‘ntakka solamiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Sindirib tashlaymiz",
        "voice": "Sindirib tashlaymiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 167,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (7): Darsda javobni o‘zimiz topamizmi?",
    "options": [
      {
        "label": "Ha, halol harakat qilamiz",
        "voice": "Ha, halol harakat qilamiz",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Ko‘chiramiz",
        "voice": "Ko‘chiramiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Aldaymiz",
        "voice": "Aldaymiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 168,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (8): Xatoimizni yashirsak nima bo‘ladi?",
    "options": [
      {
        "label": "Muammo kattalashadi",
        "voice": "Muammo kattalashadi",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Tugaydi",
        "voice": "Tugaydi",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Unutiladi",
        "voice": "Unutiladi",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Foyda beradi",
        "voice": "Foyda beradi",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 169,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (9): O‘lchov va hisobda qanday bo‘lamiz?",
    "options": [
      {
        "label": "To‘g‘ri va adolatli",
        "voice": "To‘g‘ri va adolatli",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Aldab",
        "voice": "Aldab",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Kamaytirib",
        "voice": "Kamaytirib",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Chalkashtirib",
        "voice": "Chalkashtirib",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 170,
    "topic": "To‘g‘rilik va omonat",
    "q": "To‘g‘rilik va omonat (10): Sadoqatli inson qanday bo‘ladi?",
    "options": [
      {
        "label": "So‘zida turadi",
        "voice": "So‘zida turadi",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Qochadi",
        "voice": "Qochadi",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Aynidi",
        "voice": "Aynidi",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Aldaydi",
        "voice": "Aldaydi",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 171,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (1): Kutishga to‘g‘ri kelsa nima qilamiz?",
    "options": [
      {
        "label": "Sabr bilan kutamiz",
        "voice": "Sabr bilan kutamiz",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Jahl qilamiz",
        "voice": "Jahl qilamiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Tepamiz",
        "voice": "Tepamiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 172,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (2): G‘azab kelganda nima qilish kerak?",
    "options": [
      {
        "label": "Xotirjam bo‘lib, duo qilamiz",
        "voice": "Xotirjam bo‘lib, duo qilamiz",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Sindirib tashlaymiz",
        "voice": "Sindirib tashlaymiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 173,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (3): Qiyin mashq chiqmasa nima qilamiz?",
    "options": [
      {
        "label": "Yana urinib ko‘ramiz",
        "voice": "Yana urinib ko‘ramiz",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Tashlab ketamiz",
        "voice": "Tashlab ketamiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 174,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (4): Navbat uzun bo‘lsa qanday turamiz?",
    "options": [
      {
        "label": "Tartibli kutamiz",
        "voice": "Tartibli kutamiz",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Siqib kiramiz",
        "voice": "Siqib kiramiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Janjal qilamiz",
        "voice": "Janjal qilamiz",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 175,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (5): Kichik ukamiz yig‘lasa nima qilamiz?",
    "options": [
      {
        "label": "Ovutamiz, sabr qilamiz",
        "voice": "Ovutamiz, sabr qilamiz",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Qo‘rqitamiz",
        "voice": "Qo‘rqitamiz",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 176,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (6): Ob-havo buzilsa nima qilamiz?",
    "options": [
      {
        "label": "Sabr va shukr bilan qabul qilamiz",
        "voice": "Sabr va shukr bilan qabul qilamiz",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Norozilik bildiramiz",
        "voice": "Norozilik bildiramiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Qarg‘aymiz",
        "voice": "Qarg‘aymiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 177,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (7): O‘rganish jarayonida nima kerak?",
    "options": [
      {
        "label": "Sabr va davomiylik",
        "voice": "Sabr va davomiylik",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Shoshqaloqlik",
        "voice": "Shoshqaloqlik",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Dangasalik",
        "voice": "Dangasalik",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "G‘azab",
        "voice": "G‘azab",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 178,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (8): Birovning xatosiga qanday javob beramiz?",
    "options": [
      {
        "label": "Kechirim bilan",
        "voice": "Kechirim bilan",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Qasos bilan",
        "voice": "Qasos bilan",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Haqorat bilan",
        "voice": "Haqorat bilan",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Kulgili qilib",
        "voice": "Kulgili qilib",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 179,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (9): Charchaganda nima qilamiz?",
    "options": [
      {
        "label": "Dam olamiz",
        "voice": "Dam olamiz",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Jahl qilamiz",
        "voice": "Jahl qilamiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 180,
    "topic": "Sabr va xotirjamlik",
    "q": "Sabr va xotirjamlik (10): Sabrli bolani hamma nima qiladi?",
    "options": [
      {
        "label": "Yaxshi ko‘radi",
        "voice": "Yaxshi ko‘radi",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Qochadi",
        "voice": "Qochadi",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Haydaydi",
        "voice": "Haydaydi",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Unutadi",
        "voice": "Unutadi",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 181,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (1): Uyqudan uyg‘onganda nima qilish yaxshi?",
    "options": [
      {
        "label": "Duo o‘qish",
        "voice": "Duo o‘qish",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Yig‘lash",
        "voice": "Yig‘lash",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "G‘azablanish",
        "voice": "G‘azablanish",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "To‘polon qilish",
        "voice": "To‘polon qilish",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 182,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (2): Yotishdan oldin nima deymiz?",
    "options": [
      {
        "label": "Bismilloh, Allohumma bismika amutu va ahya",
        "voice": "Bismilloh, Allohumma bismika amutu va ahya",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Hech narsa",
        "voice": "Hech narsa",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yuguramiz",
        "voice": "Yuguramiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 183,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (3): O‘rin-ko‘rpani ertalab nima qilamiz?",
    "options": [
      {
        "label": "Yig‘ishtirib tartiblaymiz",
        "voice": "Yig‘ishtirib tartiblaymiz",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Tashlab ketamiz",
        "voice": "Tashlab ketamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Sochamiz",
        "voice": "Sochamiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 184,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (4): Erta yotishning foydasi qanday?",
    "options": [
      {
        "label": "Ertalab tetik uyg‘onamiz",
        "voice": "Ertalab tetik uyg‘onamiz",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Charchaymiz",
        "voice": "Charchaymiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Kech qolamiz",
        "voice": "Kech qolamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Kasal bo‘lamiz",
        "voice": "Kasal bo‘lamiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 185,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (5): Kechasi shovqin qilish mumkinmi?",
    "options": [
      {
        "label": "Yo‘q, qo‘shnilarni bezovta qilmaymiz",
        "voice": "Yo‘q, qo‘shnilarni bezovta qilmaymiz",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Ha, baland ovozda",
        "voice": "Ha, baland ovozda",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Ha, nog‘ora chalib",
        "voice": "Ha, nog‘ora chalib",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Ha, yugurib",
        "voice": "Ha, yugurib",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 186,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (6): Tongda ilk nima qilinadi?",
    "options": [
      {
        "label": "Yuz-qo‘l yuvilib, shukr aytiladi",
        "voice": "Yuz-qo‘l yuvilib, shukr aytiladi",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Telefonga yopishiladi",
        "voice": "Telefonga yopishiladi",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Yana yig‘lanadi",
        "voice": "Yana yig‘lanadi",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Arazlanadi",
        "voice": "Arazlanadi",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 187,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (7): Xayrli tun tilash qanday odob?",
    "options": [
      {
        "label": "Mehribonlik belgisi",
        "voice": "Mehribonlik belgisi",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yomon odat",
        "voice": "Yomon odat",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Shart emas",
        "voice": "Shart emas",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 188,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (8): Tush ko‘rganda yomon bo‘lsa nima qilamiz?",
    "options": [
      {
        "label": "Allohdan panoh so‘raymiz",
        "voice": "Allohdan panoh so‘raymiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Qo‘rqib baqiramiz",
        "voice": "Qo‘rqib baqiramiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Yolg‘on qo‘shamiz",
        "voice": "Yolg‘on qo‘shamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 189,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (9): Uyqu oldidan xona qanday bo‘ladi?",
    "options": [
      {
        "label": "Yorug‘ligi kam, sokin",
        "voice": "Yorug‘ligi kam, sokin",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Shovqinli",
        "voice": "Shovqinli",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Kir",
        "voice": "Kir",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Tartibsiz",
        "voice": "Tartibsiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 190,
    "topic": "Uyqu va tong odobi",
    "q": "Uyqu va tong odobi (10): Bomdod vaqtida uyg‘onish qanday?",
    "options": [
      {
        "label": "Barakali va foydali",
        "voice": "Barakali va foydali",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Zararli",
        "voice": "Zararli",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Bema’ni",
        "voice": "Bema’ni",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Noto‘g‘ri",
        "voice": "Noto‘g‘ri",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 191,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (1): Dars boshlanishidan oldin nima deymiz?",
    "options": [
      {
        "label": "Robbi zidni ilma",
        "voice": "Robbi zidni ilma",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Zerikdim",
        "voice": "Zerikdim",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Jim",
        "voice": "Jim",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 192,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (2): Ustoz gapirganda nima qilamiz?",
    "options": [
      {
        "label": "Diqqat bilan eshitamiz",
        "voice": "Diqqat bilan eshitamiz",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Gaplashamiz",
        "voice": "Gaplashamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Uxlaymiz",
        "voice": "Uxlaymiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "O‘ynaymiz",
        "voice": "O‘ynaymiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 193,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (3): Yangi so‘z o‘rgansak nima qilamiz?",
    "options": [
      {
        "label": "Takrorlab mustahkamlaymiz",
        "voice": "Takrorlab mustahkamlaymiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Unutamiz",
        "voice": "Unutamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 194,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (4): Kitobni qanday o‘qiymiz?",
    "options": [
      {
        "label": "Tinch va tartibli joyda",
        "voice": "Tinch va tartibli joyda",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Yirtib",
        "voice": "Yirtib",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Chizib",
        "voice": "Chizib",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 195,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (5): Savol berish odobi qanday?",
    "options": [
      {
        "label": "Qo‘l ko‘tarib, muloyim so‘rash",
        "voice": "Qo‘l ko‘tarib, muloyim so‘rash",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Baqirib",
        "voice": "Baqirib",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Qo‘pol",
        "voice": "Qo‘pol",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "To‘xtatib",
        "voice": "To‘xtatib",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 196,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (6): Ilm o‘rgangan odam nima qiladi?",
    "options": [
      {
        "label": "Amal qiladi",
        "voice": "Amal qiladi",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Maqtanadi",
        "voice": "Maqtanadi",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Kibrlanadi",
        "voice": "Kibrlanadi",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Unutadi",
        "voice": "Unutadi",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 197,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (7): Xatoni tuzatgan ustozga nima deymiz?",
    "options": [
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Xafa bo‘lamiz",
        "voice": "Xafa bo‘lamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 198,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (8): Kichik ukaga ham ilm o‘rgatish mumkinmi?",
    "options": [
      {
        "label": "Ha, mehr bilan o‘rgatamiz",
        "voice": "Ha, mehr bilan o‘rgatamiz",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Yo‘q, mumkin emas",
        "voice": "Yo‘q, mumkin emas",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Faqat kulib",
        "voice": "Faqat kulib",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Faqat urib",
        "voice": "Faqat urib",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 199,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (9): Har kuni oz-ozdan o‘qish qanday?",
    "options": [
      {
        "label": "Eng samarali usul",
        "voice": "Eng samarali usul",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Foydasiz",
        "voice": "Foydasiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Qiyin",
        "voice": "Qiyin",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 200,
    "topic": "Ilm va tinglash odobi",
    "q": "Ilm va tinglash odobi (10): Ilm yo‘lida kim yordam beradi?",
    "options": [
      {
        "label": "Alloh taolo",
        "voice": "Alloh taolo",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Hech kim",
        "voice": "Hech kim",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Tosh",
        "voice": "Tosh",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Shamol",
        "voice": "Shamol",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 201,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Ovqatlanishdan oldin qaysi so‘z aytiladi?",
    "options": [
      {
        "label": "Bismillah",
        "voice": "Bismillah",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 202,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Ovqatlanib bo‘lgach nima deyiladi?",
    "options": [
      {
        "label": "Alhamdulillah",
        "voice": "Alhamdulillah",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Xayrli tun",
        "voice": "Xayrli tun",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Salom",
        "voice": "Salom",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Hech narsa",
        "voice": "Hech narsa",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 203,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — O‘ng qo‘l bilan nima qilinadi?",
    "options": [
      {
        "label": "Ovqatlaniladi",
        "voice": "Ovqatlaniladi",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Tepiladi",
        "voice": "Tepiladi",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Uriladi",
        "voice": "Uriladi",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Yashiriladi",
        "voice": "Yashiriladi",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 204,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Dasturxonga qanday o‘tiriladi?",
    "options": [
      {
        "label": "To‘g‘ri va odob bilan",
        "voice": "To‘g‘ri va odob bilan",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Yotib",
        "voice": "Yotib",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Sakrab",
        "voice": "Sakrab",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 205,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Og‘izda luqma bor paytda nima qilinadi?",
    "options": [
      {
        "label": "Gapirilmaydi",
        "voice": "Gapirilmaydi",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Baqiriladi",
        "voice": "Baqiriladi",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Kulib yuboriladi",
        "voice": "Kulib yuboriladi",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Hushtak chalinadi",
        "voice": "Hushtak chalinadi",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 206,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — O‘z oldidan olish qoidasi qanday?",
    "options": [
      {
        "label": "Oldindagidan olinadi",
        "voice": "Oldindagidan olinadi",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Boshqaning kosasiga qo‘l solinadi",
        "voice": "Boshqaning kosasiga qo‘l solinadi",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Eng kattasi tortib olinadi",
        "voice": "Eng kattasi tortib olinadi",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Sochiladi",
        "voice": "Sochiladi",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 207,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Suvni qanday ichish kerak?",
    "options": [
      {
        "label": "O‘tirib, 3 yutumda",
        "voice": "O‘tirib, 3 yutumda",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Bir ko‘tarishda",
        "voice": "Bir ko‘tarishda",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Qaytib",
        "voice": "Qaytib",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 208,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Nonni hurmat qilish deganda nima tushuniladi?",
    "options": [
      {
        "label": "Yerga tashlamaslik",
        "voice": "Yerga tashlamaslik",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "O‘ynash",
        "voice": "O‘ynash",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yirtish",
        "voice": "Yirtish",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Boshqaga otish",
        "voice": "Boshqaga otish",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 209,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Ovqatni isrof qilsak nima bo‘ladi?",
    "options": [
      {
        "label": "Yaxshi emas, kam olinadi",
        "voice": "Yaxshi emas, kam olinadi",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Ko‘p tashlanadi",
        "voice": "Ko‘p tashlanadi",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Tepiladi",
        "voice": "Tepiladi",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Yashiriladi",
        "voice": "Yashiriladi",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 210,
    "topic": "Ovqatlanish odobi",
    "q": "Takroriy mashq — Mehmon bilan ovqatlanganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Xushmuomala",
        "voice": "Xushmuomala",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Xafa",
        "voice": "Xafa",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Qovog‘i soliq",
        "voice": "Qovog‘i soliq",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Indamas",
        "voice": "Indamas",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 211,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Kattalarni ko‘rganda nima qilish kerak?",
    "options": [
      {
        "label": "Salom berish",
        "voice": "Salom berish",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Indamay turish",
        "voice": "Indamay turish",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Qochib ketish",
        "voice": "Qochib ketish",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Baqirish",
        "voice": "Baqirish",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 212,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Uyga kirganda qanday so‘z aytiladi?",
    "options": [
      {
        "label": "Assalomu alaykum",
        "voice": "Assalomu alaykum",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 213,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Salomga qanday javob beriladi?",
    "options": [
      {
        "label": "Vaalaykum assalom",
        "voice": "Vaalaykum assalom",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Bilmayman",
        "voice": "Bilmayman",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Ket",
        "voice": "Ket",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yo‘q",
        "voice": "Yo‘q",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 214,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Ustozni ko‘rganda nima qilamiz?",
    "options": [
      {
        "label": "Salom berib hurmat qilamiz",
        "voice": "Salom berib hurmat qilamiz",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Orqa o‘giramiz",
        "voice": "Orqa o‘giramiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Shovqin solamiz",
        "voice": "Shovqin solamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Gap bermaymiz",
        "voice": "Gap bermaymiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 215,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Do‘stimiz bilan ko‘rishganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Tabassum bilan salomlashamiz",
        "voice": "Tabassum bilan salomlashamiz",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Qovoq uyyamiz",
        "voice": "Qovoq uyyamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Turtamiz",
        "voice": "Turtamiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 216,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Xayrlashayotganda nima deymiz?",
    "options": [
      {
        "label": "Allohga omonat",
        "voice": "Allohga omonat",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Yana ko‘rishguncha yo‘q",
        "voice": "Yana ko‘rishguncha yo‘q",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Jim ketamiz",
        "voice": "Jim ketamiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Qichqiramiz",
        "voice": "Qichqiramiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 217,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Qo‘shnini ko‘rganda nima qilamiz?",
    "options": [
      {
        "label": "Salom beramiz",
        "voice": "Salom beramiz",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yashirinamiz",
        "voice": "Yashirinamiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Eshikni yopamiz",
        "voice": "Eshikni yopamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Tosh otamiz",
        "voice": "Tosh otamiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 218,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Kichik bolaga ham salom berish mumkinmi?",
    "options": [
      {
        "label": "Ha, albatta",
        "voice": "Ha, albatta",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yo‘q, mumkin emas",
        "voice": "Yo‘q, mumkin emas",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Faqat uyda",
        "voice": "Faqat uyda",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Faqat bayramda",
        "voice": "Faqat bayramda",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 219,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Telefonni olganda odob qanday?",
    "options": [
      {
        "label": "Assalomu alaykum deyish",
        "voice": "Assalomu alaykum deyish",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Kim u?",
        "voice": "Kim u?",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Jim turish",
        "voice": "Jim turish",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "O‘chirib qo‘yish",
        "voice": "O‘chirib qo‘yish",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 220,
    "topic": "Salomlashish odobi",
    "q": "Takroriy mashq — Masjidga kirganda qanday odob saqlanadi?",
    "options": [
      {
        "label": "Sokin va odobli bo‘lish",
        "voice": "Sokin va odobli bo‘lish",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Yugurish",
        "voice": "Yugurish",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Baqirish",
        "voice": "Baqirish",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "O‘yinchoq otish",
        "voice": "O‘yinchoq otish",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 221,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Ota-onamiz chaqirsa qanday javob beramiz?",
    "options": [
      {
        "label": "Labbay",
        "voice": "Labbay",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Hozir emas",
        "voice": "Hozir emas",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Eshitmadim",
        "voice": "Eshitmadim",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Indamay turish",
        "voice": "Indamay turish",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 222,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Ota-onaga qanday gapiramiz?",
    "options": [
      {
        "label": "Muloyim va hurmat bilan",
        "voice": "Muloyim va hurmat bilan",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Qo‘pol",
        "voice": "Qo‘pol",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Baqirib",
        "voice": "Baqirib",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Buyruq berib",
        "voice": "Buyruq berib",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 223,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Onamizga uyda qanday yordam beramiz?",
    "options": [
      {
        "label": "Narsalarni joyiga qo‘yamiz",
        "voice": "Narsalarni joyiga qo‘yamiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Sochib qo‘yamiz",
        "voice": "Sochib qo‘yamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Eshitmaymiz",
        "voice": "Eshitmaymiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 224,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Dadamiz ishdan kelsa nima qilamiz?",
    "options": [
      {
        "label": "Kutib olib salom beramiz",
        "voice": "Kutib olib salom beramiz",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Xonaga qochamiz",
        "voice": "Xonaga qochamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Eshikni qulflaymiz",
        "voice": "Eshikni qulflaymiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 225,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Bobo va buvimizga qanday munosabatda bo‘lamiz?",
    "options": [
      {
        "label": "E’tibor va mehr bilan",
        "voice": "E’tibor va mehr bilan",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Mensimay",
        "voice": "Mensimay",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Turtib",
        "voice": "Turtib",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Gapirmay",
        "voice": "Gapirmay",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 226,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Kattalar gapirayotganda nima qilamiz?",
    "options": [
      {
        "label": "Diqqat bilan tinglaymiz",
        "voice": "Diqqat bilan tinglaymiz",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Gapini bo‘lamiz",
        "voice": "Gapini bo‘lamiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Shovqin qilamiz",
        "voice": "Shovqin qilamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 227,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Kattalardan oldin yurish odoblimi?",
    "options": [
      {
        "label": "Yo‘q, orqaroqda yoki yonma-yon",
        "voice": "Yo‘q, orqaroqda yoki yonma-yon",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Ha, itarib o‘tamiz",
        "voice": "Ha, itarib o‘tamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Yugurib yiqitamiz",
        "voice": "Yugurib yiqitamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "To‘sib turamiz",
        "voice": "To‘sib turamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 228,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Ota-onamiz duo qilsa nima deymiz?",
    "options": [
      {
        "label": "Omin",
        "voice": "Omin",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Kerakmas",
        "voice": "Kerakmas",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Bo‘ldi",
        "voice": "Bo‘ldi",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 229,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Ularning ruxsatisiz narsa olish mumkinmi?",
    "options": [
      {
        "label": "Yo‘q, avval so‘raymiz",
        "voice": "Yo‘q, avval so‘raymiz",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Ha, yashirincha",
        "voice": "Ha, yashirincha",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Ha, o‘g‘irlab",
        "voice": "Ha, o‘g‘irlab",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Ha, sindirib",
        "voice": "Ha, sindirib",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 230,
    "topic": "Ota-ona va kattalarga hurmat",
    "q": "Takroriy mashq — Kasal bo‘lgan yaqinimizni qanday ko‘ramiz?",
    "options": [
      {
        "label": "Hol so‘rab, duo qilamiz",
        "voice": "Hol so‘rab, duo qilamiz",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Kirmaymiz",
        "voice": "Kirmaymiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Bezovta qilamiz",
        "voice": "Bezovta qilamiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 231,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Birov yaxshilik qilsa nima deymiz?",
    "options": [
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Kerak emas",
        "voice": "Kerak emas",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Indamay o‘tish",
        "voice": "Indamay o‘tish",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Yana ber",
        "voice": "Yana ber",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 232,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Xato qilib qo‘ysak nima deymiz?",
    "options": [
      {
        "label": "Kechirasiz",
        "voice": "Kechirasiz",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Men emas",
        "voice": "Men emas",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Yashirinish",
        "voice": "Yashirinish",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Jahl qilish",
        "voice": "Jahl qilish",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 233,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Aksa urganda nima deymiz?",
    "options": [
      {
        "label": "Alhamdulillah",
        "voice": "Alhamdulillah",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Bismillah",
        "voice": "Bismillah",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Salom",
        "voice": "Salom",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 234,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Birov aksa urganda nima deyiladi?",
    "options": [
      {
        "label": "Yarhamukalloh",
        "voice": "Yarhamukalloh",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Xayr",
        "voice": "Xayr",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Jim",
        "voice": "Jim",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Qoch",
        "voice": "Qoch",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 235,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Yangi kiyim kiysak nima deymiz?",
    "options": [
      {
        "label": "Alhamdulillah, shukr",
        "voice": "Alhamdulillah, shukr",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Yomon",
        "voice": "Yomon",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Kichik",
        "voice": "Kichik",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Yoqmadi",
        "voice": "Yoqmadi",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 236,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Yomg‘ir yog‘sa qanday duo qilamiz?",
    "options": [
      {
        "label": "Foydali bo‘lsin deb so‘raymiz",
        "voice": "Foydali bo‘lsin deb so‘raymiz",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Yomonlaymiz",
        "voice": "Yomonlaymiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Qarg‘aymiz",
        "voice": "Qarg‘aymiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 237,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Xursand bo‘lganda kimga shukr aytamiz?",
    "options": [
      {
        "label": "Allohga",
        "voice": "Allohga",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Hech kimga",
        "voice": "Hech kimga",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Devorga",
        "voice": "Devorga",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Toshga",
        "voice": "Toshga",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 238,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Sovg‘a olsak nima qilamiz?",
    "options": [
      {
        "label": "Rahmat aytib xursand bo‘lamiz",
        "voice": "Rahmat aytib xursand bo‘lamiz",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Otib yuboramiz",
        "voice": "Otib yuboramiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Noliymiz",
        "voice": "Noliymiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 239,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Bilmagan narsamizni so‘rasak qanday so‘raymiz?",
    "options": [
      {
        "label": "Odob bilan so‘raymiz",
        "voice": "Odob bilan so‘raymiz",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Do‘q urib",
        "voice": "Do‘q urib",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Majburlab",
        "voice": "Majburlab",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Yig‘lab",
        "voice": "Yig‘lab",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 240,
    "topic": "Shukr va uzr so‘rash",
    "q": "Takroriy mashq — Xatoni tan olish qanday sifat?",
    "options": [
      {
        "label": "Yaxshi va mardona sifat",
        "voice": "Yaxshi va mardona sifat",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Yomon",
        "voice": "Yomon",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Qo‘rqoqlik",
        "voice": "Qo‘rqoqlik",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Ayb",
        "voice": "Ayb",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 241,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — O‘yinchoqlar bilan o‘ynab bo‘lgach nima qilamiz?",
    "options": [
      {
        "label": "Yig‘ishtiramiz",
        "voice": "Yig‘ishtiramiz",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Sochib ketamiz",
        "voice": "Sochib ketamiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Tepib ketamiz",
        "voice": "Tepib ketamiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 242,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Ovqatdan oldin qo‘lni nima qilamiz?",
    "options": [
      {
        "label": "Yuvamiz",
        "voice": "Yuvamiz",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Artmasdan yeymiz",
        "voice": "Artmasdan yeymiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Kirlatamiz",
        "voice": "Kirlatamiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 243,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Ko‘chaga chiqishdan oldin kiyim qanday bo‘ladi?",
    "options": [
      {
        "label": "Toza va tartibli",
        "voice": "Toza va tartibli",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Kir",
        "voice": "Kir",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Yirtiq",
        "voice": "Yirtiq",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Nam",
        "voice": "Nam",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 244,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Chiqindi qayerga tashlanadi?",
    "options": [
      {
        "label": "Qutiga",
        "voice": "Qutiga",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Yerga",
        "voice": "Yerga",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Derazadan",
        "voice": "Derazadan",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Yo‘lakka",
        "voice": "Yo‘lakka",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 245,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Tishlarni qachon yuvamiz?",
    "options": [
      {
        "label": "Ertalab va kechqurun",
        "voice": "Ertalab va kechqurun",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Hech qachon",
        "voice": "Hech qachon",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Faqat bayramda",
        "voice": "Faqat bayramda",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Yiliga bir",
        "voice": "Yiliga bir",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 246,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Kitob va daftarlarga qanday qaraymiz?",
    "options": [
      {
        "label": "Ehtiyotlab, toza saqlaymiz",
        "voice": "Ehtiyotlab, toza saqlaymiz",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Chizamiz",
        "voice": "Chizamiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Buklaymiz",
        "voice": "Buklaymiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 247,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Xonani toza tutish kimga foyda?",
    "options": [
      {
        "label": "Hamma oila a’zolariga",
        "voice": "Hamma oila a’zolariga",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Hech kimga",
        "voice": "Hech kimga",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Faqat mushukka",
        "voice": "Faqat mushukka",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Faqat shamolga",
        "voice": "Faqat shamolga",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 248,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Hojaratxonadan chiqqach nima qilamiz?",
    "options": [
      {
        "label": "Qo‘lni sovunlab yuvamiz",
        "voice": "Qo‘lni sovunlab yuvamiz",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Yuvmasdan chiqamiz",
        "voice": "Yuvmasdan chiqamiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Devorga artamiz",
        "voice": "Devorga artamiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yuguramiz",
        "voice": "Yuguramiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 249,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Daraxt va gullarga nima qilamiz?",
    "options": [
      {
        "label": "Sug‘orib, asraymiz",
        "voice": "Sug‘orib, asraymiz",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yulamiz",
        "voice": "Yulamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Tepkilaymiz",
        "voice": "Tepkilaymiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 250,
    "topic": "Tozalik va tartib",
    "q": "Takroriy mashq — Suvni tejash deganda nima tushuniladi?",
    "options": [
      {
        "label": "Jo‘mrakni ochiq qoldirmaslik",
        "voice": "Jo‘mrakni ochiq qoldirmaslik",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Oqizib qo‘yish",
        "voice": "Oqizib qo‘yish",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Sovurish",
        "voice": "Sovurish",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Sochish",
        "voice": "Sochish",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 251,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Do‘stimiz yordam so‘rasa nima qilamiz?",
    "options": [
      {
        "label": "Yordam beramiz",
        "voice": "Yordam beramiz",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Kulib ketamiz",
        "voice": "Kulib ketamiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Indamaymiz",
        "voice": "Indamaymiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Rad etamiz",
        "voice": "Rad etamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 252,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — O‘yinda navbatni qanday saqlaymiz?",
    "options": [
      {
        "label": "Navbat bilan o‘ynaymiz",
        "voice": "Navbat bilan o‘ynaymiz",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Tortib olamiz",
        "voice": "Tortib olamiz",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Yig‘latamiz",
        "voice": "Yig‘latamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Itaramiz",
        "voice": "Itaramiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 253,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Do‘stimiz yiqilsa nima qilamiz?",
    "options": [
      {
        "label": "Turishga yordam beramiz",
        "voice": "Turishga yordam beramiz",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Masxara qilamiz",
        "voice": "Masxara qilamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 254,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Yaxshi ko‘rgan narsamizni bo‘lishish qanday?",
    "options": [
      {
        "label": "Saxovatli ish",
        "voice": "Saxovatli ish",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Baxillik",
        "voice": "Baxillik",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Zarar",
        "voice": "Zarar",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 255,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Do‘stimizga qanday laqab qo‘ymaymiz?",
    "options": [
      {
        "label": "Yomon laqab qo‘ymaymiz",
        "voice": "Yomon laqab qo‘ymaymiz",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Masxara qilamiz",
        "voice": "Masxara qilamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Kamsitamiz",
        "voice": "Kamsitamiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 256,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Birga rasm chizganda qanday bo‘lamiz?",
    "options": [
      {
        "label": "Qalamlarni baham ko‘ramiz",
        "voice": "Qalamlarni baham ko‘ramiz",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Sindiramiz",
        "voice": "Sindiramiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Tortamiz",
        "voice": "Tortamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 257,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Janjallashmaslik uchun nima qilamiz?",
    "options": [
      {
        "label": "Kechirimli va sabrli bo‘lamiz",
        "voice": "Kechirimli va sabrli bo‘lamiz",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 258,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Yangi bola kelsa nima qilamiz?",
    "options": [
      {
        "label": "Tanishib, do‘stlashamiz",
        "voice": "Tanishib, do‘stlashamiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Chetlatamiz",
        "voice": "Chetlatamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Quvamiz",
        "voice": "Quvamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 259,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Birovning sirini nima qilamiz?",
    "options": [
      {
        "label": "Saqlaymiz",
        "voice": "Saqlaymiz",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Tarqatamiz",
        "voice": "Tarqatamiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "O‘zgartiramiz",
        "voice": "O‘zgartiramiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 260,
    "topic": "Do‘stlik va hamkorlik",
    "q": "Takroriy mashq — Yaxshi ishda kim bilan birgamiz?",
    "options": [
      {
        "label": "Yaxshi do‘stlar bilan",
        "voice": "Yaxshi do‘stlar bilan",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Yolg‘onchilar bilan",
        "voice": "Yolg‘onchilar bilan",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Buzg‘unchilar bilan",
        "voice": "Buzg‘unchilar bilan",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Hech kim bilan",
        "voice": "Hech kim bilan",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 261,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Yolg‘on gapirish yaxshimi?",
    "options": [
      {
        "label": "Yo‘q, doim rost gapiramiz",
        "voice": "Yo‘q, doim rost gapiramiz",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Ha, foydali",
        "voice": "Ha, foydali",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Ba’zan kerak",
        "voice": "Ba’zan kerak",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Mukofot bor",
        "voice": "Mukofot bor",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 262,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Birovning narsasi tushib qolsa nima qilamiz?",
    "options": [
      {
        "label": "Egasiga qaytaramiz",
        "voice": "Egasiga qaytaramiz",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Olib qolamiz",
        "voice": "Olib qolamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Sotamiz",
        "voice": "Sotamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 263,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Va’da bersak nima qilamiz?",
    "options": [
      {
        "label": "Bajaramiz",
        "voice": "Bajaramiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Unutamiz",
        "voice": "Unutamiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 264,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Omonatga qanday munosabatda bo‘lamiz?",
    "options": [
      {
        "label": "Asrab, vaqtida qaytaramiz",
        "voice": "Asrab, vaqtida qaytaramiz",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Yo‘qotamiz",
        "voice": "Yo‘qotamiz",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "E’tiborsiz qolamiz",
        "voice": "E’tiborsiz qolamiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 265,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Rostgo‘y bola qanday bo‘ladi?",
    "options": [
      {
        "label": "Ishonchli va hurmatli",
        "voice": "Ishonchli va hurmatli",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Shubhali",
        "voice": "Shubhali",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Yolg‘iz",
        "voice": "Yolg‘iz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Qo‘rqoq",
        "voice": "Qo‘rqoq",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  },
  {
    "id": 266,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Topib olingan qalamni nima qilamiz?",
    "options": [
      {
        "label": "Egasi kimligini so‘raymiz",
        "voice": "Egasi kimligini so‘raymiz",
        "ok": true,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Cho‘ntakka solamiz",
        "voice": "Cho‘ntakka solamiz",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Sindirib tashlaymiz",
        "voice": "Sindirib tashlaymiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      }
    ]
  },
  {
    "id": 267,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Darsda javobni o‘zimiz topamizmi?",
    "options": [
      {
        "label": "Ha, halol harakat qilamiz",
        "voice": "Ha, halol harakat qilamiz",
        "ok": true,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Ko‘chiramiz",
        "voice": "Ko‘chiramiz",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Aldaymiz",
        "voice": "Aldaymiz",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/asr.jpeg"
      }
    ]
  },
  {
    "id": 268,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Xatoimizni yashirsak nima bo‘ladi?",
    "options": [
      {
        "label": "Muammo kattalashadi",
        "voice": "Muammo kattalashadi",
        "ok": true,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Tugaydi",
        "voice": "Tugaydi",
        "ok": false,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Unutiladi",
        "voice": "Unutiladi",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Foyda beradi",
        "voice": "Foyda beradi",
        "ok": false,
        "img": "assets/shom.jpeg"
      }
    ]
  },
  {
    "id": 269,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — O‘lchov va hisobda qanday bo‘lamiz?",
    "options": [
      {
        "label": "To‘g‘ri va adolatli",
        "voice": "To‘g‘ri va adolatli",
        "ok": true,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Aldab",
        "voice": "Aldab",
        "ok": false,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Kamaytirib",
        "voice": "Kamaytirib",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Chalkashtirib",
        "voice": "Chalkashtirib",
        "ok": false,
        "img": "assets/xufton.jpeg"
      }
    ]
  },
  {
    "id": 270,
    "topic": "To‘g‘rilik va omonat",
    "q": "Takroriy mashq — Sadoqatli inson qanday bo‘ladi?",
    "options": [
      {
        "label": "So‘zida turadi",
        "voice": "So‘zida turadi",
        "ok": true,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Qochadi",
        "voice": "Qochadi",
        "ok": false,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Aynidi",
        "voice": "Aynidi",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Aldaydi",
        "voice": "Aldaydi",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      }
    ]
  },
  {
    "id": 271,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Kutishga to‘g‘ri kelsa nima qilamiz?",
    "options": [
      {
        "label": "Sabr bilan kutamiz",
        "voice": "Sabr bilan kutamiz",
        "ok": true,
        "img": "assets/bomdod.jpeg"
      },
      {
        "label": "Jahl qilamiz",
        "voice": "Jahl qilamiz",
        "ok": false,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Tepamiz",
        "voice": "Tepamiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      }
    ]
  },
  {
    "id": 272,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — G‘azab kelganda nima qilish kerak?",
    "options": [
      {
        "label": "Xotirjam bo‘lib, duo qilamiz",
        "voice": "Xotirjam bo‘lib, duo qilamiz",
        "ok": true,
        "img": "assets/peshin.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Sindirib tashlaymiz",
        "voice": "Sindirib tashlaymiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      }
    ]
  },
  {
    "id": 273,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Qiyin mashq chiqmasa nima qilamiz?",
    "options": [
      {
        "label": "Yana urinib ko‘ramiz",
        "voice": "Yana urinib ko‘ramiz",
        "ok": true,
        "img": "assets/asr.jpeg"
      },
      {
        "label": "Tashlab ketamiz",
        "voice": "Tashlab ketamiz",
        "ok": false,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      }
    ]
  },
  {
    "id": 274,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Navbat uzun bo‘lsa qanday turamiz?",
    "options": [
      {
        "label": "Tartibli kutamiz",
        "voice": "Tartibli kutamiz",
        "ok": true,
        "img": "assets/shom.jpeg"
      },
      {
        "label": "Siqib kiramiz",
        "voice": "Siqib kiramiz",
        "ok": false,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Janjal qilamiz",
        "voice": "Janjal qilamiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      }
    ]
  },
  {
    "id": 275,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Kichik ukamiz yig‘lasa nima qilamiz?",
    "options": [
      {
        "label": "Ovutamiz, sabr qilamiz",
        "voice": "Ovutamiz, sabr qilamiz",
        "ok": true,
        "img": "assets/xufton.jpeg"
      },
      {
        "label": "Qo‘rqitamiz",
        "voice": "Qo‘rqitamiz",
        "ok": false,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      }
    ]
  },
  {
    "id": 276,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Ob-havo buzilsa nima qilamiz?",
    "options": [
      {
        "label": "Sabr va shukr bilan qabul qilamiz",
        "voice": "Sabr va shukr bilan qabul qilamiz",
        "ok": true,
        "img": "assets/shahodat.jpeg"
      },
      {
        "label": "Norozilik bildiramiz",
        "voice": "Norozilik bildiramiz",
        "ok": false,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Yig‘laymiz",
        "voice": "Yig‘laymiz",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Qarg‘aymiz",
        "voice": "Qarg‘aymiz",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      }
    ]
  },
  {
    "id": 277,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — O‘rganish jarayonida nima kerak?",
    "options": [
      {
        "label": "Sabr va davomiylik",
        "voice": "Sabr va davomiylik",
        "ok": true,
        "img": "assets/namoz.jpeg"
      },
      {
        "label": "Shoshqaloqlik",
        "voice": "Shoshqaloqlik",
        "ok": false,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Dangasalik",
        "voice": "Dangasalik",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "G‘azab",
        "voice": "G‘azab",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      }
    ]
  },
  {
    "id": 278,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Birovning xatosiga qanday javob beramiz?",
    "options": [
      {
        "label": "Kechirim bilan",
        "voice": "Kechirim bilan",
        "ok": true,
        "img": "assets/zakot.jpeg"
      },
      {
        "label": "Qasos bilan",
        "voice": "Qasos bilan",
        "ok": false,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Haqorat bilan",
        "voice": "Haqorat bilan",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Kulgili qilib",
        "voice": "Kulgili qilib",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      }
    ]
  },
  {
    "id": 279,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Charchaganda nima qilamiz?",
    "options": [
      {
        "label": "Dam olamiz",
        "voice": "Dam olamiz",
        "ok": true,
        "img": "assets/roza.jpeg"
      },
      {
        "label": "Jahl qilamiz",
        "voice": "Jahl qilamiz",
        "ok": false,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Uramiz",
        "voice": "Uramiz",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Buzamiz",
        "voice": "Buzamiz",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      }
    ]
  },
  {
    "id": 280,
    "topic": "Sabr va xotirjamlik",
    "q": "Takroriy mashq — Sabrli bolani hamma nima qiladi?",
    "options": [
      {
        "label": "Yaxshi ko‘radi",
        "voice": "Yaxshi ko‘radi",
        "ok": true,
        "img": "assets/haj.jpeg"
      },
      {
        "label": "Qochadi",
        "voice": "Qochadi",
        "ok": false,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Haydaydi",
        "voice": "Haydaydi",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Unutadi",
        "voice": "Unutadi",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      }
    ]
  },
  {
    "id": 281,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Uyqudan uyg‘onganda nima qilish yaxshi?",
    "options": [
      {
        "label": "Duo o‘qish",
        "voice": "Duo o‘qish",
        "ok": true,
        "img": "assets/1_odam.jpeg"
      },
      {
        "label": "Yig‘lash",
        "voice": "Yig‘lash",
        "ok": false,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "G‘azablanish",
        "voice": "G‘azablanish",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "To‘polon qilish",
        "voice": "To‘polon qilish",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      }
    ]
  },
  {
    "id": 282,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Yotishdan oldin nima deymiz?",
    "options": [
      {
        "label": "Bismilloh, Allohumma bismika amutu va ahya",
        "voice": "Bismilloh, Allohumma bismika amutu va ahya",
        "ok": true,
        "img": "assets/2_idris.jpeg"
      },
      {
        "label": "Hech narsa",
        "voice": "Hech narsa",
        "ok": false,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Baqiramiz",
        "voice": "Baqiramiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yuguramiz",
        "voice": "Yuguramiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      }
    ]
  },
  {
    "id": 283,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — O‘rin-ko‘rpani ertalab nima qilamiz?",
    "options": [
      {
        "label": "Yig‘ishtirib tartiblaymiz",
        "voice": "Yig‘ishtirib tartiblaymiz",
        "ok": true,
        "img": "assets/3_nuh.jpeg"
      },
      {
        "label": "Tashlab ketamiz",
        "voice": "Tashlab ketamiz",
        "ok": false,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Sochamiz",
        "voice": "Sochamiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Yirtamiz",
        "voice": "Yirtamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      }
    ]
  },
  {
    "id": 284,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Erta yotishning foydasi qanday?",
    "options": [
      {
        "label": "Ertalab tetik uyg‘onamiz",
        "voice": "Ertalab tetik uyg‘onamiz",
        "ok": true,
        "img": "assets/4_hud.jpeg"
      },
      {
        "label": "Charchaymiz",
        "voice": "Charchaymiz",
        "ok": false,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Kech qolamiz",
        "voice": "Kech qolamiz",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Kasal bo‘lamiz",
        "voice": "Kasal bo‘lamiz",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      }
    ]
  },
  {
    "id": 285,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Kechasi shovqin qilish mumkinmi?",
    "options": [
      {
        "label": "Yo‘q, qo‘shnilarni bezovta qilmaymiz",
        "voice": "Yo‘q, qo‘shnilarni bezovta qilmaymiz",
        "ok": true,
        "img": "assets/5_solih.jpeg"
      },
      {
        "label": "Ha, baland ovozda",
        "voice": "Ha, baland ovozda",
        "ok": false,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Ha, nog‘ora chalib",
        "voice": "Ha, nog‘ora chalib",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Ha, yugurib",
        "voice": "Ha, yugurib",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      }
    ]
  },
  {
    "id": 286,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Tongda ilk nima qilinadi?",
    "options": [
      {
        "label": "Yuz-qo‘l yuvilib, shukr aytiladi",
        "voice": "Yuz-qo‘l yuvilib, shukr aytiladi",
        "ok": true,
        "img": "assets/6_ibrohim.jpeg"
      },
      {
        "label": "Telefonga yopishiladi",
        "voice": "Telefonga yopishiladi",
        "ok": false,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Yana yig‘lanadi",
        "voice": "Yana yig‘lanadi",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Arazlanadi",
        "voice": "Arazlanadi",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      }
    ]
  },
  {
    "id": 287,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Xayrli tun tilash qanday odob?",
    "options": [
      {
        "label": "Mehribonlik belgisi",
        "voice": "Mehribonlik belgisi",
        "ok": true,
        "img": "assets/7_lut.jpeg"
      },
      {
        "label": "Yomon odat",
        "voice": "Yomon odat",
        "ok": false,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Shart emas",
        "voice": "Shart emas",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      }
    ]
  },
  {
    "id": 288,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Tush ko‘rganda yomon bo‘lsa nima qilamiz?",
    "options": [
      {
        "label": "Allohdan panoh so‘raymiz",
        "voice": "Allohdan panoh so‘raymiz",
        "ok": true,
        "img": "assets/8_ismoil.jpeg"
      },
      {
        "label": "Qo‘rqib baqiramiz",
        "voice": "Qo‘rqib baqiramiz",
        "ok": false,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Yolg‘on qo‘shamiz",
        "voice": "Yolg‘on qo‘shamiz",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      }
    ]
  },
  {
    "id": 289,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Uyqu oldidan xona qanday bo‘ladi?",
    "options": [
      {
        "label": "Yorug‘ligi kam, sokin",
        "voice": "Yorug‘ligi kam, sokin",
        "ok": true,
        "img": "assets/9_ishoq.jpeg"
      },
      {
        "label": "Shovqinli",
        "voice": "Shovqinli",
        "ok": false,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Kir",
        "voice": "Kir",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Tartibsiz",
        "voice": "Tartibsiz",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      }
    ]
  },
  {
    "id": 290,
    "topic": "Uyqu va tong odobi",
    "q": "Takroriy mashq — Bomdod vaqtida uyg‘onish qanday?",
    "options": [
      {
        "label": "Barakali va foydali",
        "voice": "Barakali va foydali",
        "ok": true,
        "img": "assets/10_yaqub.jpeg"
      },
      {
        "label": "Zararli",
        "voice": "Zararli",
        "ok": false,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Bema’ni",
        "voice": "Bema’ni",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Noto‘g‘ri",
        "voice": "Noto‘g‘ri",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      }
    ]
  },
  {
    "id": 291,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Dars boshlanishidan oldin nima deymiz?",
    "options": [
      {
        "label": "Robbi zidni ilma",
        "voice": "Robbi zidni ilma",
        "ok": true,
        "img": "assets/11_yusuf.jpeg"
      },
      {
        "label": "Zerikdim",
        "voice": "Zerikdim",
        "ok": false,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Jim",
        "voice": "Jim",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      }
    ]
  },
  {
    "id": 292,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Ustoz gapirganda nima qilamiz?",
    "options": [
      {
        "label": "Diqqat bilan eshitamiz",
        "voice": "Diqqat bilan eshitamiz",
        "ok": true,
        "img": "assets/12_ayyub.jpeg"
      },
      {
        "label": "Gaplashamiz",
        "voice": "Gaplashamiz",
        "ok": false,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Uxlaymiz",
        "voice": "Uxlaymiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "O‘ynaymiz",
        "voice": "O‘ynaymiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      }
    ]
  },
  {
    "id": 293,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Yangi so‘z o‘rgansak nima qilamiz?",
    "options": [
      {
        "label": "Takrorlab mustahkamlaymiz",
        "voice": "Takrorlab mustahkamlaymiz",
        "ok": true,
        "img": "assets/13_shuayb.jpeg"
      },
      {
        "label": "Unutamiz",
        "voice": "Unutamiz",
        "ok": false,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Yashiramiz",
        "voice": "Yashiramiz",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Kulamiz",
        "voice": "Kulamiz",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      }
    ]
  },
  {
    "id": 294,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Kitobni qanday o‘qiymiz?",
    "options": [
      {
        "label": "Tinch va tartibli joyda",
        "voice": "Tinch va tartibli joyda",
        "ok": true,
        "img": "assets/14_muso.jpeg"
      },
      {
        "label": "Yugurib",
        "voice": "Yugurib",
        "ok": false,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yirtib",
        "voice": "Yirtib",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Chizib",
        "voice": "Chizib",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      }
    ]
  },
  {
    "id": 295,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Savol berish odobi qanday?",
    "options": [
      {
        "label": "Qo‘l ko‘tarib, muloyim so‘rash",
        "voice": "Qo‘l ko‘tarib, muloyim so‘rash",
        "ok": true,
        "img": "assets/15_horun.jpeg"
      },
      {
        "label": "Baqirib",
        "voice": "Baqirib",
        "ok": false,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Qo‘pol",
        "voice": "Qo‘pol",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "To‘xtatib",
        "voice": "To‘xtatib",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      }
    ]
  },
  {
    "id": 296,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Ilm o‘rgangan odam nima qiladi?",
    "options": [
      {
        "label": "Amal qiladi",
        "voice": "Amal qiladi",
        "ok": true,
        "img": "assets/16_zulkifl.jpeg"
      },
      {
        "label": "Maqtanadi",
        "voice": "Maqtanadi",
        "ok": false,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Kibrlanadi",
        "voice": "Kibrlanadi",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Unutadi",
        "voice": "Unutadi",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      }
    ]
  },
  {
    "id": 297,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Xatoni tuzatgan ustozga nima deymiz?",
    "options": [
      {
        "label": "Rahmat",
        "voice": "Rahmat",
        "ok": true,
        "img": "assets/17_dovud.jpeg"
      },
      {
        "label": "Xafa bo‘lamiz",
        "voice": "Xafa bo‘lamiz",
        "ok": false,
        "img": "assets/21_yunus.jpeg"
      },
      {
        "label": "Arazlaymiz",
        "voice": "Arazlaymiz",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Qochamiz",
        "voice": "Qochamiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      }
    ]
  },
  {
    "id": 298,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Kichik ukaga ham ilm o‘rgatish mumkinmi?",
    "options": [
      {
        "label": "Ha, mehr bilan o‘rgatamiz",
        "voice": "Ha, mehr bilan o‘rgatamiz",
        "ok": true,
        "img": "assets/18_sulaymon.jpeg"
      },
      {
        "label": "Yo‘q, mumkin emas",
        "voice": "Yo‘q, mumkin emas",
        "ok": false,
        "img": "assets/22_zakariyo.jpeg"
      },
      {
        "label": "Faqat kulib",
        "voice": "Faqat kulib",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Faqat urib",
        "voice": "Faqat urib",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      }
    ]
  },
  {
    "id": 299,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Har kuni oz-ozdan o‘qish qanday?",
    "options": [
      {
        "label": "Eng samarali usul",
        "voice": "Eng samarali usul",
        "ok": true,
        "img": "assets/19_ilyos.jpeg"
      },
      {
        "label": "Foydasiz",
        "voice": "Foydasiz",
        "ok": false,
        "img": "assets/23_yahyo.jpeg"
      },
      {
        "label": "Qiyin",
        "voice": "Qiyin",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Xato",
        "voice": "Xato",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      }
    ]
  },
  {
    "id": 300,
    "topic": "Ilm va tinglash odobi",
    "q": "Takroriy mashq — Ilm yo‘lida kim yordam beradi?",
    "options": [
      {
        "label": "Alloh taolo",
        "voice": "Alloh taolo",
        "ok": true,
        "img": "assets/20_alyasa.jpeg"
      },
      {
        "label": "Hech kim",
        "voice": "Hech kim",
        "ok": false,
        "img": "assets/24_iso.jpeg"
      },
      {
        "label": "Tosh",
        "voice": "Tosh",
        "ok": false,
        "img": "assets/25_muhammad.jpeg"
      },
      {
        "label": "Shamol",
        "voice": "Shamol",
        "ok": false,
        "img": "assets/bomdod.jpeg"
      }
    ]
  }
];
