# HinduGhar | Apne mandir ki khabar, ghar se kitni bhi door

**Phase 3 · PostgreSQL** · [Schema and ER diagrams](hindughar/phase-3/README.md) · [Column dictionary](hindughar/phase-3/columns.csv) · [Transactions](hindughar/phase-3/transactions.md)

**Phase 2 · Architecture proposal** · [System design](hindughar/phase-2/README.md) · [Data and delivery](hindughar/phase-2/data.md) · [Oracle and scale](hindughar/phase-2/operations.md)

India product research and pilot plan · 14 December 2026 · Founder edition 1.9

**Phase 1 · Ayodhya, Uttar Pradesh** · [Product finalization](hindughar/phase-1/README.md) · [Launch rules](hindughar/phase-1/rules.md) · [59-screen scope](hindughar/phase-1/screens.csv) · [Pilot plan](hindughar/phase-1/ayodhya.md) · [Site shortlist](hindughar/phase-1/sites.csv) · [Release checks](hindughar/phase-1/acceptance.md)

Founder approved the full visual design and selected Ayodhya as the first district. The Phase 1 PRD supersedes earlier district examples, navigation alternatives and proposed rollout order below. Site approvals and implementation remain pending.

**Design review approved · 50 mobile + 9 staff screens · Original H01** · [View approved screen](hindughar/home-review/stitch-a.png) · [Open H01 prototype](hindughar/stitch-design/HinduGhar-UX.html#H01) · [Compare with H01B](hindughar/home-review/index.html) · [Findings](hindughar/home-review/review.md) · [Review ZIP](hindughar/HinduGhar-Home-Review.zip)

[59-screen clickable prototype](hindughar/stitch-design/HinduGhar-UX.html) · [Stitch design project](https://stitch.google.com/projects/479958506897357498) · [Screen index](hindughar/stitch-design/index.html) · [Review status](hindughar/stitch-design/review.md) · [Navigation](hindughar/stitch-design/navigation.md)

[Interactive prototype](hindughar/product-design/HinduGhar.html) · [Phone preview](hindughar/product-design/Mobile.png) · [Domain plan and review guide](hindughar/product-design/README.md) · [Design ZIP](hindughar/HinduGhar-design.zip)

[Store growth study](hindughar/store-study/report.md) · [Colour audit](hindughar/store-study/colour.svg) · [Creative concepts](hindughar/store-study/creative.svg)

**Recommendation — ek district mein teen mandiron ke saath pehle 90 din ki service test karo.** Log bina app install kiye ek link kholkar dekh sakein ki unke mandir mein kya ho raha hai, kisne confirm kiya aur aakhri baar kya badla. Parivaar apna karyakram bhi jod sake aur khud chune ki khabar sabko jaaye ya sirf bulaye hue logon ko.

**Free launch** Har devotee, host aur samiti ke liye saare launch features free rahenge. [Naam, domain aur launch research](hindughar/brand.md) mein purane naming options hain. Founder ne HinduGhar.com aur AyodhyaWale.com purchase kiye hain. [Teen visual concepts dekhein](hindughar/brand-board.svg). Prototype mein HinduGhar main brand aur AyodhyaWale local edition hai.

[Field interviews aur pilot kit](hindughar/field-kit.md) · [Research register](hindughar/sources.md) · [Weekly scorecard](hindughar/pilot.csv)

## 1. Kis pal ke liye product banana hai

Sochiye, Pune mein kaam kar rahi Nisha ka ghar Bihar mein hai. Gaon ke mandir mein parivaar ne shanivaar ko bhajan rakha. Uske papa ne poster forward kiya lekin samay shaam 6 se 5 ho gaya. Nisha ke paas purani photo hai. Use ghar par phone karke pata karna padta hai. Agar use pehle maloom hota, toh woh shift badal leti ya video call ka samay tay kar leti.

Yeh illustrative kahani hai. Research mein pata karna hai ki aise kitne mauke sach mein miss hote hain, kab pata chalna useful hota aur khabar ke baad insaan kya karta.

| Kisko | Kaunsa kaam karna hai | HinduGhar mein success |
| --- | --- | --- |
| Ghar se door rehne wale | Chhutti, safar, phone ya online participation plan karna | Apne chune mandir ka sahi samay waqt par mil gaya |
| Ghar par mata-pita | Baar-baar wahi baat samjhaye bina rishtedaron ko batana | Ek link bheja, badlav ke baad bhi wahi link sahi raha |
| Vyaktigat aayojak | Bhandara, paath, kirtan ya barsi ki suchna dena | Sahi logon ko khabar, guest list aur phone private |
| Pujari, sevadar aur samiti | Galat posters, alag timings aur baar-baar calls sambhalna | Ek vyakti update kare, doosra zarurat par zimmedari le |
| Local volunteer | Gaon ki khabar sahi jagah tak pahunchana | Suggest kar sake, official hone ka galat daava na kare |

**Sabse bada business risk** regular khabar ki supply hai. Famous mandir se pehchaan mil sakti hai. Chhote mandir ke local function ki jaankari shayad aur zyada valuable ho. Dono ko alag measure karna hai.

## 2. Evidence kya kehta hai

- [MoSPI ke PLFS 2020–21 results](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1833854&lang=2&reg=48) mein all-India migration rate 28.9% tha. Purush migrants mein 22.8% ne rozgaar ki talaash ya behtar rozgaar ki talaash ko reason bataya. Pehla number sabhi reasons aur purani residence changes ko cover karta hai. Doosre ka denominator sirf male migrants hai. Dono se aaj ke paying devotees ka count nahi nikalta.
- [Ministry of Tourism](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2205885&lang=2&reg=48) ke domestic visit figures mein pilgrimage visits bhi aati hain. Ek insaan kai visits kar sakta hai. Ghar se door baithe follower ki value footfall se estimate karna galat hoga.
- [Local Government Directory](https://panchayat.gov.in/lgd/) se district aur village ke codes milte hain. Ye spelling aur administrative area matching mein kaam aa sakte hain. Mandir ka naam, committee authority aur event calendar alag se verify karna hoga.
- “Har zila mein 1–3 famous temples” founder ki shuruaati hypothesis hai. Isse India-wide supply count, revenue forecast ya market share assume nahi kiya gaya hai.

**Research ki seema** Public government sources, store listings aur product pages padhe gaye. Koi temple agreement, app installation comparison, user interviews, payment trial ya local calendar audit abhi nahi hua. Neeche ke targets aur prices planning decisions hain.

## 3. Competition aur asli alternatives

| Product / channel | Public evidence | HinduGhar ke liye implication |
| --- | --- | --- |
| [KShetra Darshan · Android](https://play.google.com/store/apps/details?id=com.kstechx.kshetra) | Temple follow, festival reminders aur pujari se timing updates advertise karta hai | Follow aur notification se akela differentiation kam hai. Hindi aur local naam se actual coverage check karo |
| [YourTemple · India App Store](https://apps.apple.com/in/app/yourtemple/id6818948462) | Temple-maintained calendar, announcements, seva shifts, calendar save | Bahut nazdeeki feature overlap. Alag mandiron ka ek household calendar aur personal functions test karo |
| [Mandir One](https://play.google.com/store/apps/details?hl=en_IN&id=com.revansiddappa.aniveer) | Mandir, pooja events aur devotional content | Local recurring event ki completeness aur update speed compare karo |
| [MyTemple](https://mytemple.in/) | Native village aur door rehne walon ke beech support par focus. Website rebuild ka notice deti hai | Emotional positioning bhi pehle se maujood hai. Site ke mission se active usage infer nahi hota |
| [Sri Mandir](https://www.srimandir.com/chadhava/0ba0b92d-60e8-49fc-b9bf-a1cf55cd2865) aur [VAMA](https://vama.app/j.php) | Remote rituals, offerings aur video/photo delivery | Remote participation ka alternative. Shuru mein paid ritual fulfilment se bacho, permission ho toh temple ka existing stream link kaafi hai |
| [WhatsApp Channels](https://about.fb.com/news/2023/09/whatsapp-channels-heres-everything-you-need-to-know/amp/) aur [WhatsApp Events](https://about.fb.com/news/2026/11/whatsapp-events-brings-people-together-beyond-the-group-chat/) | Broadcast, invites, reminders aur wider event coordination. Naye features ka rollout announced hai | Sabse strong alternative. Uske saath share karo. Uske against timely awareness aur committee effort compare karo |
| [Bihar tourism events](https://bstdc.bihar.gov.in/events.htm), posters, YouTube, ghar ka phone | Public festival directory aur local distribution ke existing routes | Directory ko lead maano. Purani listing se agle saal ka date publish mat karo |

App listing developer ka description hai. Kisi competitor ke paas koi feature nahi hai, aisa conclusion is scan se nahi nikala gaya. In-market test mein har shortlisted mandir ko teen spellings se search karo. Aakhri 10 actual events mein kaun se mile, kab mile aur kitne corrections sahi aaye, uska screenshot aur timestamp permission ke saath record karo.

**Test karne layak farq** Ek hi ghar ke log apna gaon, nanihaal aur kuldevta ka mandir saath follow kar sakein. Har notice par source, updated time aur visibility dikhe. Family event ko samiti se venue confirmation mile, par family ki permission ke bina public announcement na bane.

## 4. District selection research · earlier worked example

Recommendation apne existing contacts wale zila se start karne ki hai. **Gopalganj, Bihar** yahan worked example hai. [Bihar Tourism ki Thawe listing](https://tourism.bihar.gov.in/en/destinations/gopalganj/thawe-mandir) ek pehchana hua mandir dikhati hai aur [BSTDC](https://bstdc.bihar.gov.in/events.htm) Thawe Mahotsav list karta hai. [District overview](https://tourism.bihar.gov.in/en/destinations/gopalganj) Hindi aur Bhojpuri jaise local language cues deta hai. Ye partnership ya upcoming festival date ka proof nahi hai.

| Site | Selection | Kya seekhenge |
| --- | --- | --- |
| A — district landmark | Thawe ya local equivalent, sirf approval ke baad | Kya purane visitors QR aur parivaar link se follow karte hain |
| B — kasba mandir | Pichhle 8 hafton mein regular events, active committee | Kya non-festival weeks mein repeat value banti hai |
| C — gaon ka mandir | Family-led functions, ek primary aur ek backup sevadar | Private invite aur venue approval ka actual workload |

Har district ko 0–5 rate karo. Weighted score = sum of rating × weight / 5. Local access 30, actual programme frequency 25, door rehne wale households tak pahunch 20, committee aur backup ki readiness 15, local language support 10. ≥70/100 shortlist. Kisi site ka named approver ya correction contact nahi toh uska official launch hold. Famous mandir mana kare toh pehle do active local sites se seekho.

**Pehle 7 din mein** 10 possible sites shortlist karo. Pichhle 8 weeks ka register, posters, WhatsApp notices aur cancellations samiti se milkar compare karo. Har site se do actual updates test karvao. Sirf ek annual mela milta hai toh use seasonal listing ki tarah rakho, daily engagement target nahi.

## 5. Product ka poora flow

### Devotee

1. Hindi ya English chune. District, village, alternate naam ya family link se mandir khole. GPS aur contacts ki permission ki zarurat nahi.
2. Ek hi naam ke mandir alag karne ke liye gaon, landmark, photo aur source dekhe. Mandir nahi mile toh request bheje. Request se public listing apne aap nahi banti.
3. Mandir page par pehle “Agla karyakram”, uske baad “Samay badla”, phir aarti timings aur pichhli updates. Data na ho toh “Abhi samiti ne koi naya karyakram confirm nahi kiya.”
4. Public page bina account padhe. Follow ke waqt favourite categories, early travel alert, weekly digest ya mute chune. Device par reminder aur calendar save ka option mile.
5. Door se judne ke liye gharwalon ko share kare, verified live link khole ya seva slot mein interest bheje. “Interested” se attendance, darshan pass ya reserved entry imply na ho.
6. Event ke baad permission wala short recap ya samiti ka sandesh mile. Koi galti ho toh report kare aur apni subscriptions hata sake.

### Family organizer

Host ek draft banaye, mandir aur date chune, audience set kare aur booking reference ya samiti contact privately de. Committee ka confirmation sirf venue aur time ke liye hai. Mandir ki booking uske apne process se hoti hai. Host decide kare ki uska naam, occasion aur invite message kis audience ko dikhe.

| Mode | Kaun dekh sakta hai | Forward hone par |
| --- | --- | --- |
| Public bhandara ya samuhik kirtan | Host ki explicit public permission aur committee approval ke baad sab | Public card khulta hai. Personal phone aur guest list hidden |
| Link-only | Jiske paas link hai. Low-sensitivity events ke liye | Forward se doosra vyakti bhi dekh sakta hai. Host revoke ya rotate kare |
| Private family event, default | Host-approved recipients. Access prove karna hoga | Generic preview dikhe, naam/time/address nahi. Naya reader host approval maange |
| Sirf venue block | Authorized committee calendar | Devotee side par koi family detail ya notification nahi |

**Example** Parivaar barsi ka paath private rakhta hai lekin baad ka bhandara sabke liye hai. Do linked notices banao. Public notice par sirf bhandara, jagah aur samay. Private paath ka naam, family photo aur guest list search, push preview aur public recap mein nahi jaayenge.

### Mandir aur platform team

- Samiti ki written authorization, independent callback aur local visit ya trusted reference se official account approve karo. Reviewer, scope, proof reference aur recheck date record karo. Pujari, trust aur mela committee ki authority alag ho sakti hai. Dispute mein official publishing freeze karo.
- Sevadar poster ya voice note se draft banaye. Hindi preview ko authorized editor approve kare. Recurring event ke ek occurrence ko badalna ho toh poori series na badle. Local tithi aur English calendar date dono dikhayein, final occurrence samiti se confirm ho.
- Har event mein unique ID, temple ID, host type, local title, category, date, start/end or open end, IST, venue, visibility, source, last checked time, approver, status, revision aur optional permissioned live/recap link rakho. Exact time unknown ho toh “Samay ki pushti baaki hai” aur travel reminder hold karo.
- Draft → review → confirmed → changed / cancelled / completed. Naya time publish karte hi purane reminders band karo. Usi URL par previous aur new time dikhao. Saved users ko opted-in channel par ek correction bhejo. Attendance list private rahe. Cancelled event delete karne se purana poster circulate hota rahega, isliye cancellation visible rakho.
- Forwarded image update nahi hoti. Poster par “Latest samay ke liye link dekhein”, QR, generation time aur short ID rakho. External calendar sync ka promise tabhi karo jab update mechanism test hua ho.
- Last-minute change ke liye primary contact aur backup callback. Peak event ke dauraan staffed desk ka target 15 minute mein correction publish karna hai. Network outage mein local mic, noticeboard aur committee phone parallel use hon. Push sent ko user ne padha, aisa count na karo.
- Platform reviewer duplicate listings, fake payment links, unauthorized images, disputed authority aur abuse reports dekhe. Public comments, open DMs, political promotion aur third-party donation QR pilot se bahar. Data access aur admin removal ka log rakho.

### Example public card · fictional

> **शनिवार का भजन संध्या कार्यक्रम**  
> ग्राम शिव मंदिर · मुख्य प्रांगण · शनिवार, 16 जनवरी 2027  
> **समय बदला है। अब शाम 5 बजे, पहले 6 बजे था।**  
> मंदिर समिति ने 15 जनवरी को दोपहर 2 बजे पुष्टि की।  
> सभी आमंत्रित हैं। प्रवेश निःशुल्क है।  
> [याद दिलाएँ]   [परिवार को भेजें]   [गलती बताएँ]

## 6. Pehli release mein kya banana hai

| Priority | Features | Release condition |
| --- | --- | --- |
| P0 · field pilot | Public mobile page, local search, follow, share link/QR, weekly digest, reminders, source/time, change/cancel, admin log, opt-out, report | 3 real event cycles, correction drill aur private access test |
| P0 · host aur committee | Private default draft, venue review, audience approval, revoke, basic digital card, independent backup editor | Forwarded private link aur notification preview se koi detail leak na ho |
| P1 · repeat use ke baad | Family calendar, separate early travel reminders, RSVP, capped seva slots, approved recap, local audio, host design service | Repeat action aur named local owner mile |
| P2 · partner demand par | Existing livestream integration, multi-branch admin, regional language packs, permissioned archives | Stream rights, recurring operator aur delivery budget clear |
| Later | Native app, live production studio, prasad delivery, domestic donations | Har feature ke liye alag demand, cost aur permissions validate karo |

**AI ka role** Poster se schedule draft, Bhojpuri voice note ko Hindi text mein badalna, same event ke duplicate suggestions aur approved notice ka translation. Date, time, amount, personal names aur address ko source ke saath highlight karo. Human approval se pehle kuch publish na ho. Private content third-party AI ko bhejna default off. 50 permissioned samples mein date/time exact match, correction minutes aur cost measure karo. Manual form tez ho toh AI postpone karo.

## 7. Free growth experiment

- Mandir ke QR se agle programme ki verified khabar kholo. Padhne ke liye login ya install ki shart nahi. Share button par “घर से दूर किसी अपने को भेजें” test karo.
- Ek consented family member se ek link share karne ko kaho. Har public event link par site aur channel ka code rakho. Private invites mein recipient ka naam URL mein mat rakho.
- Har week QR aur family-share ke unique visits, follows, repeat action aur corrections report karo. 100 visitors mein 30 follows aur 12 repeat users ka example 30% follow conversion aur 40% follower repeat hai. Actual results blank se start karo.
- Sabhi available tools free hain, including personal invitation, event publish, design assistance, reminders aur committee dashboard. Koi donation collection, paid promotion, premium tier ya checkout launch scope mein nahi hai.

### Privacy aur permissions

- [MeitY commencement notification](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf) aur [DPDP Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) mein phased timelines hain. Launch date par applicable provisions verify karo. Practical default mein follower list private, minimum phone collection, clear opt-out, invite expiry, deletion request aur misuse contact rakho. Caste, gotra, religion proof, contact book, precise GPS aur family relationships core use ke liye collect mat karo.
- Private invite access event ke 24 ghante baad expire karna aur guest contact data 30 din mein remove karna proposed product defaults hain. Bachchon ki photo ya family recording publish karne se pehle appropriate permission lo.

## 8. 90 din ka execution roadmap

| Din | Kaam aur owner | Kya dekhkar aage badhenge |
| --- | --- | --- |
| 1–14 | Founder + local coordinator, 10 sites audit, 30 interviews, permission aur past calendar | 3 willing sites, har jagah editor/backup, missed-update examples |
| 15–30 | Sevadars aur operator, existing WhatsApp channel ke saath shared page aur manual digest | 100 opted-in households ka target, baseline capture, ek change drill |
| 31–60 | Product lead, follow, family approval, revoke, calendar aur correction tracking | Kam se kam 12 actual public events across sites. Private leak ho toh feature pause |
| 61–75 | Founder aur committee, family sharing aur free invite creation test | 20 hosts ko invite banane ka mauka do, completion aur help minutes record karo |
| 76–90 | Team, ordinary weeks vs festival comparison aur cost review | Continue, simplify ya stop ka written decision. Low sample ho toh pilot extend |

**Acquisition** Samiti ki permission se noticeboard par “बाहर रहते हैं? अपने मंदिर की अगली तारीख यहाँ देखें” QR lagao. Attendance ke baad local member se ek willing relative ko link bhejne ko kaho. City-based associations ke admins ko public link share karne ka option do. Phone lists import na karo. Har source ka separate campaign code ho, public URL mein personal ID na daalo.

**Primary metric** Door rehne wale opted-in households mein se kitne ko unke chune karyakram ki sahi timing unki planning deadline se pehle mili. Household apni deadline pehle chune, jaise travel ke liye 7 din aur remote joining ke liye 1 din. Survey mein “kab pata chala aur kya kiya” pucho. Delivery receipt ya app open ko awareness evidence mat gino.

**Day 90 decision rules** Ye proposed thresholds hain. Opinion ya festive spike par expansion decide na karo.

- At least 2/3 sites 4 consecutive weeks khud calendar maintain karein. Independent event register ke ≥80% eligible public programmes listed hon. Zero-event weeks ko coverage success mat gino.
- 4-week follow-up mein eligible households ka ≥30% do alag event dates par meaningful action kare. Meaningful action reminder save, plan confirm, invite response ya actual remote join ho. Family duplicate actions ek baar count hon.
- Matched households mein timely awareness baseline se ≥15 percentage points improve ho. ≥30 comparable responses aur response rate report karo. Isse causal proof claim na karo. Existing notices sabko milte rahen.
- 20 host trials mein kam se kam 12 users independently invite bana aur share kar paayein. Kam volume ho toh observation extend karo.
- Wrong public/private disclosure, unauthorized fund collection ya unresolved false notice aaye toh affected flow pause karo. Agar WhatsApp alone same result kam effort se deta hai, pehle committee tools aur sharable links par focus karo.

## 9. Mandir samiti ko pitch

“Namaste. Aapke yahan se bahar kaam karne gaye parivaaron ko bhi mandir ke karyakram ki khabar waqt par mile, isliye hum HinduGhar ka chhota pilot kar rahe hain. Aap jis vyakti ko zimmedari denge, wahi date aur samay confirm karega. Hum ek link aur QR denge jo aap apne WhatsApp group mein bhej sakte hain. Kisi parivaar ka private function unki marzi ke bina public nahi hoga. Pehle mahine ke baad saath baithkar dekhenge ki kitne logon ko waqt par khabar mili aur aapka kitna samay laga. Pilot ke saare features free hain. Hum mandir ka daan collect nahi karenge.”

**Brand test** [Shortlist aur spelling test](hindughar/brand.md) use karo. Final name user recall aur handle checks ke baad chuno.

**Pehla investment** Ek local coordinator, teen reliable publishers aur calendar audit. Native app par bada kharcha tab karein jab ordinary weeks mein bhi families baar-baar sahi khabar lene aayein.


## 10. Oracle par pehle 90 din ka pilot

Founder ke paas 2 OCPU, 12 GB RAM aur ek developer account hai. Pehle teen mandiron ke liye existing server par public programme page, committee editing aur reminders test karo. Pilot ki pehli technical priority hai ki purana poster forward hone par bhi link se latest confirmed time mile.

### Free allowance ka hisaab

Agar instance home region mein VM.Standard.A1.Flex hai aur tenancy ka A1 quota doosri machine use nahi kar rahi, toh 31 din continuously chalne par 744 hours × 2 = 1,488 OCPU-hours aur 744 × 12 = 8,928 GB-hours lagenge. [Oracle Always Free limits](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) 1,500 OCPU-hours aur 9,000 GB-hours per month hain. Sirf 12 OCPU-hours aur 72 GB-hours spare hain. Alag always-on staging VM ka budget assume mat karo. Local development aur isolated test data use karo. Console mein shape, region, free eligibility aur existing usage verify karna baaki hai.

- Boot aur block volumes ka combined allowance 200 GB hai. Agar quota available ho toh example split 50 GB boot aur 60 GB data hai. Bachi capacity alag migration ya restore drill ke liye chhodo. Maximum 5 volume backups combined hain. Object storage ka free allowance 20 GB hai.
- Existing developer account jis store ka active publishing access deta hai, wahi pehla app test channel ho sakta hai. Store ka naam, renewals aur eligibility confirm nahi hain. Public invite browser mein bhi khulega.
- ₹0 incremental compute ek conditional budget assumption hai. Domain, optional messaging, external backup, store renewal, payment fees aur field work alag track karo. 

### Ek server ka proposed setup

| Hissa | Starting budget | Kaam |
| --- | ---: | --- |
| OS, HTTPS proxy aur monitoring | 2 GB | Public pages serve kare, logs rotate kare |
| PostgreSQL | 4 GB | Events, approvals, private invites aur reminder queue |
| Go API | 1.5 GB | Public event reads aur authenticated edits |
| Background worker | 0.5 GB | Due reminders, limited retries aur image resize |
| Available headroom | 4 GB | Filesystem cache, bursts aur backup ke waqt margin |

Yeh memory planning hai. Peak traffic ki measurement baaki hai. Go aur PostgreSQL proposed choices hain. A1 ke liye ARM64-compatible builds use karo. Database ko public internet par expose mat karo. Published event pages cache karo aur time change ya cancellation par turant cache invalidate karo. Private invite response par no-store aur har request mein recipient check rakho. Worker send karne se pehle current event version, cancellation aur opt-out dobara check kare. Duplicate send rokne ke liye recipient, event revision aur reminder type ka unique record rakho.

Live video ke liye mandir ka authorized stream link share karo. Server par video transcode ya AI inference pehle pilot mein avoid karo. Peak cost aur CPU dono measure karne ke baad media hosting decide karo.

### Cash budget aur proof

Teen sites par poora launch free rahega. Team ke hosting, design aur field expenses ko repeat household count se divide karke cost per returning household track karo. Zero repeats par NA likho.

1. Synthetic rehearsal mein 1,000 log 5 minute mein link kholen toh average 3.33 page opens/sec hai. Har open par 3 API calls maano toh 10 requests/sec. 10× burst ko 100 requests/sec par 60 seconds test karo. Ye demand scenario hai. Live capacity claim ke liye actual response times, errors aur CPU record karo.
2. Isi load ke beech 6 se 5 baje ka change aur cancellation simulate karo. Sabhi fresh reads par 30 seconds mein latest notice aur zero obsolete reminder sends ka target rakho. Agar public cache stale hai ya worker queue badh rahi hai toh pehle wahi fix karo.
3. Oracle idle instances reclaim kar sakta hai. Single VM band hua toh website aur reminders dono rukenge. Roz encrypted database backup aur private media ki copy machine se alag rakho. Har hafte test restore karo. Daily backup ke saath lagbhag ek din ke updates kho sakte hain. Committee ke paas latest offline schedule aur fallback WhatsApp contact rahe.
4. Agar festival day par continuous availability ki commitment chahiye, toh pehle recovery time prove karo aur second host ya managed database ka actual quote lo. Outage rehearsal fail ho toh public launch ko manual backup ke saath limited rakho.
