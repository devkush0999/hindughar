// @ts-check
// Mixpanel public project token only. Never put API secrets in browser assets.
(() => {
  /** @type {string} */
  const site = "hindughar.com";
  const token = document.currentScript?.getAttribute("data-project") || "";
  if (
    location.hostname.replace(/^www\./, "") !== site ||
    !/^[a-zA-Z0-9]{32}$/.test(token)
  )
    return;
  const key = "visitor.analytics.v1";
  const disabled = () =>
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl);
  function consent() {
    try {
      return disabled() ? "no" : localStorage.getItem(key);
    } catch {
      return "no";
    }
  }
  function source() {
    const known = [
      "google",
      "bing",
      "instagram",
      "facebook",
      "youtube",
      "whatsapp",
      "chatgpt",
      "perplexity",
      "claude",
      "linkedin",
      "telegram",
      "x",
    ];
    const utm = new URLSearchParams(location.search)
      .get("utm_source")
      ?.toLowerCase();
    if (utm) return known.includes(utm) ? utm : "campaign";
    if (!document.referrer) return "direct";
    const host = new URL(document.referrer).hostname;
    if (host === location.hostname) return "internal";
    return known.find((name) => host.split(".").includes(name)) || "referral";
  }
  function pageInfo() {
    const path = location.pathname
      .replace(/^\/(?:(?:en|hi|mr)(?:\/|$))?/, "")
      .replace(/\/$/, "");
    const article = /^blogs?\/([a-z0-9-]{1,120})$/.exec(path);
    if (path === "blogs/bookmarks") return;
    if (
      !article &&
      path &&
      !/^(?:about|contact|blog[s]?|blog\/page\/\d+|teachings|babasaheb|community|tools|naam-jaap|reading-notes|event-invitation|app|get-involved|(?:products|tour-packages|tour)(?:\/[a-z0-9-]{1,100})?)$/.test(
        path,
      )
    )
      return;
    const language =
      location.pathname.match(/^\/(hi|mr|en)(?:\/|$)/)?.[1] ||
      (site === "hindughar.com" ? document.documentElement.lang : "en");
    return {
      site,
      language,
      page: article ? "article" : path.split("/")[0] || "home",
      article: article?.[1],
    };
  }
  /** @param {string} event */
  function track(event) {
    const info = pageInfo();
    if (!info || consent() !== "yes" || current !== location.pathname) return;
    try {
      const now = Date.now();
      const id = localStorage.getItem(key + ".id");
      const distinct_id = id || crypto.randomUUID();
      if (!id) localStorage.setItem(key + ".id", distinct_id);
      if (now - Number(localStorage.getItem(key + ".last")) >= 1800000 || !id) {
        localStorage.setItem(key + ".type", id ? "returning" : "new");
        localStorage.setItem(key + ".source", source());
      }
      localStorage.setItem(key + ".last", String(now));
      const properties = {
        ...info,
        token,
        distinct_id,
        $insert_id: crypto.randomUUID(),
        time: Math.floor(now / 1000),
        visitor_type: localStorage.getItem(key + ".type"),
        source: localStorage.getItem(key + ".source"),
        device: matchMedia("(max-width: 767px)").matches
          ? "small screen"
          : "large screen",
      };
      void fetch("https://api.mixpanel.com/track?ip=0", {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        keepalive: true,
        body: new URLSearchParams({
          data: JSON.stringify([{ event, properties }]),
        }),
      }).catch(() => {});
    } catch {
      /* Storage may be disabled. Keep the website usable. */
    }
  }
  let current = "";
  let timer = 0;
  const panel = document.createElement("aside");
  panel.style.cssText =
    "display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;padding:12px 18px;background:#f6f5f1;color:#302b28;font:14px/1.5 system-ui;text-align:left";
  function render() {
    const info = pageInfo();
    panel.remove();
    if (!info || disabled()) return;
    const [notice, yes, no, change] =
      info.language === "hi"
        ? [
            "पेज और क्लिक समझने के लिए Mixpanel को आपकी गतिविधि और एक रैंडम ब्राउज़र आईडी भेजें?",
            "अनुमति दें",
            "नहीं",
            "एनालिटिक्स बदलें",
          ]
        : info.language === "mr"
          ? [
              "पेज आणि क्लिक समजण्यासाठी Mixpanel ला यादृच्छिक ब्राउझर आयडी आणि वापराची माहिती पाठवायची का?",
              "परवानगी द्या",
              "नको",
              "अ‍ॅनालिटिक्स बदला",
            ]
          : [
              "Allow Mixpanel to measure visits and clicks with a random browser ID?",
              "Allow",
              "Decline",
              "Analytics settings",
            ];
    /** @param {string} label @param {() => void} action */
    function button(label, action) {
      const b = document.createElement("button");
      b.type = "button";
      b.style.cssText =
        "border:1px solid #867d74;border-radius:24px;background:white;color:#302b28;font:inherit;cursor:pointer;padding:9px 16px";
      b.textContent = label;
      b.onclick = action;
      panel.append(b);
    }
    function ask() {
      panel.replaceChildren(notice);
      button(yes, () => choose("yes"));
      button(no, () => choose("no"));
    }
    /** @param {string} value */
    function choose(value) {
      try {
        const before = consent();
        localStorage.setItem(key, value);
        if (value === "no")
          for (const suffix of [".id", ".last", ".type", ".source"])
            localStorage.removeItem(key + suffix);
        if (before !== value) current = "";
        navigate();
      } catch {
        panel.remove();
      }
    }
    if (consent()) button(change, ask);
    else ask();
    const main = document.querySelector("main");
    const quick = document.querySelector("#explore");
    if (!consent() && quick) quick.after(panel);
    else if (!consent() && main) main.prepend(panel);
    else document.body.append(panel);
  }
  function navigate() {
    render();
    if (current === location.pathname) return;
    clearInterval(timer);
    current = location.pathname;
    if (!pageInfo() || consent() !== "yes") return;
    track("Page Viewed");
    if (pageInfo()?.article) {
      let seconds = 0;
      timer = window.setInterval(() => {
        if (document.visibilityState === "visible" && ++seconds >= 20) {
          clearInterval(timer);
          track("Article Engaged");
        }
      }, 1000);
    }
  }
  document.addEventListener(
    "click",
    (e) => {
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest("a");
      if (!link) return;
      if (link.hostname === "chat.whatsapp.com") track("WhatsApp Join Clicked");
      else if (
        ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(
          link.hostname,
        )
      )
        track("WhatsApp Link Clicked");
      else if (link.origin === location.origin) {
        if (link.hash === "#app" || /\/app\/?$/.test(link.pathname))
          track("App Preview Clicked");
        if (link.hash === "#community") track("Community Clicked");
        if (link.hash === "#launch") track("Launch Signup Clicked");
      }
    },
    true,
  );
  window.addEventListener("hg:signup", () => track("Launch Signup Completed"));
  window.addEventListener("hg:contribution", () =>
    track("Temple Suggestion Submitted"),
  );
  window.addEventListener("public:navigate", navigate);
  window.addEventListener("storage", (e) => {
    if (e.key === key) {
      current = "";
      navigate();
    }
  });
  navigate();
})();
