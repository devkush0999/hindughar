type Translate = (hi: string, en: string, mr: string) => string;
export function pillars(t: Translate, group: string) {
  const items = [
    [
      "events",
      t("कार्यक्रम", "Events", "कार्यक्रम"),
      t("निमंत्रण बनाएँ", "Create an invitation", "निमंत्रण तयार करा"),
    ],
    [
      "jaap",
      t("नाम जाप", "Naam Jaap", "नामजप"),
      t("डिजिटल माला", "Count your chants", "डिजिटल माळ"),
    ],
    [
      "local",
      t("स्थानीय समुदाय", "Local community", "स्थानिक समुदाय"),
      t("अपने ज़िले से जुड़ें", "Meet your neighbours", "जिल्ह्याशी जोडा"),
    ],
    [
      "seva",
      t("सेवा और मदद", "Help & seva", "सेवा व मदत"),
      t("मदद दें या माँगें", "Offer or request help", "मदत द्या किंवा मागा"),
    ],
  ];
  const district = t("ज़िला", "District", "जिल्हा");
  const other = t("दूसरा ज़िला", "Other district", "दुसरा जिल्हा");
  const area = (id: string) =>
    `<label>${district}<select id="${id}-area" name="area"><option>${t("जौनपुर", "Jaunpur", "जौनपूर")}</option><option>${t("अयोध्या", "Ayodhya", "अयोध्या")}</option><option value="">${other}</option></select></label><label hidden>${other}<input type="text" name="district" disabled required maxlength="55" pattern=".*\\S.*"></label>`;
  const whatsapp = t(
    "WhatsApp पर साझा करें",
    "Share on WhatsApp",
    "WhatsApp वर शेअर करा",
  );
  const join = t(
    "HinduGhar ग्रुप से जुड़ें",
    "Join the HinduGhar group",
    "HinduGhar गटात सामील व्हा",
  );
  const note = t(
    "यह सभी ज़िलों का साझा ग्रुप है। सदस्यों को आपका नंबर दिख सकता है।",
    "One shared group for all districts. Members may see your number.",
    "हा सर्व जिल्ह्यांचा एकच गट आहे. सदस्यांना तुमचा नंबर दिसू शकतो.",
  );
  const buttons = (event = false) =>
    `<div class="hub-actions"><button class="btn" value="share">${whatsapp} ↗</button>${event ? `<button class="btn outline" value="calendar">${t("कैलेंडर में जोड़ें", "Add to calendar", "कॅलेंडरमध्ये जोडा")}</button>` : `<button class="btn outline" value="copy">${t("कॉपी करें", "Copy text", "कॉपी करा")}</button>`}</div><output role="status"></output>`;
  const topic = t("विषय", "Topic", "विषय");
  const drafts = (help: boolean) => {
    const id = help ? "seva" : "local";
    const topics = help
      ? [
          t("भंडारा", "Community kitchen", "अन्नदान"),
          t("मंदिर की सफ़ाई", "Temple cleanup", "मंदिर स्वच्छता"),
          t("बुज़ुर्गों की सहायता", "Supporting elders", "ज्येष्ठांना मदत"),
          t("पढ़ाई", "Education", "शिक्षण"),
        ]
      : [
          t("मंदिर की कहानी", "Temple stories", "मंदिराच्या कथा"),
          t("आरती का समय", "Aarti timings", "आरतीची वेळ"),
          t("स्थानीय मेले", "Local fairs", "स्थानिक जत्रा"),
        ];
    const lead = help
      ? t(
          "अपने इलाके में मदद का हाथ बढ़ाएँ",
          "Give and receive help nearby",
          "परिसरात एकमेकांना मदत करा",
        )
      : t(
          "अपने ज़िले के लोगों से मिलें",
          "Connect with your district",
          "आपल्या जिल्ह्यातील लोकांना भेटा",
        );
    return `<section id="${id}" class="hub-panel" hidden>
 <form class="hub-form" autocomplete="off">
 <strong class="kicker">${items[help ? 3 : 2][1]}</strong><h2>${lead}</h2>
 ${help ? `<div class="intent"><label><input type="radio" name="intent" value="offer" checked>${t("मदद देनी है", "Offer help", "मदत द्यायची आहे")}</label><label><input type="radio" name="intent" value="need">${t("मदद चाहिए", "Request help", "मदत हवी आहे")}</label></div>` : ""}
 <div class="hub-fields">${area(id)}<label>${topic}<select name="topic">${topics.map((topic) => `<option>${topic}</option>`).join("")}</select></label></div>
 <label>${t("अपना संदेश", "Your message", "तुमचा संदेश")}<textarea rows="3" name="message" maxlength="240" placeholder="${t("गाँव या मोहल्ला और ज़रूरी जानकारी लिखें…", "Add a village or locality and a few details…", "गाव किंवा परिसर आणि थोडी माहिती लिहा…")}"></textarea></label>
 <small>${t("निजी पता, फ़ोन नंबर या बैंक की जानकारी न दें।", "Leave out phone numbers, home addresses and bank details.", "फोन नंबर, घरचा पत्ता किंवा बँकेची माहिती देऊ नका.")}</small>
 ${buttons()}</form><div class="hub-paper"><div class="hub-picture" aria-hidden="true"></div>
 <div class="draft"><strong>${t("संदेश की झलक", "Message preview", "संदेशाची झलक")}</strong><p class="message-preview"></p>
 <a class="link" href="${group}" target="_blank" rel="noopener noreferrer">${join} ↗</a><small>${note}</small>
 ${help ? "" : `<button class="link local-directory">${t("ज़िले के मंदिर देखें", "Explore district temples", "जिल्ह्यातील मंदिरे पाहा")} →</button><a class="link" href="#community">${t("अपना मंदिर सुझाएँ", "Suggest a temple", "मंदिर सुचवा")} →</a>`}</div></div></section>`;
  };
  const countdown = t("गिनने के लिए छुएँ", "Tap to count", "मोजण्यासाठी स्पर्श करा");
  return `<section class="wrap hub" id="explore">
 <div class="hub-tabs">${items.map(([id, title, sub], i) => `<a href="#${id}" aria-controls="${id}" ${i === 0 ? 'aria-current="true"' : ""}><i aria-hidden="true" class="hub-picture"></i><span><b>${title}</b><small>${sub}</small></span></a>`).join("")}</div>
 <section class="hub-panel" id="events"><form class="hub-form" autocomplete="off">
 <strong class="kicker">${items[0][1]}</strong><h2>${t("अपनों को बुलाएँ", "Invite your community", "आप्तांना आमंत्रण द्या")}</h2>
 <label>${t("कार्यक्रम", "Event", "कार्यक्रम")}<select name="event">${[t("भजन संध्या", "Bhajan evening", "भजन संध्या"), t("सामूहिक आरती", "Community aarti", "सामूहिक आरती"), t("भंडारा", "Bhandara", "भंडारा"), t("कीर्तन", "Kirtan", "कीर्तन"), t("मंदिर उत्सव", "Temple festival", "मंदिर उत्सव")].map((x) => `<option>${x}</option>`).join("")}</select></label>
 <label>${t("मंदिर या सार्वजनिक स्थान", "Temple or public venue", "मंदिर किंवा सार्वजनिक ठिकाण")}<input name="venue" list="venues" maxlength="100" required pattern=".*\\S.*" placeholder="${t("नाम और गाँव लिखें", "Enter name and locality", "नाव व गाव लिहा")}"></label><datalist id="venues"></datalist>
 <div class="hub-fields"><label>${t("तारीख", "Date", "तारीख")}<input type="date" required name="day"></label><label>${t("समय", "Time", "वेळ")} · IST<input type="time" required name="time"></label></div>
 ${buttons(true)}
 <small>${t("यह निजी निमंत्रण है। वेबसाइट पर प्रकाशित नहीं होगा।", "A private invitation. It won’t be listed on the website.", "हे खाजगी निमंत्रण आहे. वेबसाइटवर प्रसिद्ध होणार नाही.")}</small>
 </form><div class="hub-paper invitation"><div class="hub-picture" aria-hidden="true"></div><div class="draft"><strong>${t("सप्रेम निमंत्रण", "You’re invited", "सप्रेम निमंत्रण")}</strong><h3></h3><p class="when">—</p><p class="where"></p><small>HinduGhar</small></div></div></section>
 <section class="hub-panel" id="jaap" hidden><div class="hub-form">
 <strong class="kicker">${items[1][1]}</strong><h2>${t("एक पल, अपने लिए", "A moment of stillness", "एक क्षण स्वतःसाठी")}</h2>
 <label>${t("नाम चुनें", "Choose a chant", "नाम निवडा")}<select id="chant">${["श्री राम", "ॐ नमः शिवाय", "राधे राधे", "ॐ गण गणपतये नमः", "विठ्ठल विठ्ठल"].map((m, i) => `<option value="${i}">${m}</option>`).join("")}</select></label>
 <label>${t("एक चक्र में जाप", "Chants per round", "एका फेरीतील जप")}<select id="round"><option>11</option><option>27</option><option>54</option><option selected>108</option></select></label>
 <div class="hub-actions"><button id="back-one" class="btn outline">− 1</button><button id="restart" class="link">${t("फिर से शुरू करें", "Reset count", "पुन्हा सुरू करा")}</button></div>
 <small id="jaap-note">${t("हर नाम की गिनती इसी ब्राउज़र में अलग से रहती है।", "Each chant has its own count on this browser.", "प्रत्येक नामाची मोजणी याच ब्राउझरमध्ये वेगळी राहते.")}</small>
 </div><div class="practice"><h3></h3><button id="beads" aria-label="${countdown}"><span><b>0</b>${countdown}</span></button><p role="status"></p></div></section>
 ${drafts(false)}${drafts(true)}</section>`;
}
