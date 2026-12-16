# דוח אבטחת מידע

תאריך: 2026-12-16. היקף: קוד האתר בענף `upgrade/premium-dark`. זו בדיקה טכנית של הקוד וההגדרות, לא מבחן חדירות.

## ארכיטקטורה ומשטח תקיפה

- אתר **סטטי** (Astro, `output: "static"`): אין שרת אפליקציה, אין מסד נתונים, אין התחברות ואין API משלנו. רוב משטח התקיפה הקלאסי (הזרקת SQL, עקיפת הרשאות, CSRF על שרת) לא קיים.
- הקלט היחיד הוא **טופס הפנייה**, שנשלח ב־`fetch` כ־JSON לכתובת חיצונית (`site.form.endpoint`, עדיין ריק). ההגנה בצד השרת (rate limiting, סינון ספאם, אימות) היא אחריות הספק שייבחר.
- רכיב צד שלישי: נגן Vimeo ב־iframe (במצב `dnt=1`).

## מה יושם

| נושא | יישום | קובץ |
|---|---|---|
| HTTPS / HSTS | `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` | `vercel.json` |
| Content Security Policy | Astro `security.csp`: גיבוב (SHA-256) לכל סקריפט וסגנון inline, `default-src 'self'`, `frame-src https://player.vimeo.com` בלבד, `connect-src` = self + המקור של ספק הטפסים (מחושב אוטומטית מ־site.json), `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `upgrade-insecure-requests` | `astro.config.mjs` |
| Clickjacking | `X-Frame-Options: DENY` ו־`frame-ancestors 'none'` (בכותרת, כי ב־meta אין לו תוקף) | `vercel.json` |
| MIME sniffing | `X-Content-Type-Options: nosniff` | `vercel.json` |
| Referrer | `strict-origin-when-cross-origin` | `vercel.json` |
| הרשאות דפדפן | `Permissions-Policy`: מצלמה, מיקרופון, מיקום, תשלום, USB ו־Topics חסומים | `vercel.json` |
| COOP | `Cross-Origin-Opener-Policy: same-origin` | `vercel.json` |
| XSS | אין `innerHTML` עם קלט משתמש. הודעות שגיאה נבנות ב־`textContent`. JSON-LD נוצר בזמן בנייה מנתונים קבועים. ה־CSP חוסם סקריפטים שאינם מגובבים | `Contact.astro`, `Base.astro` |
| אימות קלט | צד לקוח: שם (2+ תווים), טלפון (9+ ספרות, תווים מותרים בלבד) או אימייל תקין, סוג הפקה. **אימות בצד השרת חובה אצל ספק הטפסים** | `Contact.astro` |
| ספאם | שדה honeypot מוסתר, ששליחה עם ערך בו נזרקת בשקט. מומלץ להוסיף אצל הספק rate limiting ו־CAPTCHA שקט (למשל Turnstile), ולעדכן את ה־CSP בהתאם | `Contact.astro` |
| טיפול בשגיאות | כשל רשת לא מוחק את מה שמולא ומציג הודעה ברורה. לא נחשפים פרטים טכניים | `Contact.astro` |
| סודות | אין מפתחות API בקוד. `.env*` ב־`.gitignore`. כתובת endpoint של טפסים היא ציבורית מעצם טבעה | `.gitignore` |
| מידע אישי בכלי מדידה | `track.ts` לא מעביר שם, טלפון או אימייל. האירוע `lead_form_success` מכיל רק את סוג ההפקה. אין כלי מדידה טעון | `src/lib/track.ts` |
| קישורים חיצוניים | `rel="noopener"` בכל `target="_blank"` | |

## תלויות

`npm audit` (16.12.2026): **4 חולשות בדרגה בינונית**, כולן בשרשרת `astro → svgo → css-select → css-what`. זה כלי שרץ **בזמן הבנייה בלבד**, ובאתר סטטי הוא לא מגיע לדפדפן של המבקר. התיקון שמוצע (`npm audit fix --force`) מוריד את Astro לגרסה 5 עם שינויים שוברים, ולכן לא הוחל. לבדוק שוב כשתצא גרסת Astro עם svgo מעודכן.

תלויות ישירות: `astro@7.5.2`, `@fontsource/*@5.3.1` (רישיון OFL-1.1), ולפיתוח `@astrojs/check`, `typescript`.

## פתוח

1. **ספק הטפסים**: לבחור ספק עם HTTPS, אחסון באיחוד האירופי או DPA, rate limiting, סינון ספאם ומחיקה לפי מדיניות השמירה. אחר כך להכניס את הכתובת ל־`site.json` (ה־CSP יתעדכן לבד).
2. **CAPTCHA**: אם הספאם יעלה, Turnstile או hCaptcha. דורש עדכון של `frame-src` ו־`script-src`.
3. **כותרות HTTP** מוגדרות ל־Vercel. אם האתר יתארח במקום אחר (Netlify, Cloudflare Pages), צריך להעביר אותן לקובץ `_headers`.
4. **בדיקה אחרי פרסום**: securityheaders.com ו־Mozilla Observatory על הדומיין האמיתי.
5. **אבטחה אצל בעל העסק** (תקנות אבטחת מידע, מאגר בידי יחיד): אימות דו־שלבי בתיבת הדואר ואצל ספק הטפסים, ומסמך הגדרות מאגר קצר. ראו `docs/legal/compliance-matrix.md`.
