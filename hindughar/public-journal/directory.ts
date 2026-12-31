type Translate = (hi: string, en: string, mr: string) => string;
const symbols = {
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  calendar:
    "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M7 2v6M17 2v6M3 11h18M8 15h2m4 0h2",
  pen: "M4 16 17 3l4 4L8 20l-5 1ZM14 6l4 4",
  share:
    "M8 11l8-5m-8 7 8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
};
const icon = (key: keyof typeof symbols) =>
  `<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><path d="${symbols[key]}"/></svg>`;
export function directory(
  t: Translate,
  local: string[][],
  blog: string,
  home: string,
  saved: string,
  plan: string,
) {
  const districts = [
    t("जौनपुर", "Jaunpur", "जौनपूर"),
    t("अयोध्या", "Ayodhya", "अयोध्या"),
  ];
  const state = t("उत्तर प्रदेश", "Uttar Pradesh", "उत्तर प्रदेश");
  const extra = [
    [t("हनुमान गढ़ी", "Hanuman Garhi", "हनुमान गढी"), "hanuman-garhi"],
    [t("कनक भवन", "Kanak Bhawan", "कनक भवन"), "kanak-bhawan"],
    [
      t("नागेश्वर नाथ मंदिर", "Nageshwar Nath Temple", "नागेश्वर नाथ मंदिर"),
      "nageshwar-nath-temple",
    ],
  ];
  const aliases = [
    "sheetla shitala chaukiya chaukiyan शीतला चौकिया",
    "trilochan mahadev rehati शिव त्रिलोचन",
    "gauri shankar sujanganj गौरीशंकर सुजानगंज",
    "jamadagni ashram jamaitha जमदग्नि जमैथा",
    "maa sharda maihar devi parmanatpur माँ शारदा मैहर देवी",
    "hanuman garhi हनुमान गढ़ी",
    "kanak bhawan bhavan कनक भवन",
    "nageshwar nath नागेश्वर नाथ",
  ];
  const save = t("सहेजें", "Save", "जतन करा");
  const search = t(
    "मंदिर, गाँव या ज़िला",
    "Temple, village or district",
    "मंदिर, गाव किंवा जिल्हा",
  );
  const visit = t("कैलेंडर में जोड़ें", "Add to calendar", "कॅलेंडरमध्ये जोडा");
  const where = t("नक्शा", "Map", "नकाशा");
  const cards = [
    ...local,
    ...extra.map(([name]) => [
      name,
      districts[1],
      t(
        "इस जगह से जुड़ी आपकी सबसे पुरानी याद क्या है?",
        "What is your first memory of this place?",
        "इथली तुमची पहिली आठवण कोणती?",
      ),
    ]),
  ];
  return `<section class="wrap directory" id="temples"><strong class="kicker">${state}</strong>
 <h2>${t("अपने ज़िले के मंदिर", "Explore local temples", "आपल्या जिल्ह्यातील मंदिरे")}</h2>
 <div class="filters"><input type="search" id="find" placeholder="${search}" aria-label="${search}" maxlength="90">
 <div class="pills">${[t("सभी", "All", "सर्व"), ...districts, saved].map((name, i) => `<button aria-pressed="${i === 0}" data-filter="${i}">${name}${i === 3 ? ' <span id="saved-count">0</span>' : ""}</button>`).join("")}</div></div>
 <div class="summary"><p id="results" role="status" data-count="${t("मंदिर", "temples", "मंदिरे")}" data-single="${t("मंदिर", "temple", "मंदिर")}"></p><button hidden id="reset-search">${t("फ़िल्टर हटाएँ", "Clear filters", "फिल्टर हटवा")} ×</button></div>
 <div id="feedback" hidden data-added="${t("सूची में सहेजा", "Saved to my list", "यादीत जतन केले")}" data-removed="${t("सूची से हटाया", "Removed from my list", "यादीतून काढले")}"><span role="status"></span><button>${t("पहले जैसा करें", "Undo", "पूर्ववत करा")}</button></div>
 <div class="places" data-state="${state}">${cards
   .map(([name, village, question], i) => {
     const index = i < 5 ? 0 : 1,
       district = districts[index],
       location = [...new Set([village, district, state])].join(", ");
     const source = index
       ? `https://ayodhya.nic.in/tourist-place/${extra[i - 5][1]}/`
       : i === 4
         ? blog + "maa-sharda-shaktipeeth-maihar-devi-mandir-jaunpur/"
         : "";
     const id = aliases[i].split(" ")[0];
     const share = encodeURIComponent(
       name +
         " · " +
         district +
         " https://hindughar.com" +
         home +
         "#temple-" +
         id,
     );
     return `<article id="temple-${id}" data-id="${id}" data-area="${index + 1}" data-key="${aliases[i]} ${index ? "ayodhya अयोध्या" : "jaunpur जौनपुर जौनपूर"}" data-district="${district}" data-question="${question}">
 <div class="devotion" aria-hidden="true" style="--column:${i % 2};--row:${Math.floor(i / 2)}"></div>
 <div class="place-title"><div><b>${name}</b><small>${icon("pin")}${village}${index ? "" : " · " + district}</small></div><button class="save" aria-label="${save} · ${name}" aria-pressed="false" title="${save}"><svg width="21" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5Z"/></svg></button></div>
 <div class="place-links"><a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ", " + location)}">${icon("pin")}${where}</a><button data-plan>${icon("calendar")}${plan}</button></div><div class="card-foot"><button data-memory>${icon("pen")}${t("याद लिखें", "Share a memory", "आठवण लिहा")}</button><a href="https://wa.me/?text=${share}" aria-label="${t("WhatsApp पर भेजें", "Share on WhatsApp", "WhatsApp वर पाठवा")} · ${name}" target="_blank" rel="noopener noreferrer">${icon("share")}</a></div>
 ${source ? `<a class="source" href="${source}" ${index ? 'target="_blank" rel="noopener noreferrer"' : ""}>${index ? t("ज़िला प्रशासन", "District guide", "जिल्हा प्रशासन") : t("मंदिर की कहानी", "Read the story", "मंदिराची कथा")} ↗</a>` : ""}
 </article>`;
   })
   .join("")}</div>
 <div hidden id="empty-list">${t("किसी मंदिर पर बुकमार्क दबाएँ। वह यहाँ दिखाई देगा।", "Tap a temple’s bookmark to keep it here.", "मंदिरावरील बुकमार्क दाबा. ते इथे दिसेल.")}</div>
 <div id="no-results" hidden><p>${t("कोई मंदिर नहीं मिला। खोज बदलें या अपना मंदिर सुझाएँ।", "No matches. Change the filters or suggest a temple.", "मंदिर सापडले नाही. शोध बदला किंवा मंदिर सुचवा.")}</p><button data-suggest class="link">${t("मंदिर सुझाएँ", "Suggest a temple", "मंदिर सुचवा")} →</button></div>
 <small class="privacy">${t("सूची इसी ब्राउज़र में रहती है। यात्रा से पहले रास्ते और समय की पुष्टि करें।", "Saved here in this browser. Confirm directions and opening times before travelling.", "यादी याच ब्राउझरमध्ये राहते. निघण्यापूर्वी रस्ता आणि वेळ तपासा.")}</small>
 </section>
 <dialog id="visit" aria-labelledby="visit-name"><button class="close" aria-label="${t("बंद करें", "Close", "बंद करा")}">×</button><strong class="kicker">${plan}</strong><h2 id="visit-name"></h2><form><label>${t("दर्शन का दिन", "Visit date", "दर्शनाची तारीख")}<input type="date" required></label><p>${t("यह आपके लिए दिन भर का निजी रिमाइंडर है। इससे बुकिंग नहीं होती।", "Download a personal all-day calendar reminder. This does not reserve entry.", "हा तुमच्या कॅलेंडरसाठी दिवसभराचा स्मरण संदेश आहे. यामुळे बुकिंग होत नाही.")}</p><button class="btn">${visit} (.ics)</button></form></dialog>`;
}
