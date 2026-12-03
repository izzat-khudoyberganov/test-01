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
 },
 {
  "id": 4,
  "title": "Ssenariy, User Flow va CJM",
  "desc": "Foydalanuvchi ssenariysi, User Flow blok-sxemasi, Happy Path, CJM va og'riq nuqtalari.",
  "questions": [
   {
    "n": 1,
    "q": "Shoshilayotgan talaba ssenariysida qaysi biri kontekst va cheklovga misol?",
    "options": [
     "Ekrandagi fon rasmi",
     "Vaqt ozligi va naqd pul yo'qligi",
     "Ilova logotipining rangi",
     "Telefonning ishlab chiqaruvchisi"
    ],
    "answer": 1,
    "explain": "Kontekst va cheklovlar dizayn qarorlariga ta'sir qiladi: tezlik, onlayn to'lov va h.k."
   },
   {
    "n": 2,
    "q": "User Flow'dagi bitta rombdan odatda nechta yo'l chiqadi?",
    "options": [
     "Har doim o'nta yo'l",
     "Umuman yo'l chiqmaydi",
     "Faqat bitta yo'l",
     "Ikkita: «Ha» va «Yo'q»"
    ],
    "answer": 3,
    "explain": "Romb shartni tekshiradi va natijaga qarab ikki yo'nalishga ajratadi."
   },
   {
    "n": 3,
    "q": "Darsdagi mini-CJM jadvalining ustunlari qaysilar?",
    "options": [
     "Kod, server, baza, API kaliti",
     "Narx, chegirma, soliq miqdori, yetkazib berish muddati",
     "Bosqich, harakat, hissiy holat, og'riq nuqtasi",
     "Rang, shrift, ikon, fon rasmi"
    ],
    "answer": 2,
    "explain": "CJM jadvali har bir bosqichda foydalanuvchi nima qiladi va nimani his qiladi, degan savolga javob beradi."
   },
   {
    "n": 4,
    "q": "CJM da foydalanuvchining hissiy holati odatda qanday ko'rsatiladi?",
    "options": [
     "Ijobiy (+) yoki salbiy (−) belgi, emoji yoki kayfiyat chizig'i",
     "Har bir bosqichda ilova kodida nechta qator yozilgani soni bilan",
     "Faqat kompaniya logotipi bilan",
     "Ekran o'lchami piksellarda"
    ],
    "answer": 0,
    "explain": "Hissiyot chizig'i qayerda kayfiyat tushib ketishini yaqqol ko'rsatadi."
   },
   {
    "n": 5,
    "q": "Ssenariyda «Ali qidiruvga o'z manzilini yozmoqda» deyilgan. Ekranda nima bo'lishi shart?",
    "options": [
     "Musiqa tugmasi",
     "Video pleer",
     "Qidiruv qatori",
     "Rasm galereyasi"
    ],
    "answer": 2,
    "explain": "Ssenariydagi har bir harakat interfeysdagi aniq elementga aylanadi."
   },
   {
    "n": 6,
    "q": "Loyihalash bosqichlarining to'g'ri tartibi qaysi?",
    "options": [
     "Wireframe → Ssenariy → User Flow",
     "Ssenariy → User Flow → Wireframe",
     "Wireframe → User Flow → Ssenariy",
     "User Flow → Wireframe → Ssenariy"
    ],
    "answer": 1,
    "explain": "Avval hikoya, keyin qadamlar sxemasi, so'ng ekran skeleti."
   },
   {
    "n": 7,
    "q": "Kutilmagan holatlar (edge case) User Flow'ga qanday qo'shiladi?",
    "options": [
     "Shartli romb orqali alohida tarmoq sifatida",
     "Alohida rangli rasm qilib yopishtiriladi",
     "Ular sxemaga umuman qo'shilmaydi",
     "Faqat sxema ostidagi izohda yoziladi"
    ],
    "answer": 0,
    "explain": "Masalan: «Internet bormi?» rombi → «Yo'q» → xato ekrani va qayta urinish."
   },
   {
    "n": 8,
    "q": "Ssenariyda «natijalar orasidan eng arzonini tanladi» deyilgan. Ro'yxatda nima bo'lishi kerak?",
    "options": [
     "Qorong'i rejim tugmasi",
     "Ijtimoiy tarmoq tugmalari",
     "Animatsiyali fon rasmi",
     "Narx va saralash (filtr)"
    ],
    "answer": 3,
    "explain": "Eng arzonini tanlash uchun narx ko'rinishi va saralash imkoni kerak."
   },
   {
    "n": 9,
    "q": "Yaxshi ssenariy qaysi to'rt savolga javob beradi?",
    "options": [
     "Qancha turadi? Kim yaratgan? Qaysi rangda? Qachon chiqadi?",
     "Qaysi shrift? Qaysi ikon? Qaysi fon? Qaysi tugma ishlatiladi?",
     "Nechta ekran? Nechta tugma? Nechta rang? Nechta sahifa bor?",
     "Kim? Qayerda/qachon? Nima maqsadda? Qanday qadamlar bilan?"
    ],
    "answer": 3,
    "explain": "Ssenariy foydalanuvchi, kontekst, maqsad va qadamlarni aniqlaydi."
   },
   {
    "n": 10,
    "q": "«Happy Path» nima?",
    "options": [
     "Xatolar eng ko'p uchraydigan yo'l",
     "To'siqlarsiz eng qisqa va ideal yo'l",
     "Ilovadagi eng chiroyli va rangli ekran",
     "Faqat administratorlar uchun yo'l"
    ],
    "answer": 1,
    "explain": "Happy Path — foydalanuvchi hech qanday muammosiz maqsadga yetadigan yo'l."
   },
   {
    "n": 11,
    "q": "Parolni tiklash User Flow'ining to'g'ri tartibi qaysi?",
    "options": [
     "Login → «Parolni unutdingizmi?» → SMS kod → Yangi parol → Muvaffaqiyat",
     "SMS kod → Login → Yangi parol → «Parolni unutdingizmi?» → Muvaffaqiyat",
     "Yangi parol → SMS kod → Muvaffaqiyat → Login → «Parolni unutdingizmi?»",
     "«Parolni unutdingizmi?» → Muvaffaqiyat → Login → SMS kod → Yangi parol"
    ],
    "answer": 0,
    "explain": "Foydalanuvchi avval tiklashni so'raydi, shaxsini tasdiqlaydi, keyin yangi parol qo'yadi."
   },
   {
    "n": 12,
    "q": "CJM dagi eng muhim jihat nima?",
    "options": [
     "Og'riq nuqtalarini aniqlab, ularga yechim topish",
     "Xaritada iloji boricha ko'proq yorqin rang va emoji ishlatish",
     "Har bir ekranni chiroyli bezash",
     "Ilovaning narxini belgilash"
    ],
    "answer": 0,
    "explain": "CJM foydalanuvchi qayerda qiynalayotganini ko'rsatadi va dizayn shu joyni yaxshilaydi."
   },
   {
    "n": 13,
    "q": "Blok-sxemalarda jarayonning boshlanishi va tugashi odatda qanday shakl bilan chiziladi?",
    "options": [
     "Yulduz",
     "Uchburchak (o'tkir burchakli shakl)",
     "Oval (yumaloq chetli shakl)",
     "Romb"
    ],
    "answer": 2,
    "explain": "Oval — boshlanish/yakun, to'rtburchak — qadam, romb — shart."
   },
   {
    "n": 14,
    "q": "Qaysi biri User Flow'dagi qaror nuqtasi (romb) bo'la oladi?",
    "options": [
     "«Bosh sahifa»",
     "«Savatda tovar bormi?»",
     "«To'lov ekrani»",
     "«Savat ekrani»"
    ],
    "answer": 1,
    "explain": "Romb ichiga «Ha/Yo'q» javobli savol yoziladi, ekran nomlari esa to'rtburchakka."
   },
   {
    "n": 15,
    "q": "CJM da «Haydovchi topilmadi» kabi holat nima deb belgilanadi?",
    "options": [
     "CTA tugmasi",
     "Og'riq nuqtasi",
     "Placeholder",
     "Happy Path"
    ],
    "answer": 1,
    "explain": "Foydalanuvchini asabiylashtiradigan joy — og'riq nuqtasi."
   },
   {
    "n": 16,
    "q": "FigJam yoki Miro kabi vositalar nima uchun ishlatiladi?",
    "options": [
     "Buxgalteriya hisobotlarini yuritish uchun",
     "Ilovaning kodini yozish va tekshirish uchun",
     "Video montaj qilish va effekt qo'shish uchun",
     "User Flow va CJM sxemalarini chizish uchun"
    ],
    "answer": 3,
    "explain": "Bular jamoa birga ishlaydigan onlayn doskalar: sxema, stiker, o'qlar."
   },
   {
    "n": 17,
    "q": "Quyidagilardan qaysi biri og'riq nuqtasi (pain point)?",
    "options": [
     "Buyurtma bitta bosish bilan muvaffaqiyatli bajarildi",
     "Foydalanuvchi kerakli tovarni qidiruv orqali bir necha soniyada osongina topib oldi",
     "Ilova bir soniyada ochilib, tez yuklandi",
     "To'lov sahifasi tushunarsiz bo'lgani uchun foydalanuvchi chiqib ketadi"
    ],
    "answer": 3,
    "explain": "Og'riq nuqtasi — foydalanuvchini qiynaydigan, asabiylashtiradigan joy."
   },
   {
    "n": 18,
    "q": "Customer Journey Map (CJM) nima?",
    "options": [
     "Dasturchilar uchun yozilgan texnik topshiriq hujjati",
     "Ilovaning rangli va yakuniy ko'rinishdagi maketi",
     "Mijozning mahsulot bilan birinchi tanishuvdan foydalanishgacha bo'lgan hissiy sayohati xaritasi",
     "Ilova ekranlari qaysi tartibda ochilishini ko'rsatuvchi, rang va shriftsiz chizilgan oddiy blok-sxema"
    ],
    "answer": 2,
    "explain": "CJM foydalanuvchining harakatlari bilan birga his-tuyg'ularini ham ko'rsatadi."
   },
   {
    "n": 19,
    "q": "User Flow'dagi «tupik» nima?",
    "options": [
     "Foydalanuvchi chiqib keta olmaydigan holat",
     "Ha/Yo'q shartli romb",
     "Foydalanuvchini maqsadga olib boradigan eng qisqa yo'l",
     "Asosiy harakat tugmasi"
    ],
    "answer": 0,
    "explain": "Tupikda foydalanuvchi orqaga ham, oldinga ham o'ta olmaydi — buning oldini olish kerak."
   },
   {
    "n": 20,
    "q": "Nega ssenariy dizayn boshlanishidan oldin yoziladi?",
    "options": [
     "U ranglarni tanlashni osonlashtiradi",
     "U logotip chizishga yordam beradi",
     "U har bir element nima uchun kerakligini ko'rsatadi",
     "U dasturchilarning kod yozishini ikki baravar tezlashtirib beradi"
    ],
    "answer": 2,
    "explain": "Ssenariysiz chizilgan tugmalar ko'pincha keraksiz yoki noto'g'ri joyda bo'ladi."
   },
   {
    "n": 21,
    "q": "Ssenariy kimning nuqtai nazaridan yoziladi?",
    "options": [
     "Ilovani buyurtma qilgan kompaniya direktorining",
     "Ilovaning o'zining",
     "Personaning (aniq foydalanuvchining)",
     "Dasturchining"
    ],
    "answer": 2,
    "explain": "Ssenariy qahramoni — tadqiqot asosida tuzilgan persona."
   },
   {
    "n": 22,
    "q": "Quyidagilardan qaysi biri «kutilmagan holat» (edge case)ga misol?",
    "options": [
     "«Tugma ko'k bo'lsinmi?»",
     "«Logotip qayerda turadi?»",
     "«Shrift qanday bo'ladi?»",
     "«Parol esdan chiqsa-chi?»"
    ],
    "answer": 3,
    "explain": "Edge case — asosiy yo'ldan chetga chiqadigan holat: parol unutilishi, internet uzilishi va h.k."
   },
   {
    "n": 23,
    "q": "CJM kompaniyaga nimani ko'rsatadi?",
    "options": [
     "Qaysi logotip chiroyliroq ekanini",
     "Mijoz qaysi paytda hafsalasi pir bo'lib, ilovani tark etishini",
     "Kompaniyadagi dasturchilarning oylik maoshi qancha bo'lishi kerakligini",
     "Serverlar sonini qanday kamaytirishni"
    ],
    "answer": 1,
    "explain": "Aynan shu joylarni tuzatish mijozlarni saqlab qoladi."
   },
   {
    "n": 24,
    "q": "User Flow sxemasida romb nimani bildiradi?",
    "options": [
     "Ilovaning bosh ekranini",
     "Rasm qo'yiladigan joyni",
     "Butun jarayon tugab, foydalanuvchi chiqadigan joyni",
     "Qaror qabul qilish nuqtasini (Ha / Yo'q)"
    ],
    "answer": 3,
    "explain": "Romb (Decision Node) — shartli tarmoqlanish: «Ha» yoki «Yo'q»."
   },
   {
    "n": 25,
    "q": "User Flow va CJM ning asosiy farqi nima?",
    "options": [
     "User Flow — harakatlar va ekranlar, CJM — ularga qo'shimcha his-tuyg'ular",
     "Ular bir xil narsa: ikkalasi ham ekranlar ketma-ketligi, faqat nomi boshqacha",
     "User Flow faqat ranglar haqida bo'ladi",
     "CJM faqat dasturchilar uchun tuziladi"
    ],
    "answer": 0,
    "explain": "CJM kengroq: foydalanuvchi nima qilayotgani bilan birga nimani his qilayotganini ham ko'rsatadi."
   },
   {
    "n": 26,
    "q": "Darsga ko'ra, har bir ortiqcha qadam yoki bosish nimaga olib keladi?",
    "options": [
     "Ilovaning ancha tezroq yuklanishiga",
     "Hech narsaga, qadamlar soni muhim emas",
     "Foydalanuvchilar sonining ikki barobar oshishiga",
     "Foydalanuvchilarning bir qismini (10–20%) yo'qotishga"
    ],
    "answer": 3,
    "explain": "Qadamlar qancha ko'p bo'lsa, maqsadga yetmay chiqib ketuvchilar shuncha ko'payadi."
   },
   {
    "n": 27,
    "q": "CJM qaysi savolga javob beradi?",
    "options": [
     "Qaysi rang eng chiroyli ko'rinadi?",
     "Ilova do'konda necha so'm turadi?",
     "Foydalanuvchi qaysi bosqichda nimani his qiladi?",
     "Ilova qaysi dasturlash tilida va qaysi kompyuterda yozilgan?"
    ],
    "answer": 2,
    "explain": "CJM har bir bosqichdagi harakat va hissiyotni ko'rsatadi."
   },
   {
    "n": 28,
    "q": "User Flow chizishni nimadan boshlash kerak?",
    "options": [
     "Logotip eskizini chizishdan",
     "Shriftlar ro'yxatini tuzishdan",
     "Ssenariy va foydalanuvchi maqsadidan",
     "Rang palitrasini tanlashdan"
    ],
    "answer": 2,
    "explain": "Flow foydalanuvchi maqsadiga yetish yo'lini ko'rsatadi, shuning uchun maqsaddan boshlanadi."
   },
   {
    "n": 29,
    "q": "Onlayn test ilovasida «Barcha savollarga javob berildimi?» rombi. «Yo'q» bo'lsa nima bo'ladi?",
    "options": [
     "Darhol natijalar ekrani ochiladi",
     "Javobsiz savollar ko'rsatiladi",
     "Test boshidan qayta boshlanadi",
     "Ilova butunlay yopiladi"
    ],
    "answer": 1,
    "explain": "«Ha» — natijalar ekrani, «Yo'q» — javob berilmagan savollarga qaytish."
   },
   {
    "n": 30,
    "q": "Pitsa buyurtmasida «hajmni tanladi: kichik, o'rta yoki katta». Qaysi element mos?",
    "options": [
     "Rasm placeholder",
     "Matn kiritish maydoni",
     "Checkbox",
     "Radio tugma"
    ],
    "answer": 3,
    "explain": "Bir nechta variantdan faqat bittasini tanlash uchun radio tugma ishlatiladi."
   },
   {
    "n": 31,
    "q": "User Flow sxemasida o'qlar nimani bildiradi?",
    "options": [
     "Ekran o'lchamini",
     "Harakat yo'nalishini",
     "Tugma rangini",
     "Xato xabarini"
    ],
    "answer": 1,
    "explain": "O'qlar foydalanuvchi bir qadamdan keyingisiga qanday o'tishini ko'rsatadi."
   },
   {
    "n": 32,
    "q": "User Flow nimaning oldini olishga xizmat qiladi?",
    "options": [
     "Rang tanlashdagi xatolarning",
     "Serverdagi texnik nosozliklar va internet uzilishlarining",
     "Logotip chizishdagi xatolarning",
     "Ortiqcha bosqichlar va tupik holatlarning"
    ],
    "answer": 3,
    "explain": "Sxemada ortiqcha qadamlar va chiqish yo'li yo'q joylar darhol ko'rinadi."
   },
   {
    "n": 33,
    "q": "Taksi ilovasida «Haydovchi topilmadi» xabari — eng og'riqli nuqta. Dizayner nima qilishi mumkin?",
    "options": [
     "Boshqa tarif yoki kutish vaqtini taklif qilish",
     "Hech narsa qilmaslik, bu normal holat",
     "Ilovani avtomatik yopib qo'yish",
     "Xabarni kichikroq shriftda va kulrang rangda ko'rsatish"
    ],
    "answer": 0,
    "explain": "Og'riq nuqtasida muqobil yo'l taklif qilish mijozni saqlab qoladi."
   },
   {
    "n": 34,
    "q": "UX dagi «Don't Make Me Think» qoidasi nimani anglatadi?",
    "options": [
     "Foydalanuvchi ilovani ochishdan oldin qo'llanmani to'liq o'qishi shart",
     "Dizayner o'ylamasdan, tez chizishi kerak",
     "Ilovada umuman matn bo'lmasligi kerak",
     "Foydalanuvchi amal bajarayotganda o'ylanib qolmasligi kerak"
    ],
    "answer": 3,
    "explain": "Yaxshi interfeys o'z-o'zidan tushunarli bo'ladi — odam bosh qotirmaydi."
   },
   {
    "n": 35,
    "q": "Ssenariyda «bir bosish bilan buyurtma berdi» deyilgan. Qanday element talab qilinadi?",
    "options": [
     "Katta va qulay CTA tugmasi",
     "Uzun ro'yxatdan o'tish formasi",
     "Bir nechta tasdiqlash oynasi",
     "Mayda yozuvli matnli havola"
    ],
    "answer": 0,
    "explain": "Asosiy amal uchun ko'zga tashlanadigan harakatga chaqiruvchi tugma (CTA) kerak."
   },
   {
    "n": 36,
    "q": "CTA (Call to Action) nima?",
    "options": [
     "Asosiy amalni bajarishga undovchi tugma",
     "Rasm o'rniga qo'yilgan belgi",
     "Ekranning eng yuqorisidagi katta sarlavha matni",
     "Ha/Yo'q shartli qaror rombi"
    ],
    "answer": 0,
    "explain": "Masalan: «Buyurtma berish», «Sotib olish», «Ro'yxatdan o'tish»."
   },
   {
    "n": 37,
    "q": "«Touchpoint» (muloqot nuqtasi) nima?",
    "options": [
     "Foydalanuvchi ilovani o'chirib tashlagan payt",
     "Dizaynerning ish stoli va kompyuteri",
     "Ilova ekranidagi eng katta va eng yorqin rangga bo'yalgan asosiy tugma",
     "Foydalanuvchi brend yoki ilova bilan to'qnashadigan har qanday joy"
    ],
    "answer": 3,
    "explain": "Reklama, do'kon sahifasi, ilova ekrani, qo'llab-quvvatlash xizmati — bularning barchasi touchpoint."
   },
   {
    "n": 38,
    "q": "Kitob ilovasi User Flow'ida «Tizimga kirganmi?» rombi «Yo'q» bo'lsa, odatda nima bo'ladi?",
    "options": [
     "PDF fayl darhol yuklab olinadi",
     "Qidiruv natijalari yo'qolib ketadi",
     "Kirish (login) ekraniga yo'naltiriladi",
     "Ilova o'z-o'zidan o'chib qoladi"
    ],
    "answer": 2,
    "explain": "Tizimga kirmagan foydalanuvchi avval login qiladi, so'ng yuklab olishga qaytadi."
   },
   {
    "n": 39,
    "q": "Darsga ko'ra, CJM birinchi marta qayerda paydo bo'lgan?",
    "options": [
     "1980-yillarda xizmat ko'rsatish sohasida",
     "1990-yilda Internet paydo bo'lishi bilan",
     "2020-yilda faqat mobil ilovalar uchun",
     "1950-yillarda televideniye sohasida"
    ],
    "answer": 0,
    "explain": "CJM xizmat ko'rsatishda paydo bo'lib, keyin raqamli mahsulotlarning muhim vositasiga aylangan."
   },
   {
    "n": 40,
    "q": "«Choy damlash» blok-sxemasini chizish mashqining maqsadi nima?",
    "options": [
     "Jarayonni qadamlar ketma-ketligi sifatida ko'rishni o'rganish",
     "Dasturlash tilida kod yozishni o'rganish",
     "Ilova uchun shrift tanlashni mashq qilish",
     "Ilova dizayni uchun choyning eng chiroyli va iliq rangini tanlab olish"
    ],
    "answer": 0,
    "explain": "Oddiy hayotiy jarayon orqali User Flow mantig'i tushuniladi."
   },
   {
    "n": 41,
    "q": "Quyidagilardan qaysi biri touchpoint (muloqot nuqtasi)?",
    "options": [
     "Dizaynerning shaxsiy daftari",
     "Kompaniyaning server xonasi",
     "Dasturchi ishlatadigan kod muharriri dasturi",
     "Ilovaning Play Market'dagi sahifasi"
    ],
    "answer": 3,
    "explain": "Touchpoint — mijoz brend bilan uchrashadigan joy. Ichki ish vositalari bunga kirmaydi."
   },
   {
    "n": 42,
    "q": "User Flow chizishda birinchi navbatda nima chiziladi?",
    "options": [
     "Happy Path — eng qisqa to'g'ri yo'l",
     "Barcha ehtimoliy xatolar ro'yxati",
     "Ilova logotipi va nomi",
     "Ilovaning ranglari va shriftlari"
    ],
    "answer": 0,
    "explain": "Avval asosiy yo'l, keyin unga kutilmagan holatlar (romblar) qo'shiladi."
   },
   {
    "n": 43,
    "q": "Onlayn test ilovasi uchun qaysi biri Happy Path?",
    "options": [
     "Testni ochish → internet uziladi → xato xabari chiqadi",
     "Testni ochish → savollarga javob berish → natijani ko'rish",
     "Savol topilmaydi → orqaga qaytish → ilovani yopish",
     "Parol unutiladi → tiklash → yana parol unutiladi"
    ],
    "answer": 1,
    "explain": "Happy Path'da hech qanday to'siq bo'lmaydi."
   },
   {
    "n": 44,
    "q": "Pitsa buyurtmasida «ustiga pishloq qo'shishni belgiladi». Qaysi element mos?",
    "options": [
     "Qidiruv qatori",
     "Checkbox",
     "Slayder",
     "Radio tugma"
    ],
    "answer": 1,
    "explain": "Qo'shimchani yoqish/o'chirish (belgilash) uchun checkbox ishlatiladi."
   },
   {
    "n": 45,
    "q": "«1-Click Ordering» (bir bosishda buyurtma) User Flow'i qaysi kompaniya bilan bog'liq?",
    "options": [
     "Google",
     "Telegram",
     "Amazon",
     "Apple"
    ],
    "answer": 2,
    "explain": "Amazon bu oqimni patentlagan va u katta qo'shimcha daromad keltirgan."
   },
   {
    "n": 46,
    "q": "CJM bosqichlarining odatiy tartibi qaysi?",
    "options": [
     "Xarid/foydalanish → xabardor bo'lish → doimiy foydalanish → tanishish",
     "Xabardor bo'lish → tanishish → xarid/foydalanish → doimiy foydalanish",
     "Doimiy foydalanish → xarid/foydalanish → tanishish → xabardor bo'lish",
     "Tanishish → doimiy foydalanish → xabardor bo'lish → xarid/foydalanish"
    ],
    "answer": 1,
    "explain": "Mijoz avval mahsulot haqida eshitadi, keyin sinab ko'radi, foydalanadi va qaytib keladi."
   },
   {
    "n": 47,
    "q": "Foydalanuvchi ssenariysi (User Scenario) nima?",
    "options": [
     "Personaning maqsadiga yetish uchun ilovadan qanday foydalanishi haqidagi qisqa hikoya",
     "Ilovaning barcha ekranlarida ishlatiladigan ranglar, shriftlar va ikonlarning to'liq ro'yxati",
     "Ilovaning reklama roligi uchun tayyorlangan ssenariy matni",
     "Ilova kodini qaysi tartibda yozish kerakligini ko'rsatuvchi texnik hujjat"
    ],
    "answer": 0,
    "explain": "Ssenariy — muayyan persona o'z maqsadiga qanday yetishini hikoya qiladi."
   },
   {
    "n": 48,
    "q": "User Flow nima?",
    "options": [
     "Foydalanuvchining hissiy sayohati xaritasi",
     "Foydalanuvchilar ro'yxati jadvali",
     "Ssenariydagi qadamlarning vizual blok-sxemasi",
     "Ilovaning rangli yakuniy dizayni"
    ],
    "answer": 2,
    "explain": "User Flow ekranlar, harakatlar va qaror nuqtalarini sxema ko'rinishida ko'rsatadi."
   },
   {
    "n": 49,
    "q": "Supermarket saytida xaridorlar to'lov bosqichida chiqib ketmoqda. Eng to'g'ri yechim qaysi?",
    "options": [
     "To'lovdan oldin ro'yxatdan o'tishni majburiy qilish",
     "To'lov qadamlarini qisqartirish va qulay usullar berish",
     "Savat sahifasiga ko'proq reklama banneri qo'shish",
     "«To'lash» tugmasini kichikroq qilib qo'yish"
    ],
    "answer": 1,
    "explain": "Og'riq nuqtasi — murakkab to'lov. Uni soddalashtirish xaridni yakunlashga yordam beradi."
   },
   {
    "n": 50,
    "q": "User Flow sxemasida to'rtburchak nimani bildiradi?",
    "options": [
     "Foydalanuvchi hissiyotini",
     "Qaror qabul qilish shartini",
     "Ekran yoki qadamni",
     "Harakat yo'nalishini"
    ],
    "answer": 2,
    "explain": "To'rtburchaklar — ekranlar, romblar — shartlar, o'qlar — yo'nalish."
   }
  ]
 },
 {
  "id": 5,
  "title": "Wireframe va Balsamiq",
  "desc": "Low-fi va High-fi wireframe, placeholder, Balsamiq ishchi muhiti va Quick Add.",
  "questions": [
   {
    "n": 1,
    "q": "Wireframe'da foydalanuvchi avatari odatda qanday chiziladi?",
    "options": [
     "Haqiqiy rangli fotosurat bilan",
     "Oddiy dumaloq shakl ko'rinishida",
     "Uchburchak shaklida",
     "Harakatlanuvchi video bilan"
    ],
    "answer": 1,
    "explain": "Wireframe'da haqiqiy rasm o'rniga oddiy shakl yoki placeholder ishlatiladi."
   },
   {
    "n": 2,
    "q": "Wireframe qaysi narsani ko'rsatmaydi?",
    "options": [
     "Elementlar joylashuvini",
     "Bloklar tartibini",
     "Yakuniy rang palitrasini",
     "Navigatsiya tuzilishini"
    ],
    "answer": 2,
    "explain": "Ranglar keyingi — UI dizayn bosqichida tanlanadi."
   },
   {
    "n": 3,
    "q": "Balsamiq yaratuvchisining asosiy maqsadi nima edi?",
    "options": [
     "Eng chiroyli yakuniy dizaynlarni yaratish",
     "Kompyuterda qog'oz va qalam tezligida loyihalash",
     "Dasturchilarning o'rnini to'liq egallash",
     "Video va animatsiya yaratishni osonlashtirish"
    ],
    "answer": 1,
    "explain": "Balsamiq tezlik va soddalik uchun yaratilgan."
   },
   {
    "n": 4,
    "q": "Bottom Navigation Bar odatda qayerda joylashadi?",
    "options": [
     "Mobil ekranning pastki qismida",
     "Ekranning chap chetida",
     "Faqat kompyuter saytlarida",
     "Ekranning yuqori markazida"
    ],
    "answer": 0,
    "explain": "Pastki navigatsiya paneli bosh barmoq bilan bosishga qulay."
   },
   {
    "n": 5,
    "q": "Low-fidelity wireframe qanday bo'ladi?",
    "options": [
     "Bosiladigan va animatsiyali bo'ladi",
     "Rangli va pikselgacha aniq bo'ladi",
     "Haqiqiy fotosuratlar bilan to'ldiriladi",
     "Oq-qora, sodda va tez chiziladi"
    ],
    "answer": 3,
    "explain": "Low-fi — g'oyani tez tekshirish uchun oddiy chiziqlar bilan chiziladi."
   },
   {
    "n": 6,
    "q": "Balsamiq'dagi UI Library nima?",
    "options": [
     "Toifalarga bo'lingan tayyor elementlar paneli",
     "Dasturning til va hisob sozlamalari ochiladigan oyna",
     "Markazdagi oq ish maydoni",
     "Loyihalar saqlanadigan papka"
    ],
    "answer": 0,
    "explain": "Containers, Forms, Text, Media kabi toifalarda tayyor bloklar bor."
   },
   {
    "n": 7,
    "q": "High-fi maket odatda qachon tayyorlanadi?",
    "options": [
     "Foydalanuvchi tadqiqotidan ham oldin",
     "Hech qachon, u kerak emas",
     "Loyiha boshlanishidan oldin, birinchi kuniyoq, tadqiqotsiz",
     "Tuzilma kelishilgandan keyin, yakuniy bosqichga yaqin"
    ],
    "answer": 3,
    "explain": "Avval tuzilma, keyin uning ustiga detallar."
   },
   {
    "n": 8,
    "q": "Balsamiq'dagi Canvas nima?",
    "options": [
     "Tayyor loyihani PNG yoki PDF qilib eksport qilish oynasi",
     "Elementlar joylashtiriladigan markaziy ish maydoni",
     "Tayyor elementlar joylashgan yuqori panel",
     "Elementni sozlaydigan o'ng panel"
    ],
    "answer": 1,
    "explain": "Canvas — markazdagi oq doska."
   },
   {
    "n": 9,
    "q": "Darsga ko'ra, katta IT kompaniyalarda yangi funksiya dasturchilarga berilishidan oldin nima qilinadi?",
    "options": [
     "Ko'plab eskiz va wireframe bosqichlaridan o'tadi",
     "Darhol yakuniy rangli dizayn chiziladi",
     "Foydalanuvchilarga to'g'ridan-to'g'ri chiqariladi",
     "Hech qanday rejasiz kod yozila boshlaydi"
    ],
    "answer": 0,
    "explain": "Ko'p variantlarni arzon bosqichda sinash xatolarni kamaytiradi."
   },
   {
    "n": 10,
    "q": "Do'kon mahsulot kartasi wireframe'ida odatda nimalar bo'ladi?",
    "options": [
     "Chat oynasi va ovozli qo'ng'iroq tugmasi",
     "Ob-havo ma'lumoti, bugungi sana, soat va valyuta kursi ko'rsatkichlari",
     "Rasm o'rni, nom, narx va «Savatga qo'shish» tugmasi",
     "Faqat katta logotip va kompaniya manzili"
    ],
    "answer": 2,
    "explain": "Karta xaridorga mahsulotni tanlash uchun kerakli asosiy ma'lumotni beradi."
   },
   {
    "n": 11,
    "q": "Low-fi wireframe High-fi ga nisbatan qanday?",
    "options": [
     "Faqat dasturchilar uchun tushunarli bo'ladi",
     "Ko'proq vaqt talab qiladi va qimmatroq",
     "Tezroq chiziladi va o'zgartirish osonroq",
     "Har doim haqiqiy ranglar bilan chiziladi"
    ],
    "answer": 2,
    "explain": "Low-fi g'oyani tez sinash uchun ideal."
   },
   {
    "n": 12,
    "q": "Wireframe nima?",
    "options": [
     "Dasturchilar yozgan va ishlaydigan ilova kodi",
     "Elementlar joylashuvi va axborot tuzilishini ko'rsatuvchi ekran skeleti",
     "Ilovaning ranglar va soyalar bilan bezatilgan yakuniy dizayni",
     "Foydalanuvchining mahsulot bilan bog'liq hissiy sayohatini ko'rsatuvchi xarita"
    ],
    "answer": 1,
    "explain": "Wireframe — ekranning «chizmasi»: nima qayerda turishini ko'rsatadi."
   },
   {
    "n": 13,
    "q": "Balsamiq'dan qanday foydalanish mumkin?",
    "options": [
     "Faqat telefonda, ilova orqali",
     "Onlayn (balsamiq.cloud) yoki kompyuterga o'rnatib",
     "Faqat Figma dasturi ichida o'rnatiladigan plagin sifatida",
     "Faqat qog'ozga chop etilgan holda"
    ],
    "answer": 1,
    "explain": "Balsamiq brauzerda ham, desktop dasturi sifatida ham ishlaydi."
   },
   {
    "n": 14,
    "q": "Chat ro'yxatida o'qilmagan xabarlar sonini ko'rsatadigan kichik belgi nima deyiladi?",
    "options": [
     "Placeholder",
     "Checkbox",
     "Badge",
     "Canvas"
    ],
    "answer": 2,
    "explain": "Badge — odatda dumaloq ichida son yozilgan kichik belgi."
   },
   {
    "n": 15,
    "q": "Information Architecture nima?",
    "options": [
     "Ilova ishlaydigan serverlar va ma'lumotlar bazasi arxitekturasi",
     "Ilovadagi barcha ranglarning ro'yxati",
     "Ma'lumotlarning mantiqiy ierarxiyasi va tuzilishi",
     "Dizaynerlar jamoasining tuzilishi"
    ],
    "answer": 2,
    "explain": "Qaysi ma'lumot qayerda, qaysi tartibda va nimaning ichida turishi."
   },
   {
    "n": 16,
    "q": "High-fidelity wireframe qanday bo'ladi?",
    "options": [
     "Haqiqiy ranglar va detallarga boy",
     "Faqat oddiy qora matndan iborat bo'ladi",
     "Rangsiz, oddiy skelet",
     "Faqat qalam bilan chizilgan"
    ],
    "answer": 0,
    "explain": "High-fi yakuniy dizaynga yaqin: ranglar, shriftlar, aniq o'lchamlar."
   },
   {
    "n": 17,
    "q": "Wireframe asosan qaysi savolga javob beradi?",
    "options": [
     "Ilova necha so'm turadi?",
     "Server qayerda joylashgan?",
     "Qaysi element qayerda joylashadi?",
     "Qaysi rang eng chiroyli ko'rinadi?"
    ],
    "answer": 2,
    "explain": "Wireframe — joylashuv va tuzilma haqida."
   },
   {
    "n": 18,
    "q": "Wireframe'da qaysi matnlar aniq yozilishi shart?",
    "options": [
     "Barcha uzun maqola matnlari",
     "Sarlavhalar va tugma yozuvlari",
     "Faqat footer'dagi huquqlar matni",
     "Hech qanday matn yozilmaydi"
    ],
    "answer": 1,
    "explain": "Masalan, «Sotib olish», «Ro'yxatdan o'tish» — foydalanuvchi tugma nima qilishini bilishi kerak."
   },
   {
    "n": 19,
    "q": "Balsamiq'dagi Quick Add funksiyasi nima qiladi?",
    "options": [
     "Ranglarni avtomatik ravishda tanlab beradi",
     "Tayyor faylni internetdagi bulutga avtomatik yuklaydi",
     "Butun loyihani bir zumda o'chirib yuboradi",
     "Element nomini yozib, uni darhol ekranga qo'yadi"
    ],
    "answer": 3,
    "explain": "Masalan, «Button» deb yozib Enter bosilsa, tugma darhol paydo bo'ladi."
   },
   {
    "n": 20,
    "q": "Loyihaning boshida nega ranglar va bezaklardan qochiladi?",
    "options": [
     "Rangli printerda chop etish qimmat bo'lgani uchun",
     "Foydalanuvchilar kulrang rangni yoqtirgani uchun",
     "E'tibor qulaylik va mantiqdan chalg'imasligi uchun",
     "Dizayn dasturlarida ranglar pullik bo'lgani uchun"
    ],
    "answer": 2,
    "explain": "Rang bo'lsa, hamma rangni muhokama qiladi, tuzilma esa e'tibordan chetda qoladi."
   },
   {
    "n": 21,
    "q": "Balsamiq'da Smartphone ramkasi nima uchun qo'yiladi?",
    "options": [
     "Telefon reklamasini qo'shish uchun",
     "Tayyor ilovani foydalanuvchi telefoniga avtomatik yuklab berish uchun",
     "Mobil ekran chegarasi va o'lchamini ko'rsatish uchun",
     "Ekranga rang berish uchun"
    ],
    "answer": 2,
    "explain": "Ramka elementlarni haqiqiy ekran o'lchamida joylashtirishga yordam beradi."
   },
   {
    "n": 22,
    "q": "«Karusel» nima?",
    "options": [
     "Gorizontal suriladigan kartalar qatori",
     "Ekranni bloklaydigan oyna",
     "Tepadan pastga vertikal ochiladigan menyu",
     "Tugma bosilgandagi tovush"
    ],
    "answer": 0,
    "explain": "Masalan, «Ommabop kitoblar» qatorini chapga-o'ngga surish."
   },
   {
    "n": 23,
    "q": "Low-fi wireframe'ning asosiy afzalligi nima?",
    "options": [
     "Eng chiroyli va yakuniy ko'rinishda",
     "Foydalanuvchilarga darhol sotiladi",
     "Avtomatik ravishda kodga aylanadi",
     "Arzon, tez va o'zgartirish oson"
    ],
    "answer": 3,
    "explain": "Low-fi bilan ko'p g'oyani qisqa vaqtda sinab ko'rish mumkin."
   },
   {
    "n": 24,
    "q": "Ichiga «X» chizilgan to'rtburchak qanday ataladi?",
    "options": [
     "Canvas",
     "Badge",
     "Image placeholder",
     "Call to Action tugmasi"
    ],
    "answer": 2,
    "explain": "Placeholder — keyin haqiqiy rasm qo'yiladigan vaqtinchalik belgi."
   },
   {
    "n": 25,
    "q": "Wireframe'da bir nechta ekran chizilganda nimaga e'tibor berish kerak?",
    "options": [
     "Har bir ekranni butunlay boshqacha uslubda chizish",
     "Har bir yangi ekranga boshqa rang va boshqa shrift uslubini qo'shib borish",
     "Ekranlarni o'zaro hech qanday bog'lamaslik",
     "Bir xil elementlar har ekranda bir xil joyda va ko'rinishda bo'lishi"
    ],
    "answer": 3,
    "explain": "Masalan, pastki navigatsiya paneli barcha ekranlarda bir xil turishi kerak — bu izchillik."
   },
   {
    "n": 26,
    "q": "Nega tugma yozuvlari wireframe'da aniq yoziladi?",
    "options": [
     "Tugmani chiroyliroq ko'rsatish uchun",
     "Ekrandagi bo'sh joyni to'ldirib, bo'sh qoldirmaslik uchun",
     "Dasturchi rangni bilib olishi uchun",
     "Foydalanuvchi tugma nima qilishini tushunishi uchun"
    ],
    "answer": 3,
    "explain": "Tugma matni — uning vazifasi. Usiz sinovchi nimani bosayotganini bilmaydi."
   },
   {
    "n": 27,
    "q": "Checkbox qachon ishlatiladi?",
    "options": [
     "Bir nechta variantni belgilash mumkin bo'lganda",
     "Faqat bitta variant tanlanishi kerak bo'lganda",
     "Uzun matn yozish kerak bo'lganda",
     "Rasm yuklash kerak bo'lganda"
    ],
    "answer": 0,
    "explain": "Masalan, pitsaga bir nechta qo'shimcha tanlash."
   },
   {
    "n": 28,
    "q": "Wireframe'da rasm o'rniga nima chiziladi?",
    "options": [
     "Bo'yalgan qora kvadrat",
     "Oddiy uchburchak belgisi",
     "Ichiga yulduzcha chizilgan doira shakli",
     "Ichiga «X» chizilgan to'rtburchak"
    ],
    "answer": 3,
    "explain": "Diagonal xochli to'rtburchak — rasm o'rni (image placeholder)."
   },
   {
    "n": 29,
    "q": "Balsamiq'dagi Property Inspector nima qiladi?",
    "options": [
     "Ish maydonini kattalashtirib-kichraytiradi",
     "Loyihani PNG formatida eksport qiladi",
     "Tanlangan elementning o'lchami, shrifti va holatini sozlaydi",
     "Barcha tayyor elementlarni toifalarga ajratib, ro'yxat qilib ko'rsatadi"
    ],
    "answer": 2,
    "explain": "U o'ng tomondagi sozlamalar paneli."
   },
   {
    "n": 30,
    "q": "Darsdagi Login wireframe'ida qaysi elementlar bo'lishi kerak?",
    "options": [
     "Xarita, ob-havo vidjeti, yangiliklar lentasi, do'stlar ro'yxati va guruh chat oynasi",
     "Video pleer, musiqa ro'yxati, reklama banneri va kalendar",
     "Mahsulotlar karuseli, savat, narxlar jadvali va chegirma",
     "Logo o'rni, login va parol maydonlari, «Kirish» tugmasi, «Parolni unutdingizmi?»"
    ],
    "answer": 3,
    "explain": "Login ekrani foydalanuvchini tizimga kiritish uchun kerakli minimal elementlardan iborat."
   },
   {
    "n": 31,
    "q": "Balsamiq'ning qo'lda chizilgandek uslubi qanday psixologik afzallik beradi?",
    "options": [
     "Chizma juda qimmat va tayyor ko'rinib, buyurtmachini darhol hayratlantiradi",
     "Chizma «tayyor emas» ko'rinadi, uni o'zgartirish va tanqid qilish oson",
     "Foydalanuvchilar uni haqiqiy ilova deb o'ylaydi",
     "Dizaynerga chizmani o'zgartirmaslikka sabab bo'ladi"
    ],
    "answer": 1,
    "explain": "Eskiz ko'rinishi jamoani rang emas, tuzilma haqida gapirishga undaydi."
   },
   {
    "n": 32,
    "q": "Balsamiq'ning asosiy kuchli tomoni nima?",
    "options": [
     "Tezlik: daqiqalar ichida butun ilova tuzilmasini ko'rsatish",
     "Professional darajada video montaj qilish va effekt qo'shish imkoniyati",
     "Tayyor ishlaydigan dastur kodini chiqarishi",
     "Murakkab 3D animatsiyalar yaratish imkoniyati"
    ],
    "answer": 0,
    "explain": "Piksellar bilan ovora bo'lmasdan g'oyani tez jamoaga ko'rsatish mumkin."
   },
   {
    "n": 33,
    "q": "Nega wireframe'dan boshlash vaqtni tejaydi?",
    "options": [
     "Xato erta topilib, bir daqiqada tuzatiladi",
     "Chunki wireframe avtomatik ravishda kodga aylanadi",
     "Chunki buyurtmachi wireframe'ni ko'rmaydi",
     "Chunki wireframe'ni chizish umuman shart emas"
    ],
    "answer": 0,
    "explain": "3 kunlik chiroyli dizaynni qayta chizgandan ko'ra 15 daqiqalik wireframe'ni o'zgartirish oson."
   },
   {
    "n": 34,
    "q": "Balsamiq qanday uslubda chizadi?",
    "options": [
     "Fotorealistik 3D uslubda",
     "Eski kompyuter o'yinlaridagi piksel uslubida",
     "Qo'lda qalam bilan chizilgandek (sketch)",
     "Faqat kod ko'rinishida"
    ],
    "answer": 2,
    "explain": "Balsamiq elementlari daftarga chizilgan eskizga o'xshaydi."
   },
   {
    "n": 35,
    "q": "Sketch (eskiz) nima?",
    "options": [
     "Kompaniyaning rasmiy logotipi va brend kitobi sahifasi",
     "Rangli va animatsiyali prototip",
     "Dasturning yakuniy kodlangan versiyasi",
     "Qog'ozda qalam bilan tez chizilgan dastlabki chizma"
    ],
    "answer": 3,
    "explain": "Eskiz — g'oyani eng tez va arzon yo'l bilan ko'rsatish."
   },
   {
    "n": 36,
    "q": "Wireframe jamoaga qanday foyda beradi?",
    "options": [
     "Buyurtmachi loyihani ko'rmasdan pul to'laydi",
     "Dizayner, buyurtmachi va dasturchi tuzilmani oldindan kelishib oladi",
     "Jamoadagi barcha bahslar va kelishmovchiliklar butunlay va abadiy yo'qoladi",
     "Dasturchilar dizaynsiz ishlay oladigan bo'ladi"
    ],
    "answer": 1,
    "explain": "Wireframe — hamma bir xil tushunadigan umumiy reja."
   },
   {
    "n": 37,
    "q": "Balsamiq'dagi «Heading» elementi nima?",
    "options": [
     "Tugma",
     "Rasm",
     "Ro'yxat",
     "Sarlavha"
    ],
    "answer": 3,
    "explain": "Heading — matnli sarlavha bloki."
   },
   {
    "n": 38,
    "q": "Wireframe va mockup farqi nima?",
    "options": [
     "Wireframe — rangli, mockup — rangsiz",
     "Wireframe — skelet, mockup — rang va shriftli statik maket",
     "Ular bir xil narsa, faqat turli dasturlarda turlicha nomlanadi",
     "Mockup — kod, wireframe — video"
    ],
    "answer": 1,
    "explain": "Wireframe'dan keyin unga rang va shrift berilib, mockup tayyorlanadi."
   },
   {
    "n": 39,
    "q": "Kalkulyator eskizini chizish mashqida asosan nimaga e'tibor beriladi?",
    "options": [
     "Tugmalarning rangiga",
     "Reklama bannerlariga",
     "Kalkulyator logotipiga",
     "Tugmalarning joylashuviga"
    ],
    "answer": 3,
    "explain": "Eskizda tuzilma — tugmalar qayerda va qanday tartibda turishi muhim."
   },
   {
    "n": 40,
    "q": "Boshlang'ich wireframe'da nima bo'lmasligi kerak?",
    "options": [
     "Haqiqiy fotosuratlar va yorqin ranglar",
     "Sarlavhalar joyi",
     "Tugmalar joylashuvi",
     "Rasm o'rni uchun «X» chizilgan belgilar"
    ],
    "answer": 0,
    "explain": "Boshlang'ich bosqichda faqat tuzilma ko'rsatiladi."
   },
   {
    "n": 41,
    "q": "Radio tugma qachon ishlatiladi?",
    "options": [
     "Parol kiritish kerak bo'lganda",
     "Faqat bitta variant tanlanishi kerak bo'lganda",
     "Rasm yuklab olish kerak bo'lganda",
     "Bir nechta variant belgilanadigan holatda"
    ],
    "answer": 1,
    "explain": "Masalan, hajm: kichik, o'rta yoki katta — faqat bittasi."
   },
   {
    "n": 42,
    "q": "Wireframe qaysi ikki darajaga bo'linadi?",
    "options": [
     "Low-fidelity va High-fidelity",
     "Light mode va Dark mode",
     "Mobile version va Desktop version",
     "Front-end va Back-end"
    ],
    "answer": 0,
    "explain": "Low-fi — sodda va tez, High-fi — batafsil va rangli."
   },
   {
    "n": 43,
    "q": "«Wireframe» so'zi qaysi sohadan kirib kelgan?",
    "options": [
     "Tibbiyot va anatomiyadan",
     "Kino va 3D grafikadan (simli karkas)",
     "Moda va tikuvchilikdan",
     "Qurilish va me'morchilikdagi chizmalardan"
    ],
    "answer": 1,
    "explain": "3D da qahramonlar avval simli karkas ko'rinishida yaratiladi."
   },
   {
    "n": 44,
    "q": "Balsamiq'da tayyor wireframe'ni odatda qaysi formatda eksport qilish mumkin?",
    "options": [
     "PNG yoki PDF",
     "MP3",
     "EXE",
     "ZIP-arxiv kod"
    ],
    "answer": 0,
    "explain": "Rasm yoki hujjat sifatida jamoaga yuborish mumkin."
   },
   {
    "n": 45,
    "q": "Wireframe odatda qaysi bosqichdan keyin chiziladi?",
    "options": [
     "Yakuniy UI dizayndan keyin",
     "User Flow'dan keyin",
     "Ilova dasturlangandan keyin",
     "Ilova sotuvga chiqqandan keyin"
    ],
    "answer": 1,
    "explain": "Ssenariy → User Flow → Wireframe → UI dizayn."
   },
   {
    "n": 46,
    "q": "Wireframe'da haqiqiy matn o'rniga ko'pincha nima qo'yiladi?",
    "options": [
     "Hech narsa qo'yilmaydi, joy butunlay bo'sh qoladi",
     "Dastur kodining qatorlari",
     "Tasodifiy emoji belgilari",
     "Lorem Ipsum yoki gorizontal chiziqlar"
    ],
    "answer": 3,
    "explain": "To'ldiruvchi matn matn bloki qayerda va qancha joy egallashini ko'rsatadi."
   },
   {
    "n": 47,
    "q": "«Lorem Ipsum» nima?",
    "options": [
     "Shrift nomi",
     "Veb-sahifalar uchun dasturlash tili",
     "Rang palitrasi",
     "Lotincha to'ldiruvchi matn"
    ],
    "answer": 3,
    "explain": "Ma'nosi muhim bo'lmagan namuna matn sifatida ishlatiladi."
   },
   {
    "n": 48,
    "q": "Darsga ko'ra, Balsamiq'ni kim va qachon yaratgan?",
    "options": [
     "Jeff Bezos, 1994-yilda",
     "Peldi Guilizzoni, 2008-yilda",
     "Steve Jobs, 2007-yilda",
     "Mark Zuckerberg, 2004-yilda"
    ],
    "answer": 1,
    "explain": "Uning maqsadi kompyuterda «qog'oz va qalam» tezligida loyihalash edi."
   },
   {
    "n": 49,
    "q": "Buyurtmachi «bu tugma pastda bo'lishi kerak edi» dedi. Qaysi bosqichda buni tuzatish eng arzon?",
    "options": [
     "Wireframe bosqichida",
     "Ilova do'konga chiqqandan keyin",
     "Yakuniy rangli dizayn bosqichida",
     "Ilova dasturlab bo'lingandan keyin"
    ],
    "answer": 0,
    "explain": "Qanchalik erta tuzatilsa, shunchalik kam vaqt va pul ketadi."
   },
   {
    "n": 50,
    "q": "Input (kiritish maydoni) nima?",
    "options": [
     "Rasm qo'yiladigan bo'sh joy",
     "Bosilganda sahifa almashadigan tugma",
     "Foydalanuvchi matn kiritadigan maydon",
     "Sahifa pastidagi aloqa bloki"
    ],
    "answer": 2,
    "explain": "Ism, login, parol, qidiruv — bularning barchasi input."
   }
  ]
 },
 {
  "id": 6,
  "title": "Axure RP va kulrang ierarxiya",
  "desc": "Axure RP vidjetlari, sahifalar, interaktivlik, grayscale va wireframe'ni Figma'ga o'tkazish.",
  "questions": [
   {
    "n": 1,
    "q": "Nega ikkilamchi matnlar ochroq tusda beriladi?",
    "options": [
     "Ular eng muhim bo'lgani uchun",
     "Asosiy ma'lumotdan e'tiborni tortib olmasligi uchun",
     "Printer siyohini tejash uchun",
     "Ular foydalanuvchiga umuman ko'rinmay qolishi uchun"
    ],
    "answer": 1,
    "explain": "Ochroq tus ularni «ikkinchi darajali» qilib ko'rsatadi."
   },
   {
    "n": 2,
    "q": "Figma'ga wireframe rasmini qo'ygandan keyin nima qilish tavsiya etiladi?",
    "options": [
     "Uni boshqa faylga ko'chirib, asl nusxani o'chirish",
     "Uni rangli filtr bilan bo'yash",
     "Uni qulflab (Lock), ustidan dizayn chizish",
     "Uni darhol o'chirib tashlash"
    ],
    "answer": 2,
    "explain": "Qulflangan rasm tasodifan siljimaydi."
   },
   {
    "n": 3,
    "q": "Axure RP da kitob kartasi bosilganda Book_details sahifasi ochilishi qaysi harakat bilan qilinadi?",
    "options": [
     "Open Link (havola ochish)",
     "Lock (qulflash)",
     "Grayscale (kulrang)",
     "Export (eksport)"
    ],
    "answer": 0,
    "explain": "Interactions orqali elementga «Open Link» harakati beriladi."
   },
   {
    "n": 4,
    "q": "Ko'p qatorli katta matn yozish maydoni nima deyiladi?",
    "options": [
     "Checkbox",
     "Radio",
     "Badge",
     "Textarea"
    ],
    "answer": 3,
    "explain": "Textarea — uzun xabar yozish uchun maydon."
   },
   {
    "n": 5,
    "q": "Axure RP da login to'g'ri kiritilsa profil ochiladi. Noto'g'ri kiritilsa nima bo'lishi mumkin?",
    "options": [
     "Qizil ogohlantirish xabari chiqadi",
     "Profil baribir ochilib ketadi",
     "Sahifa bo'sh oq ekranga aylanadi",
     "Dastur butunlay o'chib qoladi"
    ],
    "answer": 0,
    "explain": "Axure'da bunday shartli holatlar oldindan sinab ko'riladi."
   },
   {
    "n": 6,
    "q": "Grayscale nima?",
    "options": [
     "Ilovaning tunda ishlatiladigan qorong'i (dark) rejimi sozlamasi",
     "Faqat yorqin ranglardan iborat palitra",
     "Rasmlarni siqish usuli",
     "Oq, qora va kulrang tuslardan iborat rangsiz palitra"
    ],
    "answer": 3,
    "explain": "Wireframe'larda grayscale bilan ishlanadi."
   },
   {
    "n": 7,
    "q": "Wireframe'da kulrang tuslar nima uchun ishlatiladi?",
    "options": [
     "Ekranni chiroyliroq ko'rsatish uchun",
     "Foydalanuvchini asosiy ma'lumotdan ataylab chalg'itish uchun",
     "Rangsiz ham elementlarning muhimligini ko'rsatish uchun",
     "Printer siyohini tejash uchun"
    ],
    "answer": 2,
    "explain": "To'qroq element muhimroq ko'rinadi — ierarxiya rangsiz ham bilinadi."
   },
   {
    "n": 8,
    "q": "Footer nima?",
    "options": [
     "Rasm o'rniga qo'yilgan belgi",
     "Bosh sahifadagi katta banner",
     "Sahifa tepasidagi logotip va menyu",
     "Sahifa pastidagi aloqa va huquqlar bloki"
    ],
    "answer": 3,
    "explain": "Footer — sahifaning eng quyi qismi."
   },
   {
    "n": 9,
    "q": "Darsdagi mashqda Figma'da qaysi kenglikdagi Desktop frame yaratiladi?",
    "options": [
     "1440 piksel",
     "360 piksel",
     "100 piksel",
     "10 000 piksel"
    ],
    "answer": 0,
    "explain": "1440px — kompyuter ekrani uchun keng tarqalgan frame kengligi."
   },
   {
    "n": 10,
    "q": "Dynamic Panel nima?",
    "options": [
     "Barcha sahifalarni ko'rsatuvchi daraxtsimon panel",
     "Bir joyda bir nechta holatni (state) ko'rsatuvchi interaktiv blok",
     "Sahifaning eng pastidagi aloqa ma'lumotlari va mualliflik huquqi bloki",
     "Rasm o'rniga qo'yiladigan «X» belgili to'rtburchak"
    ],
    "answer": 1,
    "explain": "Masalan: bitta joyda «Kirish» va «Ro'yxatdan o'tish» shakllari almashib ko'rinadi."
   },
   {
    "n": 11,
    "q": "Figma'ning Axure RP ga nisbatan kuchli tomoni nima?",
    "options": [
     "Saytning ma'lumotlar bazasini va serverlarini boshqarish",
     "Chiroyli va zamonaviy vizual UI dizayn yaratish",
     "Murakkab shartli mantiq yozish",
     "Faqat kulrang wireframe chizish"
    ],
    "answer": 1,
    "explain": "Figma — UI dizayn uchun, Axure — murakkab mantiqli prototiplar uchun."
   },
   {
    "n": 12,
    "q": "«Home_books» sahifa nomi nimani bildiradi?",
    "options": [
     "Kitoblar saytining bosh sahifasi",
     "Foydalanuvchi profili",
     "Qidiruv natijalari",
     "Kitob o'qish ekranining shrift sozlamalari"
    ],
    "answer": 0,
    "explain": "Home — bosh sahifa."
   },
   {
    "n": 13,
    "q": "Hero section'dagi e'tibor tortuvchi tugma grayscale'da qanday beriladi?",
    "options": [
     "Shaffof",
     "To'q kulrang",
     "Och kulrang",
     "Oq"
    ],
    "answer": 1,
    "explain": "Eng muhim harakat — eng to'q tusda."
   },
   {
    "n": 14,
    "q": "Axure RP dagi Canvas nima?",
    "options": [
     "Tayyor vidjetlar joylashgan kutubxona",
     "Markaziy pikselli ish maydoni",
     "Sahifalar daraxti",
     "Eksport sozlamalari"
    ],
    "answer": 1,
    "explain": "Canvas'da vidjetlar joylashtiriladi."
   },
   {
    "n": 15,
    "q": "Sanalar va muallif nomlari grayscale'da qaysi tusda beriladi?",
    "options": [
     "Oq",
     "Shaffof",
     "To'q kulrang",
     "O'rta kulrang"
    ],
    "answer": 3,
    "explain": "Ikkilamchi ma'lumot — o'rta kulrang."
   },
   {
    "n": 16,
    "q": "Axure RP dagi «Widget» (vidjet) nima?",
    "options": [
     "Loyihani saqlash formati",
     "Tayyor UI element (to'rtburchak, matn, tugma va h.k.)",
     "Sahifalar daraxti",
     "Dasturni ishlatish uchun har oy to'lanadigan obuna narxi"
    ],
    "answer": 1,
    "explain": "Vidjetlarni ish maydoniga sudrab qo'yib, maket yig'iladi."
   },
   {
    "n": 17,
    "q": "Qaysi biri sahifaga professional tarzda berilgan nom?",
    "options": [
     "Sahifa!!!final",
     "yangi sahifa 2",
     "Search_results",
     "asdfgh"
    ],
    "answer": 2,
    "explain": "Nom inglizcha, qisqa, ma'noli bo'ladi, so'zlar pastki chiziq bilan ajratiladi."
   },
   {
    "n": 18,
    "q": "Wireframe'ni Figma'ga eksport qilishdan asosiy maqsad nima?",
    "options": [
     "Uni o'chirib tashlab, butun loyihani noldan qaytadan boshlash",
     "Uni ijtimoiy tarmoqlarda reklama sifatida joylash",
     "Uni Figma ichida avtomatik ravishda kodga aylantirish",
     "Uni UI dizayn uchun asosiy qolip (reference) qilib ishlatish"
    ],
    "answer": 3,
    "explain": "Wireframe ustidan aynan shu proporsiyada chiroyli dizayn chiziladi."
   },
   {
    "n": 19,
    "q": "«Book_details» sahifasi nimani ko'rsatadi?",
    "options": [
     "Barcha kitoblar ro'yxatini",
     "Tanlangan kitob haqida batafsil ma'lumotni",
     "Foydalanuvchi parolini",
     "Saytning bosh sahifasidagi katta reklama banneri"
    ],
    "answer": 1,
    "explain": "Details — tafsilotlar sahifasi."
   },
   {
    "n": 20,
    "q": "Rectangle vidjetidan nimalar yasaladi?",
    "options": [
     "Sarlavha, banner, karta va tugmalar",
     "Faqat sahifa nomlari",
     "Faqat video va audio fayllar",
     "Faqat dasturning sozlamalari"
    ],
    "answer": 0,
    "explain": "To'rtburchak — deyarli har bir blokning asosi."
   },
   {
    "n": 21,
    "q": "Fikr-mulohaza formasi wireframe'ida qaysi elementlar bo'ladi?",
    "options": [
     "Mahsulot karuseli, savat, chegirma, to'lov kartasi",
     "Logotip, menyu bo'limlari, katta banner va mualliflik huquqi matni",
     "Ism maydoni, yulduzcha baholash, katta matn maydoni, «Yuborish»",
     "Video pleer, musiqa ro'yxati, xarita, ob-havo vidjeti"
    ],
    "answer": 2,
    "explain": "Forma faqat fikr yuborish uchun kerakli maydonlardan iborat."
   },
   {
    "n": 22,
    "q": "Axure RP prototipini qanday ko'rib chiqish mumkin?",
    "options": [
     "HTML sifatida saqlab, brauzerda haqiqiy sayt kabi ochib",
     "Faqat qog'ozga chop etib",
     "Faqat video formatda yozib",
     "Faqat telefonga alohida mobil ilova sifatida o'rnatib ko'rish orqali"
    ],
    "answer": 0,
    "explain": "Axure prototipi brauzerda bosib ko'riladigan sahifaga aylanadi."
   },
   {
    "n": 23,
    "q": "Axure RP ning Figma'ga nisbatan kuchli tomoni nima?",
    "options": [
     "Shartlar va murakkab mantiqli prototiplash",
     "Musiqa yaratish",
     "Eng chiroyli va zamonaviy rangli UI dizayn yaratish",
     "Video montaj qilish"
    ],
    "answer": 0,
    "explain": "Axure'da «agar ... bo'lsa» kabi shartlar bilan haqiqiy ilovaga o'xshash prototip yasaladi."
   },
   {
    "n": 24,
    "q": "Darsga ko'ra, tayyor wireframe Figma'ga qaysi formatda o'tkaziladi?",
    "options": [
     "MP3 yoki WAV",
     "PNG yoki SVG",
     "EXE yoki APK",
     "MP4 yoki AVI"
    ],
    "answer": 1,
    "explain": "Rasm sifatida eksport qilinib, Figma'ga yuklanadi."
   },
   {
    "n": 25,
    "q": "Ko'p ekranli mobil loyihada qaysi qoidaga amal qilinadi?",
    "options": [
     "Ekranlar hech qanday tartibsiz, tasodifiy joylashtiriladi",
     "Har bir ekranga boshqa uslub beriladi",
     "Har bir ekran boshqa o'lchamda chiziladi",
     "Barcha ekranlar bir xil o'lcham va uslubda bo'ladi"
    ],
    "answer": 3,
    "explain": "Izchillik (Consistency) foydalanuvchini chalkashtirmaydi."
   },
   {
    "n": 26,
    "q": "Professional ish oqimining (workflow) to'g'ri tartibi qaysi?",
    "options": [
     "Ssenariy → User Flow → Wireframe → Figma'da UI → Front-end kod",
     "Figma'da UI → Ssenariy → Front-end kod → User Flow → Wireframe",
     "Wireframe → Front-end kod → Ssenariy → Figma'da UI → User Flow",
     "Front-end kod → Figma'da UI → Wireframe → User Flow → Ssenariy"
    ],
    "answer": 0,
    "explain": "Har bir bosqich keyingisi uchun asos bo'ladi."
   },
   {
    "n": 27,
    "q": "Interfeysning asosiy «g'ishti» bo'lgan vidjet qaysi?",
    "options": [
     "Video",
     "Chart (diagramma)",
     "Circle (doira)",
     "Rectangle (to'rtburchak)"
    ],
    "answer": 3,
    "explain": "To'rtburchakdan sarlavha, banner, karta va tugmalar yasaladi."
   },
   {
    "n": 28,
    "q": "Export nima?",
    "options": [
     "Loyihani butunlay o'chirib tashlash",
     "Loyihani tashqi fayl (PNG, SVG, PDF) sifatida saqlash",
     "Loyihaga yangi sahifa qo'shish",
     "Loyihadagi barcha matnlarni boshqa tilga avtomatik tarjima qilish"
    ],
    "answer": 1,
    "explain": "Eksport qilingan faylni jamoaga yuborish yoki Figma'ga qo'yish mumkin."
   },
   {
    "n": 29,
    "q": "Grayscale wireframe'da eng muhim tugma qanday tusda beriladi?",
    "options": [
     "Och kulrang",
     "O'rta kulrang",
     "Oq",
     "To'q kulrang"
    ],
    "answer": 3,
    "explain": "To'q tus e'tiborni birinchi bo'lib tortadi."
   },
   {
    "n": 30,
    "q": "To'q kulrang (#1E293B) odatda nima uchun ishlatiladi?",
    "options": [
     "Sahifaning orqa foni uchun",
     "Sahifadagi bo'limlarni bir-biridan ajratuvchi och qutilar uchun",
     "Asosiy sarlavhalar va eng muhim tugmalar (CTA) uchun",
     "Ikkilamchi sanalar uchun"
    ],
    "answer": 2,
    "explain": "Eng muhim narsa eng to'q bo'ladi."
   },
   {
    "n": 31,
    "q": "Darsga ko'ra, Axure RP qachondan beri mavjud?",
    "options": [
     "2002-yildan",
     "2015-yildan",
     "1985-yildan",
     "2023-yildan"
    ],
    "answer": 0,
    "explain": "Axure RP — uzoq yillardan beri ishlatiladigan professional vosita."
   },
   {
    "n": 32,
    "q": "Qaysi biri Axure RP da yozish mumkin bo'lgan shartli mantiqqa misol?",
    "options": [
     "«Barcha tugmalar ko'k rangda bo'lsin»",
     "«Savatda 3 tadan ko'p tovar bo'lsa, 10% chegirma ko'rinsin»",
     "«Kompaniya logotipi har doim ekranning chap yuqori burchagida tursin»",
     "«Shrift o'lchami 16 piksel bo'lsin»"
    ],
    "answer": 1,
    "explain": "Axure RP da dasturchi kabi «agar ... bo'lsa, ...» shartlari yoziladi."
   },
   {
    "n": 33,
    "q": "Balsamiq bilan solishtirganda Axure RP ning kamchiligi nima?",
    "options": [
     "O'rganish qiyinroq va ko'proq vaqt talab qiladi",
     "Faqat qog'ozda ishlaydi",
     "Unda umuman wireframe yoki sahifa chizib bo'lmaydi",
     "Bitta ham sahifa yarata olmaydi"
    ],
    "answer": 0,
    "explain": "Ko'p imkoniyat — murakkabroq interfeys va ko'proq o'rganish vaqti."
   },
   {
    "n": 34,
    "q": "«Vizual og'irlik» (Visual Weight) qoidasi nima deydi?",
    "options": [
     "Element qanchalik to'q bo'lsa, ko'z unga shunchalik birinchi qaraydi",
     "Ekrandagi barcha elementlar bir xil rang va bir xil o'lchamda bo'lishi shart",
     "Element qanchalik och bo'lsa, u shunchalik muhim hisoblanadi",
     "Eng katta rasm har doim eng muhim element bo'ladi"
    ],
    "answer": 0,
    "explain": "To'qlik orqali foydalanuvchi e'tibori boshqariladi."
   },
   {
    "n": 35,
    "q": "Axure RP nima?",
    "options": [
     "Faqat qo'lda chizilgan eskizlar uchun mo'ljallangan oddiy dastur",
     "Video montaj va animatsiya yaratish dasturi",
     "Fotosuratlarni tahrirlash va filtr qo'shish dasturi",
     "Murakkab wireframe, shartli mantiq va interaktiv prototiplar dasturi"
    ],
    "answer": 3,
    "explain": "Axure RP professional, batafsil va interaktiv maketlar uchun ishlatiladi."
   },
   {
    "n": 36,
    "q": "Och kulrang (#F1F5F9) odatda nima uchun ishlatiladi?",
    "options": [
     "Ikkilamchi matnlar, ramkalar va sanalar uchun",
     "Sahifaning orqa foni va bo'limlarni ajratuvchi qutilar uchun",
     "Qizil ogohlantirish va xato xabarlari hamda bildirishnomalar uchun",
     "Eng muhim harakat tugmalari va sarlavhalar uchun"
    ],
    "answer": 1,
    "explain": "Och kulrang bo'limlarni bir-biridan yumshoq ajratadi."
   },
   {
    "n": 37,
    "q": "«Reference Layer» nima?",
    "options": [
     "Figma'da dizayn uchun fon qilib qo'yilgan asosiy qolip",
     "Kulrang tuslar palitrasi",
     "Sahifalarni boshqaradigan panel",
     "Loyihaning mijozga topshiriladigan yakuniy rangli versiyasi"
    ],
    "answer": 0,
    "explain": "Wireframe rasmi pastki qatlamga qo'yiladi va uning ustidan chiziladi."
   },
   {
    "n": 38,
    "q": "Nega sahifalarni to'g'ri nomlash muhim?",
    "options": [
     "Ranglar chiroyli chiqishi uchun",
     "Sahifa tezroq yuklanishi uchun",
     "Dastur bepul bo'lishi uchun",
     "Jamoada chalkashlik bo'lmasligi uchun"
    ],
    "answer": 3,
    "explain": "Hamma qaysi sahifa haqida gap ketayotganini aniq biladi."
   },
   {
    "n": 39,
    "q": "O'rta kulrang (#94A3B8) odatda nima uchun ishlatiladi?",
    "options": [
     "Asosiy sarlavhalar va eng muhim harakat tugmalari uchun",
     "Ikkilamchi matnlar, ramkalar, sanalar va muallif nomlari uchun",
     "Sahifaning orqa foni va bo'limlarni ajratuvchi qutilar uchun",
     "Faqat logotip va kompaniya nomi uchun"
    ],
    "answer": 1,
    "explain": "O'rta kulrang muhimligi past bo'lgan ma'lumotlar uchun."
   },
   {
    "n": 40,
    "q": "Grayscale ierarxiyasida oq (#FFFFFF) nima uchun ishlatiladi?",
    "options": [
     "Ikkilamchi matnlar va sanalar uchun",
     "Asosiy sarlavha va CTA tugmalari uchun",
     "Fon va ustki kartalar uchun",
     "Xato xabarlari uchun"
    ],
    "answer": 2,
    "explain": "Oq — eng toza fon."
   },
   {
    "n": 41,
    "q": "Sahifalarni nomlashda qaysi qoidaga amal qilinadi?",
    "options": [
     "Faqat raqamlar, bosh harflar va maxsus belgilardan iborat",
     "Har safar tasodifiy harflar bilan",
     "Inglizcha, qisqa, ma'noli, so'zlar pastki chiziq bilan",
     "Iloji boricha uzun va tushunarsiz"
    ],
    "answer": 2,
    "explain": "Masalan: Home_books, Search_results, Profile."
   },
   {
    "n": 42,
    "q": "Sayt Header bloki odatda nimalardan iborat?",
    "options": [
     "Aloqa ma'lumotlari va mualliflik huquqi",
     "Logo, menyu bo'limlari va «Kirish» tugmasi",
     "Kitoblar ro'yxati va narxlar jadvali",
     "Faqat katta fon rasmi va video"
    ],
    "answer": 1,
    "explain": "Header — sahifaning eng yuqori qismi."
   },
   {
    "n": 43,
    "q": "Axure RP dagi sahifalar daraxti nimani ko'rsatadi?",
    "options": [
     "Sahifalar qancha turadi",
     "Har bir sahifaning rangini",
     "Qaysi sahifa qaysi sahifaning ichida joylashganini",
     "Har bir sahifani jamoadagi qaysi dizayner chizganini"
    ],
    "answer": 2,
    "explain": "Daraxt sahifalarning ierarxiyasini ko'rsatadi."
   },
   {
    "n": 44,
    "q": "Hero section nima?",
    "options": [
     "Foydalanuvchi profilining sozlamalar sahifasi",
     "Sahifaning eng pastidagi aloqa va huquqlar bloki",
     "Ekranning o'ng chetida vaqti-vaqti bilan ochiladigan kichik reklama oynasi",
     "Bosh sahifadagi katta banner bloki: sarlavha, tavsif va CTA"
    ],
    "answer": 3,
    "explain": "Hero — tashrif buyuruvchi birinchi ko'radigan asosiy blok."
   },
   {
    "n": 45,
    "q": "Nega wireframe'ni to'g'ridan-to'g'ri kodga aylantirish qiyin?",
    "options": [
     "Chunki dasturchilar wireframe'ni o'qiy olmaydi",
     "Chunki wireframe har doim faqat qog'ozda qalam bilan chiziladi",
     "Unda yakuniy ranglar, shriftlar va aniq o'lchamlar yo'q",
     "Chunki wireframe juda ko'p rangdan iborat"
    ],
    "answer": 2,
    "explain": "Shuning uchun avval Figma'da to'liq UI dizayn chiziladi."
   },
   {
    "n": 46,
    "q": "Axure RP ayniqsa qayerda qadrlanadi?",
    "options": [
     "Bolalar uchun rasm chizish darslarida",
     "Oddiy shaxsiy blog va portfolio sahifalarini chiroyli bezashda",
     "Musiqa yozish va tahrirlash studiyalarida",
     "Bank ilovalari va murakkab korporativ tizimlarni sinashda"
    ],
    "answer": 3,
    "explain": "Murakkab mantiqli tizimlarni dasturlashdan oldin sinab ko'rish imkonini beradi."
   },
   {
    "n": 47,
    "q": "Balsamiq va Axure RP ning asosiy farqi nima?",
    "options": [
     "Balsamiq — dastur kodini yozish, Axure RP — video montaj va effektlar qilish",
     "Ular bir xil dastur, faqat nomlari boshqacha",
     "Balsamiq — tezkor eskiz, Axure RP — aniq va batafsil texnik maket",
     "Balsamiq — rangli dizayn, Axure RP — faqat matn"
    ],
    "answer": 2,
    "explain": "Balsamiq tezlik uchun, Axure RP murakkab va interaktiv loyihalar uchun."
   },
   {
    "n": 48,
    "q": "Axure RP dagi «Interactions» nima?",
    "options": [
     "Kulrang tuslar palitrasi",
     "Sahifalarning nomlari ro'yxati",
     "Element bosilganda sodir bo'ladigan harakatlar",
     "Loyihadan eksport qilingan tayyor PNG rasm fayli"
    ],
    "answer": 2,
    "explain": "Masalan: bosilganda boshqa sahifaga o'tish yoki blokni ko'rsatish."
   },
   {
    "n": 49,
    "q": "Axure RP dagi Pages paneli nima qiladi?",
    "options": [
     "Tayyor loyihani avtomatik ravishda internetga yuklab beradi",
     "Ranglar palitrasini saqlaydi",
     "Elementlarning o'lchamini sozlaydi",
     "Sahifalarni ierarxik daraxt ko'rinishida boshqaradi"
    ],
    "answer": 3,
    "explain": "Barcha sahifalar tartibli daraxt shaklida ko'rinadi."
   },
   {
    "n": 50,
    "q": "Darsdagi mahsulot kartasi mashqida narx qaysi tusda beriladi?",
    "options": [
     "Oq",
     "Och kulrang",
     "To'q kulrang",
     "Shaffof"
    ],
    "answer": 2,
    "explain": "Narx muhim ma'lumot, shuning uchun to'q tusda ajratiladi."
   }
  ]
 }
];

export default TOPICS;
