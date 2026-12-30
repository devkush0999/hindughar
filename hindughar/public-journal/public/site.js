const form = document.querySelector("#launch form");
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = form.querySelector("button"),
    out = form.querySelector("output");
  if (button.disabled) return;
  const fields = new FormData(form);
  button.disabled = true;
  out.textContent = "…";
  try {
    const res = await fetch("/api/launch/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: fields.get("email"),
        lang: document.documentElement.lang,
        consent: fields.has("consent"),
        website: fields.get("website"),
      }),
      signal: AbortSignal.timeout(18000),
    });
    if (!res.ok || !(await res.json()).ok) throw Error();
    form.reset();
    window.dispatchEvent(new Event("hg:signup"));
    out.textContent = form.dataset.success;
  } catch {
    out.textContent = form.dataset.fail;
  } finally {
    button.disabled = false;
  }
});
const menu = document.querySelector("header details");
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) menu.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu.open = false;
});
const section = document.querySelector(".stories");
async function stories() {
  const result = await fetch(section.dataset.feed, {
    signal: AbortSignal.timeout(12000),
  });
  if (!result.ok) return;
  const doc = new DOMParser().parseFromString(
    await result.text(),
    "application/xml",
  );
  const cards = [];
  for (const item of [...doc.querySelectorAll("item")].slice(0, 3)) {
    const url = new URL(item.querySelector("link").textContent);
    if (
      url.origin !== "https://hindughar.com" ||
      !/^\/(?:(?:hi|mr)\/)?blog\/[a-z0-9-]+\/$/.test(url.pathname)
    )
      continue;
    const card = document.createElement("a"),
      title = document.createElement("h3"),
      description = document.createElement("p");
    card.href = url.pathname;
    title.textContent = item.querySelector("title").textContent + " →";
    description.textContent = item.querySelector("description").textContent;
    card.append(title, description);
    cards.push(card);
  }
  if (cards.length) section.replaceChildren(...cards);
}
stories().catch(() => {});

const modal = document.querySelector("#story-dialog");
const story = modal.querySelector("form");
const field = (name) => story.elements.namedItem(name);
const places = document.querySelector(".places");
const heading = modal.querySelector("h2");
const thanks = modal.querySelector(".thanks");
const note = story.querySelector("output");
const question = story.querySelector("#question");
const updateCount = () => {
  story.querySelector("#limit").textContent =
    field("story").value.length + " / 1200";
};
let topic;
function contribute(place) {
  if (topic !== place || story.hidden) {
    story.reset();
    note.textContent = "";
    if (place) {
      field("temple").value = place.querySelector("b").textContent;
      field("village").value = place.querySelector("small").textContent;
      field("district").value = place.dataset.district;
      field("state").value = places.dataset.state;
    }
  }
  topic = place;
  story.hidden = false;
  thanks.hidden = true;
  heading.textContent = place
    ? heading.dataset.memory
    : heading.dataset.suggestTitle;
  question.textContent = place?.dataset.question || question.dataset.prompt;
  field("story").required = !!place;
  story.querySelector("#optional").hidden = !!place;
  updateCount();
  modal.showModal();
}
document
  .querySelectorAll("[data-suggest]")
  .forEach((b) => (b.onclick = () => contribute(null)));
for (const place of places.querySelectorAll("article"))
  place.querySelector("[data-memory]").onclick = () => contribute(place);
modal.querySelector(".close").onclick = () => modal.close();
thanks.querySelector('a[href="#launch"]').onclick = () => modal.close();
story.addEventListener("input", () => {
  updateCount();
  note.textContent = "";
  if (topic && field("temple").value !== topic.querySelector("b").textContent)
    question.textContent = question.dataset.prompt;
});
story.addEventListener("submit", async (e) => {
  e.preventDefault();
  const submit = story.querySelector("button");
  if (submit.disabled) return;
  const data = Object.fromEntries(new FormData(story));
  if (
    [
      "temple",
      "village",
      "district",
      "state",
      ...(topic ? ["story"] : []),
    ].some((k) => !data[k].trim())
  ) {
    note.textContent = story.dataset.invalid;
    return;
  }
  submit.disabled = true;
  note.textContent = "…";
  const current = topic;
  try {
    const res = await fetch(story.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        consent: field("consent").checked,
        kind: "temple",
        lang: document.documentElement.lang,
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (current !== topic) return;
    if (res.status === 400) {
      note.textContent = story.dataset.invalid;
      return;
    }
    if (!res.ok || !(await res.json()).ok) throw Error();
    story.hidden = true;
    thanks.hidden = false;
    window.dispatchEvent(new Event("hg:contribution"));
    heading.textContent = data.temple;
    thanks.focus();
    modal.scrollTop = 0;
  } catch {
    note.textContent = story.dataset.fail;
  } finally {
    submit.disabled = false;
  }
});

const nav = document.querySelector("nav");
const toggle = document.querySelector(".hamburger");
function changeMenu(open) {
  nav.classList.toggle("expanded", open);
  toggle.setAttribute("aria-expanded", String(open));
}
toggle.onclick = () => changeMenu(!nav.classList.contains("expanded"));
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) changeMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("expanded")) {
    changeMenu(false);
    toggle.focus();
  }
});
const tabs = [...document.querySelectorAll(".steps button")];
tabs.forEach(
  (tab) =>
    (tab.onclick = () => {
      for (const item of tabs) {
        item.setAttribute("aria-pressed", String(item === tab));
        document.getElementById(item.getAttribute("aria-controls")).hidden =
          item !== tab;
      }
    }),
);
const cards = [...places.querySelectorAll("article")];
const filters = [...document.querySelectorAll("[data-filter]")];
const finder = document.querySelector("#find");
const key = "hg.temples.v1";
const normalize = (s) =>
  s
    .normalize("NFKD")
    .replace(/\u093c/g, "")
    .toLowerCase()
    .trim();
