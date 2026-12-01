# UX/UI testlari — React versiyasi

3 ta mavzu × 50 ta savol. O'quvchi ism va sinfini (8 yoki 9) kiritadi, mavzuni tanlab test yechadi.
Natija brauzerdan to'g'ridan-to'g'ri Telegram Bot API ga POST qilinadi (server qismi yo'q).

## Tuzilma
```
src/
  App.jsx               — asosiy holat va ko'rinishlar
  components/           — Header, Sidebar, Register, TopicList, Quiz, Result
  data/topics.js        — barcha savollar (answer: 0=A, 1=B, 2=C, 3=D)
  lib/storage.js        — localStorage (natijalar brauzerda saqlanadi)
  lib/submit.js         — natijani Telegram'ga POST qilish
  lib/grade.js          — baho shkalasi
.env                    — bot tokeni va chat ID
.env.example            — .env namunasi
```

## Kompyuterda ishga tushirish
```
npm install
npm run dev
```

## Netlify'ga joylash
1. Loyihani GitHub'ga yuklang va Netlify'da: Import an existing project → repozitoriya.
   Build sozlamalari `netlify.toml` dan olinadi (`npm run build`, `dist`).
2. Site configuration → Environment variables:
   - `VITE_TELEGRAM_BOT_TOKEN` — bot tokeni
   - `VITE_TELEGRAM_CHAT_ID` — natija keladigan chat ID
   - `VITE_SHEETS_URL` — Google Apps Script web app manzili (pastga qarang)
   Nomlar aynan `VITE_` bilan boshlanishi shart. Scopes: **All scopes** (kamida **Builds**).
3. Deploys → Trigger deploy → **Clear cache and deploy site**.
   Qiymatlar build paytida kodga qo'shiladi, shuning uchun o'zgartirgandan keyin har safar qayta deploy qiling.

## Google Sheets (monitoring)
Har bir urinish jadvalga qator bo'lib tushadi va 3 ta varaq avtomatik yangilanadi:

| Varaq | Nima ko'rsatadi |
|---|---|
| **Urinishlar** | Har bir topshirilgan test: sana, o'quvchi, sinf, mavzu, to'g'ri javoblar, foiz, baho, urinish raqami, vaqt |
| **Monitoring** | Har bir o'quvchi × mavzu: eng yaxshi va oxirgi natija, urinishlar soni, o'rtacha, daraja (rangli) |
| **Sinflar** | 8 va 9-sinf × mavzu: nechta o'quvchi topshirgan, o'rtacha natija, nechtasi o'zlashtirgan (≥71%) |

### O'rnatish (10 daqiqa)
1. Google Sheets'da yangi jadval yarating, masalan «UX/UI test natijalari».
2. **Kengaytmalar → Apps Script** (Extensions → Apps Script).
3. `Code.gs` ichidagi hamma narsani o'chirib, `google-apps-script/Code.gs` faylining matnini qo'ying va saqlang (💾).
4. Yuqoridagi ro'yxatdan `setup` funksiyasini tanlab **Run** ni bosing → Google ruxsat so'raydi →
   akkauntingizni tanlang → *Advanced → Go to … (unsafe)* → **Allow**. Jadvalda 3 ta varaq paydo bo'ladi.
5. **Deploy → New deployment** → ⚙ belgisidan **Web app** ni tanlang:
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**
   → **Deploy** → chiqqan **Web app URL** ni nusxalang (`…/exec` bilan tugaydi).
6. URL ni `.env` dagi `VITE_SHEETS_URL` ga va Netlify'dagi shu nomli o'zgaruvchiga yozing, so'ng qayta deploy qiling.

Apps Script kodini keyin o'zgartirsangiz: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**
(URL o'zgarmaydi).

Sheets ulangandan keyin o'quvchilar saytga kirganda ularning avval yechgan testlari ham jadvalga avtomatik yuboriladi
(har bir mavzuning oxirgi urinishi). Bir urinish ikki marta yozilmaydi.

Jadval menyusidagi **Monitoring → Qayta hisoblash** — «Urinishlar» varag'ini qo'lda tahrirlagandan keyin
Monitoring va Sinflar varaqlarini yangilaydi.

## Xavfsizlik
- Token brauzer kodiga qo'shiladi va saytga kirgan har kim uni ko'ra oladi.
  Natijalar uchun alohida bot ishlating.
- Sheets manzili ham ochiq: uni bilgan odam jadvalga soxta qator yubora oladi
  (Apps Script ma'lumotni tekshiradi, lekin o'quvchi ismini tasdiqlay olmaydi).
  Shubhali qatorlarni «Urinishlar» varag'idan o'chirib, **Monitoring → Qayta hisoblash** ni bosing.
- Bot nomidan begona xabarlar kela boshlasa: @BotFather → `/revoke` → yangi tokenni
  Netlify'ga kiriting va qayta deploy qiling.
