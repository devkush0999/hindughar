import { pillars } from "./pillars.ts";
import { experience } from "./experience.ts";
import { communitySection } from "./community.ts";
import { scene } from "./art.ts";
import { mkdirSync, writeFileSync } from "node:fs";
const group = "https://chat.whatsapp.com/HpDtDg4hf8yDRWc06ITW5K";
const root = "https://hindughar.com";
const languages = {
  hi: ["हिन्दी", "/", "/hi/blog/"],
  en: ["English", "/en/", "/blog/"],
  mr: ["मराठी", "/mr/", "/mr/blog/"],
};
const icon =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 48"><path d="M22 11V2l15 3-15 4" fill="#ed8b26" stroke="#df8013" stroke-width="1.7"/><path d="M2 43V27Q13 24 22 10Q31 24 42 27V43H30V32L22 24 14 32V43Z" fill="#772343"/><path d="M22 29q-10 13 0 14q10-1 0-14" fill="#f39721"/></svg>';
const drawings = {
  bookmark: "M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-5Z",
  bell: "M6 9a6 6 0 0 1 12 0c0 6 3 6 3 8H3c0-2 3-2 3-8M10 20q2 3 4 0M12 1v2",
  book: "M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14",
  phone: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  world:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20",
  chat: "M21 11a9 9 0 1 0-17 5l-1 5 5-1a9 9 0 0 0 13-9M8 10h8M8 14h5",
  arrow: "M4 12h16m-6-6 6 6-6 6",
  share:
    "M8 11l8-5m-8 7 8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
};
function ico(id: keyof typeof drawings) {
  return `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${drawings[id]}"/></svg>`;
}
writeFileSync("public/ghat.svg", scene);
writeFileSync("public/mark.svg", icon);
const write = (path: string, html: string) => {
  mkdirSync("public" + path, { recursive: true });
  writeFileSync("public" + path + "index.html", html.replace(/ +$/gm, ""));
};
const entries = Object.entries(languages);
for (const [i, [lang, [language, home, blog]]] of entries.entries()) {
  const t = (hi: string, en: string, mr: string) => [hi, en, mr][i];
  const title = t(
    "अपने ज़िले के मंदिर और उनकी कहानियाँ",
    "Temples and stories from your district",
    "तुमच्या जिल्ह्यातील मंदिरे आणि त्यांच्या कथा",
  );
  const desc = t(
    "अपने ज़िले के मंदिर खोजें, उनकी कहानियाँ पढ़ें और परिवार के साथ अगली यात्रा की योजना बनाएँ।",
    "Discover temples in your district, read their stories and plan your next visit with family.",
    "तुमच्या जिल्ह्यातील मंदिरे शोधा, त्यांच्या कथा वाचा आणि कुटुंबासोबत पुढच्या भेटीचे नियोजन करा.",
  );
  const tour = t("ऐप की झलक", "App preview", "अ‍ॅपची झलक"),
    guides = t("मंदिर गाइड", "Temple guides", "मंदिर मार्गदर्शिका"),
    community = t("समुदाय", "Community", "समुदाय"),
    launch = t("लॉन्च की सूचना पाएँ", "Notify me", "लॉन्चची सूचना मिळवा"),
    join = t(
      "WhatsApp ग्रुप से जुड़ें",
      "Join WhatsApp group",
      "WhatsApp गटात सामील व्हा",
    );
  const logo = `<a class="logo" href="${home}"><img alt="" src="/mark.svg" width="38" height="42">HinduGhar</a>`;
  const { find, plan, bookmarks, app, faq } = experience(t, tour, launch);
  const nav = `<a href="#temples">${find}</a><a href="#explore">${t("कार्यक्रम व जाप", "Events & Jaap", "कार्यक्रम व जप")}</a><a href="${blog}">${guides}</a><a href="#community">${community}</a>`;
  const now = t("जल्द आ रहा है", "Coming soon", "लवकरच येत आहे");
  const email = t("आपका ईमेल", "Email address", "तुमचा ईमेल");
  const whatsapp = `<a class="btn green" rel="noopener noreferrer" target="_blank" href="${group}">${ico("chat")}${join} ↗</a>`;
  const { temples, gather } = communitySection(
    t,
    whatsapp,
    home,
    ico("share"),
    blog,
    bookmarks,
    plan,
  );
  write(
    home,
    `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HinduGhar | ${title}</title><meta name="description" content="${desc}"><link rel="canonical" href="${root + home}">${entries.map(([l, [, url]]) => `<link rel="alternate" hreflang="${l}" href="${root + url}">`).join("")}<link rel="alternate" hreflang="x-default" href="${root}/"><link rel="icon" href="/mark.svg"><link rel="stylesheet" href="/site.css"><link rel="stylesheet" href="/pillars.css"><meta property="og:image" content="https://hindughar.com/dawn.webp"><meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="HinduGhar · ${title}"><meta property="og:url" content="${root + home}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta name="theme-color" content="#fffaf1"><script defer src="/site.js?v=turnstile1"></script><script defer src="/pillars.js"></script><script defer src="/visitor.js" data-project="${/^[a-zA-Z0-9]{32}$/.test(process.env.MIXPANEL_PROJECT_TOKEN ?? "") ? process.env.MIXPANEL_PROJECT_TOKEN : ""}"></script></head>
<body><header><div class="wrap bar">${logo}<nav id="navigation">${nav}<a class="mobile-notify" href="#launch">${launch}</a></nav><a id="saved-link" href="#temples" hidden aria-label="${bookmarks}" title="${bookmarks}">${ico("bookmark")}<span></span></a><details><summary>${ico("world")}${language}⌄</summary><div>${entries.map(([l, [name, path]]) => `<a lang="${l}" href="${path}" ${lang === l ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</div></details><a class="btn" href="#launch">${ico("bell")}${launch}</a><button class="hamburger" aria-expanded="false" aria-controls="navigation" aria-label="${t("मेनू", "Menu", "मेनू")}"><svg width="24" height="24" stroke="currentColor" stroke-width="2"><path d="M2 5h20M2 12h20M2 19h20"/></svg></button></div></header>
<main><section class="hero"><div class="wrap"><div class="copy"><strong class="tag"><i></i>${t("HinduGhar ऐप जल्द आ रहा है", "HinduGhar app coming soon", "HinduGhar अ‍ॅप लवकरच येत आहे")}</strong>
<h1>${t("घर से दूर भी,", "Far from home,", "घरापासून दूरही,")}<br><em>${t("मंदिर से जुड़े रहें।", "close to your temple.", "मंदिराशी जोडलेले.")}</em></h1><p>${desc}</p>
<div class="actions"><a class="btn" href="#temples">${ico("pin")}${find}${ico("arrow")}</a><a class="btn outline" href="#app">${ico("phone")}${tour}</a></div>
<a href="#whatsapp" class="invite fast">${ico("chat")}${join} ↗</a></div></div><img fetchpriority="high" src="/dawn.webp" width="1536" height="1024" alt=""></section>
${pillars(t, group)}
${temples}
${app}
${gather}
<section id="guides"><div class="wrap"><strong class="kicker">${guides}</strong><h2>${t("कहानी अपने ज़िले से शुरू करें।", "Start with a story from home.", "आपल्या जिल्ह्यातून सुरुवात करा.")}</h2>
<div class="stories" data-feed="${blog.replace(/blog\/$/, "blog-feed.xml")}"><div><h3>${t("जौनपुर, उत्तर प्रदेश", "Jaunpur, Uttar Pradesh", "जौनपूर, उत्तर प्रदेश")}</h3><p>${t("हम चौकियां धाम और त्रिलोचन महादेव से जुड़ी लोककथाओं पर काम कर रहे हैं। आपके गाँव में ये कहानियाँ कैसे सुनाई जाती हैं?", "We’re researching local accounts of Chaukiya Dham and Trilochan Mahadev. How do people in your village tell these stories?", "आम्ही चौकिया धाम आणि त्रिलोचन महादेव यांच्या लोककथा गोळा करत आहोत. तुमच्या गावात या कथा कशा सांगितल्या जातात?")}</p><a class="link" href="#community">${t("अपनी कहानी साझा करें", "Share your story", "तुमची कथा सांगा")} →</a></div></div>
<a class="link" href="${blog}">${t("सभी गाइड देखें", "Browse all guides", "सर्व मार्गदर्शिका पाहा")} →</a></div></section>
${faq}<section id="launch"><div class="wrap"><strong class="kicker">${now} · Android &amp; iOS</strong><h2>${launch}</h2><form method="post" action="/api/launch/" data-success="${t("ईमेल दर्ज हो गया। ऐप लॉन्च पर हम आपको लिखेंगे।", "You’re on the list. We’ll email you at launch.", "ईमेल नोंदवला. अ‍ॅप सुरू झाल्यावर कळवू.")}" data-fail="${t("अभी सेव नहीं हुआ। फिर कोशिश करें।", "Could not save. Please try again.", "नोंद झाली नाही. पुन्हा प्रयत्न करा.")}"><div><input name="email" type="email" aria-label="${email}" placeholder="${email}" required maxlength="254" autocomplete="email"><button class="btn">${ico("bell")}${launch}</button></div>
<input name="website" type="text" hidden tabindex="-1" autocomplete="off"><label><input name="consent" type="checkbox" required> ${t("मैं ऐप लॉन्च पर एक ईमेल पाने के लिए सहमत हूँ।", "I agree to receive one email when the app launches.", "अ‍ॅप सुरू झाल्यावर एक ईमेल मिळण्यास माझी संमती आहे.")}</label><output role="status"></output></form>
<details><summary>${t("ईमेल का इस्तेमाल", "Email privacy", "ईमेलचा वापर")}</summary><p>${t("हम आपका ईमेल, भाषा और सहमति का समय केवल लॉन्च सूचना के लिए रखते हैं। सूची सार्वजनिक नहीं है।", "We store your email, language and consent time privately for the launch notice only.", "तुमचा ईमेल, भाषा आणि संमतीची वेळ फक्त अ‍ॅप सुरू झाल्याची सूचना देण्यासाठी खाजगी ठेवतो.")}</p></details></div></section></main>
<footer class="wrap">${logo}${nav}<a href="https://wa.me/?text=${encodeURIComponent(title + " · " + root + home)}" target="_blank" rel="noopener noreferrer">${ico("share")}${t("WhatsApp पर शेयर करें", "Share on WhatsApp", "WhatsApp वर शेअर करा")}</a></footer></body></html>`,
  );
}
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    entries
      .map(([, l]) => "<url><loc>" + root + l[1] + "</loc></url>")
      .join("") +
    "</urlset>",
);
