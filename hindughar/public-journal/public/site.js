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
      field("district").value = places.dataset.district;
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
document.querySelector("[data-suggest]").onclick = () => contribute(null);
for (const place of places.querySelectorAll("button"))
  place.onclick = () => contribute(place);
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
