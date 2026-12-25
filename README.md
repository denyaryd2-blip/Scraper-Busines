# دليل العملاء
1. ثبّت Node.js 22.13 أو أحدث.
2. انسخ `.env.example` إلى `.env.local` واملأ القيم الثلاث (SESSION_SECRET نص عشوائي طويل).
3. فعّل Places API (New) في Google Cloud واضبط حداً للحصة والميزانية.
4. نفّذ `npm install` ثم `npm run dev` وافتح http://localhost:3000

البيانات في `data/leads.db` (انسخه احتياطياً). يحتاج خادماً بقرص دائم، ولا يناسب الاستضافة serverless.
