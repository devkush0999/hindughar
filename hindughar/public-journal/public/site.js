const form = document.querySelector("form");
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
