const icons = {
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  down: "M12 3v17m-7-7 7 7 7-7",
  court: "M2 8h20L12 2z M4 10v8m5-8v8m6-8v8m5-8v8M3 20h18M1 22h22M11 6h2",
  scales:
    "M12 2v19m-5 1h10M2 6l10-2 10 2M5 6l-4 9h8zM15 15l4-9 4 9zM1 15q4 6 8 0m6 0q4 6 8 0",
  book: "M12 6Q8 3 1.5 4v15Q8 18 12 21q4-3 10.5-2V4Q16 3 12 6v15 M5 8l4 1M5 12l4 1m6-4 4-1m-4 5 4-1",
  phone: "M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q-1 2-4 1Q5 18 3 7q-1-3 1-4Z",
};
const select = (s) => document.querySelector(s);
function add(parent, tag, text) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  parent.append(el);
  return el;
}
function icon(parent, name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", icons[name] || icons.book);
  svg.append(path);
  parent.prepend(svg);
}
function link(parent, title, url) {
  const a = add(parent, "a", title);
  a.href = url;
  return a;
}
document
  .querySelectorAll("[data-name]")
  .forEach((el) => (el.textContent = profile.name));
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => icon(el, el.dataset.icon));
select("#roles").textContent = profile.roles;
select("#bio").textContent = profile.bio;
select("#photo").src = profile.photo;
select("#photo").alt = "Portrait of " + profile.name;
select("#year").textContent = new Date().getFullYear();
for (const entry of profile.interests) {
  const card = add(select(".grid"), "article");
  icon(card, entry.icon);
  add(card, "h3", entry.title);
  add(card, "p", entry.text);
}
const menu = select("#menu");
for (const group of sections) {
  if (!group.items.length && !group.emptyMessage) continue;
  const section = add(select("#sections"), "section");
  section.id = group.id;
  section.className = "split";
  const tab = link(menu, group.menu || group.title, "#" + group.id);
  menu.insertBefore(tab, menu.querySelector(".outline"));
  add(section, "h2", group.title);
  const list = add(section, "div");
  if (!group.items.length) add(list, "p", group.emptyMessage);
  for (const item of group.items) {
    const row = add(list, "article");
    if (item.label) add(row, "small", item.label);
    const heading = add(row, "h3");
    if (item.url) link(heading, item.title + " ↗", item.url);
    else heading.textContent = item.title;
    if (item.text) add(row, "p", item.text);
  }
}
if (profile.email)
  icon(
    link(select("#direct"), profile.email, "mailto:" + profile.email),
    "mail",
  );
if (profile.phone)
  icon(
    link(
      select("#direct"),
      profile.phone,
      "tel:" + profile.phone.replace(/[^+0-9]/g, ""),
    ),
    "phone",
  );
for (const item of profile.links)
  link(select("#social"), item.title + " ↗", item.url);
const toggle = select("button");
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close ×" : "Menu ☰";
}
toggle.onclick = () => setMenu(!menu.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});
function fitMenu() {
  menu.classList.remove("compact");
  menu.classList.toggle(
    "compact",
    menu.scrollWidth + select(".brand").offsetWidth + 50 >
      select("header .bar").clientWidth,
  );
}
const tabs = [...menu.querySelectorAll("a")];
function highlight() {
  let current =
    tabs
      .filter((a) => select(a.hash).getBoundingClientRect().top <= 130)
      .pop() || tabs[0];
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2)
    current =
      tabs.find(
        (a) =>
          a.hash === location.hash &&
          select(a.hash).getBoundingClientRect().top >= 60,
      ) || tabs.at(-1);
  for (const a of tabs) {
    if (a === current) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  }
}
function layout() {
  fitMenu();
  highlight();
}
window.addEventListener("hashchange", highlight);
window.addEventListener("resize", layout);
window.addEventListener("scroll", highlight, { passive: true });
layout();
document.fonts.ready.then(() => {
  layout();
  const aliases = { "#interests": "research", "#writing": "publications" };
  const target = document.getElementById(
    aliases[location.hash] || location.hash.slice(1),
  );
  if (target) target.scrollIntoView();
});
