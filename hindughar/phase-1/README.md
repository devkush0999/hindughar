# HinduGhar · Phase 1 · Product finalization

**Phase 2 · Architecture proposal** · [System design](../phase-2/README.md) · [Data and delivery](../phase-2/data.md) · [Oracle and scale](../phase-2/operations.md)

[Feature business logic · 12 modules](business-logic.md) · [59-screen implementation index](feature-map.csv) · [Decision tests](decision-tests.csv)

**Ayodhya, Uttar Pradesh · 14 December 2026 · Working PRD v1.1**  
Product owner ne pilot district aur existing UI approve ki hai. Neeche rollout order, business rules aur measurement targets team ke proposed defaults hain. Field results, site approvals aur production tests abhi pending hain.

[Approved prototype](../stitch-design/HinduGhar-UX.html#H01) · [59-screen scope and acceptance tests](screens.csv) · [Product rules](rules.md) · [Ayodhya pilot](ayodhya.md) · [Site shortlist](sites.csv) · [Release checks](acceptance.md)

## Ek kaam jiske liye log lautenge

**“Ghar se door hoon. Mere mandir mein agla karyakram kab hai, kya badla aur kisne confirm kiya?”**

Maan lo, Ayodhya se parivaar ne bhajan ka 6 baje wala poster bheja. Samiti ne baad mein 5 baje kar diya. Pune mein rehne wali Nisha purana link kholti hai. Use sabse pehle 5 baje, phir purana samay, confirm karne wali samiti aur update ka waqt dikhta hai. Agar karyakram cancel ho gaya toh isi link par radd hone ki khabar milegi. Yeh fictional acceptance scenario hai.

**Pehla outcome** Ghar se door households ko unki planning deadline se pehle sahi timing ka pata chale. **Repeat use** se pata chalega ki doosre programme par bhi unhone HinduGhar ka use kiya. Dono ko [alag measure karenge](ayodhya.md).

## Kya decide hua hai

| Decision | Product par asar |
|---|---|
| Founder · Ayodhya district | AyodhyaWale.com Ayodhya ka local entry point. HinduGhar.com main brand. Dono par ek hi event record, ek hi account aur ek hi latest link. DNS aur deployment pending. |
| Founder · all launch features free | Devotee, host aur samiti ka koi charge nahi. Donation, payment QR, ads, premium prompts aur paid ranking scope se bahar. |
| Founder · original H01 + complete design review | [50 mobile aur 9 desktop designs](../stitch-design/index.html) visual baseline. H01B sirf comparison. घर, कार्यक्रम, मेरी सूची aur प्रोफ़ाइल ke chaar tabs. Family aur committee drawer mein. Staff web alag. |
| Working decision · distribution | WhatsApp ya QR se seedha browser mein event. Android aur iOS app mein wahi event ID. App install, OTP, GPS ya contacts ke bina public details. |
| Working decision · priority | Pehle reliable notice supply aur correction, phir repeat use, phir controlled family invites. Har stage ka exit [test evidence](acceptance.md) se. |
| Working decision · languages | Hindi default. English UI switch tab enable karo jab poora active flow translated ho. Samiti ki approved original copy preserve karo. |

## Har role ka pehla successful kaam

| Role | Entry aur route | Done kab hoga |
|---|---|---|
| Bahar rehne wala devotee | Forward → E01 → T01 → T02 → V01 | Sahi mandir aur latest samay pehchana. Apni pasand ka reminder ya silent follow wapas milta hai. |
| Ghar se share karne wala | H01 → S01 → T01 → E01 → E05 | Same naam wale do mandir distinguish kiye. Forward ke baad time edit hone par purana link bhi latest kholta hai. |
| Family host | D01 → A01/A02 → F01–F05 → F06–F08 | Venue confirmation ke baad sahi audience ko invite diya, guest approve ya revoke kar saka. |
| Invited guest | G01 → verification → host approval → G02 | Sirf apna invitation dekha. Access khatam hone par G03. |
| Samiti | M01 → staff review → M02 → M04–M08 | Approved scope mein publish, correct aur cancel kar sake. Backup bhi emergency update kar sake. |
| Staff | W01 → W02 → W03–W08 | Claim verify, dispute freeze aur har decision ka record. W09 par actual pilot data aur denominators. |

## Launch sequence

Phase 1 ka kaam product define karna hai. A, B aur C implementation ke release groups hain. Approved frames zarurat ke hisaab se enable honge. [Screen sheet](screens.csv) mein har ID ki first release, owner, tests aur deferred actions hain.

| Group | Pehle kya chalega | Launch se pehle condition |
|---|---|---|
| **A · Public notices** | Mobile web, district and temple search, calendar, stable share link, printed QR, error reports, committee editor aur staff review. Login sirf protected workspace mein. | Authorized pilot site, working backup, real content and dated source, successful change/cancel drill, old link and report verified. |
| **B · Follow aur reminders** | Android/iOS pilot, same public links, device saves, alerts, Friday digest, opt-out, pilot measurement. Browser par unsupported actions ko clearly explain karo. | A stable, real devices par denied permission, stale send, duplicate aur offline tests pass. |
| **C · Family invitations** | Closed trial mein private default, guest verification, host controls, venue-only, consent ke saath public aur forwardable options. | M03 and F/G tests with fictional data pass. Host aur samiti dono visibility samajh saken. Pehle private, phir baaki modes separately enable karo. |

A mein B/C ke dead buttons aur khaali destinations hide rahenge. Full 4-tab experience B se. W09 se pehle [weekly sheet](../pilot.csv) manual rahegi. C ke liye B ke dashboard ki dependency nahi hai. Public link hamesha browser mein usable rahega.

### Pehla end-to-end build

1. Ek fictional Ayodhya fixture banao. Same naam ke do mandir, alag locality, ek authorized editor, ek backup aur ek restricted reviewer.
2. M01 → W03/W04 se ek temple approve karo. M04–M06 se ek notice publish karo. Browser mein bina account link kholo.
3. M07 par 6 se 5 baje change karo. Usi URL, Home, temple, calendar aur share preview ko check karo. Purana tab refresh karo.
4. M08 par cancel karo. Backup se bhi drill repeat karo. E08, cancelled share, W08 history aur next active Home card ka evidence rakho.
5. Real partner data use karne se pehle permission aur source verify karo. First field trial mein family data ki zarurat nahi.

### Abhi kya defer hai

External calendar sync, custom travel windows, seva capacity, auto-recurring series, multi-district launch, livestream hosting, automatic translations, poster AI, public comments, DMs, payments, darshan passes aur booking management. Basic guest response C mein rahega. Advanced guest planning baad mein. Recurring event ka har occurrence pilot mein manually confirm hoga.

## Phase 1 ki closing checklist

| Status | Item | Owner |
|---|---|---|
| Confirmed | Review complete, original H01, Ayodhya, free access | Founder |
| Draft ready | PRD, release sequence, route tests, access and notification rules, measurement plan | Product |
| Open | Rollout priority A → B → C aur family data defaults par final product sign-off | Founder + product |
| Open | 3 actual sites, named primary and backup, written permission, correction hours | Field coordinator |
| Open | 30 discovery conversations, missed-event evidence, 2-week baseline | Research lead |

Rollout priority aur family data defaults ko implementation se pehle confirm karo. Fieldwork aur fictional-data engineering parallel chal sakte hain. Production readiness alag [release checks](acceptance.md) se decide hogi.

### Sources aur precedence

Founder ke decisions sabse pehle. [Original research](../../proper.md), [store study](../store-study/report.md), [original navigation](../stitch-design/navigation.md) aur [Home review](../home-review/review.md) ka synthesis yahan hai. Earlier Gopalganj example ko Ayodhya replace karta hai. Store study ka three-tab concept archived hai. Research ka web-first approach aur app design A/B mein saath aate hain. Screens visual reference hain. Conflicting demo behavior par [rules](rules.md) follow karo.
