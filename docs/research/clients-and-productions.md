# Re-play Productions: public footprint research (clients and productions)

Date of research: 2026-12-16. Scope: professional activity only.
Bottom line: the public web gives almost no independent evidence of clients. Verified client relationships: 0.

## 1. Method, searches, failures

Tools: WebSearch (standard mode) and WebFetch only. Run in a single session, about 14 searches and fetches.

Searches run:
- "ריפליי הפקות צילום הרמון אזריפר"
- "Re-play Productions" Hermon Azriper video production Israel
- "Hermon Azripar" OR "Hermon Azriper" OR "הרמון אזריפר"
- MUNI-EXPO 2025 + ריפליי
- "Re-Play" Hermon azriper vimeo production manager
- ריפליי הפקות + כנס / אירוע (Hebrew directories: easy.co.il, d.co.il, b144)
- Re-play Productions + ZIM / BDO / Meir / Ashtrom
- Priority Summit 2026 / ועידת המפרץ / ועידת הצפון
- vimeo titles (Sight vs. Vision, Beyond the Binary, Skillz 2022, כנס ה-1000)
- BDO / תגלית / עדן גולן / עם ישראל חי
- Intuit WiDS Tel Aviv 2026 / Priority Summit

Fetched:
- https://vimeo.com/user7974986 : OK (minimal)
- https://vimeo.com/api/oembed.json?url=... for 2 videos: OK
- https://vimeo.com/1120548865 : bot-verification page only
- https://journalist.net/hermon.azripar and /journalist/hermon.azripar : HTTP 403 (content known only through search-result summaries)
- https://paydesk.co/journalist/hermon.azripar : 301 redirect to journalist.net (then 403)
- https://www.d.co.il/12456790 : a different business (not Re-play)

Not covered or failed (not attempted or no results): Facebook, Instagram, LinkedIn, YouTube (not found by search), Google Maps, b144, duns100, opencorporates and the Israeli companies registry (no results via search; these need manual lookup), news sites. Searches return US-oriented results and did not surface any Hebrew site mentioning "ריפליי הפקות". No official Re-play website was found.

Findings for spelling variants: only "Azripar" (journalist.net) and "azriper" (Vimeo) appear. Hebrew "הרמון אזריפר" returned nothing.

## 2. Business facts

| Fact | Source | Certainty |
|---|---|---|
| Name on directory: "Re-play Productions - Hermon Azripar", described as a photography business | https://journalist.net/hermon.azripar (via search summary; page itself returned 403) | medium |
| Location: Tel Aviv-Yafo, Israel | same, plus https://paydesk.co/journalist/hermon.azripar | medium |
| Services claimed: promotional films, marketing photography, news coverage, live broadcasts, conferences, exhibitions and performances, video editing | same | medium (self-reported) |
| Capability claim: mobile studio supporting up to 8 broadcast cameras | same | medium (self-reported, owner should confirm wording) |
| Profile joined Dec 2023; identity marked verified by the platform | paydesk.co summary | medium (do not publish the identity-verification claim) |
| Vimeo account "Hermon azriper - Re-Play", role shown "Production Manager", account id user7974986 | https://vimeo.com/user7974986 | high |
| Vimeo upload dates seen: BDO video 2025-11-06 (id 1134224240); ZIM interviews 2026-09-08 (id 1224947367) | Vimeo oEmbed | high (upload date, not necessarily event date) |

Note: the 2026-09-08 upload date shows the project JSON "year" values reflect upload or event year, so confirm each with the owner.

## 3. Relationship table

