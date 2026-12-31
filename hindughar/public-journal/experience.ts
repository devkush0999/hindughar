type Translate = (hi: string, en: string, mr: string) => string;
export function experience(
  t: Translate,
  blog: string,
  preview: string,
  launch: string,
) {
  const find = t("मंदिर खोजें", "Find a temple", "मंदिर शोधा");
  const plan = t("दर्शन की योजना", "Plan a visit", "दर्शनाचे नियोजन");
  const family = t("परिवार को बुलाएँ", "Invite family", "कुटुंबाला बोलवा");
  const notifications = t("समय में बदलाव", "Time changes", "वेळेतील बदल");
  const bookmarks = t("मेरी सूची", "My list", "माझी यादी");
  const steps = [
    [
      find,
      t(
        "मंदिर या गाँव का नाम लिखें। अपने ज़िले की सूची में से मंदिर सहेजें।",
        "Search by temple or village. Save places from your district for later.",
        "मंदिर किंवा गावाच्या नावाने शोधा. आपल्या जिल्ह्यातील मंदिरे जतन करा.",
      ),
      t("हनुमान गढ़ी", "Hanuman Garhi", "हनुमान गढी"),
      t("अयोध्या · उत्तर प्रदेश", "Ayodhya · Uttar Pradesh", "अयोध्या · उत्तर प्रदेश"),
      "01",
    ],
    [
      notifications,
      t(
        "कार्यक्रम का समय बदले तो पुराना और नया समय साथ देखें।",
        "When a committee changes an event, compare the old and new times at a glance.",
        "कार्यक्रमाची वेळ बदलल्यास जुनी आणि नवीन वेळ एकत्र पाहा.",
      ),
      t("भजन संध्या", "Bhajan evening", "भजन संध्या"),
      t("शाम ४ बजे → शाम ५ बजे", "4:00 pm → 5:00 pm", "सायं. ४ वाजता → ५ वाजता"),
      "02",
    ],
    [
      bookmarks,
      t(
        "पसंदीदा मंदिरों की सूची और आने वाले कार्यक्रम एक जगह रखें।",
        "Keep your favourite temples and upcoming events together.",
        "आवडती मंदिरे आणि आगामी कार्यक्रम एकाच ठिकाणी ठेवा.",
      ),
      t("सुबह की आरती", "Morning aarti", "सकाळची आरती"),
      t("रविवार · सुबह ७ बजे", "Sunday · 7:00 am", "रविवार · सकाळी ७ वाजता"),
      "03",
    ],
    [
      family,
      t(
        "परिवार के साथ कार्यक्रम साझा करें। जाने से पहले ताज़ा सूचना देख लें।",
        "Share an event with family and check for updates before setting out.",
        "कार्यक्रम कुटुंबासोबत शेअर करा. निघण्यापूर्वी ताजी माहिती पाहा.",
      ),
      t("परिवार के साथ दर्शन", "Family visit", "कुटुंबासोबत दर्शन"),
      t("निमंत्रण का नमूना", "Sample invitation", "निमंत्रणाचा नमुना"),
      "04",
    ],
  ];
  const links = [
    [
      "#temples",
      find,
      t("गाँव और ज़िले के अनुसार", "By village or district", "गाव आणि जिल्ह्यानुसार"),
    ],
    [
      "#community",
      t("कहानी साझा करें", "Share a memory", "आठवण सांगा"),
      t("अपने मंदिर की परंपरा", "A tradition from home", "आपल्या मंदिराची परंपरा"),
    ],
    [
      blog,
      t("मंदिरों की कथाएँ", "Temple stories", "मंदिरांच्या कथा"),
      t("इतिहास और लोककथाएँ", "History and local lore", "इतिहास आणि लोककथा"),
    ],
  ];
  const questions = [
    [
      t(
        "क्या ऐप अभी डाउनलोड कर सकते हैं?",
        "Can I download the app yet?",
        "अ‍ॅप आता डाउनलोड करता येईल का?",
      ),
      t(
        "ऐप अभी बन रहा है। लॉन्च की सूचना के लिए नीचे ईमेल दर्ज करें। अभी आप वेबसाइट पर मंदिर खोज सकते हैं और दर्शन की योजना बना सकते हैं।",
        "The app is in development. Sign up below for one launch email. You can already explore temples and plan a visit here.",
        "अ‍ॅपचे काम सुरू आहे. सूचना मिळवण्यासाठी ईमेल नोंदवा. सध्या इथे मंदिर शोधून दर्शनाचे नियोजन करता येईल.",
      ),
    ],
    [
      t(
        "मेरा ज़िला सूची में कैसे आएगा?",
        "How can I add my district?",
        "माझा जिल्हा यादीत कसा येईल?",
      ),
      t(
        "‘अपना मंदिर सुझाएँ’ में गाँव, ज़िला और राज्य लिखें। टीम जानकारी जाँचने के बाद ही उसे सूची में जोड़ती है।",
        "Choose Suggest a temple and enter the village, district and state. Our team reviews submissions before listing a place.",
        "‘मंदिर सुचवा’ मध्ये गाव, जिल्हा आणि राज्य लिहा. तपासणीनंतरच मंदिर यादीत जोडले जाते.",
      ),
    ],
    [
      t(
        "आरती का सही समय कहाँ मिलेगा?",
        "Where can I confirm aarti timings?",
        "आरतीची वेळ कशी तपासावी?",
      ),
      t(
        "ऐप की झलक में दिखाए समय केवल उदाहरण हैं। यात्रा से पहले मंदिर समिति से समय और प्रवेश की पुष्टि करें।",
        "Times in the app preview are examples. Confirm opening times and access with the temple committee before travelling.",
        "अ‍ॅपच्या झलकेतील वेळा फक्त उदाहरणे आहेत. जाण्यापूर्वी मंदिर समितीकडून वेळ आणि प्रवेशाची खात्री करा.",
      ),
    ],
    [
      t(
        "क्या मेरी कहानी तुरंत प्रकाशित होगी?",
        "Does my story go public immediately?",
        "माझी गोष्ट लगेच प्रसिद्ध होईल का?",
      ),
      t(
        "नहीं। आपकी बात निजी समीक्षा के लिए भेजी जाती है। किसी का फ़ोन नंबर, पता या व्यक्तिगत जानकारी न लिखें।",
        "No. Submissions go to private review. Leave out phone numbers, addresses and personal details.",
        "नाही. तुमची गोष्ट खाजगी परीक्षणासाठी जाते. फोन नंबर, पत्ते व वैयक्तिक माहिती लिहू नका.",
      ),
    ],
  ];
  return {
    find,
    plan,
    bookmarks,
    quick: `<div class="wrap quick">${links.map(([href, label, sub], i) => `<a href="${href}"><i class="art art${i}"></i><span><b>${label}</b><small>${sub}</small></span><span aria-hidden="true">→</span></a>`).join("")}</div>`,
    app: `<section id="app"><div class="wrap showcase"><div><strong class="kicker">${preview}</strong><h2>${t("आपके मंदिर की हर खबर", "Your temple, wherever you are", "तुमच्या मंदिराची प्रत्येक बातमी")}</h2>
<div class="steps">${steps.map(([label, sub, , , step], i) => `<button aria-pressed="${i === 0}" aria-controls="sample-${i}"><span>${step}</span><span><b>${label}</b><small>${sub}</small></span></button>`).join("")}</div>
<a class="link" href="#launch">${launch} →</a></div>
<div class="preview"><div class="device"><div class="notch"></div><div class="mini"><img src="/mark.svg" width="25" alt=""> HinduGhar</div>
${steps.map(([label, , title, detail, step], i) => `<div id="sample-${i}" ${i ? "hidden" : ""}><div class="screen-head">${label}</div><div class="art art${[1, 0, 2, 1][i]}"></div><div class="event"><strong>${title}</strong><small>${detail}</small></div></div>`).join("")}
<div class="pager"><button aria-label="${t("पिछली झलक", "Previous screen", "मागील झलक")}">←</button><span aria-live="polite">1 / 4</span><button aria-label="${t("अगली झलक", "Next screen", "पुढील झलक")}">→</button></div></div>
<small>${t("नमूना स्क्रीन · समय केवल उदाहरण हैं", "App preview · Illustrative events and times", "नमुना स्क्रीन · वेळा फक्त उदाहरणे आहेत")}</small><a class="link mobile-launch" href="#launch">${launch} →</a></div></div></section>`,
    faq: `<section class="wrap faq"><h2>${t("अक्सर पूछे गए सवाल", "Common questions", "नेहमीचे प्रश्न")}</h2><div>${questions.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`,
  };
}
