// Прототип раздела «Плагины» Пикабу Нейро — по ТЗ и макету Figma «Плагины» (копия «по порядку»).
// Без сборки: роутинг по hash, состояние в памяти + localStorage (если доступен).
"use strict";

/* ---------- иконки (линейные 24×24) ---------- */
const P = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
  more: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  chat: '<path d="M5 18.5V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8.5z"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  bot: '<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 4v3M9 13h.01M15 13h.01"/>',
  image: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m20 15-4-4-9 9"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  file: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z"/><path d="M14 3.5V8h4"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/>',
  trash: '<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>',
  off: '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>',
  cancel: '<circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6M15 9l-6 6"/>',
  send: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  server: '<rect x="4" y="4" width="16" height="7" rx="2"/><rect x="4" y="13" width="16" height="7" rx="2"/><path d="M8 7.5h.01M8 16.5h.01"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .9-1 1.6v.4M12 16.6h.01"/>',
};
const ico = (n) => `<i data-ico="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg></i>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- данные ---------- */
const CATS = ["Документы и файлы", "Почта и календарь", "Разработка", "Работа с текстом", "Инструменты Пикабу", "Свои плагины"];
const PERM = {
  read: ["Поиск по файлам", "Находит документы по названию и содержимому."],
  doc: ["Чтение документов", "Читает найденный файл, чтобы ответить на вопрос или пересказать."],
  ro: ["Только чтение", "Ничего не меняет, не удаляет и не отправляет."],
  mail: ["Чтение писем", "Ищет письма и пересказывает длинные цепочки."],
  draft: ["Черновики", "Готовит ответ, но отправляет только после вашего подтверждения."],
  cal: ["Календарь", "Видит события и свободное время, без изменения встреч."],
  repo: ["Репозитории", "Читает задачи, обсуждения и изменения в выбранных проектах."],
  pikabu: ["Публичные данные Пикабу", "Посты и комментарии, открытые всем. Личные данные не нужны."],
  none: ["Без доступа к аккаунтам", "Работает только с текстом, который вы отправили в чат."],
};
const PLUGINS = [
  { id: "razbor-posta", name: "Разбор поста", c: "#5b4fd6", g: "Р", cat: "Инструменты Пикабу", d: "Кратко пересказывает пост, выделяет главные аргументы и собирает разные мнения из комментариев.", perm: ["pikabu"], prov: "Пикабу", q: ["Разбери этот пост по ссылке", "Какие мнения в комментариях?", "Перескажи пост в трёх пунктах"] },
  { id: "poisk-pikabu", name: "Поиск по Пикабу", c: "#3f57c9", g: "П", cat: "Инструменты Пикабу", d: "Находит посты и обсуждения по теме. Помогает быстро собрать ссылки и понять, с чего начать.", perm: ["pikabu"], prov: "Пикабу", q: ["Найди посты про ремонт в хрущёвке", "Что пишут про отпуск на Алтае?", "Собери лучшие посты недели про котов"] },
  { id: "typograf", name: "Типограф", c: "#7a4ec9", g: "Т", cat: "Работа с текстом", d: "Исправляет кавычки, тире и пробелы, чтобы текст был аккуратным и готовым к публикации.", perm: ["none"], prov: "Пикабу", q: ["Причеши текст по типографике", "Поставь правильные кавычки и тире", "Проверь неразрывные пробелы"] },
  { id: "google-drive", name: "Google Диск", c: "#1f8f5f", g: "G", cat: "Документы и файлы", d: "Ищет документы в подключённых папках и помогает извлечь из файлов нужную информацию.", perm: ["read", "doc", "ro"], prov: "Google LLC", acc: true, q: ["Найди на Диске презентацию по проекту", "Кратко перескажи последний отчёт", "Собери главные выводы из документов по проекту"], conn: true },
  { id: "yandex-mail", name: "Яндекс Почта", c: "#e8a020", g: "Я", cat: "Почта и календарь", d: "Находит нужные письма, кратко пересказывает длинные цепочки и готовит черновики ответов.", perm: ["mail", "draft"], prov: "Яндекс", acc: true, q: ["Что важного пришло за неделю?", "Перескажи переписку с бухгалтерией", "Подготовь вежливый ответ на последнее письмо"] },
  { id: "calendar", name: "Календарь", c: "#3e7fd9", g: "К", cat: "Почта и календарь", d: "Показывает ближайшие встречи и помогает найти свободное время между событиями.", perm: ["cal", "ro"], prov: "Яндекс", acc: true, q: ["Что у меня завтра?", "Найди свободный час на этой неделе", "Сколько встреч в пятницу?"] },
  { id: "pdf", name: "Разбор PDF", c: "#c24e5d", g: "PDF", cat: "Документы и файлы", d: "Обобщает содержание PDF, выделяет ключевые выводы и отвечает на вопросы по документу.", perm: ["doc"], prov: "Пикабу", q: ["Выдели главное из этого PDF", "Какие цифры в отчёте самые важные?", "Сделай краткое резюме на страницу"] },
  { id: "github", name: "GitHub", c: "#3a3f58", g: "GH", cat: "Разработка", d: "Находит задачи и обсуждения в репозиториях, чтобы быстро понять контекст изменений.", perm: ["repo", "ro"], prov: "GitHub, Inc.", acc: true, q: ["Что поменялось в проекте за неделю?", "Найди открытые задачи с меткой bug", "Перескажи обсуждение последнего pull request"] },
  { id: "notion", name: "Notion", c: "#2b2b33", g: "N", cat: "Документы и файлы", d: "Ищет заметки, страницы и материалы команды в рабочем пространстве Notion прямо из чата.", perm: ["read", "doc", "ro"], prov: "Notion Labs", acc: true, q: ["Найди заметки со встречи по запуску", "Что лежит в базе знаний про онбординг?", "Перескажи страницу с планом на квартал"], conn: true },
  { id: "fact-check", name: "Проверка фактов", c: "#2f6fa8", g: "✓", cat: "Инструменты Пикабу", d: "Помогает проверить утверждения из поста, найти источники и разобраться, на чём основаны выводы.", perm: ["pikabu"], prov: "Пикабу", q: ["Проверь факты в этом посте", "Есть ли источники у этого утверждения?", "Что здесь похоже на фейк?"], tool: true },
  { id: "translate", name: "Перевод", c: "#5a6bd8", g: "A", cat: "Работа с текстом", d: "Переводит тексты и сохраняет стиль: от комментария до длинной статьи.", perm: ["none"], prov: "Пикабу", q: ["Переведи на английский", "Сделай перевод проще и короче", "Как это сказать по-немецки?"] },
  { id: "yandex-disk", name: "Яндекс Диск", c: "#e0b21b", g: "ЯД", cat: "Документы и файлы", d: "Ищет файлы на Яндекс Диске и пересказывает документы, таблицы и презентации.", perm: ["read", "doc", "ro"], prov: "Яндекс", acc: true, q: ["Найди договор с подрядчиком", "Что в последней таблице с бюджетом?", "Перескажи презентацию с планёрки"] },
  { id: "summary", name: "Краткий пересказ", c: "#4a6fd6", g: "К", cat: "Работа с текстом", d: "Сжимает длинный текст до главного: тезисы, выводы и что сделать дальше.", perm: ["none"], prov: "Пикабу", q: ["Перескажи текст в пяти пунктах", "Какие тут главные выводы?", "Сделай TL;DR в одно предложение"] },
  { id: "rewrite", name: "Рерайт", c: "#8a55d0", g: "Rw", cat: "Работа с текстом", d: "Переписывает текст проще, короче или в другом тоне — от официального до дружеского.", perm: ["none"], prov: "Пикабу", q: ["Перепиши проще", "Сделай текст короче вдвое", "Перепиши в дружеском тоне"] },
  { id: "video-summary", name: "Пересказ видео", c: "#d04a6a", g: "▶", cat: "Работа с текстом", d: "Пересказывает видео из поста по субтитрам и отмечает, на какой минуте главное.", perm: ["pikabu"], prov: "Пикабу", q: ["О чём это видео?", "На какой минуте главное?", "Выпиши рецепт из видео"] },
  { id: "jira", name: "Jira", c: "#2f6fd6", g: "J", cat: "Разработка", d: "Находит задачи и спринты, пересказывает обсуждения в тикетах.", perm: ["repo", "ro"], prov: "Atlassian", acc: true, q: ["Какие задачи на мне в спринте?", "Перескажи обсуждение в задаче", "Что блокирует релиз?"] },
  { id: "gitlab", name: "GitLab", c: "#d0602d", g: "GL", cat: "Разработка", d: "Ищет задачи, мерж-реквесты и вики в проектах GitLab.", perm: ["repo", "ro"], prov: "GitLab Inc.", acc: true, q: ["Какие задачи на мне?", "Что в последнем merge request?", "Найди страницу вики про деплой"] },
];
// «Популярные» — 14, как в макете: на ДВ видно 8, остальные листаются стрелками ‹ ›; значок ↗ ведёт на страницу подборки
const POPULAR = ["razbor-posta", "poisk-pikabu", "typograf", "google-drive", "yandex-mail", "calendar", "pdf", "github", "notion", "yandex-disk", "summary", "fact-check", "translate", "rewrite"];
const PER = 8;
const SETS = {
  popular: ["Популярные плагины", () => POPULAR],
  connectors: ["Коннекторы", () => PLUGINS.filter((p) => p.conn).map((p) => p.id)],
  pikabu: ["Инструменты Пикабу", () => PLUGINS.filter((p) => p.tool).map((p) => p.id)],
  more: ["Ещё плагины", () => PLUGINS.filter((p) => !POPULAR.includes(p.id) && !p.conn && !p.tool).map((p) => p.id)],
  own: ["Свои плагины", () => S.own.map((p) => p.id)],
};
// 30.11: верхняя подборка — «по темам»: стрелки ‹ › переключают тему, показываются только плагины этой темы
const THEME_SLUG = { "Документы и файлы": "docs", "Почта и календарь": "mail", "Разработка": "dev", "Работа с текстом": "text", "Инструменты Пикабу": "pikabu-tools" };
for (const [c, k] of Object.entries(THEME_SLUG)) SETS[k] = [c, () => PLUGINS.filter((p) => p.cat === c).map((p) => p.id)];
const THEMES = ["popular", ...Object.values(THEME_SLUG)];

/* ---------- состояние ---------- */
const KEY = "neuro-plugins-v2";
// 30.11: сценарий гостя пока убран (Аня уточняет) — прототип сразу как для вошедшего
const fresh = () => ({ auth: "user", net: "ok", connected: ["typograf", "calendar"], expired: ["calendar"], own: [], seeded: true });
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) S = { ...fresh(), ...s, auth: "user" }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ui = { tab: "all", cat: "all", q: "", drop: null, loaded: false, mcp: { url: "", st: "form" }, pg: {} };
let pending = null;

const all = () => [...PLUGINS, ...S.own];
const byId = (id) => all().find((p) => p.id === id);
const isOn = (p) => S.connected.includes(p.id) || p.own;
const isExp = (p) => S.expired.includes(p.id);
const pi = (p, l) => `<span class="pi${l ? " pi--l" : ""}" style="background:${p.c}">${esc(p.g)}</span>`;

/* ---------- роутинг ---------- */
const go = (h) => { location.hash = h; };
function route() {
  const h = location.hash.replace(/^#/, "") || "/plugins";
  const [path, qs] = h.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(qs || "");
  closeLayer(); ui.drop = null;
  document.querySelector(".app").classList.remove("side-open");
  renderSide(parts);
  const m = document.getElementById("main");
  if (parts[0] === "chat") m.innerHTML = vChat(params);
  else if (parts[0] === "plugins" && parts[1] === "mcp") m.innerHTML = vMcp();
  else if (parts[0] === "plugins" && parts[1] === "s" && parts[2]) m.innerHTML = vSet(parts[2]);
  else if (parts[0] === "plugins" && parts[1]) m.innerHTML = vPage(decodeURIComponent(parts[1]));
  else { m.innerHTML = vCatalog(); bootCatalog(); }
  window.scrollTo(0, 0);
  sync();
}
window.addEventListener("hashchange", route);

/* ---------- боковое меню ---------- */
function renderSide(parts) {
  const on = (k) => (parts[0] === k || (k === "plugins" && !parts[0]) ? " is-on" : "");
  document.getElementById("side").innerHTML = `
    <a href="#/plugins" class="logo"><img src="assets/happy.svg" alt="" /><span>пикабу<b>НЕЙРО</b></span></a>
    <nav class="nav">
      <a href="#/chat">${ico("plus")}Новый чат</a>
      <a data-act="soon">${ico("bot")}Ассистенты</a>
      <a href="#/plugins" class="${on("plugins").trim()}">${ico("grid")}Плагины</a>
      <a data-act="soon">${ico("image")}Изображения</a>
      <a data-act="soon">${ico("video")}Видео</a>
    </nav>
    ${S.auth === "user" ? `<div class="side__title">Недавние</div>
      <a class="side__chat" href="#/chat?p=google-drive&q=${encodeURIComponent("Найди на Диске презентацию по проекту")}">Презентация по проекту</a>
      <a class="side__chat" data-act="soon">Расскажи про пост пикабу от 2021 года</a>` : ""}
    <div class="side__foot">
      <div class="pro"><b>Генерируй больше</b><small>Осталось 100 токенов</small><button class="btn" data-act="soon">Подключить ПРО</button></div>
      ${S.auth === "user" ? `<a class="me" data-act="soon"><span class="me__ava"></span>AnsiaBilson</a>` : `<button class="btn btn--2" data-act="login">Войти</button>`}
    </div>`;
}

/* ---------- каталог ---------- */
function vCatalog() {
  return `<h1 class="h1">Плагины</h1>
  <div class="bar">
    <div class="tabs"><button data-tab="all">Все</button><button data-tab="my">Мои плагины</button></div>
    <div class="plus-wrap" style="position:relative"><button class="ibtn ibtn--fill" data-act="plus" aria-label="Добавить свой плагин">${ico("plus")}</button><div id="plusDrop"></div></div>
    <div class="bar__tools">
      <div style="position:relative"><button class="select" data-act="cats"><span id="catLabel"></span>${ico("down")}</button><div id="catDrop"></div></div>
      <label class="search">${ico("search")}<input id="q" placeholder="Поиск" autocomplete="off" /><button class="x" data-act="clear-q" hidden>${ico("x")}</button></label>
    </div>
  </div>
  <div id="list"></div>`;
}
function bootCatalog() {
  const q = document.getElementById("q");
  q.value = ui.q;
  q.addEventListener("input", () => { ui.q = q.value; renderList(); });
  if (!ui.loaded && S.net === "ok") {
    document.getElementById("list").innerHTML = `<div class="grid">${"<div class='skel'></div>".repeat(6)}</div>`;
    setTimeout(() => { ui.loaded = true; if (document.getElementById("list")) renderList(); }, 650);
  } else renderList();
}
function renderList() {
  const box = document.getElementById("list");
  if (!box) return;
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("is-on", b.dataset.tab === ui.tab));
  document.getElementById("catLabel").textContent = ui.cat === "all" ? "Все категории" : ui.cat;
  document.querySelector("[data-act=clear-q]").hidden = !ui.q;
  if (S.net === "fail") { box.innerHTML = empty("sad", "Не получилось загрузить плагины", "Проверьте интернет и попробуйте ещё раз. Подключённые плагины продолжают работать в чате.", [["Обновить", "retry", 1]]); return; }
  const q = ui.q.trim().toLowerCase();
  let items = all().filter((p) => (ui.cat === "all" || (ui.cat === "Свои плагины" ? p.own : p.cat === ui.cat)) && (!q || (p.name + " " + p.d).toLowerCase().includes(q)));
  if (ui.tab === "my") {
    if (S.auth === "guest") { box.innerHTML = empty("sad", "Войдите, чтобы увидеть свои плагины", "Здесь будут плагины, которые вы подключили, и ваши MCP-серверы.", [["Войти", "login", 1], ["Смотреть каталог", "tab-all"]]); return; }
    items = items.filter(isOn);
    if (!items.length) {
      box.innerHTML = q || ui.cat !== "all" ? emptySearch() : empty("happy", "У вас пока нет плагинов", "Подключите плагин из каталога — и он появится здесь. Можно добавить и свой MCP-сервер.", [["Смотреть каталог", "tab-all", 1], ["Подключить MCP-сервер", "mcp"]]);
      return;
    }
    box.innerHTML = `<div class="grid">${items.map(card).join("")}</div>`;
    return;
  }
  if (!q && ui.cat === "all") {
    // 30.11: листание по 8 внутри подборки, высота блока постоянная (темы-переключатель отменён)
    box.innerHTML = ["popular", "connectors", "pikabu", "more", "own"].map(secHtml).join("");
    return;
  }
  box.innerHTML = items.length ? `<div class="sec__h">${q ? "Найдено" : esc(ui.cat)} <small>${items.length}</small></div><div class="grid">${items.map(card).join("")}</div>` : emptySearch();
}
const emptySearch = () => empty("sad", ui.q ? `По запросу «${esc(ui.q.trim())}» ничего не нашли` : "В этой категории пока пусто", "Проверьте название или подключите сервис сами — через свой MCP-сервер.", [["Подключить MCP-сервер", "mcp", 1], ["Сбросить поиск", "reset-filter"]]);
// подборка на вкладке «Все»: заголовок, число, ↗ на страницу подборки, ‹ › листание по 8 (ДВ — по наведению)
function secHtml(key) {
  const [title, ids] = SETS[key];
  const list = ids().map(byId).filter(Boolean);
  if (!list.length) return "";
  const pages = Math.ceil(list.length / PER);
  const pg = Math.min(ui.pg[key] || 0, pages - 1);
  // всегда ровно 8: последняя страница — последние 8 плагинов подборки, без пустот
  const start = Math.min(pg * PER, Math.max(0, list.length - PER));
  const shown = list.slice(start, start + PER);
  const nav = pages > 1 ? `<div class="sec__nav"><span class="sec__pos">${pg + 1} / ${pages}</span><button class="ibtn" data-page="${key}" data-d="-1" ${pg === 0 ? "disabled" : ""} aria-label="Назад">${ico("left")}</button><button class="ibtn" data-page="${key}" data-d="1" ${pg === pages - 1 ? "disabled" : ""} aria-label="Дальше">${ico("right")}</button></div>` : "";
  return `<section class="sec" data-sec="${key}"><div class="sec__h"><h2>${title}</h2><small>${list.length}</small><a class="ibtn sec__link" href="#/plugins/s/${key}" title="Все ${title.toLowerCase()}" aria-label="Открыть подборку «${title}»">${ico("ext")}</a>${nav}</div>
    <div class="grid${pages > 1 ? " grid--paged" : ""}">${shown.map(card).join("")}</div>${pages > 1 ? `<a class="sec__all" href="#/plugins/s/${key}">Все ${list.length} ${ico("right")}</a>` : ""}</section>`;
}
function themeHtml() {
  const i = ui.theme || 0, key = THEMES[i];
  const [title, ids] = SETS[key];
  const list = ids().map(byId).filter(Boolean);
  const nav = `<div class="sec__nav"><span class="sec__pos">${i + 1} / ${THEMES.length}</span><button class="ibtn" data-theme="-1" ${i === 0 ? "disabled" : ""} aria-label="Предыдущая тема">${ico("left")}</button><button class="ibtn" data-theme="1" ${i === THEMES.length - 1 ? "disabled" : ""} aria-label="Следующая тема">${ico("right")}</button></div>`;
  return `<section class="sec sec--theme" data-sec="theme"><div class="sec__h"><h2>${title}</h2><small>${list.length}</small><a class="ibtn sec__link" href="#/plugins/s/${key}" title="Все: ${title}" aria-label="Открыть подборку «${title}»">${ico("ext")}</a>${nav}</div>
    <div class="grid">${list.slice(0, PER).map(card).join("")}</div>${list.length > 4 ? `<a class="sec__all" href="#/plugins/s/${key}">Все ${list.length} ${ico("right")}</a>` : ""}</section>`;
}
function vSet(key) {
  const s = SETS[key];
  if (!s) return vPage("__none__");
  const list = s[1]().map(byId).filter(Boolean);
  return `<nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>${s[0]}</span></nav><div class="sec__h sec__h--page"><h1 class="h1">${s[0]}</h1><small>${list.length}</small></div><div class="grid">${list.map(card).join("")}</div>`;
}
function menuItems(p) {
  const exp = isExp(p);
  return (exp ? `<button class="ico-row" data-connect="${p.id}">${ico("chat")}Попробовать сейчас</button>` : `<button class="ico-row" data-chat="${p.id}">${ico("chat")}Попробовать сейчас</button>`) +
    `<button class="ico-row" data-open="${p.id}">${ico("gear")}Настройки</button>` +
    `<button class="ico-row danger" data-act="do-off" data-id="${p.id}">${ico("cancel")}Отключить</button>`;
}
function card(p) {
  const on = isOn(p), exp = isExp(p);
  // 30.11: подключённый (и свой) — «⋯» с меню, как в макете; не подключён — «+». Бейджей нет.
  const act = on ? `<button class="ibtn" data-cardmenu="${p.id}" title="Ещё" aria-label="Действия: ${esc(p.name)}">${ico("more")}</button><div class="card__menu"></div>` : `<button class="ibtn" data-connect="${p.id}" title="Подключить" aria-label="Подключить ${esc(p.name)}">${ico("plus")}</button>`;
  return `<article class="card" data-open="${p.id}">${pi(p)}<div><div class="card__t">${esc(p.name)}</div><div class="card__d">${esc(p.d)}</div></div><div class="card__act">${act}</div></article>`;
}
function empty(m, t, d, btns = []) {
  return `<div class="empty"><img src="assets/${m}.svg" alt="" /><h3>${t}</h3><p>${d}</p><div class="empty__btns">${btns.map(([l, a, p]) => `<button class="btn ${p ? "" : "btn--2"}" data-act="${a}">${l}</button>`).join("")}</div></div>`;
}

/* ---------- страница плагина ---------- */
function vPage(id) {
  const p = byId(id);
  const crumbs = (n) => `<nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>${esc(n)}</span></nav>`;
  if (!p) return crumbs("Не найден") + empty("sad", "Такого плагина нет", "Возможно, его убрали из каталога или в ссылке ошибка.", [["Все плагины", "to-catalog", 1]]);
  const on = isOn(p), exp = isExp(p);
  let act;
  if (p.own) act = `<button class="btn" data-chat="${p.id}">${ico("chat")}Открыть чат</button><button class="ibtn ibtn--fill" data-act="page-menu" aria-label="Ещё">${ico("more")}</button>`;
  else if (exp) act = `<button class="btn" data-connect="${p.id}">Переподключить</button><button class="ibtn ibtn--fill" data-act="page-menu" aria-label="Ещё">${ico("more")}</button>`;
  else if (on) act = `<button class="btn" data-chat="${p.id}">${ico("chat")}Попробовать в чате</button><button class="ibtn ibtn--fill" data-act="page-menu" aria-label="Ещё">${ico("more")}</button>`;
  else act = `<button class="btn" data-connect="${p.id}">Подключить</button>`;
  const perms = (p.perm || []).map((k) => PERM[k]).filter(Boolean);
  return `${crumbs(p.name)}
  <div class="phead">${pi(p, 1)}<div><h1>${esc(p.name)}</h1><div class="phead__sub">${esc(p.own ? "Свой MCP-сервер" : p.cat)}${on && !exp && !p.own ? ' · <span style="color:var(--ok)">подключён</span>' : ""}</div></div>
    <div class="phead__act">${act}<div id="pageDrop"></div></div></div>
  ${exp ? `<div class="warn">${ico("warn")}<span>Доступ к сервису ${esc(p.name)} истёк. Переподключите плагин — без этого Нейро не сможет им пользоваться.</span></div>` : ""}
  <section class="banner">
    <div class="banner__l"><img src="assets/happy.svg" alt="" /><div><h2>Попробуйте в чате</h2><p>Выберите запрос — он откроется в чате${on && !exp ? "" : " после подключения"}</p></div></div>
    <div class="prompts">${p.q.map((t, i) => `<button class="prompt" data-prompt="${p.id}" data-i="${i}"><span>${esc(t)}</span>${ico("right")}</button>`).join("")}</div>
  </section>
  ${on && p.acc && !exp ? `<div class="blk"><h3>Подключённый аккаунт</h3><div class="acc"><span class="me__ava"></span><div>anna@example.com<small>Подключено сегодня</small></div></div></div>` : ""}
  <div class="blk"><h3>О плагине</h3><p>${esc(p.long || p.d)}${p.acc && !on ? " Для подключения войдите в аккаунт сервиса — Нейро получит только те права, что перечислены ниже." : ""}</p></div>
  <div class="blk"><h3>К чему плагин получает доступ</h3><ul class="perm">${perms.map(([t, d], i) => `<li>${ico(i === perms.length - 1 && t === "Только чтение" ? "lock" : "eye")}<div><b>${t}</b><span>${d}</span></div></li>`).join("")}</ul></div>
  <div class="blk"><h3>Информация</h3><dl class="info">
    <div><dt>${p.own ? "Адрес сервера" : "Провайдер данных"}</dt><dd>${esc(p.own ? p.url : p.prov)}</dd></div>
    <div><dt>Категория</dt><dd>${esc(p.own ? "Свои плагины" : p.cat)}</dd></div>
    <div><dt>Версия</dt><dd>${p.own ? "по данным сервера" : "1.0 · обновлено 20.11.2026"}</dd></div>
    ${p.own ? "" : `<div><dt>Поддержка</dt><dd>${esc(p.prov)}</dd></div><div><dt>Правила сервиса</dt><dd><a style="color:var(--accent)">Политика конфиденциальности ↗</a></dd></div>`}
  </dl></div>`;
}

/* ---------- свой MCP ---------- */
function vMcp() {
  if (S.auth === "guest") return `<nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>Свой MCP-сервер</span></nav>` + empty("sad", "Войдите, чтобы подключить свой сервер", "Свои MCP-серверы видны только вам и работают в ваших чатах.", [["Войти", "login", 1], ["Все плагины", "to-catalog"]]);
  const m = ui.mcp;
  const busy = m.st === "check" || m.st === "connecting";
  let status = "";
  if (m.st === "check") status = `<div class="status"><span class="spin"></span>Проверяем, доступен ли сервер…</div>`;
  if (m.st === "error") status = `<div class="status status--err">${ico("warn")}Не удалось подключиться к серверу. Проверьте адрес или попробуйте ещё раз.</div>`;
  const preview = m.st === "preview" || m.st === "connecting" ? `<div class="status status--ok">${ico("check")}Сервер доступен</div>
    <div class="preview"><span class="pi" style="background:#4e5bff">Б</span><div><b>База команды</b><div style="color:var(--muted);font-size:13px">Ищет документы команды и кратко пересказывает найденное.</div>
    <ul><li>search_docs — поиск по документам</li><li>read_doc — чтение документа</li></ul></div></div>
    <div class="row"><button class="btn" data-act="mcp-connect" ${busy ? "disabled" : ""}>${m.st === "connecting" ? '<span class="spin"></span>Подключаем…' : "Подключить"}</button><button class="btn btn--2" data-act="mcp-back">Изменить адрес</button></div>` : "";
  return `<nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>Свой MCP-сервер</span></nav>
  <div class="form"><h1 class="h1">Подключить MCP-сервер</h1>
    <p>Введите адрес своего MCP-сервера. Мы проверим, что он отвечает, и покажем, какие инструменты он даёт Нейро. Подключение видно только вам.</p>
    <div class="field ${m.st === "error" || m.st === "bad" ? "is-err" : ""}"><label for="mcpUrl">Адрес MCP-сервера</label><input id="mcpUrl" placeholder="https://mcp.example.com/mcp" value="${esc(m.url)}" ${m.st === "preview" || busy ? "disabled" : ""} />
      <small>${m.st === "bad" ? "Адрес должен начинаться с https://" : "Подсказка для теста: адрес со словом «error» покажет ошибку сервера"}</small></div>
    ${status}${preview || `<div class="row"><button class="btn" data-act="mcp-check" ${busy ? "disabled" : ""}>Проверить сервер</button><button class="btn btn--2" data-act="to-catalog">Отмена</button></div>`}
  </div>`;
}

/* ---------- чат ---------- */
function vChat(params) {
  const p = byId(params.get("p") || "");
  const q = params.get("q") || "";
  const msgs = p && q ? [userMsg(p, q), aiMsg(p, q)].join("") : `<div class="empty"><img src="assets/happy.svg" alt="" /><h3>О чём сегодня поболтаем?</h3><p>Напишите вопрос или подключите плагин, чтобы Нейро работал с вашими сервисами.</p></div>`;
  const chips = [...S.connected.filter((id) => !S.expired.includes(id)), ...S.own.map((o) => o.id)].slice(0, 4).map(byId).filter(Boolean);
  return `<div class="chat"><div class="chat__msgs" id="msgs">${msgs}</div>
    <div class="composer">${chips.length ? `<div class="chips">${chips.map((c) => `<button class="chip" data-chip="${c.id}">${pi(c)}${esc(c.name)}</button>`).join("")}</div>` : ""}
      <div class="composer__row"><textarea id="ask" rows="1" placeholder="Спросить Пикабу Нейро…"></textarea><button class="ibtn ibtn--fill is-on" data-act="send" aria-label="Отправить">${ico("send")}</button></div></div>
    <div class="note">Прототип: ответы Нейро — примеры. ИИ может ошибаться. Проверяйте важную информацию.</div></div>`;
}
const userMsg = (p, q) => `<div class="msg-u">${p ? `<span class="chip">${pi(p)}${esc(p.name)}</span> ` : ""}${esc(q)}</div>`;
function aiMsg(p, q) {
  let body = `<div>Готово. Использую плагин «${esc(p ? p.name : "")}». Вот что нашлось по запросу «${esc(q)}».</div>`;
  if (p && (p.id === "google-drive" || p.id === "notion" || p.own)) body = `<div>Нашла 2 файла в папке «Проект Q4»:</div><div class="file">${ico("file")}<div>Презентация_Q4.pptx<small>изменён вчера</small></div></div><div class="file">${ico("file")}<div>Итоги_квартала.pdf<small>3 дня назад</small></div></div><div>Открыть или пересказать какой-то из них?</div>`;
  return `<div class="msg-a"><img src="assets/happy.svg" alt="" /><div class="msg-a__b">${body}</div></div>`;
}

/* ---------- слой: модалки, меню ---------- */
const layer = () => document.getElementById("layer");
function modal(html, sheet = true) {
  layer().innerHTML = `<div class="ovl ${sheet ? "is-sheet" : ""}" data-ovl><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
}
function closeLayer() { layer().innerHTML = ""; }
function needLogin(then, what = "подключить плагин") {
  pending = then;
  modal(`<div class="modal__c" style="display:flex;flex-direction:column;gap:12px"><img src="assets/happy.svg" alt="" style="width:72px;height:72px" />
    <h3>Войдите, чтобы ${what}</h3><p>Каталог и страницы плагинов открыты всем. Подключать и пользоваться плагинами можно после входа в Нейро.</p></div>
    <div class="modal__btns"><button class="btn" data-act="do-login">Войти</button><button class="btn btn--2" data-act="close">Отмена</button></div>
    <small style="text-align:center">После входа вернём вас сюда и продолжим</small>`);
}
function connect(p, after) {
  if (S.auth === "guest") return needLogin(() => connect(p, after), `подключить ${p.name}`);
  const perms = (p.perm || []).map((k) => PERM[k]).filter(Boolean);
  modal(`<div class="modal__h">${pi(p)}<h3>${isExp(p) ? "Переподключить" : "Подключить"} ${esc(p.name)}</h3><button class="ibtn" data-act="close" aria-label="Закрыть">${ico("x")}</button></div>
    <dl>${perms.map(([t, d]) => `<b>${t}</b><span>${d}</span>`).join("")}</dl>
    ${p.acc ? `<small>Откроется окно ${esc(p.prov)} — войдите и разрешите доступ.</small>` : ""}
    <div class="modal__btns"><button class="btn" data-act="do-connect" data-id="${p.id}">Подключить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  pending = after || null;
}
function toast(t) {
  const el = document.getElementById("toast");
  el.innerHTML = `${ico("check")}${t}`;
  el.classList.add("is-on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("is-on"), 2600);
}
function dropMenu(boxId, html, cls = "") {
  const box = document.getElementById(boxId);
  if (!box) return;
  if (ui.drop === boxId) { box.innerHTML = ""; ui.drop = null; return; }
  document.querySelectorAll("#plusDrop,#catDrop,#pageDrop,.card__menu").forEach((b) => (b.innerHTML = ""));
  box.innerHTML = `<div class="drop ${cls}">${html}</div>`;
  ui.drop = boxId;
}
const mob = () => matchMedia("(max-width: 1023px)").matches;

/* ---------- действия ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-cardmenu],[data-act],[data-theme],[data-page],[data-tab],[data-open],[data-connect],[data-prompt],[data-chat],[data-cat],[data-ovl],[data-chip],[data-demo] button");
  if (!t) { if (ui.drop) { document.querySelectorAll("#plusDrop,#catDrop,#pageDrop,.card__menu").forEach((b) => (b.innerHTML = "")); ui.drop = null; } return; }
  if (t.matches("[data-ovl]") && e.target === t) return closeLayer();
  if (t.closest("[data-demo]")) {
    const g = t.closest("[data-demo]").dataset.demo;
    if (g === "auth") { S.auth = t.dataset.v; if (S.auth === "user" && !S.seeded) { S.connected = ["typograf", "calendar"]; S.expired = ["calendar"]; S.seeded = true; } }
    if (g === "net") { S.net = t.dataset.v; ui.loaded = false; }
    save(); return route();
  }
  if (t.dataset.cardmenu) {
    e.stopPropagation(); const p = byId(t.dataset.cardmenu); const exp = isExp(p);
    // меню строго по макету (Figma 91:5788): Попробовать сейчас · Настройки · Отключить
    const items = menuItems(p);
    const box = t.nextElementSibling; const wasOpen = ui.drop === "cm-on" && box.id === "cm-on";
    document.querySelectorAll(".card__menu").forEach((m) => { m.removeAttribute("id"); m.innerHTML = ""; });
    if (wasOpen) { ui.drop = null; return; }
    box.id = "cm-on"; ui.drop = null;
    return dropMenu("cm-on", items, "drop--right" + (mob() ? " as-sheet" : ""));
  }
  if (t.dataset.theme) { ui.theme = Math.min(THEMES.length - 1, Math.max(0, (ui.theme || 0) + +t.dataset.theme)); const s = document.querySelector('[data-sec="theme"]'); if (s) { s.outerHTML = themeHtml(); document.querySelector('[data-sec="theme"]').classList.add("is-hover"); } sync(); return; }
  if (t.dataset.page) { const k = t.dataset.page; ui.pg[k] = Math.max(0, (ui.pg[k] || 0) + +t.dataset.d); const s = document.querySelector(`[data-sec="${k}"]`); if (s) { s.outerHTML = secHtml(k); document.querySelector(`[data-sec="${k}"]`).classList.add("is-hover"); } sync(); return; }
  if (t.dataset.tab) { ui.tab = t.dataset.tab; return renderList(); }
  if (t.dataset.cat) { ui.cat = t.dataset.cat; ui.drop = null; document.getElementById("catDrop").innerHTML = ""; return renderList(); }
  if (t.dataset.connect) { e.stopPropagation(); const p = byId(t.dataset.connect); return connect(p, () => location.hash.startsWith("#/plugins/") ? route() : renderList()); }
  if (t.dataset.prompt) {
    const p = byId(t.dataset.prompt), q = p.q[+t.dataset.i];
    const toChat = () => go(`/chat?p=${p.id}&q=${encodeURIComponent(q)}`);
    return isOn(p) && !isExp(p) ? toChat() : connect(p, toChat);
  }
  if (t.dataset.chat) { const p = byId(t.dataset.chat); return go(`/chat?p=${p.id}&q=${encodeURIComponent(p.q[0])}`); }
  if (t.dataset.chip) { const a = document.getElementById("ask"); const p = byId(t.dataset.chip); a.value = `@${p.name} ` + a.value.replace(/^@\S+(\s\S+)?\s/, ""); a.focus(); return; }
  if (t.dataset.open && !t.closest("[data-connect]")) return go(`/plugins/${t.dataset.open}`);
  const a = t.dataset.act;
  if (a === "close") { pending = null; return closeLayer(); }
  if (a === "login") return needLogin(() => route(), "продолжить");
  if (a === "do-login") { S.auth = "user"; if (!S.seeded) { S.connected = ["typograf", "calendar"]; S.expired = ["calendar"]; S.seeded = true; } save(); closeLayer(); const f = pending; pending = null; route(); toast("Вы вошли в Нейро"); if (f) setTimeout(f, 80); return; }
  if (a === "do-connect") {
    const id = t.dataset.id; t.innerHTML = '<span class="spin"></span>Подключаем…'; t.disabled = true;
    setTimeout(() => { if (!S.connected.includes(id)) S.connected.push(id); S.expired = S.expired.filter((x) => x !== id); save(); closeLayer(); toast(`${byId(id).name} подключён`); const f = pending; pending = null; if (f) f(); else route(); }, 1100);
    return;
  }
  if (a === "plus") return S.auth === "guest" ? needLogin(() => go("/plugins/mcp"), "подключить свой сервер") : dropMenu("plusDrop", `<button class="ico-row" data-act="mcp">${ico("server")}Подключить MCP-сервер</button>`, mob() ? "as-sheet" : "");
  if (a === "mcp") return S.auth === "guest" ? needLogin(() => go("/plugins/mcp"), "подключить свой сервер") : (ui.mcp = { url: "", st: "form" }, go("/plugins/mcp"));
  if (a === "cats") return dropMenu("catDrop", [["all", "Все категории"], ...CATS.map((c) => [c, c])].map(([v, l]) => `<button data-cat="${esc(v)}" class="${ui.cat === v ? "is-on" : ""}">${esc(l)}<small>${v === "all" ? all().length : all().filter((p) => (v === "Свои плагины" ? p.own : p.cat === v)).length}</small></button>`).join(""), mob() ? "as-sheet" : "");
  if (a === "clear-q") { ui.q = ""; document.getElementById("q").value = ""; return renderList(); }
  if (a === "reset-filter") { ui.q = ""; ui.cat = "all"; const q = document.getElementById("q"); if (q) q.value = ""; return renderList(); }
  if (a === "tab-all") { ui.tab = "all"; return renderList(); }
  if (a === "to-catalog") return go("/plugins");
  if (a === "retry") { S.net = "ok"; ui.loaded = false; save(); return route(); }
  if (a === "page-menu") {
    const id = location.hash.split("/")[2]; const p = byId(id);
    return dropMenu("pageDrop", menuItems(p).replace(`data-open="${p.id}"`, 'data-act="soon"'), "drop--right" + (mob() ? " as-sheet" : ""));
  }
  if (a === "ask-off" || a === "ask-remove") {
    const id = t.dataset.id || location.hash.split("/")[2]; const p = byId(id); const rm = a === "ask-remove";
    return modal(`<div class="modal__h"><h3>${rm ? "Удалить" : "Отключить"} ${esc(p.name)}?</h3></div><p style="color:var(--muted)">${rm ? `«${esc(p.name)}» исчезнет из «Моих плагинов» и станет недоступен в чате. Сервер можно будет подключить снова.` : "Нейро перестанет пользоваться этим сервисом в чатах. Подключить снова можно в любой момент."}</p>
      <div class="modal__btns"><button class="btn btn--danger" data-act="${rm ? "do-remove" : "do-off"}" data-id="${p.id}">${rm ? "Удалить" : "Отключить"}</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  }
  // по макету (Figma 91:6649): «Отключить» срабатывает сразу, сверху плашка «Плагин … отключен»
  if (a === "do-off") { const id = t.dataset.id; const n = byId(id).name; S.connected = S.connected.filter((x) => x !== id); S.expired = S.expired.filter((x) => x !== id); S.own = S.own.filter((x) => x.id !== id); save(); closeLayer(); ui.drop = null; if (document.getElementById("list")) renderList(); else if (location.hash.includes(id) && !byId(id)) go("/plugins"); else route(); return toast(`Плагин ${n} отключен`); }
  if (a === "do-remove") { const id = t.dataset.id; const n = byId(id).name; S.own = S.own.filter((x) => x.id !== id); save(); closeLayer(); go("/plugins"); ui.tab = "my"; return toast(`${n} удалён`); }
  if (a === "mcp-check") {
    const url = document.getElementById("mcpUrl").value.trim(); ui.mcp.url = url;
    if (!/^https:\/\/\S+\.\S+/.test(url)) { ui.mcp.st = "bad"; return route(); }
    ui.mcp.st = "check"; route();
    return setTimeout(() => { ui.mcp.st = /error/i.test(url) ? "error" : "preview"; if (location.hash.startsWith("#/plugins/mcp")) route(); }, 1300);
  }
  if (a === "mcp-back") { ui.mcp.st = "form"; return route(); }
  if (a === "mcp-connect") {
    ui.mcp.st = "connecting"; route();
    return setTimeout(() => {
      const id = "mcp-" + Date.now().toString(36);
      S.own.push({ id, own: true, name: "База команды", c: "#4e5bff", g: "Б", cat: "Свои плагины", d: "Ищет документы команды и кратко пересказывает найденное.", url: ui.mcp.url, perm: ["read", "doc"], q: ["Найди документ про онбординг", "Что нового в базе за неделю?", "Перескажи регламент отпусков"] });
      save(); ui.mcp = { url: "", st: "form" }; go(`/plugins/${id}`); toast("База команды подключена");
    }, 1000);
  }
  if (a === "send") {
    const ta = document.getElementById("ask"); const v = ta.value.trim(); if (!v) return;
    if (S.auth === "guest") return needLogin(() => {}, "отправить сообщение");
    const m = v.match(/^@(\S+(?:\s(?:Диск|Почта|PDF|Пикабу|поста|фактов))?)\s(.*)$/); const p = m ? all().find((x) => x.name === m[1]) : null;
    document.getElementById("msgs").insertAdjacentHTML("beforeend", userMsg(p, m ? m[2] : v) + (p ? aiMsg(p, m[2]) : `<div class="msg-a"><img src="assets/happy.svg" alt="" /><div class="msg-a__b">Это прототип раздела «Плагины» — выберите плагин в подсказках над полем, и я покажу, как он отвечает.</div></div>`));
    ta.value = ""; return;
  }
  if (a === "open-side") return document.querySelector(".app").classList.add("side-open");
  if (a === "close-side") return document.querySelector(".app").classList.remove("side-open");
  if (a === "soon") return toast("В прототипе этот раздел не нарисован");
  if (a === "reset") { try { localStorage.removeItem(KEY); } catch (er) {} S = fresh(); Object.assign(ui, { tab: "all", cat: "all", q: "", loaded: false, mcp: { url: "", st: "form" } }); return go("/plugins") || route(); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeLayer(); document.querySelectorAll("#plusDrop,#catDrop,#pageDrop,.card__menu").forEach((b) => (b.innerHTML = "")); ui.drop = null; }
  if (e.key === "Enter" && e.target.id === "ask" && !e.shiftKey) { e.preventDefault(); document.querySelector("[data-act=send]").click(); }
  if (e.key === "Enter" && e.target.id === "mcpUrl") document.querySelector("[data-act=mcp-check]")?.click();
});
function sync() {
  document.querySelectorAll("[data-demo=auth] button").forEach((b) => b.classList.toggle("is-on", b.dataset.v === S.auth));
  document.querySelectorAll("[data-demo=net] button").forEach((b) => b.classList.toggle("is-on", b.dataset.v === S.net));
  document.querySelectorAll("i[data-ico]:empty").forEach((i) => (i.outerHTML = ico(i.dataset.ico)));
}
route();
// после переключения темы стрелки остаются видны, пока курсор над подборкой
document.addEventListener("mouseout", (e) => { const s = e.target.closest && e.target.closest(".sec.is-hover"); if (s && !s.contains(e.relatedTarget)) s.classList.remove("is-hover"); });
