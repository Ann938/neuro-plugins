// Прототип раздела «Плагины» Пикабу Нейро — по копии макета Figma «Плагины» (183:7900).
// Статичный, без сборки: роутинг по hash, состояние в памяти + localStorage (если доступен).
"use strict";

/* ---------- иконки интерфейса (линейные 24×24) ---------- */
const P = {
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
  more: '<circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  reply: '<path d="M8 9h8M8 13h5"/><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H9l-5 4z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
  cancel: '<circle cx="12" cy="12" r="8.5"/><path d="m9 9 6 6M15 9l-6 6"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  bot: '<rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 4v3M9 13h.01M15 13h.01"/>',
  image: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m20 15-4-4-9 9"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="3"/><path d="m16 10 5-3v10l-5-3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  file: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z"/><path d="M14 3.5V8h4"/>',
  warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>',
  sliders: '<path d="M6 4v16M12 4v16M18 4v16"/><circle cx="6" cy="9" r="2" fill="#05071a"/><circle cx="12" cy="15" r="2" fill="#05071a"/><circle cx="18" cy="8" r="2" fill="#05071a"/>',
  send: '<path d="M5 12h13M13 6l6 6-6 6"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.2 3 7.6 7 9 4-1.4 7-4.8 7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  upright: '<path d="M8 16 16 8M9.5 8H16v6.5"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"/>',
};
const ico = (n) => `<i data-ico="${n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${P[n] || ""}</svg></i>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- данные ---------- */
const CATS = ["Документы и файлы", "Почта и календарь", "Разработка", "Работа с текстом", "Инструменты Пикабу", "Свои плагины"];
const DRIVE_PERMS = [["Поиск по файлам", "Нейро найдёт документы в подключённых папках по названию и содержимому."], ["Чтение документов", "Нейро прочитает найденный файл, чтобы ответить на вопрос или пересказать его."], ["Только чтение", "Нейро не меняет, не удаляет и не отправляет ваши файлы."]];
const MAIL_PERMS = [["Чтение писем", "Нейро найдёт нужные письма и перескажет длинные цепочки."], ["Черновики ответов", "Нейро подготовит ответ, но отправит его только после вашего подтверждения."]];
const CAL_PERMS = [["Просмотр событий", "Нейро видит встречи и свободное время, чтобы отвечать на вопросы о расписании."], ["Только чтение", "Нейро не создаёт и не меняет встречи."]];
const REPO_PERMS = [["Чтение репозиториев", "Нейро читает задачи, обсуждения и изменения в выбранных проектах."], ["Только чтение", "Нейро ничего не меняет в проектах."]];
const base = (o) => ({ dev: "Пикабу", prov: "Пикабу", access: "Только чтение", support: "help@pikabu.ru", ver: "1.0 · обновлено 20.11.2026", ...o });
const PLUGINS = [
  base({ id: "razbor-posta", name: "Разбор поста", cat: "Инструменты Пикабу", d: "Кратко пересказывает пост, выделяет главные аргументы и собирает разные мнения из комментариев.", bt: "Разберём\nлюбой пост", q: ["Разбери этот пост по ссылке", "Какие мнения в комментариях?", "Перескажи пост в трёх пунктах"], dataAccess: "Плагин использует только публичные посты и комментарии Пикабу. Доступ к вашему аккаунту не нужен." }),
  base({ id: "poisk-pikabu", name: "Поиск по Пикабу", cat: "Инструменты Пикабу", d: "Находит посты и обсуждения по теме. Помогает быстро собрать ссылки и понять, с чего начать.", bt: "Что найдём\nна Пикабу?", q: ["Найди посты про ремонт в хрущёвке", "Что пишут про отпуск на Алтае?", "Собери лучшие посты недели про котов"], dataAccess: "Плагин ищет только по публичным постам и комментариям Пикабу." }),
  base({ id: "typograf", name: "Типограф", cat: "Работа с текстом", d: "Исправляет кавычки, тире и пробелы, чтобы текст был аккуратным и готовым к публикации.", bt: "Причешем\nваш текст", q: ["Причеши текст по типографике", "Поставь правильные кавычки и тире", "Проверь неразрывные пробелы"], dataAccess: "Плагин работает только с текстом, который вы отправили в чат." }),
  base({ id: "google-drive", name: "Google Диск", cat: "Документы и файлы", conn: true, acc: true, d: "Ищет документы в подключённых папках и помогает извлечь из файлов нужную информацию.", connD: "Подключите Google Диск, чтобы искать файлы и использовать сведения из документов в ответах.", long: "Google Диск помогает найти нужный файл и быстро разобраться в его содержании. Попросите Нейро найти презентацию по проекту, кратко пересказать отчёт или собрать основные выводы из нескольких документов.\nДля подключения войдите в аккаунт Google.", bt: "Что найдём\nна вашем Диске?", q: ["Найди на Диске презентацию по проекту", "Кратко перескажи последний отчёт", "Собери главные выводы из документов по проекту"], dataAccess: "Плагин использует названия и содержимое файлов, доступных через подключение. Какие разрешения запрашивает плагин, можно посмотреть перед подтверждением доступа в Google.", perms: DRIVE_PERMS, dev: "Google LLC", prov: "Google LLC", support: "support.google.com/drive", skills: "Google Диск" }),
  base({ id: "yandex-mail", name: "Яндекс Почта", cat: "Почта и календарь", acc: true, failOnce: true, d: "Находит нужные письма, кратко пересказывает длинные цепочки и готовит черновики ответов.", bt: "Что важного\nв почте?", q: ["Что важного пришло за неделю?", "Перескажи переписку с бухгалтерией", "Подготовь ответ на последнее письмо"], dataAccess: "Плагин читает письма в подключённом ящике. Отправлять письма без вашего подтверждения он не может.", perms: MAIL_PERMS, dev: "Яндекс", prov: "Яндекс", support: "yandex.ru/support/mail" }),
  base({ id: "calendar", name: "Календарь", cat: "Почта и календарь", acc: true, d: "Показывает ближайшие встречи и помогает найти свободное время между событиями.", bt: "Что у вас\nв расписании?", q: ["Что у меня завтра?", "Найди свободный час на этой неделе", "Сколько встреч в пятницу?"], dataAccess: "Плагин видит события и свободное время в подключённом календаре и не меняет встречи.", perms: CAL_PERMS, dev: "Яндекс", prov: "Яндекс", support: "yandex.ru/support/calendar" }),
  base({ id: "pdf", name: "Разбор PDF", cat: "Документы и файлы", d: "Обобщает содержание PDF, выделяет ключевые выводы и отвечает на вопросы по документу.", bt: "Разберём\nваш PDF", q: ["Выдели главное из этого PDF", "Какие цифры в отчёте самые важные?", "Сделай краткое резюме на страницу"], dataAccess: "Плагин читает только тот PDF, который вы прикрепили к чату." }),
  base({ id: "github", name: "GitHub", cat: "Разработка", acc: true, d: "Находит задачи и обсуждения в репозиториях, чтобы быстро понять контекст изменений.", bt: "Что нового\nв проекте?", q: ["Что поменялось в проекте за неделю?", "Найди открытые задачи с меткой bug", "Перескажи обсуждение последнего pull request"], dataAccess: "Плагин читает задачи, обсуждения и изменения в репозиториях, к которым вы дали доступ.", perms: REPO_PERMS, dev: "GitHub, Inc.", prov: "GitHub, Inc.", support: "support.github.com" }),
  base({ id: "notion", name: "Notion", cat: "Документы и файлы", conn: true, acc: true, d: "Ищет заметки, страницы и материалы команды в рабочем пространстве Notion прямо из чата.", connD: "Подключите рабочее пространство Notion, чтобы искать заметки, страницы и материалы команды прямо из чата.", bt: "Что найдём\nв Notion?", q: ["Найди заметки со встречи по запуску", "Что лежит в базе знаний про онбординг?", "Перескажи страницу с планом на квартал"], dataAccess: "Плагин использует страницы и базы рабочего пространства, к которым вы дали доступ.", perms: DRIVE_PERMS, dev: "Notion Labs", prov: "Notion Labs", support: "notion.so/help" }),
  base({ id: "yandex-disk", name: "Яндекс Диск", cat: "Документы и файлы", acc: true, d: "Ищет файлы на Яндекс Диске и пересказывает документы, таблицы и презентации.", bt: "Что найдём\nна Яндекс Диске?", q: ["Найди договор с подрядчиком", "Что в последней таблице с бюджетом?", "Перескажи презентацию с планёрки"], dataAccess: "Плагин использует названия и содержимое файлов на подключённом Диске.", perms: DRIVE_PERMS, dev: "Яндекс", prov: "Яндекс", support: "yandex.ru/support/disk" }),
  base({ id: "summary", name: "Краткий пересказ", cat: "Работа с текстом", d: "Сжимает длинный текст до главного: тезисы, выводы и что сделать дальше.", bt: "Перескажем\nкоротко", q: ["Перескажи текст в пяти пунктах", "Какие тут главные выводы?", "Сделай TL;DR в одно предложение"], dataAccess: "Плагин работает только с текстом, который вы отправили в чат." }),
  base({ id: "fact-check", name: "Проверка фактов", cat: "Инструменты Пикабу", tool: true, d: "Помогает проверить утверждения из поста, найти источники и разобраться, на чём основаны выводы.", bt: "Проверим\nфакты", q: ["Проверь факты в этом посте", "Есть ли источники у этого утверждения?", "Что здесь похоже на выдумку?"], dataAccess: "Плагин использует публичные посты Пикабу и открытые источники." }),
  base({ id: "translate", name: "Перевод", cat: "Работа с текстом", d: "Переводит тексты и сохраняет стиль: от комментария до длинной статьи.", bt: "Переведём\nс любого языка", q: ["Переведи на английский", "Сделай перевод проще и короче", "Как это сказать по-немецки?"], dataAccess: "Плагин работает только с текстом, который вы отправили в чат." }),
  base({ id: "rewrite", name: "Рерайт", cat: "Работа с текстом", d: "Переписывает текст проще, короче или в другом тоне — от официального до дружеского.", bt: "Перепишем\nпо-другому", q: ["Перепиши проще", "Сделай текст короче вдвое", "Перепиши в дружеском тоне"], dataAccess: "Плагин работает только с текстом, который вы отправили в чат." }),
  base({ id: "video-summary", name: "Пересказ видео", cat: "Работа с текстом", d: "Пересказывает видео из поста по субтитрам и отмечает, на какой минуте главное.", bt: "О чём\nэто видео?", q: ["О чём это видео?", "На какой минуте главное?", "Выпиши рецепт из видео"], dataAccess: "Плагин использует субтитры публичных видео из постов." }),
  base({ id: "jira", name: "Jira", cat: "Разработка", acc: true, d: "Находит задачи и спринты, пересказывает обсуждения в тикетах.", bt: "Что в спринте?", q: ["Какие задачи на мне в спринте?", "Перескажи обсуждение в задаче", "Что блокирует релиз?"], dataAccess: "Плагин читает задачи и спринты в проектах, к которым вы дали доступ.", perms: REPO_PERMS, dev: "Atlassian", prov: "Atlassian", support: "support.atlassian.com" }),
  base({ id: "gitlab", name: "GitLab", cat: "Разработка", acc: true, d: "Ищет задачи, мерж-реквесты и вики в проектах GitLab.", bt: "Что нового\nв GitLab?", q: ["Какие задачи на мне?", "Что в последнем merge request?", "Найди страницу вики про деплой"], dataAccess: "Плагин читает задачи, мерж-реквесты и вики в выбранных проектах.", perms: REPO_PERMS, dev: "GitLab Inc.", prov: "GitLab Inc.", support: "about.gitlab.com/support" }),
];
// «Популярные плагины 14» — как в макете: видно 8, стрелки ‹ › листают по 8, ↗ ведёт на всю подборку
const POPULAR = ["razbor-posta", "poisk-pikabu", "typograf", "google-drive", "yandex-mail", "calendar", "pdf", "github", "notion", "yandex-disk", "summary", "fact-check", "translate", "rewrite"];
const PER = 8;

/* ---------- состояние ---------- */
const KEY = "neuro-plugins-v4";
const fresh = () => ({ auth: "user", connected: ["typograf", "calendar"], expired: ["calendar"], own: [], failed: [] });
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) S = { ...fresh(), ...s }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ui = { tab: "all", cat: "all", q: "", pg: 0, loading: {}, justOn: {}, drop: null, added: null, mcp: { name: "", url: "", st: "form" }, pq: "" };
const guest = () => S.auth !== "user";

const all = () => [...PLUGINS, ...S.own];
const byId = (id) => all().find((p) => p.id === id);
const isOn = (p) => S.connected.includes(p.id) || !!p.own;
const isExp = (p) => S.expired.includes(p.id);
const icon = (p, cls = "") => `<img class="pi ${cls}" src="assets/p/${p.own ? "mcp" : p.id}.svg" alt="" />`;

/* ---------- роутинг ---------- */
const go = (h) => { if (location.hash === "#" + h) route(); else location.hash = h; };
function route() {
  const h = location.hash.replace(/^#/, "") || "/plugins";
  const [path, qs] = h.split("?");
  const parts = path.split("/").filter(Boolean);
  const params = new URLSearchParams(qs || "");
  closeLayer(); closeDrops();
  document.querySelector(".app").classList.remove("side-open");
  demoBar(parts);
  renderSide(parts[0]);
  const m = document.getElementById("main");
  if (parts[0] === "chat") m.innerHTML = vChat(params);
  else if (parts[0] === "plugins" && parts[1] === "mcp") m.innerHTML = vMcp();
  else if (parts[0] === "plugins" && parts[1] === "s" && parts[2] === "popular") m.innerHTML = vSet();
  else if (parts[0] === "plugins" && parts[1]) m.innerHTML = vPage(decodeURIComponent(parts[1]));
  else { if (params.get("tab") === "my") ui.tab = "my"; m.innerHTML = vCatalog(); bootCatalog(); }
  window.scrollTo(0, 0);
  sync();
}
window.addEventListener("hashchange", route);

/* ---------- боковое меню (как в макете) ---------- */
function renderSide(sec) {
  const on = (k) => (k === sec || (k === "plugins" && !sec) ? "is-on" : "");
  document.getElementById("side").innerHTML = `
    <a href="#/plugins" class="logo"><img src="assets/happy.svg" alt="" /><span>пикабу<b>НЕЙРО</b></span></a>
    <nav class="nav">
      <a href="#/chat" class="${on("chat")}">${ico("plus")}Новый чат</a>
      <a data-act="soon">${ico("bot")}Ассистенты</a>
      <a href="#/plugins" class="${on("plugins")}">${ico("grid")}Плагины</a>
      <a data-act="soon">${ico("image")}Изображения</a>
      <a data-act="soon">${ico("video")}Видео</a>
      <a data-act="soon">${ico("mail")}Поддержка</a>
    </nav>
    <div class="side__title">Недавние</div>
    <a class="side__chat" data-act="soon">И тд, я вот не понимаю что это значит, объясни</a>
    <a class="side__chat" data-act="soon">Расскажи про пост пикабу от 2021 года</a>
    <div class="side__foot">
      <div class="pro"><b>Генерируй больше</b><small>Осталось 100 токенов</small><div class="pro__bar"></div><button class="btn" data-act="soon">Подключить ПРО</button></div>
      <a class="me" data-act="soon"><span class="ava"></span>AnsiaBilson${ico("right")}</a>
    </div>`;
}

/* ---------- каталог ---------- */
function vCatalog() {
  return `<div class="wrap"><h1 class="h1">Плагины</h1>
  <div class="bar">
    <div class="tabs"><button data-tab="all">Все</button><button data-tab="my">Мои плагины</button></div>
    <div class="bar__tools">
      <div class="rel bar__plus"><button class="ibtn ibtn--fill" data-act="plus" aria-label="Подключить свой плагин">${ico("plus")}</button><div class="dropbox" id="plusDrop"></div></div>
      <div class="rel" id="catWrap"><button class="select" data-act="cats"><span id="catLabel"></span>${ico("down")}</button><div class="dropbox" id="catDrop"></div></div>
      <label class="search">${ico("search")}<input id="q" placeholder="Поиск" autocomplete="off" /><button class="x" data-act="clear-q" hidden aria-label="Очистить">${ico("x")}</button></label>
    </div>
  </div>
  <div id="list"></div></div>`;
}
function bootCatalog() {
  const q = document.getElementById("q");
  q.value = ui.q;
  q.addEventListener("input", () => { ui.q = q.value; renderList(); });
  // по клику в поле (макет 191:16896): на ДВ фильтр категорий прячется, поле подсвечено; пустое поле без фокуса — фильтр возвращается
  q.addEventListener("focus", () => { ui.qFocus = true; syncSearch(); });
  q.addEventListener("blur", () => { ui.qFocus = false; setTimeout(syncSearch, 120); });
  // «+» в шапке на МВ — справа от вкладок, как в макете
  if (matchMedia("(max-width: 1023px)").matches) document.querySelector(".tabs").after(document.querySelector(".bar__plus"));
  renderList();
}
function renderList() {
  const box = document.getElementById("list");
  if (!box) return;
  document.querySelectorAll("[data-tab]").forEach((b) => b.classList.toggle("is-on", b.dataset.tab === ui.tab));
  document.getElementById("catLabel").textContent = ui.cat === "all" ? (matchMedia("(max-width: 1023px)").matches ? "Все категории" : "Все") : ui.cat;
  const q = ui.q.trim().toLowerCase();
  syncSearch();
  document.querySelector("[data-act=clear-q]").hidden = !ui.q;
  let items = all().filter((p) => (ui.cat === "all" || (ui.cat === "Свои плагины" ? p.own : p.cat === ui.cat)) && (!q || (p.name + " " + p.d).toLowerCase().includes(q)));
  if (ui.tab === "my") {
    items = items.filter(isOn);
    const note = ui.added ? `<div class="notice">Плагин подключён</div>` : "";
    if (!items.length) { box.innerHTML = q ? notFound() : `<div class="empty"><img src="assets/sad.svg" alt="" /><h3>У вас нет установленных плагинов</h3><p>Откройте вкладку <a data-act="tab-all">«Все»</a> и добавьте плагин, чтобы использовать его в чате с Нейро.</p></div>`; return; }
    box.innerHTML = note + `<div class="grid">${items.map((p) => card(p)).join("")}</div>` + (ui.added ? `<div style="margin-top:16px"><button class="btn btn--s" data-try="${ui.added}">Открыть в чате</button></div>` : "");
    return;
  }
  if (!q && ui.cat === "all") {
    box.innerHTML = popularHtml() + sec("Коннекторы", PLUGINS.filter((p) => p.conn), true) + sec("Инструменты Пикабу", PLUGINS.filter((p) => p.tool));
    return;
  }
  box.innerHTML = items.length ? `<div class="grid">${items.map((p) => card(p)).join("")}</div>` : notFound();
}
function syncSearch() {
  const w = document.getElementById("catWrap"); if (!w) return;
  const active = ui.qFocus || !!ui.q.trim();
  w.hidden = false; // 30.11: фильтр категорий при поиске НЕ прячем (в макете его удалили случайно)
  document.querySelector(".search").classList.toggle("is-active", active);
}
const notFound = () => `<div class="empty"><img src="assets/sad.svg" alt="" /><h3>Плагин не найден</h3><p>Попробуйте изменить запрос.</p></div>`;
function popularHtml() {
  const list = POPULAR.map(byId);
  const pages = Math.ceil(list.length / PER);
  const pg = Math.min(ui.pg, pages - 1);
  const start = Math.min(pg * PER, list.length - PER); // всегда 8 — блок не прыгает
  const desktop = !matchMedia("(max-width: 1023px)").matches;
  // МВ (макет 183:8999 + комментарий): вертикальный список, 8 популярных, остальное — по ↗
  const shown = desktop ? list.slice(start, start + PER) : list.slice(0, PER);
  return `<section class="sec sec--pop" data-sec="popular"><div class="sec__h"><h2>Популярные плагины</h2><small>${list.length}</small>
    <a class="ibtn sec__link" href="#/plugins/s/popular" title="Все популярные плагины" aria-label="Открыть все популярные плагины">${ico("ext")}</a>
    <div class="sec__nav"><button class="ibtn" data-page="-1" ${pg === 0 ? "disabled" : ""} aria-label="Назад">${ico("left")}</button><button class="ibtn" data-page="1" ${pg === pages - 1 ? "disabled" : ""} aria-label="Дальше">${ico("right")}</button></div></div>
    <div class="grid">${shown.map((p) => card(p)).join("")}</div></section>`;
}
const sec = (t, list, conn) => `<section class="sec"><div class="sec__h"><h2>${t}</h2><small>${list.length}</small></div><div class="grid">${list.map((p) => card(p, conn)).join("")}</div></section>`;
function card(p, conn) {
  // не подключён — «+» (на ДВ по наведению); идёт подключение — крутилка; подключён — ✓, по наведению «⋯»
  let act;
  if (ui.loading[p.id]) act = `<span class="spin"></span>`;
  // только что подключён — ✓, пока висит плашка «Плагин … подключен»; после неё — «⋯»
  else if (ui.justOn[p.id]) act = `<span class="ok">${ico("check")}</span>`;
  else if (isOn(p)) act = `<button class="ibtn more" data-cardmenu="${p.id}" aria-label="Действия: ${esc(p.name)}">${ico("more")}</button><div class="card__menu"></div>`;
  else act = `<button class="ibtn" data-connect="${p.id}" aria-label="Подключить ${esc(p.name)}">${ico("plus")}</button>`;
  return `<article class="card" data-open="${p.id}">${icon(p)}<div class="card__b"><div class="card__t">${esc(p.name)}</div><div class="card__d">${esc(conn && p.connD ? p.connD : p.d)}</div></div><div class="card__act">${act}</div></article>`;
}
function vSet() {
  const list = POPULAR.map(byId);
  return `<div class="wrap">${crumbs([["Плагины", "#/plugins"], ["Популярные плагины"]])}<div class="sec__h"><h1 class="h1">Популярные плагины</h1><small>${list.length}</small></div><div class="grid">${list.map((p) => card(p)).join("")}</div></div>`;
}

/* ---------- страница плагина ---------- */
function vPage(id) {
  const p = byId(id);
  if (p && p.own) return vOwn(p);
  if (!p) return `<div class="narrow">${crumbs([["Плагины", "#/plugins"], ["Не найден"]])}<div class="empty"><img src="assets/sad.svg" alt="" /><h3>Плагин не найден</h3><p>Возможно, его убрали из каталога или в ссылке ошибка.</p><a class="btn btn--s" href="#/plugins">Все плагины</a></div></div>`;
  const on = isOn(p), exp = isExp(p);
  const spin = ui.loading[p.id] ? ' disabled><span class="spin"></span' : "";
  const more = `<button class="ibtn more" data-act="page-menu" aria-label="Ещё">${ico("more")}</button>`;
  const act = !on ? `<button class="btn" data-page-connect="${p.id}"${spin || ">Подключить"}</button>`
    : exp ? `${more}<button class="btn" data-page-connect="${p.id}"${spin || ">Переподключить"}</button>`
    : `${more}<button class="btn" data-try="${p.id}">Попробовать</button>`;
  const info = [["Разработчик", p.dev], ["Провайдер данных", p.prov], ["Категория", p.cat], ["Доступ", p.access], ["Служба поддержки", p.support], ["Версия", p.ver]];
  return `<div class="narrow">
  ${crumbs([["Плагины", "#/plugins"], [p.name]])}
  <div class="phead">${icon(p, "pi--l")}<div class="phead__t"><h1>${esc(p.name)}</h1></div><p class="phead__d">${esc(p.d)}</p><div class="phead__act">${act}<div class="dropbox" id="pageDrop"></div></div></div>
  ${exp ? `<div class="warn">${ico("warn")}<span>Доступ к сервису «${esc(p.name)}» истёк. Переподключите плагин — без этого Нейро не сможет им пользоваться.</span></div>` : ""}
  ${banner(p)}
  ${on && p.acc && !exp ? `<div class="blk"><h3>Подключённый аккаунт</h3><a class="mail">anna@example.com</a></div>` : ""}
  <div class="blk"><h3>О плагине</h3><p>${esc(p.long || p.d)}</p></div>
  <div class="blk"><h3>Доступ к данным</h3><p>${esc(p.dataAccess)}</p></div>
  <div class="blk"><h3>Серверы MCP</h3><span class="srv">${icon(p)}${esc(p.name)}</span></div>
  ${p.skills ? `<div class="blk"><h3>Навыки</h3><p>${esc(p.skills)}</p></div>` : ""}
  <div class="blk"><h3>Информация</h3><dl class="info">${info.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
  </div>`;
}
const crumbs = (items) => `<nav class="crumbs">${items.map(([t, h]) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join('<i class="crumbs__sl">/</i>')}</nav>`;
const banner = (p) => `<section class="banner"><div class="banner__m"><img src="assets/happy.svg" alt="" /></div><h2>${esc(p.bt)}</h2>
    <div class="prompts">${p.q.map((t, i) => `<button class="prompt" data-prompt="${p.id}" data-i="${i}"><span>${esc(t)}</span>${ico("right")}</button>`).join("")}</div></section>`;
// свой MCP после подключения — по макету 225:8478 / 225:8630 (МВ), удаление — 215:24312
function vOwn(p) {
  return `<div class="narrow">
    ${crumbs([["Мои плагины", "#/plugins?tab=my"], [p.name]])}
    <div class="phead">${icon(p, "pi--l")}<div class="phead__t"><h1>${esc(p.name)}</h1><small>Свой MCP-сервер · Подключён</small></div>
      <div class="phead__act"><button class="ibtn more" data-act="page-menu" aria-label="Ещё">${ico("more")}</button><button class="btn" data-try="${p.id}">Попробовать</button><div class="dropbox" id="pageDrop"></div></div></div>
    ${banner(p)}
    <div class="blk"><h3>Подключение</h3><dl class="info info--2"><div><dt>Адрес MCP-сервера</dt><dd>${esc(p.url)}</dd></div><div><dt>Авторизация</dt><dd>OAuth</dd></div></dl></div>
    <div class="blk"><h3>О плагине</h3><p>${esc(p.d)}</p></div>
    <div class="blk"><h3>Доступ к данным</h3><p>Нейро ищет и читает документы, к которым подключённому аккаунту выдан доступ в сервисе.</p></div>
    <div class="blk"><h3>Инструменты</h3><p>Поиск документов · находит материалы по запросу.\nЧтение документов · открывает содержимое найденных материалов.</p></div>
    <div class="blk"><button class="btn btn--line-red" data-act="ask-remove" data-id="${p.id}">Удалить</button></div></div>`;
}

/* ---------- свой MCP-сервер (шаги по макету) ---------- */
// по макету 221:8985 … 215:22470: название + адрес, «Подключить» активна, когда оба поля заполнены.
// Ошибки: сервер недоступен — красным под адресом; не удалось войти (OAuth) — красная плашка сверху;
// сервер уже есть — синяя плашка сверху и кнопка «Открыть плагин»
function vMcp() {
  const m = ui.mcp;
  const busy = m.st === "check";
  const dupP = m.st === "dup" ? S.own.find((o) => o.url === m.url.trim()) : null;
  const ready = m.name.trim() && m.url.trim();
  return `<div class="wrap"><div class="form">
    <a class="back" href="#/plugins">${ico("back")}Плагины</a>
    <div class="form__h"><h1 class="h1">Подключить MCP-сервер</h1><p>Введите название и адрес MCP-сервера с поддержкой OAuth. Подключайте только доверенные серверы: они смогут получать запросы Нейро и обращаться к данным, к которым вы дадите доступ.</p></div>
    <div class="fields">
      <input class="inp" id="mcpName" placeholder="Название" value="${esc(m.name)}" ${busy ? "disabled" : ""} autocomplete="off" />
      <div class="field ${m.st === "fail" ? "is-err" : ""}"><input class="inp" id="mcpUrl" placeholder="https://mcp.example.com/mcp" value="${esc(m.url)}" ${busy ? "disabled" : ""} autocomplete="off" />
      ${m.st === "fail" ? `<div class="hint hint--err">Не удалось подключиться к серверу. Проверьте адрес и попробуйте ещё раз.</div>` : m.st === "bad" ? `<div class="hint hint--err">Введите полный адрес сервера, например https://mcp.example.com/mcp</div>` : ""}</div>
    </div>
    <div class="row">${dupP ? `<a class="btn" href="#/plugins/${dupP.id}">Открыть плагин</a>` : `<button class="btn" data-act="mcp-check" id="mcpGo" ${busy || !ready ? "disabled" : ""}>${busy ? '<span class="spin"></span>' : "Подключить"}</button>`}<a class="btn btn--2" href="#/plugins">Отмена</a></div>
  </div></div>`;
}

/* ---------- чат (как в макете: «О чём сегодня поболтаем?», запрос подставляется в поле) ---------- */
function vChat(params) {
  const p = byId(params.get("p") || "");
  const q = params.get("q") || "";
  return `<div class="chat"><div class="chat__hello" id="hello"><h2>О чём сегодня поболтаем?</h2>
    <div class="composer"><button class="ibtn" data-act="soon" aria-label="Добавить">${ico("plus")}</button>
      <span id="tag">${p ? tagHtml(p) : ""}</span>
      <textarea id="ask" rows="1" placeholder="${p ? "" : "Спросить Пикабу Нейро…"}">${esc(q)}</textarea>
      <button class="ibtn" data-act="soon" aria-label="Настройки">${ico("sliders")}</button><button class="ibtn mic" data-act="send" aria-label="Отправить">${ico(q ? "send" : "mic")}</button></div>
    <div class="quick"><div class="rel"><button class="quick__b" data-act="chat-plugins">${ico("grid")}Плагины</button><div class="dropbox" id="cpDrop"></div></div><a data-act="soon">${ico("image")}Создать изображение</a><a data-act="soon">${ico("video")}Сгенерировать видео</a><a data-act="soon">${ico("search")}Найти посты по теме</a></div></div>
    <div class="chat__msgs" id="msgs" hidden></div>
    <div class="chat__note">ИИ может ошибаться. Проверяйте важную информацию <span>Осталось 250</span></div></div>`;
}
// «Плагины» под полем чата — макет 209:9345 (есть подключённые: поиск + список) и 210:9233 (нет: популярные с «+»);
// МВ — шторка 212:9055 / 212:9073. Внизу «Посмотреть все плагины ↗»
function chatPluginsHtml() {
  const mine = all().filter((p) => isOn(p) && !isExp(p));
  const head = mob() ? `<div class="cp__h"><b>Плагины</b><button class="ibtn" data-act="close-drop" aria-label="Закрыть">${ico("x")}</button></div>` : "";
  const foot = `<a class="cp__all" href="#/plugins">${mine.length ? ico("grid") : ""}<span>Посмотреть все плагины</span>${ico("upright")}</a>`;
  if (!mine.length || guest()) {
    const list = POPULAR.map(byId).filter((p) => !isOn(p)).slice(0, 5);
    return head + list.map((p) => `<div class="cp__row"><button class="cp__pick" data-cp-connect="${p.id}">${icon(p, "pi--xs")}${esc(p.name)}</button>${ui.loading[p.id] ? '<span class="spin"></span>' : `<button class="ibtn cp__plus" data-cp-connect="${p.id}" aria-label="Подключить ${esc(p.name)}">${ico("plus")}</button>`}</div>`).join("") + foot;
  }
  const q = ui.pq.trim().toLowerCase();
  const list = mine.filter((p) => !q || p.name.toLowerCase().includes(q));
  return head + `<label class="search cp__search">${ico("search")}<input id="pq" placeholder="Поиск плагинов" autocomplete="off" value="${esc(ui.pq)}" /></label>
    <div class="cp__list">${list.length ? list.map((p) => `<button class="cp__pick" data-cp-tag="${p.id}">${icon(p, "pi--xs")}${esc(p.name)}</button>`).join("") : `<div class="cp__none">Плагин не найден</div>`}</div>` + foot;
}
function openChatPlugins(keepFocus) {
  const box = document.getElementById("cpDrop"); if (!box) return;
  if (!keepFocus) { if (ui.drop === "cp") return closeDrops(); ui.pq = ""; }
  closeDrops();
  box.innerHTML = `<div class="drop cp${mob() ? " as-sheet" : ""}">${chatPluginsHtml()}</div>`;
  ui.drop = "cp";
  const i = document.getElementById("pq"); if (i && keepFocus) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); }
}
const setTag = (p) => { const t = document.getElementById("tag"); if (!t) return; t.innerHTML = tagHtml(p); const a = document.getElementById("ask"); a.placeholder = ""; a.focus(); };
const tagHtml = (p) => `<span class="ctag" data-p="${p.id}">${icon(p)}${esc(p.name)}<button data-act="untag" aria-label="Убрать плагин">${ico("x")}</button></span>`;
function answer(p, q) {
  let body = `<div>Готово. Использую плагин «${esc(p.name)}». Вот что нашлось по запросу «${esc(q)}».</div>`;
  if (["google-drive", "notion", "yandex-disk"].includes(p.id) || p.own) body = `<div>Нашла 2 файла в папке «Проект Q4»:</div><div class="file">${ico("file")}<div>Презентация_Q4.pptx<small>изменён вчера</small></div></div><div class="file">${ico("file")}<div>Итоги_квартала.pdf<small>3 дня назад</small></div></div><div>Открыть или пересказать какой-то из них?</div>`;
  return `<div class="msg-a"><img src="assets/happy.svg" alt="" /><div class="msg-a__b">${body}</div></div>`;
}

/* ---------- слой: модалки, меню, уведомления ---------- */
const layer = () => document.getElementById("layer");
const mob = () => matchMedia("(max-width: 1023px)").matches;
function modal(html) { layer().innerHTML = `<div class="ovl is-sheet" data-ovl><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`; }
function closeLayer() { layer().innerHTML = ""; }
function closeDrops() { document.querySelectorAll(".dropbox,.card__menu").forEach((b) => (b.innerHTML = "")); document.querySelectorAll(".select.is-open").forEach((s) => s.classList.remove("is-open")); ui.drop = null; }
function openDrop(el, key, html, cls = "") {
  const was = ui.drop === key;
  closeDrops();
  if (was) return;
  el.innerHTML = `<div class="drop ${cls}${mob() ? " as-sheet" : ""}">${html}</div>`;
  ui.drop = key;
}
let toastT;
function toast(text, opt = {}) {
  const el = document.getElementById("toast");
  el.className = "toast" + (opt.err ? " toast--err" : "") + (opt.act ? "" : " no-act");
  el.innerHTML = `<span>${esc(text)}</span>${opt.act ? `<button data-toast="${opt.act[1]}" data-id="${opt.id || ""}">${opt.act[0]}</button>` : ""}`;
  requestAnimationFrame(() => el.classList.add("is-on"));
  clearTimeout(toastT);
  if (toastHide) { const f = toastHide; toastHide = null; f(); }
  toastHide = opt.onHide || null;
  toastT = setTimeout(hideToast, opt.act ? 5000 : 2800);
}
let toastHide = null;
function hideToast() { clearTimeout(toastT); document.getElementById("toast").classList.remove("is-on"); if (toastHide) { const f = toastHide; toastHide = null; f(); } }

/* подключение — одинаково из каталога, со страницы и из чата (макеты 183:8476, 191:18355):
   гость → окно входа Пикабу (183:8275); сервис с аккаунтом → окно «Подключить …»; дальше крутилка → плашка */
function connect(p, then) {
  if (guest()) return askLogin(() => connect(p, then));
  if (p.perms) {
    pendingThen = then || null;
    modal(`<div class="modal__h">${icon(p)}<h3>Подключить ${esc(p.name)}</h3><button class="ibtn" data-act="close" aria-label="Закрыть">${ico("x")}</button></div>
      <dl>${p.perms.map(([t, d]) => `<b>${t}</b><span>${d}</span>`).join("")}</dl>
      <div class="modal__btns"><button class="btn" data-act="do-connect" data-id="${p.id}">Подключить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  } else runConnect(p, then);
}
let pendingThen = null;
function runConnect(p, then) {
  closeLayer(); hideToast();
  ui.loading[p.id] = true; refresh();
  setTimeout(() => {
    delete ui.loading[p.id];
    if (p.failOnce && !S.failed.includes(p.id)) { S.failed.push(p.id); save(); refresh(); return toast(`Плагин ${p.name} не подключен, попробуйте еще раз`, { err: true, act: ["Повторить", "retry"], id: p.id }); }
    if (!S.connected.includes(p.id)) S.connected.push(p.id);
    S.expired = S.expired.filter((x) => x !== p.id); save();
    if (then) { refresh(); toast(`Плагин ${p.name} подключен`); return then(); }
    const onPage = location.hash.startsWith("#/plugins/" + p.id);
    if (!onPage) ui.justOn[p.id] = true;
    refresh();
    toast(`Плагин ${p.name} подключен`, onPage ? {} : { act: ["Попробовать", "try"], id: p.id, onHide: () => { delete ui.justOn[p.id]; refresh(); } });
  }, 1300);
}
// перерисовать то, что сейчас на экране, не сбрасывая прокрутку
function refresh() {
  if (document.getElementById("list")) return renderList();
  if (ui.drop === "cp") return openChatPlugins(true);
  const h = location.hash;
  if (h.startsWith("#/plugins/") && !h.startsWith("#/plugins/mcp")) { const y = scrollY; const m = document.getElementById("main"); const parts = h.slice(2).split("?")[0].split("/"); m.innerHTML = parts[1] === "s" ? vSet() : vPage(decodeURIComponent(parts[1])); sync(); scrollTo(0, y); }
}
/* «Разрешения» из меню «⋯» — окно с переключателями (191:19877) */
function permsModal(p) {
  modal(`<div class="modal__h">${icon(p)}<h3>${esc(p.name)}</h3><button class="ibtn" data-act="close" aria-label="Закрыть">${ico("x")}</button></div>
    <h4>Разрешения</h4>${p.perms.map(([t, d]) => `<div class="perm"><div><b>${t}</b><span>${d}</span></div><button class="tgl" role="switch" aria-checked="true" data-act="tgl" aria-label="${t}"></button></div>`).join("")}
    <div class="modal__btns"><button class="btn" data-act="perms-save">Сохранить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
}
/* гость: окно входа Пикабу (183:10088) — светлое, с жёлтой полосой сверху */
let afterLogin = null;
function askLogin(then) {
  afterLogin = then || null;
  layer().innerHTML = `<div class="ovl ovl--light" data-ovl><div class="login" role="dialog" aria-modal="true" aria-label="Войти">
    <div class="login__note">Необходимо войти или зарегистрироваться</div>
    <div class="login__b"><h3>Войти</h3>
      <input class="login__in" placeholder="Логин" autocomplete="off" /><input class="login__in" type="password" placeholder="Пароль" autocomplete="off" />
      <button class="login__go" data-act="login">Войти</button><button class="login__new" data-act="login">Создать аккаунт</button>
      <a class="login__fp" data-act="soon">Забыли пароль?</a>
      <div class="login__or"><span>или продолжите с</span></div>
      <button class="login__ya" data-act="login"><span class="ya">Я</span>Войти с Яндекс ID</button>
      <button class="login__vk" data-act="login"><span class="vk">VK</span>Войти через VK ID</button></div></div></div>`;
}
const needLogin = (f) => (guest() ? (askLogin(f), true) : false);
// меню «⋯» по макету 183:8964 / 183:8161: «Попробовать сейчас / Разрешения / Отключить».
// «Разрешения» — только там, где их можно менять в Нейро (комментарий 215:25166); свой MCP — «Удалить»
const menuHtml = (p, full) => (full ? `<button data-try="${p.id}">${ico("reply")}Попробовать сейчас</button>` : "")
  + (p.perms ? `<button data-act="perms" data-id="${p.id}">${ico("shield")}Разрешения</button>` : "")
  + (p.own ? `<button class="danger" data-act="ask-remove" data-id="${p.id}">${ico("trash")}Удалить</button>` : `<button class="danger" data-off="${p.id}">${ico("cancel")}Отключить</button>`);
function disconnect(id) {
  const p = byId(id); if (!p) return;
  S.connected = S.connected.filter((x) => x !== id); S.expired = S.expired.filter((x) => x !== id);
  if (p.own) S.own = S.own.filter((x) => x.id !== id);
  save(); closeDrops();
  if (document.getElementById("list")) renderList(); else route();
  toast(`Плагин ${p.name} отключен`);
}
const tryIn = (p, q) => go(`/chat?p=${p.id}${q ? "&q=" + encodeURIComponent(q) : ""}`);

/* ---------- клики ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-act],[data-tab],[data-open],[data-connect],[data-page-connect],[data-prompt],[data-try],[data-settings],[data-off],[data-cat],[data-page],[data-cardmenu],[data-toast],[data-ovl],[data-cp-tag],[data-cp-connect],[data-auth]");
  if (!t) { if (ui.drop && !e.target.closest(".drop")) closeDrops(); return; }
  if (t.matches("[data-ovl]")) { if (e.target === t) { afterLogin = null; closeLayer(); } return; }
  if (t.dataset.auth) { S.auth = t.dataset.auth; save(); hideToast(); return route(); }
  if (t.dataset.cpTag) { const p = byId(t.dataset.cpTag); closeDrops(); return setTag(p); }
  if (t.dataset.cpConnect) { const p = byId(t.dataset.cpConnect); return connect(p, () => { if (document.getElementById("tag")) { closeDrops(); setTag(p); } }); }
  if (t.dataset.toast) { hideToast(); const p = byId(t.dataset.id); if (t.dataset.toast === "retry") return runConnect(p); return tryIn(p, p.q[0]); }
  if (t.dataset.tab) { if (t.dataset.tab === "my" && needLogin(() => { ui.tab = "my"; route(); })) return; ui.tab = t.dataset.tab; ui.added = null; return renderList(); }
  if (t.dataset.cat) { ui.cat = t.dataset.cat; closeDrops(); return renderList(); }
  if (t.dataset.page) { ui.pg = Math.max(0, ui.pg + +t.dataset.page); const s = document.querySelector('[data-sec="popular"]'); s.outerHTML = popularHtml(); document.querySelector('[data-sec="popular"]').classList.add("is-hover"); return; }
  if (t.dataset.cardmenu) { const p = byId(t.dataset.cardmenu); return openDrop(t.nextElementSibling, "card-" + p.id + "-" + [...document.querySelectorAll(".card__menu")].indexOf(t.nextElementSibling), menuHtml(p, true), "drop--right"); }
  if (t.dataset.try) { const p = byId(t.dataset.try); closeDrops(); return isExp(p) ? connect(p, () => tryIn(p, p.q[0])) : tryIn(p, p.q[0]); }
  if (t.dataset.settings) return go(`/plugins/${t.dataset.settings}`);
  if (t.dataset.off) return disconnect(t.dataset.off);
  if (t.dataset.connect) return connect(byId(t.dataset.connect));
  if (t.dataset.pageConnect) return connect(byId(t.dataset.pageConnect));
  if (t.dataset.prompt) { const p = byId(t.dataset.prompt), q = p.q[+t.dataset.i]; return isOn(p) && !isExp(p) ? tryIn(p, q) : connect(p, () => tryIn(p, q)); }
  if (t.dataset.open) return go(`/plugins/${t.dataset.open}`);
  const a = t.dataset.act;
  if (a === "close") { pendingThen = null; afterLogin = null; return closeLayer(); }
  if (a === "close-drop") return closeDrops();
  if (a === "do-connect") { const f = pendingThen; pendingThen = null; return runConnect(byId(t.dataset.id), f); }
  if (a === "tgl") return t.setAttribute("aria-checked", t.getAttribute("aria-checked") === "true" ? "false" : "true");
  if (a === "perms") { closeDrops(); return permsModal(byId(t.dataset.id)); }
  if (a === "perms-save") { closeLayer(); return toast("Разрешения сохранены"); }
  if (a === "login") { S.auth = "user"; save(); closeLayer(); const f = afterLogin; afterLogin = null; demoBar(); if (f) f(); else route(); return; }
  if (a === "chat-plugins") return openChatPlugins();
  // «+» сразу ведёт на страницу «Подключить MCP-сервер» (макет 221:8782 → 221:8985), без меню
  if (a === "plus") { const open = () => { ui.mcp = { name: "", url: "", st: "form" }; go("/plugins/mcp"); }; if (needLogin(open)) return; return open(); }
  if (a === "mcp") { ui.mcp = { name: "", url: "", st: "form" }; return go("/plugins/mcp"); }
  if (a === "cats") {
    const counts = (c) => (c === "all" ? all().length : all().filter((p) => (c === "Свои плагины" ? p.own : p.cat === c)).length);
    t.classList.add("is-open");
    return openDrop(document.getElementById("catDrop"), "cats", [["all", "Все категории"], ...CATS.map((c) => [c, c])].map(([v, l]) => `<button data-cat="${esc(v)}" class="${ui.cat === v ? "is-on" : ""}">${esc(l)} <span class="cnt">${counts(v)}</span></button>`).join(""), "drop--cats");
  }
  if (a === "clear-q") { ui.q = ""; document.getElementById("q").value = ""; return renderList(); }
  if (a === "tab-all") { ui.tab = "all"; return renderList(); }
  if (a === "to-my") { ui.tab = "my"; return go("/plugins"); }
  if (a === "page-menu") { const p = byId(decodeURIComponent(location.hash.split("?")[0].split("/")[2])); return openDrop(document.getElementById("pageDrop"), "page", menuHtml(p, false), "drop--right"); }
  if (a === "ask-remove") {
    // окно по макету 215:24312: заголовок с крестиком, «Удалить» — основная кнопка
    const p = byId(t.dataset.id); closeDrops();
    return modal(`<div class="modal__h"><h3>Удалить «${esc(p.name)}»</h3><button class="ibtn" data-act="close" aria-label="Закрыть">${ico("x")}</button></div><p>Сервер исчезнет из «Моих плагинов». Чтобы снова пользоваться им, подключите его заново.</p>
      <div class="modal__btns modal__btns--auto"><button class="btn" data-act="do-remove" data-id="${p.id}">Удалить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  }
  if (a === "do-remove") { const n = byId(t.dataset.id).name; S.own = S.own.filter((x) => x.id !== t.dataset.id); save(); closeLayer(); ui.tab = "my"; go("/plugins"); return toast(`Плагин ${n} удалён`); }
  if (a === "mcp-check") {
    const m = ui.mcp; m.name = document.getElementById("mcpName").value.trim(); m.url = document.getElementById("mcpUrl").value.trim();
    if (!m.name || !m.url) return;
    if (!/^https?:\/\/\S+\.\S+/.test(m.url)) { m.st = "bad"; return route(); }
    if (S.own.some((o) => o.url === m.url)) { m.st = "dup"; route(); return toast("Этот сервер уже есть в «Моих плагинах»."); }
    m.st = "check"; route();
    return setTimeout(() => {
      if (!location.hash.startsWith("#/plugins/mcp")) return;
      // адрес со словом «error» — сервер недоступен; «fail» — первый вход в сервис (OAuth) не проходит
      if (/error/i.test(m.url)) { m.st = "fail"; return route(); }
      if (/fail/i.test(m.url) && !m.failedOnce) { m.failedOnce = true; m.st = "form"; route(); return toast("Не удалось войти в сервис, попробуйте ещё раз.", { err: true }); }
      const id = "mcp-" + Date.now().toString(36);
      const team = /^база команды$/i.test(m.name);
      S.own.push({ id, own: true, name: m.name, cat: "Свои плагины", url: m.url,
        d: "Нейро ищет документы команды, кратко пересказывает их и помогает собрать выводы из нескольких материалов.",
        bt: team ? "Что найдём\nв базе команды?" : `Что найдём\nв «${m.name}»?`,
        q: ["Найди инструкцию по онбордингу", "Кратко перескажи регламент", "Собери выводы из отчётов команды"] });
      save(); ui.mcp = { name: "", url: "", st: "form" }; go(`/plugins/${id}`); toast("Плагин подключён");
    }, 1300);
  }
  if (a === "untag") { document.getElementById("tag").innerHTML = ""; document.getElementById("ask").placeholder = "Спросить Пикабу Нейро…"; return; }
  if (a === "send") {
    const ta = document.getElementById("ask"); const v = ta.value.trim(); if (!v) return;
    const tag = document.querySelector("#tag .ctag"); const p = tag ? byId(tag.dataset.p) : null;
    document.getElementById("hello").style.flex = "0"; document.querySelector(".chat__hello h2").hidden = true; document.querySelector(".quick").hidden = true;
    const msgs = document.getElementById("msgs"); msgs.hidden = false;
    msgs.insertAdjacentHTML("beforeend", `<div class="msg-u">${p ? `<span class="ctag">${icon(p)}${esc(p.name)}</span>` : ""}${esc(v)}</div>` + (p ? answer(p, v) : `<div class="msg-a"><img src="assets/happy.svg" alt="" /><div class="msg-a__b">Это прототип раздела «Плагины»: выберите плагин в каталоге, и я покажу, как он отвечает.</div></div>`));
    const hello = document.getElementById("hello"); hello.parentNode.insertBefore(msgs, hello);
    ta.value = ""; return;
  }
  if (a === "open-side") return document.querySelector(".app").classList.add("side-open");
  if (a === "close-side") return document.querySelector(".app").classList.remove("side-open");
  if (a === "soon") return toast("В прототипе этот раздел не нарисован");
  if (a === "reset") { try { localStorage.removeItem(KEY); } catch (er) {} S = fresh(); Object.assign(ui, { tab: "all", cat: "all", q: "", pg: 0, loading: {}, added: null, mcp: { name: "", url: "", st: "form" } }); hideToast(); return go("/plugins"); }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "mcpUrl" || e.target.id === "mcpName") {
    ui.mcp[e.target.id === "mcpUrl" ? "url" : "name"] = e.target.value;
    // правка после ошибки возвращает обычное состояние поля
    if (["fail", "bad", "dup"].includes(ui.mcp.st)) { ui.mcp.st = "form"; const f = e.target.id; route(); const el = document.getElementById(f); el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    const b = document.getElementById("mcpGo"); if (b) b.disabled = !(ui.mcp.name.trim() && ui.mcp.url.trim());
  }
  if (e.target.id === "pq") { ui.pq = e.target.value; const l = document.querySelector(".cp__list"); if (l) { const q = ui.pq.trim().toLowerCase(); const list = all().filter((p) => isOn(p) && !isExp(p) && (!q || p.name.toLowerCase().includes(q))); l.innerHTML = list.length ? list.map((p) => `<button class="cp__pick" data-cp-tag="${p.id}">${icon(p, "pi--xs")}${esc(p.name)}</button>`).join("") : `<div class="cp__none">Плагин не найден</div>`; } }
  if (e.target.id === "ask") { const b = document.querySelector("[data-act=send]"); if (b) b.innerHTML = ico(e.target.value.trim() ? "send" : "mic"); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeLayer(); closeDrops(); }
  if (e.key === "Enter" && e.target.id === "ask" && !e.shiftKey) { e.preventDefault(); document.querySelector("[data-act=send]").click(); }
  if (e.key === "Enter" && (e.target.id === "mcpUrl" || e.target.id === "mcpName")) document.getElementById("mcpGo")?.click();
});
document.addEventListener("mouseout", (e) => { const s = e.target.closest && e.target.closest(".sec.is-hover"); if (s && !s.contains(e.relatedTarget)) s.classList.remove("is-hover"); });
/* панель прототипа (не часть интерфейса): гость / вошёл, подсказка для проверки состояний, сброс */
function demoBar(parts) {
  parts = parts || location.hash.replace(/^#\/?/, "").split("?")[0].split("/");
  const tip = parts[1] === "mcp" ? "Ошибки: адрес со словом error — сервер недоступен, fail — не удалось войти; тот же адрес второй раз — уже подключён"
    : parts[0] === "chat" ? "«Плагины» под полем: подключённые с поиском; если подключённых нет — популярные с «+»"
    : guest() ? "Гость: «+», «Подключить» и «Мои плагины» просят войти" : "Яндекс Почта с первого раза не подключается — проверка ошибки";
  document.getElementById("demo").innerHTML = `<b>Прототип «Плагины»</b>
    <div class="demo__sw"><button data-auth="guest" class="${guest() ? "is-on" : ""}">Гость</button><button data-auth="user" class="${guest() ? "" : "is-on"}">Вошёл</button></div>
    <span>${tip}</span><button data-act="reset">Сбросить всё</button>`;
}
function sync() { document.querySelectorAll("i[data-ico]:empty").forEach((i) => (i.outerHTML = ico(i.dataset.ico))); }
route();
