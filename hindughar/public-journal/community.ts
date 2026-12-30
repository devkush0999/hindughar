type Translate = (hi: string, en: string, mr: string) => string;
export function communitySection(
  t: Translate,
  invite: string,
  home: string,
  share: string,
) {
  const district = t("जौनपुर", "Jaunpur", "जौनपूर");
  const state = t("उत्तर प्रदेश", "Uttar Pradesh", "उत्तर प्रदेश");
  const places = [
    [
      t(
        "माँ शीतला चौकियां धाम",
        "Maa Sheetla Chaukiya Dham",
        "माँ शीतला चौकिया धाम",
      ),
      t("चौकियां", "Chaukiya", "चौकिया"),
      t(
        "आपके घर में चौकियां धाम के प्रसाद से जुड़ी कौन सी परंपरा है?",
        "Which prasad tradition does your family follow here?",
        "तुमच्या घरी येथील प्रसादाशी संबंधित कोणती परंपरा आहे?",
      ),
    ],
    [
      t("त्रिलोचन महादेव", "Trilochan Mahadev", "त्रिलोचन महादेव"),
      t("रेहटी", "Rehati", "रेहटी"),
      t(
        "मंदिर के कुंड के बारे में आपने बचपन में क्या सुना था?",
        "What did you hear about the temple pond as a child?",
        "मंदिराच्या कुंडाबद्दल लहानपणी काय ऐकले होते?",
      ),
    ],
    [
      t("गौरीशंकर धाम", "Gauri Shankar Dham", "गौरीशंकर धाम"),
      t("सुजानगंज", "Sujanganj", "सुजानगंज"),
      t(
        "सावन में यहाँ की कौन सी याद आपके साथ रह गई?",
        "What do you remember about a visit during Sawan?",
        "श्रावणातल्या भेटीची कोणती आठवण मनात राहिली?",
      ),
    ],
    [
      t("महर्षि जमदग्नि आश्रम", "Maharshi Jamadagni Ashram", "महर्षी जमदग्नी आश्रम"),
      t("जमैथा", "Jamaitha", "जमैथा"),
      t(
        "गोमती किनारे इस आश्रम की कौन सी कथा बुज़ुर्ग सुनाते हैं?",
        "What do village elders tell you about this riverside ashram?",
        "गोमतीकाठच्या या आश्रमाची कोणती कथा वडीलधारी मंडळी सांगतात?",
      ),
    ],
    [
      t("माँ शारदा मंदिर", "Maa Sharda Temple", "माँ शारदा मंदिर"),
      t("परमानतपुर", "Parmanatpur", "परमानतपूर"),
      t(
        "पुराने दिनों में यहाँ नवरात्रि कैसे मनाई जाती थी?",
        "How did the neighbourhood celebrate Navratri here in the past?",
        "पूर्वी येथे नवरात्र कसे साजरे व्हायचे?",
      ),
    ],
  ];
  const suggest = t("अपना मंदिर सुझाएँ", "Suggest a temple", "मंदिर सुचवा");
  const write = t("अपनी याद लिखें", "Share a memory", "आठवण लिहा");
  const prompt = t(
    "इस मंदिर की कौन सी बात आप अगली पीढ़ी तक पहुँचाना चाहेंगे?",
    "What would you like the next generation to know about this place?",
    "पुढच्या पिढीला या मंदिराबद्दल काय सांगायला आवडेल?",
  );
  const invitation = t(
    "हमारे गाँव के मंदिर की कौन सी कहानी आपको याद है? HinduGhar के साथ अपनी याद जोड़ें।",
    "What story do you remember about our village temple? Share it with HinduGhar.",
    "आपल्या गावच्या मंदिराची कोणती गोष्ट तुम्हाला आठवते? HinduGhar सोबत आठवण शेअर करा.",
  );
  const send = `<a class="invite" href="https://wa.me/?text=${encodeURIComponent(invitation + " https://hindughar.com" + home + "#community")}" target="_blank" rel="noopener noreferrer">${share}${t("किसी अपने को बुलाएँ", "Invite friends and family", "आप्तांना आमंत्रण द्या")}</a>`;
  const field = (name: string, label: string, max = 80) =>
    `<label>${label}<input required maxlength="${max}" type="text" name="${name}" autocomplete="off"></label>`;
  return `<section id="community" class="wrap gather"><div class="pitch">
 <strong class="kicker">${t("मंदिर कथाएँ · जौनपुर", "Temple stories · Jaunpur", "मंदिरांच्या कथा · जौनपूर")}</strong>
 <h2>${t("एक ज़िला, पाँच मंदिर।<br>आपको क्या याद है?", "One district, five temples.<br>What do you remember?", "एक जिल्हा, पाच मंदिरे.<br>तुम्हाला काय आठवतं?")}</h2>
 <p>${t("पहली बार मेले जाना, दादी के हाथ का प्रसाद या कोई पुरानी लोककथा। जौनपुर से शुरुआत कर रहे हैं। आप भारत के किसी भी ज़िले का मंदिर सुझा सकते हैं।", "A first visit to the fair, a family ritual or a legend you grew up with. We’re starting in Jaunpur and welcome suggestions from any district in India.", "पहिली जत्रा, आजीच्या हातचा प्रसाद किंवा एखादी जुनी लोककथा. सुरुवात जौनपूरपासून करतोय. भारताच्या कोणत्याही जिल्ह्यातील मंदिर सुचवा.")}</p>
 <button class="btn" type="button" data-suggest>＋ ${suggest}</button></div>
 <div class="places" data-state="${state}" data-district="${district}">${places.map(([name, village, question], i) => `<button type="button" data-question="${question}" aria-label="${name} · ${write}"><span>0${i + 1}</span><span><b>${name}</b><small>${village}</small></span><span aria-hidden="true">↗</span></button>`).join("")}</div>
 <div id="whatsapp" class="circle"><div><h3>${t("अपने गाँव की बात WhatsApp पर करें", "Meet other temple storytellers", "WhatsApp वर गावच्या गोष्टी सांगा")}</h3><p>${t("ग्रुप में अपने ज़िले का नाम लिखकर शुरुआत करें। आपका फ़ोन नंबर सदस्यों को दिख सकता है।", "Introduce yourself with your district. Members may see your phone number.", "गटात आपल्या जिल्ह्याचे नाव लिहून सुरुवात करा. सदस्यांना तुमचा फोन नंबर दिसू शकतो.")}</p></div><div>${invite}${send}</div></div>
 </section>
 <dialog aria-labelledby="story-heading" id="story-dialog">
 <button class="close" type="button" aria-label="${t("बंद करें", "Close", "बंद करा")}">×</button>
 <h2 id="story-heading" data-memory="${write}" data-suggest-title="${suggest}">${suggest}</h2>
 <form id="story" method="post" action="/api/launch/" data-fail="${t("अभी सेव नहीं हुआ। थोड़ी देर बाद दोबारा भेजें।", "Could not save. Please try again shortly.", "नोंद झाली नाही. थोड्या वेळाने पुन्हा पाठवा.")}" data-invalid="${t("मंदिर और जगह के सही नाम लिखें। फ़ोन नंबर, ईमेल और लिंक हटाएँ।", "Check place names and remove phone numbers, emails and links.", "ठिकाणांची नावे तपासा. फोन नंबर, ईमेल आणि लिंक काढा.")}">
 ${field("temple", t("मंदिर का नाम", "Temple name", "मंदिराचे नाव"), 120)}
 ${field("village", t("गाँव या मोहल्ला", "Village or locality", "गाव किंवा परिसर"))}
 <div class="pair">${field("district", t("ज़िला", "District", "जिल्हा"))}${field("state", t("राज्य", "State", "राज्य"))}</div>
 <label><b id="question" data-prompt="${prompt}">${prompt}</b>
 <textarea rows="4" name="story" maxlength="1200" placeholder="${t("अपने शब्दों में लिखें…", "In your own words…", "तुमच्या शब्दांत लिहा…")}"></textarea></label>
 <span class="note"><span id="optional">${t("कहानी वैकल्पिक है", "Story optional", "कथा ऐच्छिक")}</span> <span id="limit">0 / 1200</span></span>
 <input type="text" hidden name="website" autocomplete="off">
 <label class="check"><input name="consent" type="checkbox" required> ${t("मैं यह जानकारी HinduGhar की निजी संपादकीय समीक्षा के लिए भेज रहा हूँ। इसमें किसी की निजी जानकारी नहीं है।", "I agree to private editorial review by HinduGhar. My submission contains no personal information.", "मी ही माहिती HinduGhar च्या खाजगी संपादकीय तपासणीसाठी पाठवत आहे. यात कोणाचीही वैयक्तिक माहिती नाही.")}</label>
 <output role="status"></output>
 <button type="submit" class="btn">${t("समीक्षा के लिए भेजें", "Send for review", "तपासणीसाठी पाठवा")} →</button>
 </form>
 <div hidden class="thanks" tabindex="-1"><p>${t("आपकी जानकारी टीम को मिल गई है। यह अपने आप सार्वजनिक नहीं होगी। अब किसी ऐसे व्यक्ति को बुलाएँ जिसे इस मंदिर की कहानी याद हो।", "Our team received your contribution. It won’t appear publicly by default. Invite someone who knows this temple’s story.", "तुमची माहिती आम्हाला मिळाली. ती आपोआप प्रकाशित होणार नाही. ही कथा माहीत असलेल्या व्यक्तीला आमंत्रण द्या.")}</p>${send}<a class="btn" href="#launch">${t("ऐप लॉन्च की सूचना पाएँ", "Get the launch email", "अ‍ॅपची सूचना मिळवा")}</a></div></dialog>`;
}
