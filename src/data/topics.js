// Mavzular va savollar. answer: 0=A, 1=B, 2=C, 3=D
const TOPICS = [
 {
  "id": 1,
  "title": "UX va UI nima?",
  "desc": "Foydalanuvchi tajribasi va interfeys, ular orasidagi farq, UX/UI dizayner ishi.",
  "questions": [
   {
    "n": 1,
    "q": "Ilovadan foydalanganda his qilinadigan ishonch yoki stress UX ga kiradimi?",
    "options": [
     "Faqat ilova pullik bo'lgandagina kiradi",
     "Yo'q, UX faqat tugmalar joylashuvi haqida",
     "Ha, his-tuyg'u ham tajribaning bir qismi",
     "Yo'q, his-tuyg'u faqat UI dizaynerni qiziqtiradi"
    ],
    "answer": 2,
    "explain": "UX keng tushuncha: tezlik, tushunarlilik va hatto his-tuyg'u ham unga kiradi."
   },
   {
    "n": 2,
    "q": "Bir xil ilova turli mamlakatlarda chiqarilsa, odatda nima o'zgaradi?",
    "options": [
     "Hech narsa o'zgarmaydi, ilova hamma joyda bir xil",
     "Har bir mamlakat uchun yangi ilova noldan yoziladi",
     "UX butunlay o'zgaradi, UI esa doim bir xil qoladi",
     "UI madaniyatga moslanadi, UX asosi esa o'xshash qoladi"
    ],
    "answer": 3,
    "explain": "Ranglar va belgilar madaniyatga moslanadi (UI), lekin qulaylik mantig'i (UX) asosan saqlanadi."
   },
   {
    "n": 3,
    "q": "«Yangi foydalanuvchi qayerga bosishni darhol tushunadi» — bu nimaga misol?",
    "options": [
     "UX — tushunarlilik tajribaning bir qismi",
     "Dashboard — chunki ekranda raqamlar ko'p",
     "UI — chunki tugmalar chiroyli bo'yalgan",
     "Brend — chunki logotip hammaga tanish"
    ],
    "answer": 0,
    "explain": "Tushuntirishsiz tushunarli bo'lish — yaxshi UX belgisi."
   },
   {
    "n": 4,
    "q": "UX/UI dizayn qayerlarda qo'llanadi?",
    "options": [
     "Faqat kompyuter o'yinlari va multfilmlarda",
     "Faqat veb-saytlarda, mobil ilovalarda emas",
     "Sayt, mobil ilova, dashboard va aqlli qurilmalarda",
     "Faqat bosma gazeta, jurnal va kitob muqovalarini bezashda"
    ],
    "answer": 2,
    "explain": "Soha keng: aqlli soat va televizor ekranlari ham dizaynerlar tomonidan yaratiladi."
   },
   {
    "n": 5,
    "q": "UX faqat ekran bilan bog'liqmi?",
    "options": [
     "Ha, UX faqat mobil ilova ekranlarida bo'ladi",
     "Yo'q, buyurtmani kutish va qo'ng'iroq xizmati ham tajribaga kiradi",
     "Ha, UX faqat veb-sayt va mobil ilova sahifalari uchun ishlatiladigan atama",
     "Yo'q, UX faqat qog'ozdagi chizmalarga tegishli"
    ],
    "answer": 1,
    "explain": "UX — butun tajriba: o'ram ochilishi, kutish, qo'llab-quvvatlash xizmati ham shunga kiradi."
   },
   {
    "n": 6,
    "q": "Bitta tugma misolida UX va UI qanday ajraladi?",
    "options": [
     "Tugma faqat UX ga tegishli, UI ga aloqasi yo'q",
     "Rangi — UX, joylashuvi va tushunarliligi — UI",
     "Tugma faqat UI ga tegishli, UX ga aloqasi yo'q",
     "Rangi — UI, joylashuvi va tushunarliligi — UX"
    ],
    "answer": 3,
    "explain": "Bitta element ikkala tomonga ham tegishli bo'lishi mumkin."
   },
   {
    "n": 7,
    "q": "Kichik jamoa yoki startapda dizayn ishi odatda qanday taqsimlanadi?",
    "options": [
     "UX umuman qilinmaydi, faqat UI chiziladi",
     "Bitta dizayner ham UX, ham UI ni bajaradi",
     "Har bir ekran uchun alohida dizayner yollanadi",
     "Dizayn ishini faqat dasturchilar bajaradi"
    ],
    "answer": 1,
    "explain": "Kichik jamoalarda bitta odam ikkalasini qiladi, katta kompaniyalarda esa ular alohida lavozimlar."
   },
   {
    "n": 8,
    "q": "Nega yaxshi dizayn qilingan narsalarning ko'pchiligini sezmaymiz?",
    "options": [
     "Chunki ular ekranda juda kichik ko'rsatiladi",
     "Chunki ularni faqat dizaynerlar ishlata oladi",
     "Chunki ular doim kulrang rangda bo'ladi",
     "Ular yaxshi ishlasa, e'tibor bermaymiz"
    ],
    "answer": 3,
    "explain": "Yaxshi dizayn «ko'rinmas»: hammasi o'z-o'zidan bo'layotgandek tuyuladi."
   },
   {
    "n": 9,
    "q": "UX tushunchasiga quyidagilardan qaysilari kiradi?",
    "options": [
     "Tezlik, tushunarlilik, qadamlar soni va his-tuyg'u",
     "Faqat animatsiyalar soni va ularning chiroyliligi",
     "Faqat ranglar, shriftlar va ikonlarning mosligi",
     "Faqat logotip, brend nomi va reklama bannerlari"
    ],
    "answer": 0,
    "explain": "UX kengroq: tezlik, tushunarlilik, qadamlar, xatodan keyin nima bo'lishi va hatto his-tuyg'u."
   },
   {
    "n": 10,
    "q": "Quyidagilardan qaysi biri UI ga tegishli?",
    "options": [
     "Yangi foydalanuvchi qayerga bosishni darhol tushunishi",
     "Sahifaning 1 soniyada ochilishi",
     "To'lovning 2 bosishda bajarilishi",
     "Tugma rangining ko'k bo'lishi"
    ],
    "answer": 3,
    "explain": "Rang — ko'rinishga oid element, shuning uchun UI. Qolganlari qulaylik va tezlik, ya'ni UX."
   },
   {
    "n": 11,
    "q": "Ilova juda chiroyli, lekin «To'lash» tugmasi uchinchi menyu ichida yashirin. To'g'ri xulosa qaysi?",
    "options": [
     "UI muammosi: tugma rangini yorqinroq qilish yetarli",
     "UX muammosi: tugmani ko'rinadigan joyga chiqarish kerak",
     "Muammo yo'q, chunki ilova juda chiroyli chiqqan",
     "Animatsiya muammosi: barcha animatsiyalarni o'chirish kerak"
    ],
    "answer": 1,
    "explain": "Muammo joylashuv va topish qiyinligida — bu UX. Rangni o'zgartirish uni hal qilmaydi."
   },
   {
    "n": 12,
    "q": "«Interfeys» atamasi nimani bildiradi?",
    "options": [
     "Odam va dastur uchrashadigan joy: ekran, tugma, menyu",
     "Dastur kodining asosiy fayli",
     "Internetga ulanish tezligining turi",
     "Kompyuterning ichidagi protsessor, xotira va boshqa qismlar"
    ],
    "answer": 0,
    "explain": "Interfeys — odam dastur bilan muloqot qiladigan qism: ekranlar, tugmalar, menyular."
   },
   {
    "n": 13,
    "q": "UI qisqartmasi nimani anglatadi?",
    "options": [
     "User Interface — foydalanuvchi interfeysi",
     "Unique Interaction — noyob muloqot",
     "Universal Information — umumiy axborot",
     "User Internet — foydalanuvchi interneti"
    ],
    "answer": 0,
    "explain": "UI — User Interface: mahsulotning ko'rinadigan qismi (rang, tugma, shrift, ikon, joylashuv)."
   },
   {
    "n": 14,
    "q": "Taom chiroyli bezatilgan, lekin uni bir soat kutish kerak. Mijoz odatda nima qiladi?",
    "options": [
     "Kutishni umuman sezmaydi",
     "Bezak uchun qo'shimcha pul to'laydi",
     "Har kuni shu restoranga keladi",
     "Bu restoranga qaytib kelmaydi"
    ],
    "answer": 3,
    "explain": "Chiroyli bezak (UI) yomon xizmatni (UX) oqlamaydi."
   },
   {
    "n": 15,
    "q": "Katta kompaniyalarda UX va UI ishi qanday tashkil etiladi?",
    "options": [
     "Dizayn ishi umuman bajarilmaydi",
     "Alohida lavozim va jamoalarga bo'linadi",
     "Faqat UX bor, UI dizayner kerak emas",
     "Butun dizaynni bitta odam bajaradi"
    ],
    "answer": 1,
    "explain": "Katta kompaniyalarda UX va UI uchun alohida mutaxassislar va jamoalar bo'ladi."
   },
   {
    "n": 16,
    "q": "UX asosan qaysi savolga javob beradi?",
    "options": [
     "«Qanday ko'rinadi?»",
     "«Qancha pul turadi?»",
     "«Uni kim dasturlagan?»",
     "«Qulaymi?»"
    ],
    "answer": 3,
    "explain": "UX savoli — «Qulaymi?». «Qanday ko'rinadi?» esa UI savoli."
   },
   {
    "n": 17,
    "q": "Dizaynerning maketini ishlaydigan sayt yoki ilovaga kim aylantiradi?",
    "options": [
     "Reklama menejeri",
     "Foydalanuvchining o'zi",
     "Buxgalter",
     "Dasturchi (front-end)"
    ],
    "answer": 3,
    "explain": "Front-end dasturchi dizayner chizgan ekranlarni kod yordamida ishlaydigan holatga keltiradi."
   },
   {
    "n": 18,
    "q": "Nima uchun UX va UI ikkalasi ham kerak?",
    "options": [
     "Ular bir xil narsa, faqat turli kompaniyalarda turlicha ataladi",
     "UI yaxshi bo'lsa, foydalanuvchi UX kamchiliklarini umuman sezmaydi",
     "Chiroyli, lekin chalkash ilova ham, qulay, lekin xunuk ilova ham yaxshi emas",
     "Qonun bo'yicha har bir ilovada ikki xil dizayner ishlashi shart"
    ],
    "answer": 2,
    "explain": "UX va UI bir-birini to'ldiradi: biri qulaylik, ikkinchisi ko'rinish uchun javob beradi."
   },
   {
    "n": 19,
    "q": "Restoran o'xshatishida qaysi biri UX ga misol?",
    "options": [
     "Idishlarning chiroyli rangi",
     "Ofitsiantning tez kelishi",
     "Taom ustidagi chiroyli bezak",
     "Stol ustidagi gullar va sham"
    ],
    "answer": 1,
    "explain": "Kutish vaqti, menyuni tushunish, hisobni to'lash qulayligi — UX."
   },
   {
    "n": 20,
    "q": "Eshik chiroyli, lekin uni itarish yoki tortish kerakligi tushunarsiz. Qaysi tomoni yomon ishlangan?",
    "options": [
     "UX",
     "Brend",
     "UI",
     "Dashboard"
    ],
    "answer": 0,
    "explain": "Eshik chiroyli bo'lishi mumkin (UI), lekin odamni chalkashtirdi — bu UX muammosi."
   },
   {
    "n": 21,
    "q": "Darsda aytilganidek, eng ko'p uchraydigan xato fikr qaysi?",
    "options": [
     "«UI — mahsulotning ko'rinadigan qismi»",
     "«UX — foydalanuvchi tajribasi»",
     "«UX va UI bir-birini to'ldiradi»",
     "«UX — bu chiroyli dizayn»"
    ],
    "answer": 3,
    "explain": "Chiroylilik asosan UI ning ishi. UX undan ancha kengroq tushuncha."
   },
   {
    "n": 22,
    "q": "Ilovadagi tugmalar shunchalik kichikki, ularni barmoq bilan bosish qiyin. Bu asosan qanday muammo?",
    "options": [
     "UX — foydalanish qiyinlashgan",
     "Muammo yo'q — kichik tugma chiroyli ko'rinadi",
     "Brend — logotip ko'rinmay qolgan",
     "Tadqiqot — so'rovnoma o'tkazilmagan"
    ],
    "answer": 0,
    "explain": "Tugmani bosish qulayligi foydalanuvchi tajribasiga bevosita ta'sir qiladi."
   },
   {
    "n": 23,
    "q": "Restoran o'xshatishida UI nimaga to'g'ri keladi?",
    "options": [
     "Taomning bezatilishi, idish va stol bezagi",
     "Ofitsiantning tez kelishi",
     "Hisobni karta orqali tez va oson to'lash imkoniyati",
     "Menyuni tushunish osonligi"
    ],
    "answer": 0,
    "explain": "Restoranda UI — ko'rinish (bezak, idish). Xizmat tezligi va qulaylik — UX."
   },
   {
    "n": 24,
    "q": "Yaxshi UX/UI biznesga nima beradi?",
    "options": [
     "Dasturchilar sonini kamaytirib, kodni qisqartiradi",
     "Mamnunlikni oshiradi va brendga ishonch uyg'otadi",
     "Reklama xarajatlarini butunlay nolga tushiradi",
     "Raqobatchilarni bozordan darhol chiqarib yuboradi"
    ],
    "answer": 1,
    "explain": "Yaxshi UX/UI mamnunlikni oshiradi, raqobatda yutishga va ishonch qozonishga yordam beradi."
   },
   {
    "n": 25,
    "q": "Quyidagilardan qaysi biri interfeys dizayni uchun mo'ljallangan dastur?",
    "options": [
     "Telegram",
     "Figma",
     "Zoom",
     "Excel"
    ],
    "answer": 1,
    "explain": "Figma dizaynerlar uchun; qolganlari muloqot va jadval dasturlari."
   },
   {
    "n": 26,
    "q": "«Brend» atamasi nimani anglatadi?",
    "options": [
     "Kompaniya nomi, belgisi va unga bo'lgan ishonch",
     "Sayt sahifasining yuklanish tezligi",
     "Faqat kompaniya logotipining rangi va uning o'lchami",
     "Ilovadagi eng katta va yorqin tugma"
    ],
    "answer": 0,
    "explain": "Brend — nom, belgi hamda odamlarda paydo bo'ladigan ishonch va taassurot."
   },
   {
    "n": 27,
    "q": "Figma nima?",
    "options": [
     "Veb-sahifalar uchun dasturlash tili",
     "Matnlarni tahrirlash uchun ofis dasturi",
     "Interfeys dizayni uchun onlayn vosita",
     "Kompyuterni viruslardan himoya qiluvchi dastur"
    ],
    "answer": 2,
    "explain": "Figma — ekranlar, wireframe va prototiplar chiziladigan bepul onlayn dizayn vositasi."
   },
   {
    "n": 28,
    "q": "Sketch nima?",
    "options": [
     "Foydalanuvchilar ro'yxati jadvali",
     "Kompaniyaning rasmiy logotipi",
     "Qo'lda tez chizilgan dastlabki chizma",
     "Ilovaning dasturlangan yakuniy versiyasi"
    ],
    "answer": 2,
    "explain": "Sketch — g'oyani tez ko'rsatish uchun qog'ozda chizilgan oddiy chizma."
   },
   {
    "n": 29,
    "q": "UI asosan qaysi savolga javob beradi?",
    "options": [
     "«Qulaymi?»",
     "«Necha kishi foydalanadi?»",
     "«Qancha tez ishlaydi?»",
     "«Qanday ko'rinadi?»"
    ],
    "answer": 3,
    "explain": "UI rang, shrift, tugma va ikonlar orqali mahsulot qanday ko'rinishini belgilaydi."
   },
   {
    "n": 30,
    "q": "Quyidagilardan qaysi biri UI elementi EMAS?",
    "options": [
     "Shrift",
     "Foydalanuvchi bilan intervyu",
     "Tugma",
     "Ikon"
    ],
    "answer": 1,
    "explain": "Intervyu — UX tadqiqot usuli. Tugma, ikon va shrift — ko'rinadigan UI elementlari."
   },
   {
    "n": 31,
    "q": "Yaxshi UX odatda qanday seziladi?",
    "options": [
     "Deyarli sezilmaydi — hammasi «o'zi bo'ladi»",
     "Darhol seziladi, chunki ekran juda yorqin bo'ladi",
     "Faqat ilova birinchi marta ochilganda ko'rinadi",
     "Foydalanuvchi har safar dizaynerga minnatdorchilik yozadi"
    ],
    "answer": 0,
    "explain": "Yaxshi UX ni sezmaymiz, yomon UX esa darhol bilinadi — g'azablanamiz."
   },
   {
    "n": 32,
    "q": "Yangi foydalanuvchi ilovani bir necha soniyada tushunmasa, ko'pincha nima qiladi?",
    "options": [
     "Telefonini boshqa modelga almashtiradi",
     "Uni yopib, boshqa ilovaga o'tadi",
     "Qo'llanmani boshidan oxirigacha o'qiydi",
     "Ilova yaratuvchilariga xat yozib kutadi"
    ],
    "answer": 1,
    "explain": "Shuning uchun ham birinchi taassurot va tushunarlilik UX da juda muhim."
   },
   {
    "n": 33,
    "q": "Quyidagilardan qaysi biri UX ga tegishli?",
    "options": [
     "To'lov 2 bosishda bajariladi",
     "Shrift sifatida «Roboto» tanlangan",
     "Barcha ikonlar bir xil uslubda chizilgan",
     "Fon rangi to'q ko'k qilib belgilangan"
    ],
    "answer": 0,
    "explain": "Qadamlar soni — foydalanuvchi tajribasi (UX). Shrift, ikon va rang — UI."
   },
   {
    "n": 34,
    "q": "UX qisqartmasi nimani anglatadi?",
    "options": [
     "Universal Experience — umumiy tajriba",
     "User Exchange — foydalanuvchi almashinuvi",
     "User Experience — foydalanuvchi tajribasi",
     "User Extension — foydalanuvchi kengaytmasi"
    ],
    "answer": 2,
    "explain": "UX — User Experience, ya'ni odam mahsulot orqali maqsadiga qanchalik oson va yoqimli yetib borishi."
   },
   {
    "n": 35,
    "q": "UI dizayner qaysi ishni bajaradi?",
    "options": [
     "Prototipni odamlarga sinab ko'rsatadi",
     "Ekranlarga rang, shrift va ikon beradi",
     "Foydalanuvchilardan chuqur intervyu oladi",
     "Foydalanuvchi muammolarini daftarga yozib boradi"
    ],
    "answer": 1,
    "explain": "UI dizayner vizual uyg'unlik bilan ishlaydi: rang, shrift, ikon, uslub."
   },
   {
    "n": 36,
    "q": "«Ilovadagi barcha ikonlar bir xil uslubda» — bu nimaga misol?",
    "options": [
     "Tadqiqot",
     "Prototip",
     "UI",
     "UX"
    ],
    "answer": 2,
    "explain": "Ikonlar uslubining birligi — vizual uyg'unlik, ya'ni UI ishi."
   },
   {
    "n": 37,
    "q": "UI dizayner nimani ta'minlaydi?",
    "options": [
     "Prototip odamlarga sinab ko'rsatilishini",
     "Barcha ekranlar bir uslubda ko'rinishini",
     "Server va ma'lumotlar bazasi ishlashini",
     "Foydalanuvchi muammolari yozib olinishini"
    ],
    "answer": 1,
    "explain": "UI dizayner sxemaga rang, shrift, ikon beradi va hamma ekranni bir uslubga keltiradi."
   },
   {
    "n": 38,
    "q": "Xatolik yuz berganda ekranda faqat «Error 0x45» yozuvi chiqadi. Bu qanday muammo?",
    "options": [
     "Muammo yo'q — xato kodi har doim yetarli",
     "Brend — xabarda kompaniya logotipi yo'q",
     "UX — xabar tushunarsiz va nima qilishni aytmaydi",
     "UI — xabar yozuvi qizil rangda bo'lishi kerak edi"
    ],
    "answer": 2,
    "explain": "Yaxshi xato xabari nima bo'lganini va endi nima qilish kerakligini oddiy tilda aytadi."
   },
   {
    "n": 39,
    "q": "Aqlli soat va televizor ekranlarini kimlar yaratadi?",
    "options": [
     "Faqat elektr muhandislari",
     "Faqat reklama agentliklari",
     "UX/UI dizaynerlar",
     "Faqat qurilma sotuvchilari"
    ],
    "answer": 2,
    "explain": "Soha keng: aqlli qurilmalarning ekranlari ham dizaynerlar tomonidan ishlab chiqiladi."
   },
   {
    "n": 40,
    "q": "Bankomatdan pul yechish uchun 9 ta ekrandan o'tish kerak. Bu qanday muammo?",
    "options": [
     "Muammo emas — xavfsizlik uchun shunday bo'lishi shart",
     "Brend muammosi — bank logotipi kichik",
     "UI muammosi — ekran rangi noto'g'ri tanlangan",
     "UX muammosi — qadamlar soni juda ko'p"
    ],
    "answer": 3,
    "explain": "Qadamlar soni UX ning muhim jihati: maqsadga qancha tez yetish mumkinligi."
   },
   {
    "n": 41,
    "q": "Do'kon eshigiga «Itarish» yozuvi qo'shildi. Bu qaysi tomonni yaxshilaydi?",
    "options": [
     "UX — odam endi chalkashmaydi",
     "Brend — do'kon nomi mashhurroq bo'ladi",
     "UI — eshik ancha chiroyliroq ko'rinadi",
     "Hech qaysi — yozuv eshikka aloqador emas"
    ],
    "answer": 0,
    "explain": "Yozuv odamga nima qilishni tushuntiradi — foydalanish osonlashadi, bu UX."
   },
   {
    "n": 42,
    "q": "Onlayn do'konda mahsulotni savatga qo'shish uchun 5 ta sahifadan o'tish kerak. Qanday yaxshilash mumkin?",
    "options": [
     "Har bir sahifaga yangi rang berish kerak",
     "Shriftni kattaroq va qalinroq qilish yetarli",
     "Qadamlar sonini kamaytirish kerak",
     "Har bir sahifaga ko'proq banner qo'shish kerak"
    ],
    "answer": 2,
    "explain": "Qadamlar sonini qisqartirish — UX ni yaxshilashning eng aniq yo'li."
   },
   {
    "n": 43,
    "q": "«Foydalanuvchi» kim?",
    "options": [
     "Mahsulotni dasturlaydigan odam",
     "Mahsulotdan foydalanadigan odam",
     "Mahsulot uchun pul ajratadigan investor",
     "Mahsulotni reklama qiladigan odam"
    ],
    "answer": 1,
    "explain": "Foydalanuvchi — ilova, sayt yoki qurilmadan foydalanadigan inson."
   },
   {
    "n": 44,
    "q": "UX dizayner qaysi ishni bajaradi?",
    "options": [
     "Foydalanuvchilar bilan gaplashib, muammosini o'rganadi",
     "Logotip uchun chiroyli bezak chizadi",
     "Barcha ekranlarga bir xil shrift beradi",
     "Barcha ikonlar uchun mos ranglar palitrasini tanlab beradi"
    ],
    "answer": 0,
    "explain": "UX dizayner tadqiqot, sketch, wireframe, prototip va test bilan shug'ullanadi."
   },
   {
    "n": 45,
    "q": "«Ilovada shrift sifatida Roboto ishlatilgan» — bu gap nimaga tegishli?",
    "options": [
     "Hech biriga, chunki bu dasturchining ishi",
     "UX ga, chunki shrift tanlovi qadamlar sonini kamaytiradi",
     "Brendga, chunki shrift kompaniya nomini bildiradi",
     "UI ga, chunki shrift — ko'rinish elementi"
    ],
    "answer": 3,
    "explain": "Shrift, rang va ikon — UI dizaynerning asosiy ish quroli."
   },
   {
    "n": 46,
    "q": "Ilovaga tungi rejim qo'shildi: fon qora, yozuvlar oq rangga o'tdi. Bu o'zgarish ko'proq nimaga tegishli?",
    "options": [
     "Tadqiqotga — yangi intervyu o'tkazildi",
     "Brendga — kompaniya nomi o'zgardi",
     "UX ga — to'lov qadamlari kamaydi",
     "UI ga — ranglar sxemasi o'zgardi"
    ],
    "answer": 3,
    "explain": "Rang sxemasining o'zgarishi — vizual ko'rinish, ya'ni UI."
   },
   {
    "n": 47,
    "q": "Nega restoranlar ham bezakka, ham xizmat sifatiga pul sarflaydi?",
    "options": [
     "Chunki bezak xizmat sifatini to'liq almashtiradi",
     "Chunki qonun bo'yicha ikkalasi ham majburiy",
     "Mijozga ham chiroylilik, ham qulaylik kerak",
     "Chunki mijozlar faqat bezakka e'tibor beradi"
    ],
    "answer": 2,
    "explain": "Restoranlar ham UI (bezak), ham UX (xizmat) ga sarmoya kiritadi — xuddi ilovalar kabi."
   },
   {
    "n": 48,
    "q": "UX yomon bo'lsa, foydalanuvchi odatda nima qiladi?",
    "options": [
     "Hech qachon hech narsani sezmaydi",
     "Ilovani avvalgidan ham ko'proq ishlatadi",
     "Darhol sezadi va asabiylashadi",
     "Dizaynerga rahmat aytib xat yozadi"
    ],
    "answer": 2,
    "explain": "Yomon UX darhol seziladi: odam g'azablanadi va ko'pincha mahsulotni tark etadi."
   },
   {
    "n": 49,
    "q": "«Dashboard» nima?",
    "options": [
     "Bosib ko'rish mumkin bo'lgan interaktiv jonli model",
     "Ekranning oddiy, rangsiz sxemasi",
     "Kompaniyaning logotipi va nomi",
     "Grafik va raqamlar jamlangan ma'lumotlar paneli"
    ],
    "answer": 3,
    "explain": "Dashboard — bir ekranda grafik va raqamlarni ko'rsatadigan ma'lumotlar paneli."
   },
   {
    "n": 50,
    "q": "«Sahifa 1 soniyada ochiladi» — bu nimaga misol?",
    "options": [
     "Brendga — kompaniyaga bo'lgan ishonchga",
     "UX ga — tezlik ham tajribaning bir qismi",
     "Wireframe ga — ekranning oddiy sxemasiga",
     "UI ga — sahifaning tashqi ko'rinishiga"
    ],
    "answer": 1,
    "explain": "UX faqat chiroylilik emas: tezlik, tushunarlilik, qadamlar soni ham unga kiradi."
   }
  ]
 },
 {
  "id": 2,
  "title": "UX/UI tamoyillari va dizayn jarayoni",
  "desc": "4C tamoyili, UX tamoyillari, wireframe, mockup, prototip, Design Thinking.",
  "questions": [
   {
    "n": 1,
    "q": "Dizayn bosqichlarining to'g'ri tartibi qaysi?",
    "options": [
     "Prototip → test → tadqiqot → UI → wireframe",
     "Tadqiqot → wireframe → UI → prototip → test",
     "Wireframe → UI → tadqiqot → prototip → test",
     "UI → tadqiqot → test → wireframe → prototip"
    ],
    "answer": 1,
    "explain": "Avval foydalanuvchi o'rganiladi, keyin skelet, ko'rinish, prototip va test."
   },
   {
    "n": 2,
    "q": "Accessibility nimani bildiradi?",
    "options": [
     "Ilovaning faqat internetsiz ishlay olishi",
     "Turli imkoniyatli, jumladan nogiron odamlar uchun moslik",
     "Ilovaning faqat eng yangi va qimmat smartfonlarda ishlay olishi",
     "Ekranda faqat bitta tugma qoldirilishi"
    ],
    "answer": 1,
    "explain": "Accessibility — mahsulotdan turli imkoniyatli odamlar foydalana olishi."
   },
   {
    "n": 3,
    "q": "Dizayn jarayoni nimadan boshlanadi?",
    "options": [
     "Foydalanuvchi kimligini aniqlashdan",
     "Ranglar palitrasini tanlashdan",
     "Dastur kodini yozishdan",
     "Kompaniya logotipi va nomini chizishdan"
    ],
    "answer": 0,
    "explain": "Persona, maqsad, kontekst, ssenariy va user flow — dizaynning boshlanish nuqtasi."
   },
   {
    "n": 4,
    "q": "Nega dizaynni avval qog'ozda chizish arzonroq?",
    "options": [
     "Chunki qog'ozda chizilgan dizaynni test qilib bo'lmaydi",
     "Chunki qog'ozdagi chizma darhol ilovaga aylanadi",
     "Chunki kompyuter dasturlari dizayn uchun yaroqsiz",
     "Xatoni erta bosqichda tez va oson tuzatish mumkin"
    ],
    "answer": 3,
    "explain": "Qalam bilan chizilgan sxemani o'zgartirish tayyor ilovani qayta yozishdan ancha arzon."
   },
   {
    "n": 5,
    "q": "Design Thinking ning birinchi bosqichi qaysi?",
    "options": [
     "Prototip",
     "Empatiya",
     "G'oya",
     "Test"
    ],
    "answer": 1,
    "explain": "Avval foydalanuvchini tushunish — empatiya, keyin muammoni aniqlash."
   },
   {
    "n": 6,
    "q": "Mockup (maket) nima?",
    "options": [
     "Tadqiqotdan olingan foydalanuvchi portreti",
     "Bosilganda sahifa almashadigan model",
     "Rangsiz, to'rtburchaklardan iborat skelet",
     "Rang, shrift va ikonli statik ko'rinish"
    ],
    "answer": 3,
    "explain": "Mockup chiroyli ko'rinadi, lekin bosilmaydi — u statik."
   },
   {
    "n": 7,
    "q": "«Qulay masofa va oson o'qiladigan yozuv» — qaysi tamoyil?",
    "options": [
     "Control",
     "Consistency",
     "Cognitive Load",
     "Comfortability"
    ],
    "answer": 3,
    "explain": "Comfortability — elementlar orasidagi qulay masofa, o'qiladigan shrift va o'lcham."
   },
   {
    "n": 8,
    "q": "Svetofor (qizil — to'xta, yashil — yur) misoli qaysi tamoyilni tushuntiradi?",
    "options": [
     "Cognitive Load (yuklama)",
     "Accessibility (moslik)",
     "Consistency (izchillik)",
     "Feedback (javob qaytarish)"
    ],
    "answer": 2,
    "explain": "Bir shaharda qizil «yur» desa, avariya bo'ladi — izchillik buzilishi xavfli."
   },
   {
    "n": 9,
    "q": "Wireframe ni qaysi narsaga o'xshatish mumkin?",
    "options": [
     "Uy qurishdan oldingi rangsiz reja chizmasiga",
     "Tayyor uydagi qimmat mebellarga",
     "Sotuvdagi uyning reklama suratiga",
     "Uyning bo'yab bo'lingan devorlariga"
    ],
    "answer": 0,
    "explain": "Avval devor va eshiklar joyi kelishiladi, bo'yoq keyin tanlanadi."
   },
   {
    "n": 10,
    "q": "Iteratsiya nima?",
    "options": [
     "Test asosida qayta takomillashtirish sikli",
     "Foydalanuvchini tizimda ro'yxatdan o'tkazish",
     "Dizaynni bir marta chizib, butunlay yakunlash",
     "Ilovani boshqa tillarga tarjima qilish jarayoni"
    ],
    "answer": 0,
    "explain": "Testdan keyin kamchiliklar topiladi va dizayn yana yaxshilanadi — bu takrorlanadi."
   },
   {
    "n": 11,
    "q": "Design Thinking ning «Muammo» bosqichida nima qilinadi?",
    "options": [
     "Ilovaning yakuniy dizayni chizib tugatiladi",
     "Tayyor prototip foydalanuvchilar guruhida sinab ko'rib chiqiladi",
     "Foydalanuvchining asosiy muammosi aniq ifodalanadi",
     "Tayyor ilova foydalanuvchilarga sotiladi"
    ],
    "answer": 2,
    "explain": "Empatiyadan keyin to'plangan ma'lumot asosida muammo aniq shakllantiriladi."
   },
   {
    "n": 12,
    "q": "Prototip nima?",
    "options": [
     "Kulrang chiziqlardan iborat qog'oz sxema",
     "Bosiladigan, interaktiv model",
     "Tadqiqotdan yig'ilgan foydalanuvchi profili",
     "Rangli, lekin bosilmaydigan statik rasm"
    ],
    "answer": 1,
    "explain": "Prototipni bosib ko'rish va foydalanuvchiga sinab ko'rsatish mumkin."
   },
   {
    "n": 13,
    "q": "Persona nima?",
    "options": [
     "Ilova logotipining qisqa tavsifi",
     "Tipik foydalanuvchining portreti",
     "Dizaynerning o'z rasmi va tarjimai holi",
     "Dasturchining haftalik ish rejasi"
    ],
    "answer": 1,
    "explain": "Persona: kim, nima istaydi, qayerda va qaysi qurilmada foydalanadi, nima qiynaydi."
   },
   {
    "n": 14,
    "q": "Dizayner o'zini «o'rtacha foydalanuvchi» deb o'ylasa, nima bo'lishi mumkin?",
    "options": [
     "Ilova albatta hamma uchun mukammal chiqadi",
     "Hech narsa o'zgarmaydi, chunki odamlar bir xil",
     "Foydalanuvchilar soni avtomatik ravishda ko'payadi",
     "Dizayn boshqa auditoriyaga mos kelmasligi mumkin"
    ],
    "answer": 3,
    "explain": "O'quvchi uchun qulay ilova 60 yoshli buvi uchun noqulay bo'lishi mumkin."
   },
   {
    "n": 15,
    "q": "Quyidagilardan qaysi biri UX ning 7 tamoyiliga KIRMAYDI?",
    "options": [
     "Feedback",
     "Foydalanuvchi markazida bo'lish",
     "Iloji boricha ko'p rang ishlatish",
     "Testlash va takomillashtirish"
    ],
    "answer": 2,
    "explain": "UX tamoyillari: foydalanuvchi markazida, intuitivlik, izchillik, oddiylik, feedback, accessibility, testlash."
   },
   {
    "n": 16,
    "q": "Ekranda tugma, banner va ranglar juda ko'paysa, nima bo'ladi?",
    "options": [
     "Ilova ancha chiroyliroq va qulayroq bo'ladi",
     "Sahifa ancha tezroq yuklana boshlaydi",
     "Foydalanuvchi ilovani tezroq tushunib oladi",
     "Foydalanuvchi charchaydi va chiqib ketadi"
    ],
    "answer": 3,
    "explain": "Har bir element miya uchun mayda vazifa. Ular ko'paysa, Cognitive Load oshadi."
   },
   {
    "n": 17,
    "q": "Test paytida jiddiy muammo topildi. Odatda nima qilinadi?",
    "options": [
     "Muammo e'tiborsiz qoldirilib, ilova chiqariladi",
     "Butun loyiha bekor qilinib, yopiladi",
     "Oldingi bosqichlarga qaytib, dizayn yaxshilanadi",
     "Barcha foydalanuvchilarga dizayn yoqmadi deb aytiladi"
    ],
    "answer": 2,
    "explain": "Bu iteratsiya: test natijasiga qarab wireframe yoki UI qayta ishlanadi."
   },
   {
    "n": 18,
    "q": "Dizayner prototipni tashlab yuborsa, bu qanday baholanadi?",
    "options": [
     "Katta xato, chunki prototip yakuniy mahsulot hisoblanadi",
     "Taqiqlangan, chunki har bir prototip arxivda saqlanishi shart",
     "Faqat barcha foydalanuvchilar ruxsat bergandagina mumkin",
     "Normal hol — prototip sinab ko'rish uchun yaratiladi"
    ],
    "answer": 3,
    "explain": "Prototip yakuniy mahsulot emas, uni o'zgartirish yoki tashlash odatiy jarayon."
   },
   {
    "n": 19,
    "q": "UX dizayner ishining muhim qismi nima?",
    "options": [
     "Odamlar ilovadan qanday foydalanishini kuzatish",
     "Ilova uchun ijtimoiy tarmoqlarda reklama matnlari yozish",
     "Faqat chiroyli rasm va ikonlar chizish",
     "Serverlarni sozlash va kuzatib borish"
    ],
    "answer": 0,
    "explain": "UX dizayner ko'p vaqtini chizishga emas, kuzatish va o'rganishga sarflaydi."
   },
   {
    "n": 20,
    "q": "Uzoq jarayon ketayotgani ekranda ko'rsatilmasa, odatda nima bo'ladi?",
    "options": [
     "Foydalanuvchi ilovani darhol yaxshi ko'rib qoladi",
     "Foydalanuvchi boshqa tilga o'tib ketadi",
     "Ilova o'z-o'zidan tezroq ishlay boshlaydi",
     "Foydalanuvchi tugmani qayta-qayta bosadi"
    ],
    "answer": 3,
    "explain": "«Yuklanmoqda...» yoki «Yuborildi» kabi xabarlar shunday xatoning oldini oladi."
   },
   {
    "n": 21,
    "q": "«Hamma sahifada tugmalar bir xil» — qaysi tamoyil?",
    "options": [
     "Cognitive Load",
     "Control",
     "Feedback",
     "Consistency"
    ],
    "answer": 3,
    "explain": "Izchillik — elementlar va mantiq hamma joyda bir xil bo'lishi."
   },
   {
    "n": 22,
    "q": "Ssenariy nima?",
    "options": [
     "Dasturchilar uchun yozilgan kod qo'llanmasi",
     "Persona maqsadiga qanday erishishi haqida qisqa hikoya",
     "Ilova reklamasi uchun yozilgan qisqa video roliklarning matni",
     "Ilovadagi barcha ranglar ro'yxati"
    ],
    "answer": 1,
    "explain": "Masalan: «Shaxnoza maqola uchun kitob izlaydi va uni yuklab oladi»."
   },
   {
    "n": 23,
    "q": "Qaysi holatda Comfortability (qulaylik) buziladi?",
    "options": [
     "Oq fonda katta qora sarlavha",
     "Yozuv o'lchami o'qishga qulay",
     "Kulrang fonda och kulrang mayda yozuv",
     "Tugmalar orasida barmoq uchun yetarli masofa"
    ],
    "answer": 2,
    "explain": "Past kontrast va mayda shrift o'qishni qiyinlashtiradi."
   },
   {
    "n": 24,
    "q": "User flow nimani ko'rsatadi?",
    "options": [
     "Ilovadagi ranglarning ketma-ketligini",
     "Foydalanuvchining maqsadga erishish yo'lini",
     "Dasturchilar o'rtasidagi yozishmalarni",
     "Serverdagi ma'lumotlar oqimi va uning tezligini"
    ],
    "answer": 1,
    "explain": "User flow — foydalanuvchi maqsadiga qaysi qadamlar orqali yetishini ko'rsatadigan sxema."
   },
   {
    "n": 25,
    "q": "Qog'oz prototipni do'stingizda sinab ko'rayotganda asosan nimaga e'tibor berasiz?",
    "options": [
     "Qayerda to'xtagani yoki adashganiga",
     "Qog'ozning rangi va o'lchamiga",
     "Do'stingiz qancha tez gapirishiga",
     "Qanday qalam bilan chizilganiga"
    ],
    "answer": 0,
    "explain": "Sinovning maqsadi — foydalanuvchi qayerda qiynalishini topish."
   },
   {
    "n": 26,
    "q": "«Intuitiv» interfeys qanday bo'ladi?",
    "options": [
     "Tushuntirishsiz, o'zi tushunarli",
     "Faqat qorong'i rejimda ishlaydigan",
     "Faqat mutaxassislar tushunadigan",
     "Juda ko'p animatsiya va effektli"
    ],
    "answer": 0,
    "explain": "Intuitiv — odam qo'llanmasiz ham nima qilishni tushunadi."
   },
   {
    "n": 27,
    "q": "«Bosganda tugma rangi o'zgaradi» — qaysi tamoyilga misol?",
    "options": [
     "Consistency",
     "Feedback",
     "Control",
     "Comfortability"
    ],
    "answer": 1,
    "explain": "Feedback — tizimning foydalanuvchi amaliga javobi: «men eshitdim»."
   },
   {
    "n": 28,
    "q": "Mockup dizayn jarayonining qaysi qismida tayyorlanadi?",
    "options": [
     "Wireframe dan keyin, prototipdan oldin",
     "Testdan keyin, eng oxirida",
     "Tadqiqotdan ham oldin, eng birinchi",
     "Faqat ilova do'konga chiqib, foydalanuvchilar yuklab olgandan keyin"
    ],
    "answer": 0,
    "explain": "Avval skelet (wireframe), keyin rang-shrift (mockup), so'ng bosiladigan model (prototip)."
   },
   {
    "n": 29,
    "q": "4C tamoyillari qaysi yo'nalishga tegishli?",
    "options": [
     "UI dizayn tamoyillari",
     "Persona kartasi bandlari",
     "Design Thinking bosqichlari",
     "Foydalanuvchi tadqiqoti usullari"
    ],
    "answer": 0,
    "explain": "4C — UI dizaynning to'rt tamoyili."
   },
   {
    "n": 30,
    "q": "Qaysi holatda Consistency (izchillik) buziladi?",
    "options": [
     "«Saqlash» tugmasi hamma sahifada bir xil joyda",
     "Barcha ikonlar bir xil uslubda chizilgan",
     "«Saqlash» tugmasi har sahifada boshqa rang va joyda",
     "Barcha sarlavhalar bir xil shriftda yozilgan"
    ],
    "answer": 2,
    "explain": "Bir xil vazifadagi element har joyda bir xil ko'rinishi va ishlashi kerak."
   },
   {
    "n": 31,
    "q": "Taksi ilovasida 12 ta tugma bir xil o'lchamda joylashgan. Qaysi tamoyil buzilgan?",
    "options": [
     "Consistency",
     "Accessibility",
     "Cognitive Load",
     "Control"
    ],
    "answer": 2,
    "explain": "Asosiy harakat ajralib turmaydi, ekran ortiqcha yuklangan."
   },
   {
    "n": 32,
    "q": "Control (nazorat) tamoyili nimani anglatadi?",
    "options": [
     "Barcha tugmalar bir xil rangda bo'ladi",
     "Yozuvlar katta va oson o'qiladigan bo'ladi",
     "Ekranda faqat bitta asosiy harakat qoldiriladi va ajratiladi",
     "Foydalanuvchi xatosini qaytara oladi (Undo, Back)"
    ],
    "answer": 3,
    "explain": "Nazorat — foydalanuvchi o'z harakatlarini boshqara olishi va orqaga qayta olishi."
   },
   {
    "n": 33,
    "q": "Qaysi biri Feedback tamoyiliga misol?",
    "options": [
     "Ekranda faqat bitta katta tugma bo'lishi",
     "Xabar jo'natilgach «Yuborildi» yozuvi chiqishi",
     "Yozuvlar orasida yetarli bo'sh joy bo'lishi",
     "Barcha sahifalarda logotip doim yuqori chap burchakda turishi"
    ],
    "answer": 1,
    "explain": "Tizim foydalanuvchiga amal bajarilganini bildirdi — bu feedback."
   },
   {
    "n": 34,
    "q": "Nega wireframe odatda kulrang va rangsiz chiziladi?",
    "options": [
     "Chunki Figma dasturida faqat kulrang rang bor",
     "Rang chalg'itmasin, e'tibor joylashuvga qaratilsin",
     "Chunki rangli printerda chop etish juda qimmat",
     "Chunki foydalanuvchilar kulrangni ko'proq yoqtiradi"
    ],
    "answer": 1,
    "explain": "Kulrang wireframe faqat bitta savol beradi: element joyi to'g'rimi?"
   },
   {
    "n": 35,
    "q": "Matn muharririda Ctrl+Z bosilganda oxirgi amal bekor bo'ladi. Bu qaysi tamoyil?",
    "options": [
     "Feedback",
     "Consistency",
     "Control",
     "Cognitive Load"
    ],
    "answer": 2,
    "explain": "Xatoni qaytarish imkoniyati (Undo) — nazorat tamoyili."
   },
   {
    "n": 36,
    "q": "Dizayn tamoyillarini bilish nima uchun kerak?",
    "options": [
     "Dizaynni dalil bilan baholash uchun",
     "Dizaynerga ko'proq maosh olib berish uchun",
     "Ekrandagi ranglar sonini ko'paytirish uchun",
     "Ilovani tezroq dasturlab chiqarish uchun"
    ],
    "answer": 0,
    "explain": "Tamoyillar — o'lchov chizg'ichi: «bu ekran yomon, chunki Feedback yo'q» deb asoslash mumkin."
   },
   {
    "n": 37,
    "q": "Rasmni o'chirdingiz va ekranda «Bekor qilish» tugmasi paydo bo'ldi. Bu 4C ning qaysi tamoyili?",
    "options": [
     "Control (nazorat)",
     "Consistency (izchillik)",
     "Cognitive Load (ortiqcha yuklamaslik)",
     "Comfortability (qulaylik)"
    ],
    "answer": 0,
    "explain": "Control — foydalanuvchi xatosini qaytara olishi (Undo, Back)."
   },
   {
    "n": 38,
    "q": "Taksi chaqirilgandan keyin uni bekor qilish imkoni yo'q. Qaysi tamoyil buzilgan?",
    "options": [
     "Consistency",
     "Comfortability",
     "Control",
     "Feedback"
    ],
    "answer": 2,
    "explain": "Foydalanuvchi o'z harakatini qaytara olmasa, nazorat tamoyili buziladi."
   },
   {
    "n": 39,
    "q": "Lift tugmasini bosdingiz, lekin chiroq yonmadi. Qaysi tamoyil buzilgan?",
    "options": [
     "Accessibility",
     "Consistency",
     "Comfortability",
     "Feedback"
    ],
    "answer": 3,
    "explain": "Javob bo'lmasa, odam tugmani qayta-qayta bosadi — bu Feedback yo'qligi."
   },
   {
    "n": 40,
    "q": "«Ekranda bitta asosiy harakat» — qaysi tamoyilga mos keladi?",
    "options": [
     "Control (nazorat)",
     "Feedback (tizimning foydalanuvchiga javobi)",
     "Consistency (izchillik)",
     "Cognitive Load (ortiqcha yuklamaslik)"
    ],
    "answer": 3,
    "explain": "Bitta asosiy harakat foydalanuvchi miyasiga tushadigan yukni kamaytiradi."
   },
   {
    "n": 41,
    "q": "Nega «Test va takomillashtirish» jarayoni hech qachon tugamaydi?",
    "options": [
     "Chunki birinchi versiya har doim o'chirib tashlanadi",
     "Mahsulot ishlayotganda ham u doimiy yaxshilanadi",
     "Chunki testni hech kim oxirigacha o'tkaza olmaydi",
     "Chunki dizaynerlar ishni tugatishni xohlamaydi"
    ],
    "answer": 1,
    "explain": "Foydalanuvchilar, ehtiyojlar va texnologiya o'zgaradi — shuning uchun yaxshilash davom etadi."
   },
   {
    "n": 42,
    "q": "Wireframe da odatda nima bo'lmaydi?",
    "options": [
     "Qidiruv qatori joyi",
     "Ro'yxat bloklari joyi",
     "Tugmalar joylashuvi",
     "Ranglar va chiroyli rasmlar"
    ],
    "answer": 3,
    "explain": "Wireframe faqat tuzilmani ko'rsatadi: to'rtburchak va chiziqlar, rang yo'q."
   },
   {
    "n": 43,
    "q": "Nega Consistency ham UI (4C), ham UX tamoyillari ro'yxatida uchraydi?",
    "options": [
     "UI da ko'rinish, UX da mantiq bir xil bo'lishi kerak",
     "Bu qo'llanmadagi oddiy takror, ma'nosi bir xil",
     "Chunki izchillik faqat UX ga tegishli, UI ga emas",
     "Chunki UI va UX tamoyillari ro'yxati to'liq bir xil"
    ],
    "answer": 0,
    "explain": "UI da — tugma, rang, belgilar bir xil; UX da — bir xil amal har joyda bir xil ishlaydi."
   },
   {
    "n": 44,
    "q": "«Mockup bosilganda sahifa almashadi» degan gap to'g'rimi?",
    "options": [
     "Noto'g'ri — sahifani faqat wireframe almashtira oladi",
     "To'g'ri — lekin faqat telefon ekranida ishlaydi",
     "Noto'g'ri — mockup statik, bosiladigani prototip",
     "To'g'ri — mockup to'liq interaktiv model hisoblanadi"
    ],
    "answer": 2,
    "explain": "Wireframe — skelet, mockup — statik maket, prototip — bosiladigan model."
   },
   {
    "n": 45,
    "q": "Quyidagilardan qaysi biri yaxshi dizayn belgisi EMAS?",
    "options": [
     "Xatoni qaytarish mumkin",
     "Tugma bosilganda rangini o'zgartirib, javob beradi",
     "Ekran o'nlab bannerlar bilan to'ldirilgan",
     "Interfeys o'zi tushunarli"
    ],
    "answer": 2,
    "explain": "Yaxshi dizayn: tushunarli, javob beradi, xatoni qaytarish mumkin, ortiqcha yuklanmagan."
   },
   {
    "n": 46,
    "q": "Design Thinking bosqichlari qaysi tartibda keladi?",
    "options": [
     "Empatiya, Muammo, G'oya, Prototip, Test",
     "G'oya, Test, Empatiya, Prototip, Muammo",
     "Test, Prototip, Empatiya, G'oya, Muammo",
     "Prototip, Empatiya, Test, Muammo, G'oya"
    ],
    "answer": 0,
    "explain": "Design Thinking foydalanuvchini tushunishdan (empatiya) boshlanib, test bilan yakunlanadi."
   },
   {
    "n": 47,
    "q": "Talaba Shaxnoza ilmiy maqola uchun elektron kitob izlaydi. Ilovada nimalar kerakligi kelib chiqadi?",
    "options": [
     "Musiqa pleeri, chat va video qo'ng'iroq bo'limi",
     "Qidiruv, ro'yxat, tafsilot sahifasi, yuklab olish tugmasi",
     "Xarita, taksi chaqirish va bank kartasi bo'limi",
     "O'yinlar bo'limi, kundalik vazifalar va o'quvchilar reyting jadvali"
    ],
    "answer": 1,
    "explain": "Ssenariydagi har bir harakat ekranda kerakli bloklarni belgilaydi."
   },
   {
    "n": 48,
    "q": "Taksi ilovasida «Chaqirish» bosilgandan keyin ekranda hech narsa o'zgarmaydi. Qaysi tamoyil buzilgan?",
    "options": [
     "Comfortability",
     "Consistency",
     "Feedback",
     "Cognitive Load"
    ],
    "answer": 2,
    "explain": "Tizim «jim» turibdi — foydalanuvchi buyurtma qabul qilinganini bilmaydi."
   },
   {
    "n": 49,
    "q": "Wireframe nima?",
    "options": [
     "Interfeysning past aniqlikdagi sxematik skeleti",
     "Rang va shriftli tayyor statik maket",
     "Bosiladigan, interaktiv jonli model",
     "Dasturlab bo'lingan, ishlaydigan yakuniy ilova versiyasi"
    ],
    "answer": 0,
    "explain": "Wireframe — rangsiz, to'rtburchak va chiziqlardan iborat skelet."
   },
   {
    "n": 50,
    "q": "4C tarkibiga qaysi to'rtta tamoyil kiradi?",
    "options": [
     "Consistency, Contrast, Comfort, Code",
     "Color, Contrast, Content, Code",
     "Consistency, Colorfulness, Creativity, Communication",
     "Control, Consistency, Comfortability, Cognitive Load"
    ],
    "answer": 3,
    "explain": "4C: Control (nazorat), Consistency (izchillik), Comfortability (qulaylik), Cognitive Load (ortiqcha yuklamaslik)."
   }
  ]
 },
 {
  "id": 3,
  "title": "Foydalanuvchi tadqiqoti va persona",
  "desc": "Tadqiqot usullari, to'g'ri savol berish, persona, kontekst, og'riq nuqtasi va maqsad.",
  "questions": [
   {
    "n": 1,
    "q": "Foydalanuvchi tadqiqotini qachon boshlash kerak?",
    "options": [
     "Dizaynni chizishdan oldin",
     "Ilova sotuvga chiqqandan keyin",
     "Hech qachon, taxmin qilish yetarli",
     "Faqat foydalanuvchilar shikoyat qilsa"
    ],
    "answer": 0,
    "explain": "Tadqiqot dizayn uchun poydevor: avval ehtiyoj o'rganiladi, keyin chiziladi."
   },
   {
    "n": 2,
    "q": "Quyidagilardan qaysi biri miqdor (quantitative) usuliga misol?",
    "options": [
     "Fokus guruh",
     "Intervyu",
     "So'rovnoma",
     "Faol kuzatuv"
    ],
    "answer": 2,
    "explain": "So'rovnoma javoblarini sanab, foiz va sonlarda ifodalash mumkin."
   },
   {
    "n": 3,
    "q": "So'rovnoma va intervyuning asosiy farqi nima?",
    "options": [
     "So'rovnoma faqat dizaynerlarga, intervyu esa faqat dasturchilarga beriladi",
     "So'rovnoma faqat og'zaki, intervyu esa faqat yozma shaklda o'tkaziladi",
     "Ular aslida bir xil usul, faqat so'rovnoma qisqaroq nomlanadi va faqat maktablarda o'tkaziladi",
     "So'rovnoma — ko'p odamga bir xil savol, intervyu — bitta odam bilan chuqur suhbat"
    ],
    "answer": 3,
    "explain": "So'rovnoma keng qamrovli, intervyu esa chuqur. Ular bir-birini to'ldiradi."
   },
   {
    "n": 4,
    "q": "«Ilovani tez-tez va yoqimli ishlatasizmi?» savolidagi asosiy xato nima?",
    "options": [
     "Savolda hech qanday raqam yo'q",
     "Savol haddan tashqari qisqa yozilgan",
     "Bir savolda ikki narsa so'ralgan",
     "Savol ingliz tilida berilmagan"
    ],
    "answer": 2,
    "explain": "«Tez-tez» va «yoqimli» alohida savollarga ajratilishi kerak."
   },
   {
    "n": 5,
    "q": "Persona kartasida odatda nima bo'lMAYDI?",
    "options": [
     "Foydalanuvchining kundalik odatlari",
     "Ilova kodining namunasi",
     "Motivatsiyasi",
     "Bitta iqtibosi"
    ],
    "answer": 1,
    "explain": "Persona kartasi: ism, yosh, odat, motivatsiya, og'riq nuqtasi, maqsad va iqtibos."
   },
   {
    "n": 6,
    "q": "Quyidagilardan qaysi biri foydalanuvchi tadqiqoti usuli EMAS?",
    "options": [
     "Fokus guruh",
     "Foydalanuvchi bilan intervyu o'tkazish",
     "Foydalanuvchini tabiiy sharoitda kuzatish",
     "Logotip eskizini chizish"
    ],
    "answer": 3,
    "explain": "Logotip chizish — UI/brend ishi, tadqiqot usuli emas."
   },
   {
    "n": 7,
    "q": "«Segmentatsiya» nimani anglatadi?",
    "options": [
     "Ekranni bir nechta bo'laklarga bo'lish",
     "Ilovani bir nechta tilga tarjima qilib, alohida chiqarish",
     "Dizaynni bir nechta rangga bo'yash",
     "O'xshash ehtiyojli foydalanuvchilarni guruhlash"
    ],
    "answer": 3,
    "explain": "Segmentatsiya — foydalanuvchilarni ehtiyojiga ko'ra guruhlarga ajratish."
   },
   {
    "n": 8,
    "q": "Qaysi biri «og'riq nuqtasi» (pain point)ga misol?",
    "options": [
     "Foydalanuvchi uyda kechqurun kitob qidiradi",
     "Qidiruv juda ko'p ortiqcha natija chiqaradi",
     "Foydalanuvchi planshetdan foydalanadi",
     "Foydalanuvchi 5 daqiqada kitob topmoqchi"
    ],
    "answer": 1,
    "explain": "Og'riq nuqtasi — hozirgi sharoitda duch kelinadigan qiyinchilik yoki umidsizlik."
   },
   {
    "n": 9,
    "q": "Passiv kuzatuvda kuzatuvchi o'zini qanday tutadi?",
    "options": [
     "Har bir harakatdan keyin savol beradi",
     "Odamga qayerga bosish kerakligini barmog'i bilan ko'rsatib turadi",
     "Gapirmaydi, faqat ko'radi va yozib boradi",
     "Odam o'rniga telefonni o'zi ishlatadi"
    ],
    "answer": 2,
    "explain": "Passiv kuzatuvda aralashmaslik kerak — aks holda tabiiy xatti-harakat buziladi."
   },
   {
    "n": 10,
    "q": "Qaysi biri foydalanuvchi «maqsadi»ga misol?",
    "options": [
     "Telefon ekranining juda kichikligi",
     "5 daqiqada kerakli kitobni topish",
     "Sekin internet bilan avtobusda o'tirish",
     "Qidiruvda keraksiz natijalar ko'pligi"
    ],
    "answer": 1,
    "explain": "Maqsad — foydalanuvchi nimaga erishmoqchi ekanligi."
   },
   {
    "n": 11,
    "q": "200 o'quvchi qaysi ilovani ishlatishini bilish uchun qaysi usul eng mos?",
    "options": [
     "Fokus guruh",
     "Passiv kuzatuv",
     "So'rovnoma",
     "Intervyu"
    ],
    "answer": 2,
    "explain": "So'rovnoma ko'p odamga bir xil savol beradi va javoblarni sanash mumkin."
   },
   {
    "n": 12,
    "q": "Journey map (foydalanuvchi yo'li xaritasi) nimani ko'rsatadi?",
    "options": [
     "Foydalanuvchining bosqichma-bosqich harakati va his-tuyg'ularini",
     "Ilova serverlari joylashgan shaharlarni",
     "Ilovada ishlatilgan barcha ranglar, shriftlar va ikonlarning to'liq ro'yxatini",
     "Dizaynerlar jamoasining ish jadvalini"
    ],
    "answer": 0,
    "explain": "Journey map har bir qadamda foydalanuvchi nima qilishi va nimani his qilishini ko'rsatadi."
   },
   {
    "n": 13,
    "q": "«Bizning ilova juda qulay, shunday emasmi?» savolining xatosi nima?",
    "options": [
     "Javobga undaydi",
     "Ikki narsani so'raydi",
     "Juda noaniq",
     "Juda uzun yozilgan"
    ],
    "answer": 0,
    "explain": "Savolda javob tayyor berilgan — bu javobga undash (yo'naltirish)."
   },
   {
    "n": 14,
    "q": "Faol va passiv kuzatuvning farqi nima?",
    "options": [
     "Faol kuzatuv faqat kunduzi, passiv esa kechqurun o'tkaziladi",
     "Faolda odam yugurib yuradi, passivda esa o'tirib turadi",
     "Faolda kuzatuvchi savol beradi, passivda faqat ko'rib yozadi",
     "Faolda video yoziladi, passivda hech narsa yozilmaydi"
    ],
    "answer": 2,
    "explain": "Faol kuzatuvda ishtirok etasiz («bu nima uchun?»), passivda aralashmaysiz."
   },
   {
    "n": 15,
    "q": "Persona jamoaga qanday foyda beradi?",
    "options": [
     "Ilova avtomatik ravishda reklama qilinadi",
     "Dasturchilar dizaynsiz ishlay boshlaydi",
     "Dizaynerlar ish vaqtini ikki baravar ko'paytirishga majbur bo'ladi",
     "«Madina buni tushunadimi?» deb o'ylab, bahslar qisqaradi"
    ],
    "answer": 3,
    "explain": "Persona foydalanuvchiga «yuz» beradi va qarorlarni unga qarab qabul qilish oson bo'ladi."
   },
   {
    "n": 16,
    "q": "Kutubxona saytida o'quvchi qayerda chalkashishini ko'rish uchun qaysi usul mos?",
    "options": [
     "Usability testing",
     "Ma'lumot tahlili",
     "Fokus guruh",
     "So'rovnoma"
    ],
    "answer": 0,
    "explain": "Topshiriq berib kuzatsangiz, odam qayerda to'xtashini aniq ko'rasiz."
   },
   {
    "n": 17,
    "q": "Darsda nechta foydalanuvchi tadqiqoti usuli o'rganildi?",
    "options": [
     "Sakkizta",
     "To'rtta",
     "Beshta",
     "Oltita"
    ],
    "answer": 3,
    "explain": "So'rovnoma, intervyu, kuzatuv, fokus guruh, usability testing, ma'lumot tahlili."
   },
   {
    "n": 18,
    "q": "Darsda ehtiyoj jumlasi qanday shaklda yoziladi?",
    "options": [
     "«[Ism]ga ... kerak, chunki ...»",
     "«Ilova ... rangda bo'lishi shart»",
     "«Menga ... yoqadi, shuning uchun ...»",
     "«Hamma foydalanuvchilarga ... yoqadi»"
    ],
    "answer": 0,
    "explain": "Bu shakl ehtiyoj va uning sababini bitta jumlada birlashtiradi."
   },
   {
    "n": 19,
    "q": "Intervyuni boshlashdan oldin nima qilish kerak?",
    "options": [
     "Ruxsat so'rab, suhbat maqsadini tushuntirish",
     "Javoblarni oldindan o'zingiz yozib qo'yish",
     "Savollarni oldindan javobga undaydigan qilib qayta tuzib chiqish",
     "Faqat yaqin do'stingizni tanlash"
    ],
    "answer": 0,
    "explain": "Odam nima uchun so'ralayotganini bilishi va rozi bo'lishi kerak."
   },
   {
    "n": 20,
    "q": "Persona to'qima bo'lib qolmasligi uchun nima qilish kerak?",
    "options": [
     "Unga iloji boricha ko'p xayoliy tafsilot qo'shish kerak",
     "Uni dizayner o'zi yoqtirgan tarzda yozishi kerak",
     "Unga mashhur odamning ismi va rasmi qo'yilishi kerak",
     "Har bir bandi tadqiqot natijalariga asoslanishi kerak"
    ],
    "answer": 3,
    "explain": "Ism, odat, og'riq nuqtasi — hammasi intervyu, so'rovnoma yoki kuzatuvdan kelib chiqadi."
   },
   {
    "n": 21,
    "q": "Qaysi biri intervyu uchun yaxshi ochiq savol?",
    "options": [
     "«Ilovani yoqtirasizmi yoki yo'qmi?»",
     "«Ilova tez ishlaydimi?»",
     "«Oxirgi marta kitob qidirganingizda nima bo'ldi?»",
     "«Kitob qidirish uchun telefoningizdan foydalanasizmi?»"
    ],
    "answer": 2,
    "explain": "Ochiq savol «ha/yo'q» bilan tugamaydi va odamni hikoya qilishga undaydi."
   },
   {
    "n": 22,
    "q": "«Ilovada qidirish qanchalik oson? (1–5)» kabi shkalali savol ko'proq qaysi usulda ishlatiladi?",
    "options": [
     "Ma'lumot tahlilida",
     "Passiv kuzatuvda",
     "So'rovnomada",
     "Fokus guruhda"
    ],
    "answer": 2,
    "explain": "Shkalali savollar ko'p odamdan javob yig'ib, ularni solishtirishga qulay."
   },
   {
    "n": 23,
    "q": "Nega fokus guruhda moderatorning tajribasi muhim?",
    "options": [
     "Moderator har bir ishtirokchiga qatnashgani uchun pul to'laydi",
     "Moderator ilovani o'zi dasturlab beradi",
     "Moderator barcha savollarga o'zi javob beradi",
     "Ayrim ishtirokchilar boshqalar fikriga ta'sir qiladi"
    ],
    "answer": 3,
    "explain": "Moderator har kimning fikri eshitilishini va bitta odam guruhni boshqarib ketmasligini ta'minlaydi."
   },
   {
    "n": 24,
    "q": "Usability testing nima?",
    "options": [
     "Foydalanuvchiga topshiriq berib, interfeys qulayligini tekshirish",
     "Ilovani do'konga joylashdan oldin narxini belgilash",
     "Ilova kodini dasturchi tomonidan tekshirib chiqish jarayoni",
     "Foydalanuvchilarga reklama xabarlarini yuborib, qancha odam kelishini kutish"
    ],
    "answer": 0,
    "explain": "Masalan: «Kitob toping» deb vazifa berib, odam qayerda qiynalishini kuzatasiz."
   },
   {
    "n": 25,
    "q": "Fokus guruh nima?",
    "options": [
     "Minglab odamga onlayn yuboriladigan so'rov",
     "Saytdagi bosishlarni raqamlar bilan o'lchash",
     "Bitta odam bilan yuzma-yuz o'tkaziladigan chuqur va uzoq suhbat",
     "5–10 kishilik, moderator boshqaradigan muhokama"
    ],
    "answer": 3,
    "explain": "Fokus guruhda bir necha kishi mahsulotni birga muhokama qiladi."
   },
   {
    "n": 26,
    "q": "Yarim tuzilgan intervyuning xususiyati qaysi?",
    "options": [
     "Faqat «ha» yoki «yo'q» javobli savollar beriladi",
     "Hech qanday savol oldindan tayyorlanmaydi",
     "Savollar qat'iy tartibda o'qiladi, qo'shimcha savol taqiqlanadi",
     "Savollar tayyor, lekin kerak bo'lsa rejadan chiqib so'rash mumkin"
    ],
    "answer": 3,
    "explain": "Qiziq narsa chiqsa, intervyuchi «nega?», «qanday?» deb chuqurroq so'raydi."
   },
   {
    "n": 27,
    "q": "Miqdor (quantitative) usullari asosan qaysi savolga javob beradi?",
    "options": [
     "«Qancha?»",
     "«Nega?»",
     "«Nima uchun bunday qildingiz?»",
     "«Qanday his qildingiz?»"
    ],
    "answer": 0,
    "explain": "So'rovnoma va ma'lumot tahlili sanab bo'ladigan natija beradi."
   },
   {
    "n": 28,
    "q": "Nega faqat yaqin do'stlaringizdan so'rab xulosa chiqarish xato?",
    "options": [
     "Chunki do'stlardan so'rov o'tkazish maktab qoidalariga zid hisoblanadi",
     "Chunki do'stlar savollarga umuman javob bermaydi",
     "Chunki do'stlar doim noto'g'ri javob beradi",
     "Ular sizga o'xshaydi va boshqa auditoriyani ifodalamaydi"
    ],
    "answer": 3,
    "explain": "Turli yosh va sharoitdagi odamlardan so'rash kerak, aks holda natija bir tomonlama bo'ladi."
   },
   {
    "n": 29,
    "q": "Quyidagilardan qaysi biri sifat (qualitative) usuliga misol?",
    "options": [
     "Intervyu",
     "So'rovnoma",
     "Bosishlarni sanash",
     "Ma'lumot tahlili"
    ],
    "answer": 0,
    "explain": "Intervyu «nega?» savoliga chuqur javob beradi — bu sifat usuli."
   },
   {
    "n": 30,
    "q": "Kuzatuvning asosiy afzalligi nima?",
    "options": [
     "Odam aytganini emas, qilganini ko'rasiz",
     "Odamlar bilan umuman uchrashmaysiz",
     "Natijalarni darhol foizlarda olasiz",
     "Ko'p odamdan bir vaqtda javob yig'asiz"
    ],
    "answer": 0,
    "explain": "Odamlar «hammasi tushunarli» deydi, lekin amalda adashadi — buni kuzatuv ko'rsatadi."
   },
   {
    "n": 31,
    "q": "Ilovada qaysi tugma eng ko'p bosilishini bilish uchun qaysi usul ishlatiladi?",
    "options": [
     "Fokus guruh",
     "Ma'lumot tahlili",
     "Faol kuzatuv va suhbat",
     "Intervyu"
    ],
    "answer": 1,
    "explain": "Bosishlar soni va sahifada turish vaqti raqamlar bilan o'lchanadi."
   },
   {
    "n": 32,
    "q": "User Research nima?",
    "options": [
     "Foydalanuvchi ehtiyoji, muammosi va odatlarini o'rganish",
     "Ilova kodidagi xatolarni topib tuzatish jarayoni",
     "Raqobatchi ilovalardan dizaynni nusxalab olish jarayoni",
     "Ijtimoiy tarmoqlar uchun reklama kampaniyasi tuzish"
    ],
    "answer": 0,
    "explain": "Tadqiqot dizayner taxmini bilan haqiqiy ehtiyoj mos kelish-kelmasligini ko'rsatadi."
   },
   {
    "n": 33,
    "q": "Quyidagi savollardan qaysi biri javobga undaydi (yomon savol)?",
    "options": [
     "«Haftada necha marta kitob qidirasiz?»",
     "«Qidirish juda oson, shunday emasmi?»",
     "«Oxirgi marta qanday qidirganingizni aytib bering»",
     "«Ilovada qidirish qanchalik oson? (1–5)»"
    ],
    "answer": 1,
    "explain": "«Shunday emasmi?» odamni «ha» deyishga majburlaydi. Savol neytral bo'lishi kerak."
   },
   {
    "n": 34,
    "q": "Bitta mahsulotning nechta personasi bo'lishi mumkin?",
    "options": [
     "Faqat bitta, aks holda dizayn buziladi",
     "Bir nechta — masalan, o'quvchi, o'qituvchi va kutubxonachi",
     "Faqat ikkita: biri erkaklar, biri ayollar uchun alohida tuziladi",
     "Hech qanday, persona faqat o'yinlarda bo'ladi"
    ],
    "answer": 1,
    "explain": "Turli segmentlar uchun alohida personalar tuziladi."
   },
   {
    "n": 35,
    "q": "Sifat (qualitative) usullari asosan qaysi savolga javob beradi?",
    "options": [
     "«Qachon tugaydi?»",
     "«Qancha?»",
     "«Nega?»",
     "«Necha foiz?»"
    ],
    "answer": 2,
    "explain": "Sifat usullari sabablarni ochadi, miqdor usullari esa sonlarni beradi."
   },
   {
    "n": 36,
    "q": "Google Forms dasturidan tadqiqotda qanday foydalanish mumkin?",
    "options": [
     "Onlayn so'rovnoma tuzib, javob yig'ish uchun",
     "Foydalanuvchilar bilan video intervyu yozish uchun",
     "Ilovaning wireframe ini chizish uchun",
     "Ilova kodini yozish va tekshirish uchun"
    ],
    "answer": 0,
    "explain": "Google Forms — so'rovnoma tuzish va natijalarni avtomatik sanash vositasi."
   },
   {
    "n": 37,
    "q": "Tadqiqot nuqtai nazaridan persona qanday ta'riflanadi?",
    "options": [
     "Dizayner o'z xayolidan to'qigan qahramon tasviri",
     "Kompaniyaning eng faol xodimi haqida ma'lumot",
     "Ilovani yuklab olgan barcha odamlar sonini ko'rsatuvchi umumiy jadval",
     "Tadqiqotdan yig'ilgan ideal foydalanuvchining batafsil profili"
    ],
    "answer": 3,
    "explain": "Persona tadqiqot natijalariga asoslanadi, xayoldan to'qilmaydi."
   },
   {
    "n": 38,
    "q": "Qaysi biri «kontekst»ga misol?",
    "options": [
     "5 daqiqada kerakli kitobni topmoqchi",
     "Yo'lda, sekin internet bilan, kichik ekranda foydalanish",
     "Qidiruv har safar juda ko'p ortiqcha va keraksiz natija chiqaradi",
     "Ilova logotipi ko'k rangda chizilgan"
    ],
    "answer": 1,
    "explain": "Kontekst — foydalanuvchi qayerda, qachon va qanday sharoitda foydalanishi."
   },
   {
    "n": 39,
    "q": "«Ilovani tez-tez ishlatasizmi?» savolini qanday yaxshilash mumkin?",
    "options": [
     "«Ilovani juda yaxshi ko'rasiz-a?» deb so'rash",
     "Savolni butunlay olib tashlab, hech narsa so'ramaslik",
     "«Haftada necha marta ishlatasiz?» deb aniqlashtirish",
     "«Ilova tez va chiroylimi?» deb qo'shimcha qilish"
    ],
    "answer": 2,
    "explain": "«Tez-tez» — noaniq so'z. Aniq savol aniq javob beradi."
   },
   {
    "n": 40,
    "q": "Nega «o'zimga yoqsa, hammaga yoqadi» degan fikr noto'g'ri?",
    "options": [
     "Dizaynerga tushunarli narsa boshqaga chalkash bo'lishi mumkin",
     "Chunki dizayner faqat o'zi uchun ishlashi kerak",
     "Chunki hamma odamlarning didi va odatlari doim bir xil bo'ladi",
     "Chunki dizaynerlar hech qachon ilova ishlatmaydi"
    ],
    "answer": 0,
    "explain": "Dizaynni «o'zimga yoqadimi?» emas, «unga foydali bo'ladimi?» deb tekshirish kerak."
   },
   {
    "n": 41,
    "q": "Darsga ko'ra, persona tuzilgandan keyin keyingi qadam nima?",
    "options": [
     "Tadqiqot natijalarini o'chirib tashlash",
     "Ssenariy va journey map chizish",
     "Ilova uchun reklama video suratga olish",
     "Darhol ilovani do'konga joylash"
    ],
    "answer": 1,
    "explain": "Persona asosida ssenariy yoziladi va journey map chiziladi."
   },
   {
    "n": 42,
    "q": "Intervyu yozuvlarida aniq iqtibos nima uchun kerak?",
    "options": [
     "Dizaynerning o'z fikrini yozib qo'yish uchun",
     "Intervyuni uzunroq ko'rsatish uchun",
     "Foydalanuvchini keyinroq tanqid qilish uchun",
     "Foydalanuvchining o'z so'zlarini dalil sifatida saqlash uchun"
    ],
    "answer": 3,
    "explain": "Iqtiboslar personaga «jon» beradi va xulosalarni haqiqiy so'zlar bilan asoslaydi."
   },
   {
    "n": 43,
    "q": "Intervyu o'tkazishda qaysi biri odatiy XATO hisoblanadi?",
    "options": [
     "Javoblarni yozib borish",
     "Qiziq javobdan keyin «Nega?» deb qo'shimcha so'rash",
     "Odamning gapini bo'lib, o'zingiz javob berish",
     "Intervyudan oldin ruxsat so'rash"
    ],
    "answer": 2,
    "explain": "Intervyuda asosiy ish — tinglash. Gapni bo'lish haqiqiy fikrni yo'qotadi."
   },
   {
    "n": 44,
    "q": "O'quvchilar nega ilovani o'chirib tashlashini chuqur tushunish uchun qaysi usul mos?",
    "options": [
     "So'rovnoma",
     "Usability testing",
     "Ma'lumot tahlili",
     "Intervyu"
    ],
    "answer": 3,
    "explain": "Intervyuda javobdan keyin «nega?» deb so'rab, chuqur sabablarni bilib olasiz."
   },
   {
    "n": 45,
    "q": "A/B test nima?",
    "options": [
     "Ilovaning A va B nomli ikki tilda chiqarilishi",
     "Ilovani faqat ismi A yoki B harfi bilan boshlanadigan foydalanuvchilarga ko'rsatib chiqish",
     "Ikki variantni turli guruhlarga ko'rsatib, qaysi biri yaxshiroq ishlashini solishtirish",
     "Dizaynerning ikki marta bir xil ekran chizishi"
    ],
    "answer": 2,
    "explain": "Masalan, yashil va ko'k tugmani turli odamlarga ko'rsatib, qaysi biri ko'proq bosilishini o'lchash."
   },
   {
    "n": 46,
    "q": "Foydalanuvchi ehtiyojini qaysi uchta narsa belgilaydi?",
    "options": [
     "Narx, reklama, logotip va brend nomi",
     "Kontekst, og'riq nuqtalari, maqsad",
     "Wireframe, mockup, prototip",
     "Rang, shrift, ikon"
    ],
    "answer": 1,
    "explain": "Qayerda/qanday sharoitda, nima qiynaydi va nimaga erishmoqchi — ehtiyojning uch asosi."
   },
   {
    "n": 47,
    "q": "Foydalanuvchi testi rejasida qanday baholash mezonlari ishlatiladi?",
    "options": [
     "Dizaynerning tajribasi va yoshi",
     "Vaqt, xatolar soni va qoniqish darajasi",
     "Ilova narxi, yuklab olishlar soni va do'kondagi reytingi",
     "Ranglar soni, shrift turi va logotip"
    ],
    "answer": 1,
    "explain": "Topshiriq qancha vaqtda, nechta xato bilan va qanchalik mamnuniyat bilan bajarildi."
   },
   {
    "n": 48,
    "q": "Foydalanuvchi testi uchun ko'p odam kerakmi?",
    "options": [
     "Ha, kamida 1000 kishi bo'lmasa, natija hisoblanmaydi",
     "Ha, natija ishonchli bo'lishi uchun butun shahar aholisi qatnashishi kerak",
     "Shart emas — oz sonli odamni diqqat bilan kuzatish ham yetarli",
     "Yo'q, umuman odamsiz, dizaynerning o'zi test qiladi"
    ],
    "answer": 2,
    "explain": "Oz sonli odam ham asosiy muammolarni ko'rsatib beradi."
   },
   {
    "n": 49,
    "q": "«5 kishidan 3 tasi qidiruvni qiyin deb topdi» — bu qanday ma'lumot?",
    "options": [
     "Persona kartasi",
     "Miqdor ma'lumoti",
     "Ssenariy",
     "Sifat ma'lumoti"
    ],
    "answer": 1,
    "explain": "Sanalgan, son bilan ifodalangan natija — miqdor ma'lumoti."
   },
   {
    "n": 50,
    "q": "Intervyusiz tuzilgan persona qanday baholanadi?",
    "options": [
     "Faqat katta kompaniyalarda ishlatiladi",
     "Shunchaki taxmin bo'lib qoladi",
     "Tadqiqotdan ham aniqroq natija beradi",
     "Eng ishonchli persona hisoblanadi"
    ],
    "answer": 1,
    "explain": "Tadqiqotga asoslanmagan persona — dizaynerning taxmini, xolos."
   }
  ]
 }
];

export default TOPICS;