function readList() {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return new Set(
      cards
        .map((c) => c.dataset.id)
        .filter((id) => Array.isArray(data) && data.includes(id)),
    );
  } catch {
    return new Set();
  }
}
let saved = readList(),
  filter = "0";
function update() {
  const words = normalize(finder.value).split(/\s+/);
  let count = 0;
  for (const c of cards) {
    const keep = saved.has(c.dataset.id);
    const haystack = normalize(
      [
        c.dataset.key,
        c.dataset.district,
        c.querySelector("b").textContent,
        c.querySelector("small").textContent,
      ].join(" "),
    );
    c.hidden =
      !(
        filter === "0" ||
        filter === c.dataset.area ||
        (filter === "3" && keep)
      ) || !words.every((w) => haystack.includes(w));
    if (!c.hidden) count++;
    c.querySelector(".save").setAttribute("aria-pressed", String(keep));
  }
  document.querySelector("#saved-count").textContent = saved.size;
  document.querySelector("#results").textContent = count + " / " + cards.length;
  document.querySelector("#no-results").hidden = count !== 0;
}
filters.forEach(
  (b) =>
    (b.onclick = () => {
      filter = b.dataset.filter;
      for (const f of filters) f.setAttribute("aria-pressed", String(f === b));
      if (filter === "0") finder.value = "";
      update();
    }),
);
finder.oninput = update;
window.addEventListener("storage", (e) => {
  if (e.key === key || !e.key) {
    saved = readList();
    update();
  }
});
const visit = document.querySelector("#visit"),
  date = visit.querySelector("input");
visit.querySelector(".close").onclick = () => visit.close();
let selectedPlace;
for (const card of cards) {
  card.querySelector(".save").onclick = () => {
    const id = card.dataset.id;
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    update();
    try {
      localStorage.setItem(key, JSON.stringify([...saved]));
    } catch {
      document.querySelector("#results").textContent = {
        hi: "इस बार सूची सिर्फ़ पेज खुला रहने तक रहेगी।",
        en: "Saved for this page only.",
        mr: "यादी फक्त हे पान उघडे असेपर्यंत राहील.",
      }[document.documentElement.lang];
    }
  };
  card.querySelector("[data-plan]").onclick = () => {
    selectedPlace = card;
    visit.querySelector("h2").textContent = card.querySelector("b").textContent;
    const now = new Date();
    date.min = new Date(+now - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    date.value = date.min;
    visit.showModal();
  };
}
update();
visit.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  const name = selectedPlace.querySelector("b").textContent;
  const start = date.value.replaceAll("-", "");
  const end = new Date(date.valueAsNumber + 86400000)
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "");
  const stamp =
    new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//HinduGhar//Visit//EN",
    "BEGIN:VEVENT",
    "UID:" + selectedPlace.dataset.id + "-" + start + "@hindughar.com",
    "DTSTAMP:" + stamp,
    "DTSTART;VALUE=DATE:" + start,
    "DTEND;VALUE=DATE:" + end,
    "SUMMARY:" + name,
    "LOCATION:" +
      selectedPlace.querySelector("small").textContent +
      " - " +
      selectedPlace.dataset.district,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const encoder = new TextEncoder();
  const ics =
    lines
      .map((line) => {
        let out = "",
          len = 0;
        for (const char of line) {
          const bytes = encoder.encode(char).length;
          if (len + bytes > 75) {
            out += "\r\n ";
            len = 1;
          }
          out += char;
          len += bytes;
        }
        return out;
      })
      .join("\r\n") + "\r\n";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([ics], { type: "text/calendar;charset=utf-8" }),
  );
  a.download = "HinduGhar-" + start + ".ics";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  visit.close();
};
