(() => {
  const lang = document.documentElement.lang;
  const t = (hi, en, mr) => ({ hi, en, mr })[lang];
  const $ = (s) => document.querySelector(s);
  const links = [...document.querySelectorAll(".hub-tabs a")];
  const sections = [...document.querySelectorAll(".hub-panel")];
  function activate(hash, scroll = true) {
    if (!links.some((a) => a.hash === hash)) return;
    for (const link of links) {
      if (link.hash === hash) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    for (const panel of sections) panel.hidden = "#" + panel.id !== hash;
    if (scroll) $("#explore").scrollIntoView({ block: "start" });
  }
  links.forEach((link) =>
    link.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      history.replaceState(null, "", link.hash);
      activate(link.hash);
    }),
  );
  window.addEventListener("hashchange", () => activate(location.hash));
  if (links.some((a) => a.hash === location.hash))
    requestAnimationFrame(() => activate(location.hash));
  const form = $("#events form");
  const get = (f, name) => f.elements.namedItem(name);
  const day = get(form, "day"),
    time = get(form, "time"),
    venue = get(form, "venue");
  const localDay = () =>
    new Date(Date.now() + 19800000).toISOString().slice(0, 10);
  day.min = localDay();
  day.max = "2099-12-31";
  const fmt = new Intl.DateTimeFormat(lang + "-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
  for (const c of document.querySelectorAll(".places article")) {
    const o = document.createElement("option");
    o.value =
      c.querySelector("b").textContent +
      ", " +
      c.querySelector("small").textContent;
    $("#venues").append(o);
  }
  function preview() {
    form.querySelector("output").textContent = "";
    const date =
      day.value && time.value
        ? new Date(day.value + "T" + time.value + ":00+05:30")
        : null;
    const name = get(form, "event").value;
    const when =
      date && Number.isFinite(+date)
        ? fmt.format(date) + " IST"
        : t("दिन और समय चुनें", "Choose date and time", "दिवस व वेळ निवडा");
    $(".invitation h3").textContent = name;
    $(".invitation .when").textContent = when;
    $(".invitation .where").textContent = venue.value.trim();
    time.setCustomValidity(
      date && +date <= Date.now()
        ? t("आने वाला समय चुनें", "Choose a future time", "पुढील वेळ निवडा")
        : "",
    );
    return { date, name, when };
  }
  function share(message) {
    window.open(
      "https://wa.me/?text=" + encodeURIComponent(message),
      "_blank",
      "noopener,noreferrer",
    );
  }
  form.oninput = preview;
  preview();
  form.onsubmit = (e) => {
    e.preventDefault();
    const { date, name, when } = preview();
    if (!form.reportValidity() || !date) return;
    if (e.submitter?.value === "calendar") {
      const stamp = (d) =>
        d.toISOString().slice(0, 19).replace(/[-:]/g, "") + "Z";
      const escape = (s) =>
        s.replace(/[\\;,]/g, "\\$&").replace(/[\r\n]/g, " ");
      downloadCalendar(
        [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//HinduGhar//Events//EN",
          "BEGIN:VEVENT",
          "UID:" + crypto.randomUUID() + "@hindughar.com",
          "DTSTAMP:" + stamp(new Date()),
          "DTSTART:" + stamp(date),
          "SUMMARY:" + escape(name),
          "LOCATION:" + escape(venue.value.trim()),
          "END:VEVENT",
          "END:VCALENDAR",
        ],
        day.value,
      );
      form.querySelector("output").textContent = t(
        "कैलेंडर फ़ाइल तैयार है। इसे खोलकर कार्यक्रम जोड़ें।",
        "Open the downloaded file to add the event.",
        "कार्यक्रम जोडण्यासाठी डाउनलोड केलेली फाइल उघडा.",
      );
    } else
      share(
        [
          $(".invitation strong").textContent,
          name,
          when,
          venue.value.trim(),
        ].join("\n"),
      );
  };
  for (const f of document.querySelectorAll("#local form,#seva form")) {
    const local = f.closest("section").id === "local";
    const area = get(f, "area"),
      other = get(f, "district"),
      output = f.querySelector("output");
    const paper = f.nextElementSibling;
    function draft() {
      other.disabled = !!area.value;
      other.parentElement.hidden = other.disabled;
      const district = area.value || other.value.trim();
      const topic = get(f, "topic").value;
      const lead = local
        ? t(
            "नमस्ते! क्या हमारे ज़िले से कोई यहाँ है?",
            "I’d like to meet people in my district",
            "मला माझ्या जिल्ह्यातील लोकांशी जोडायचे आहे",
          )
        : get(f, "intent").value === "offer"
          ? t("मैं सेवा के लिए उपलब्ध हूँ", "I can volunteer", "मी सेवेसाठी उपलब्ध आहे")
          : t("मुझे मदद चाहिए", "I need help", "मला मदत हवी आहे");
      const message = [district, lead, topic, get(f, "message").value.trim()]
        .filter(Boolean)
        .join("\n");
      paper.querySelector(".message-preview").textContent = message;
      if (local) paper.querySelector("button").hidden = !area.value;
      output.textContent = "";
      return message;
    }
    if (local)
      paper.querySelector("button").onclick = () => {
        $("#find").value = "";
        $('[data-filter="' + (area.selectedIndex + 1) + '"]').click();
        location.hash = "temples";
      };
    f.oninput = draft;
    draft();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const message = draft();
      if (e.submitter?.value === "copy") {
        try {
          await navigator.clipboard.writeText(message);
          output.textContent = t("कॉपी हो गया", "Copied", "कॉपी झाले");
        } catch {
          output.textContent = t(
            "झलक से संदेश चुनकर कॉपी करें",
            "Select the preview text to copy it",
            "झलकेतील मजकूर निवडून कॉपी करा",
          );
        }
      } else share(message);
    };
  }
  const chant = $("#chant"),
    round = $("#round"),
    beads = $("#beads"),
    minus = $("#back-one"),
    reset = $("#restart");
  const counts = new Map();
  const key = () => "hg.jaap.v1." + chant.value;
  function warning() {
    $("#jaap-note").textContent = t(
      "गिनती इस पेज तक रहेगी।",
      "Count available on this page only.",
      "मोजणी या पानापुरती राहील.",
    );
  }
  function count() {
    if (!counts.has(key())) {
      let n = 0;
      try {
        n = Number(localStorage.getItem(key()));
      } catch {
        warning();
      }
      counts.set(key(), Number.isSafeInteger(n) && n >= 0 ? n : 0);
    }
    return counts.get(key());
  }
  function draw() {
    const n = count(),
      size = Number(round.value),
      progress = n % size || (n ? size : 0);
    $(".practice h3").textContent = chant.selectedOptions[0].textContent;
    beads.style.setProperty("--turn", progress / size + "turn");
    beads.querySelector("b").textContent = progress + " / " + size;
    $(".practice p").textContent =
      t("कुल जाप", "Total chants", "एकूण जप") +
      " " +
      n +
      "  ·  " +
      t("पूरे चक्र", "Rounds completed", "पूर्ण फेऱ्या") +
      " " +
      Math.floor(n / size);
    minus.disabled = reset.disabled = n === 0;
  }
  function change(n) {
    counts.set(key(), n);
    try {
      localStorage.setItem(key(), String(n));
    } catch {
      warning();
    }
    draw();
  }
  chant.onchange = round.onchange = draw;
  beads.onclick = () => change(count() + 1);
  minus.onclick = () => change(Math.max(0, count() - 1));
  reset.onclick = () => {
    if (
      confirm(
        t(
          "इस नाम की गिनती शून्य करें?",
          "Reset this chant’s count?",
          "या नामाची मोजणी शून्य करायची?",
        ),
      )
    )
      change(0);
  };
  window.addEventListener("storage", (e) => {
    if (!e.key || e.key.startsWith("hg.jaap.v1.")) {
      counts.clear();
      draw();
    }
  });
  draw();
})();