Every entry below comes only from the Vimeo titles in src/data/work.json. A Vimeo title proves Re-play filmed or edited it (and only because the account is Re-play's), not who paid. External searches did not find any of these videos or any client confirmation. Oembed descriptions for the two checked videos were empty.

| Name | Relationship type | Work description | Year | Source | Link | Certainty | Usable on site? | Owner approval needed? |
|---|---|---|---|---|---|---|---|---|
| MUNI-EXPO 2025 (מרכז השלטון המקומי event) | unknown (filmed event; client unknown) | Video titled "MuniExpo_2025" | 2025 | Vimeo | https://vimeo.com/1120548865 | high that Re-play published the video; low on client | names-only (as event filmed) | yes |
| Priority Summit 2026 | unknown | Conference video | 2026 | work.json | https://vimeo.com/1242736736 | low | names-only | yes |
| תגלית (Taglit) , עדן גולן, מי משוגע, עם ישראל חי 2024 | unknown (stage event filmed) | 3 stage videos | 2024 | work.json | vimeo 967945226, 967945664, 1024760164 | low | names-only | yes |
| BDO , רוקדים עם כוכבים | unknown (filmed event; likely BDO client but unproven) | 3:39 video, title "רוקדים עם כוכבים BDO" | 2025 | Vimeo oEmbed | https://vimeo.com/1134224240 | high on production, low on payer | names-only | yes |
| BDO , אירוע הגושרים | unknown | Corporate event video | 2026 | work.json | https://vimeo.com/1162990177 | low | names-only | yes |
| Intuit WiDS Tel Aviv 2026 | event filmed; organizer is Intuit Israel (widstlv.com), payer unknown. Not proven client | Conference video | 2026 | work.json; event verified at https://widstlv.com/ (3 May 2026, Sheva Tel Aviv per search summary) | https://vimeo.com/1191876490 | event exists high; relationship low | names-only | yes |
| ZIM (interviews; New Year greeting; Sderot ZIM shipping center) | unknown (corporate videos; ZIM likely client but unproven) | "Zim - Interviews" 3:34 | 2026, 2025 | Vimeo oEmbed | https://vimeo.com/1224947367 , 1225534961 , 1060831841 | high on production, low on payer | names-only | yes |
| בית החולים מאיר, 70 שנה | unknown | Brand film | 2026 | work.json | https://vimeo.com/1221150721 | low | names-only | yes |
| אשטרום, 60 שנה | unknown | Stage event video | 2023 | work.json | https://vimeo.com/863281956 | low | names-only | yes |
| ועידת הצפון 2025; ועידת המפרץ 2026; כנס ה-1000; Skillz 2022 cyber; Society for Advancement of Education; Code Tech summary; אשמורת panel | unknown (conference/event filming) | Event videos | 2022-2026 | work.json | see work.json IDs | low | names-only | yes |
| התעשייה האווירית , tender video | unknown; possibly personal or subcontract | Brand video | 2026 | work.json | https://vimeo.com/1227254366 | low | no until confirmed | yes (sensitive, defense/tender) |
| רפאל , 2023 summary | unknown | Corporate video | 2024 | work.json | https://vimeo.com/1011265969 | low | no until confirmed | yes (defense sector) |
| בית החולים העמק, עפולה (+ 60 seconds cut) | unknown | Brand and social cut | 2025 | work.json | vimeo 1125490643, 1125491616 | low | names-only | yes |
| אח גדול לחיילים בודדים; ארגון נכי צה״ל | unknown (NGO content) | Brand and social | 2025-2026 | work.json | vimeo 1137358608, 1168039501 | low | names-only | yes |
| PEUGEOT 408; SodaStream; Sight vs. Vision; Beyond the Binary | unknown (could be ad agency subcontract) | Corporate and brand | 2021-2026 | work.json | vimeo 1026849523, 630862737, 1233974931, 1233975187 | low | no until confirmed | yes |
| journalist.net / Paydesk | listing platform (marketing channel, not client) | Freelance profile | 2023+ | search summaries | https://journalist.net/hermon.azripar | medium | no | yes |

Count of verified client or collaboration relationships (independent confirmation of who commissioned): 0.

## 4. Logo candidates

No organization has a high-certainty relationship, so no logos qualify. Orgs with possible official brand pages for later, all pending owner approval: BDO, ZIM, Intuit, Priority, Ashtrom, Rafael, Israel Aerospace Industries, Peugeot, SodaStream. Brand pages and usage restrictions were not checked. Logos are not downloaded and all are "pending owner approval". Corporate logos generally restrict use as endorsement, so a "clients" strip needs written client consent.

## 5. Gaps and questions for the owner

1. For each video: who ordered and paid (direct client, production company, agency, or event organizer)? Which may be shown by name, and which are under NDA (Rafael, Aerospace Industries, Peugeot)?
2. Which videos are personal work of Hermon versus work via Re-play?
3. Event vs upload years: confirm the year of each project.
4. Real business details: official business name, registration number (entered in public registry), business phone and email, service area, years active, and the real camera and equipment list. The "mobile studio up to 8 cameras" claim comes from a directory profile; confirm.
5. Testimonials or written client approval to name logos; any awards (none found).
6. Public social pages (Facebook, Instagram, LinkedIn, YouTube) were not reachable; please provide links.
7. Whether to keep the journalist.net profile linked at all.

---

## סבב 2 (2026-12-16)

תוצאת הסבב: עדיין 0 קשרי לקוח מאומתים. נמצאו רק אישורים נוספים שהסרטונים הם בערוץ ה-Vimeo של ריפליי, ושמארגן האירוע של Priority Summit הוא Priority עצמה.

### שיטה

כלים: WebSearch ו-WebFetch בלבד (ללא דפדפן). כ-12 חיפושים ו-6 בקשות fetch. כל ממצא מבוסס על כתובת שנפתחה או על תוצאת חיפוש שנראתה בפועל.

שאילתות (עברית ואנגלית):
- "Re-play Productions" Hermon Azripar
- "ריפליי הפקות" צילום כנס
- "Replay Productions" Israel conference filming multi-camera live broadcast Tel Aviv
- הרמון אזריפר צלם הפקות
- "רי-פליי" הפקות צילום שידור חי כנס
- "Re-play" productions youtube "filmed by" MUNI-EXPO
- ועידת המפרץ 2026 הפקה צילום שידור חי מארגן
- ועידת הצפון 2025 הפקה חברת הפקות כנס
- MUNI-EXPO 2025 מרכז השלטון המקומי כנס הפקה
- "Hermon Azripar" OR "Hermon Azriper" OR "Hermon Azaripar" linkedin OR facebook OR youtube
- כנס ה-1000 מיזם הפקה 2025 אירוע
- "Re-Play" vimeo "Hermon" Production Manager
- Priority Summit 2026 Israel conference organizer
- בית החולים מאיר 70 שנה סרט מותג אירוע חגיגי

Fetch: Vimeo oEmbed ל-1242736736, 1191876490, 1221150721, 1253259408; en.masham.org.il/news/17/.

### ממצאים

| שם | סוג קשר | מקור/קישור | מה בדיוק נמצא | רמת ודאות |
|---|---|---|---|---|
| Priority Summit | הפקה שצולמה (המארגן הוא Priority; המזמין של הסרטון לא ידוע) | https://vimeo.com/api/oembed.json?url=https://vimeo.com/1242736736 ; https://www.ynetnews.com/business/article/r1rwb4inml (תוצאת חיפוש) | הסרטון "Priority Summit", 1:49, הועלה 2026-11-03 בערוץ "Hermon azriper - Re-Play". העיתונות מציגה את Priority כמארגנת הכנס ב-Expo Tel Aviv. לא נמצא קרדיט לחברת הפקה חיצונית. התיאור בסרטון ריק | סביר (הסרטון בערוץ ריפליי); לקוח: לא מאומת |
| Intuit WiDS Tel Aviv 2026 | הפקה שצולמה | https://vimeo.com/api/oembed.json?url=https://vimeo.com/1191876490 | "Intuit - Wids-TLV _ 2026", 2:02, הועלה 2026-05-13. תיאור ריק | סביר; לקוח: לא מאומת |
| בית החולים מאיר | הפקה שצולמה | https://vimeo.com/api/oembed.json?url=https://vimeo.com/1221150721 | "ביח מאיר 70", 1:25, הועלה 2026-08-25. החיפוש לא מצא כל אזכור חיצוני לחגיגת 70 של בית החולים | סביר; לקוח: לא מאומת |
| ועידת המפרץ 2026 | הפקה שצולמה | https://vimeo.com/api/oembed.json?url=https://vimeo.com/1253259408 | "ועידת המפרץ 2026", 2:12, הועלה 2026-12-07. החיפוש החזיר רק אירועים בעולם הערבי (מפרץ פרסי), לא את הכנס הישראלי | סביר; לקוח: לא מאומת |
| MUNI-EXPO 2025 | הפקה שצולמה | https://www.namrb.org/en/topical-information/exhibition-municipal-expo-2025-a-meeting-between-municipalities-and-businesses-18255 (תוצאת חיפוש); https://en.masham.org.il/news/17/ (נפתח, דף שגיאה) | האירוע קיים, המארגן הוא מרכז השלטון המקומי (לפי תקציר חיפוש). אין קרדיט ליוצר סרטון | האירוע: סביר; קשר לריפליי: לא מאומת |
| journalist.net / paydesk.co | פלטפורמת רישום (לא לקוח) | https://journalist.net/hermon.azripar ; https://paydesk.co/journalist/hermon.azripar | אותם נתונים כמו בסבב 1: תל אביב-יפו, אולפן נייד עד 8 מצלמות שידור ומצלמות רובוטיות, צוות תאורה/סאונד/במאי/עורכים/מפיקים. תיאור עצמי | סביר (תיאור עצמי) |

### תוצאות שליליות (חיפשנו ולא מצאנו)

- אתר רשמי, דף פייסבוק, אינסטגרם, לינקדאין או ערוץ יוטיוב של ריפליי: לא נמצאו. חיפוש בכל איותי שם הבעלים (Azripar, Azriper, Azaripar, הרמון אזריפר) החזיר רק journalist.net ו-paydesk.co ואנשים לא קשורים.
- קרדיטים "צילום: ריפליי" או "Video by Replay" בכל אחת מהאירועים: לא נמצאו.
- ועידת הצפון 2025: נמצאו כנסים בשמות דומים (גלובס "חוזרים לצפון", ישראל היום "מחזקים את הצפון") אך אין ראיה שזה האירוע שבסרטון. לא ידוע מי הפיק.
- כנס ה-1000, Skillz 2022, תגלית, עדן גולן, אשטרום 60, רפאל, התעשייה האווירית, ZIM, BDO, Peugeot, SodaStream: לא נבדקו מחדש ברשת בסבב זה מעבר לסבב 1; לא נמצא קרדיט.
- מכרזים, פרוטוקולים עירוניים, "מרכבה", רשם החברות, b144, duns100: לא נמצאו דרך מנוע החיפוש; נדרש חיפוש ידני באתרים עצמם. לא ניחשנו מספרי עוסק.
- חברות הפקה ששכרו את ריפליי כקבלן משנה: לא נמצאה אף אחת.
- כל תיאורי הסרטונים ב-Vimeo שנבדקו ריקים, כך שאין בהם קרדיט.

### מסקנה לאתר

אין עדיין שם שמותר להציג כלקוח. אפשר להמשיך להציג "הפקות שצילמנו לאחרונה" כשמות אירועים בלבד. טבלת אישורים לבעל העסק: docs/owner-approvals-clients.md.
