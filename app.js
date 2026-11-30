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
const KEY = "neuro-plugins-v3";
const fresh = () => ({ connected: ["typograf", "calendar"], expired: ["calendar"], own: [], failed: [] });
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s) S = { ...fresh(), ...s }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const ui = { tab: "all", cat: "all", q: "", pg: 0, loading: {}, justOn: {}, drop: null, added: null, mcp: { url: "", st: "form" } };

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
  renderSide(parts[0]);
  const m = document.getElementById("main");
  if (parts[0] === "chat") m.innerHTML = vChat(params);
  else if (parts[0] === "plugins" && parts[1] === "mcp") m.innerHTML = vMcp();
  else if (parts[0] === "plugins" && parts[1] === "s" && parts[2] === "popular") m.innerHTML = vSet();
  else if (parts[0] === "plugins" && parts[1]) m.innerHTML = vPage(decodeURIComponent(parts[1]));
  else { m.innerHTML = vCatalog(); bootCatalog(); }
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
  const shown = desktop ? list.slice(start, start + PER) : list;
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
  return `<div class="wrap"><nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>Популярные плагины</span></nav><div class="sec__h"><h1 class="h1">Популярные плагины</h1><small>${list.length}</small></div><div class="grid">${list.map((p) => card(p)).join("")}</div></div>`;
}

/* ---------- страница плагина ---------- */
function vPage(id) {
  const p = byId(id);
  if (p && p.own) return vOwn(p);
  if (!p) return `<div class="narrow"><nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>Не найден</span></nav><div class="empty"><img src="assets/sad.svg" alt="" /><h3>Плагин не найден</h3><p>Возможно, его убрали из каталога или в ссылке ошибка.</p><a class="btn btn--s" href="#/plugins">Все плагины</a></div></div>`;
  const on = isOn(p), exp = isExp(p);
  const act = !on ? `<button class="btn btn--s" data-page-connect="${p.id}">Подключить</button>`
    : exp ? `<button class="ibtn more" data-act="page-menu" aria-label="Ещё">${ico("more")}</button><button class="btn btn--s" data-page-connect="${p.id}">Переподключить</button>`
    : `<button class="ibtn more" data-act="page-menu" aria-label="Ещё">${ico("more")}</button><button class="btn btn--s" data-try="${p.id}">Попробовать</button>`;
  const info = [["Разработчик", p.dev], ["Провайдер данных", p.prov], ["Категория", p.cat], ["Доступ", p.access], ["Служба поддержки", p.support], ["Версия", p.ver]];
  return `<div class="narrow">
  <nav class="crumbs"><a href="#/plugins">Плагины</a><span>/</span><span>${esc(p.name)}</span></nav>
  <div class="phead">${icon(p, "pi--l")}<div><h1>${esc(p.name)}</h1></div><p class="phead__d">${esc(p.d)}</p><div class="phead__act">${act}<div class="dropbox" id="pageDrop"></div></div></div>
  ${exp ? `<div class="warn">${ico("warn")}<span>Доступ к сервису «${esc(p.name)}» истёк. Переподключите плагин — без этого Нейро не сможет им пользоваться.</span></div>` : ""}
  <section class="banner"><img src="assets/happy.svg" alt="" /><h2>${esc(p.bt)}</h2>
    <div class="prompts">${p.q.map((t, i) => `<button class="prompt" data-prompt="${p.id}" data-i="${i}"><span>${esc(t)}</span>${ico("right")}</button>`).join("")}</div></section>
  ${on && p.acc && !exp ? `<div class="blk"><h3>Подключённый аккаунт</h3><a class="mail">anna@example.com</a></div>` : ""}
  <div class="blk"><h3>О плагине</h3><p>${esc(p.long || p.d)}</p></div>
  <div class="blk"><h3>Доступ к данным</h3><p>${esc(p.dataAccess)}</p></div>
  <div class="blk"><h3>Серверы MCP</h3><span class="srv">${icon(p)}${esc(p.name)}</span></div>
  ${p.skills ? `<div class="blk"><h3>Навыки</h3><p>${esc(p.skills)}</p></div>` : ""}
  <div class="blk"><h3>Информация</h3><dl class="info">${info.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
  </div>`;
}
// свой MCP после подключения — как в макете (183:12038)
function vOwn(p) {
  return `<div class="narrow own"><a class="back" href="#/plugins">${ico("back")}Все плагины</a>
    <h1 class="h1" style="margin-bottom:22px">${esc(p.name)}</h1><p class="own-sub">Пользовательский плагин · подключён</p>
    <div class="blk"><h3>О плагине</h3><p>${esc(p.d)}</p></div>
    <div class="blk"><h3>Адрес MCP-сервера</h3><p>${esc(p.url)}</p></div>
    <div class="blk"><h3>Доступ к данным</h3><p>Поиск и чтение документов, доступных этому серверу. Состав данных зависит от инструментов сервера.</p></div>
    <div class="row"><button class="btn btn--s" data-try="${p.id}">Открыть в чате</button><button class="btn btn--s btn--2" data-act="ask-remove" data-id="${p.id}">Удалить плагин</button></div></div>`;
}

/* ---------- свой MCP-сервер (шаги по макету) ---------- */
function vMcp() {
  const m = ui.mcp;
  const backLink = `<a class="back" href="#/plugins">${ico("back")}Все плагины</a>`;
  if (m.st === "preview" || m.st === "connecting" || m.st === "connect-fail") {
    return `<div class="wrap">${backLink}<div class="form"><h1 class="h1">Проверьте данные плагина</h1><p>Так плагин будет выглядеть в «Моих плагинах».</p>
      <div class="okbar">Сервер доступен</div>
      <div class="pcard"><img class="pi" src="assets/p/mcp.svg" alt="" /><div><b>База команды</b><span>Ищет документы команды и кратко пересказывает найденное.</span></div></div>
      <div class="kv"><span>Сервер</span>${esc(m.url)}</div>
      ${m.st === "connecting" ? `<div class="hint">Подключаем плагин…</div>` : m.st === "connect-fail" ? `<div class="hint hint--err">Не удалось подключить плагин. Попробуйте ещё раз.</div>` : ""}
      <div class="row"><button class="btn btn--s" data-act="mcp-connect" ${m.st === "connecting" ? "disabled" : ""}>${m.st === "connecting" ? '<span class="spin"></span>' : m.st === "connect-fail" ? "Повторить" : "Подключить"}</button><button class="btn btn--s btn--2" data-act="mcp-back">Назад</button></div></div></div>`;
  }
  const err = { bad: "Введите полный адрес сервера, например https://mcp.example.com/mcp", fail: "Не удалось подключиться к серверу. Проверьте адрес или попробуйте ещё раз.", dup: "" }[m.st];
  const dup = m.st === "dup";
  return `<div class="wrap">${backLink}<div class="form"><h1 class="h1">Подключить MCP-сервер</h1><p>Введите адрес своего MCP-сервера.</p>
    <div class="field ${err ? "is-err" : ""}"><label for="mcpUrl">Адрес MCP-сервера</label><input id="mcpUrl" placeholder="Например, https://mcp.example.com/mcp" value="${esc(m.url)}" ${m.st === "check" ? "disabled" : ""} />
    ${m.st === "check" ? `<div class="hint">Проверяем, доступен ли сервер…</div>` : err ? `<div class="hint hint--err">${err}</div>` : dup ? `<div class="hint">Этот сервер уже подключён. Плагин доступен в «Моих плагинах».</div>` : `<div class="hint">Для проверки ошибки введите адрес со словом «error».</div>`}</div>
    <div class="row">${dup ? `<button class="btn btn--s" data-act="to-my">Мои плагины</button>` : `<button class="btn btn--s" data-act="mcp-check" id="mcpGo" ${m.st === "check" || !m.url ? "disabled" : ""}>${m.st === "check" ? '<span class="spin"></span>' : m.st === "fail" ? "Повторить" : "Проверить сервер"}</button>`}<a class="btn btn--s btn--2" href="#/plugins">Отмена</a></div></div></div>`;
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
    <div class="quick"><a href="#/plugins">${ico("grid")}Плагины</a><a data-act="soon">${ico("image")}Создать изображение</a><a data-act="soon">${ico("video")}Сгенерировать видео</a><a data-act="soon">${ico("search")}Найти посты по теме</a></div></div>
    <div class="chat__msgs" id="msgs" hidden></div>
    <div class="chat__note">ИИ может ошибаться. Проверяйте важную информацию <span>Осталось 250</span></div></div>`;
}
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

/* подключение из каталога: окно с описанием доступа (для плагинов с аккаунтом) → крутилка в карточке → плашка */
function connectFromCatalog(p) {
  if (p.perms) {
    modal(`<div class="modal__h">${icon(p)}<h3>Подключить ${esc(p.name)}</h3><button class="ibtn" data-act="close" aria-label="Закрыть">${ico("x")}</button></div>
      <dl>${p.perms.map(([t, d]) => `<b>${t}</b><span>${d}</span>`).join("")}</dl>
      <div class="modal__btns"><button class="btn" data-act="do-connect" data-id="${p.id}">Подключить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  } else runConnect(p);
}
function runConnect(p) {
  closeLayer(); hideToast();
  ui.loading[p.id] = true; renderListSafe();
  setTimeout(() => {
    delete ui.loading[p.id];
    if (p.failOnce && !S.failed.includes(p.id)) { S.failed.push(p.id); save(); renderListSafe(); return toast(`Плагин ${p.name} не подключен, попробуйте еще раз`, { err: true, act: ["Повторить", "retry"], id: p.id }); }
    if (!S.connected.includes(p.id)) S.connected.push(p.id);
    S.expired = S.expired.filter((x) => x !== p.id); save();
    ui.justOn[p.id] = true; renderListSafe();
    toast(`Плагин ${p.name} подключен`, { act: ["Попробовать", "try"], id: p.id, onHide: () => { delete ui.justOn[p.id]; renderListSafe(); } });
  }, 1300);
}
const renderListSafe = () => { if (document.getElementById("list")) renderList(); else if (location.hash.startsWith("#/plugins/s/")) route(); };
/* подключение со страницы плагина: окно «Разрешения» с переключателями (191:19877) */
function connectFromPage(p, then) {
  const perms = p.perms || [["Доступ к тексту в чате", "Плагин работает только с тем, что вы отправили в чат."]];
  modal(`<div class="modal__h">${icon(p)}<h3>${esc(p.name)}</h3><button class="ibtn" data-act="close" aria-label="Закрыть">${ico("x")}</button></div>
    <h4>Разрешения</h4>${perms.map(([t, d]) => `<div class="perm"><div><b>${t}</b><span>${d}</span></div><button class="tgl" role="switch" aria-checked="true" data-act="tgl" aria-label="${t}"></button></div>`).join("")}
    <div class="modal__btns"><button class="btn" data-act="do-page-connect" data-id="${p.id}">Подключить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  pendingThen = then || null;
}
let pendingThen = null;
const menuHtml = (p, full) => (full ? `<button data-try="${p.id}">${ico("reply")}Попробовать сейчас</button>` : "") + `<button data-settings="${p.id}">${ico("gear")}Настройки</button><button class="danger" data-off="${p.id}">${ico("cancel")}Отключить</button>`;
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
  const t = e.target.closest("[data-act],[data-tab],[data-open],[data-connect],[data-page-connect],[data-prompt],[data-try],[data-settings],[data-off],[data-cat],[data-page],[data-cardmenu],[data-toast],[data-ovl]");
  if (!t) { if (ui.drop) closeDrops(); return; }
  if (t.matches("[data-ovl]")) { if (e.target === t) closeLayer(); return; }
  if (t.dataset.toast) { hideToast(); const p = byId(t.dataset.id); if (t.dataset.toast === "retry") return runConnect(p); return tryIn(p, p.q[0]); }
  if (t.dataset.tab) { ui.tab = t.dataset.tab; ui.added = null; return renderList(); }
  if (t.dataset.cat) { ui.cat = t.dataset.cat; closeDrops(); return renderList(); }
  if (t.dataset.page) { ui.pg = Math.max(0, ui.pg + +t.dataset.page); const s = document.querySelector('[data-sec="popular"]'); s.outerHTML = popularHtml(); document.querySelector('[data-sec="popular"]').classList.add("is-hover"); return; }
  if (t.dataset.cardmenu) { const p = byId(t.dataset.cardmenu); return openDrop(t.nextElementSibling, "card-" + p.id + "-" + [...document.querySelectorAll(".card__menu")].indexOf(t.nextElementSibling), menuHtml(p, true), "drop--right"); }
  if (t.dataset.try) { const p = byId(t.dataset.try); return isExp(p) ? connectFromPage(p, () => tryIn(p, p.q[0])) : tryIn(p, p.q[0]); }
  if (t.dataset.settings) return go(`/plugins/${t.dataset.settings}`);
  if (t.dataset.off) return disconnect(t.dataset.off);
  if (t.dataset.connect) return connectFromCatalog(byId(t.dataset.connect));
  if (t.dataset.pageConnect) return connectFromPage(byId(t.dataset.pageConnect));
  if (t.dataset.prompt) { const p = byId(t.dataset.prompt), q = p.q[+t.dataset.i]; return isOn(p) && !isExp(p) ? tryIn(p, q) : connectFromPage(p, () => tryIn(p, q)); }
  if (t.dataset.open) return go(`/plugins/${t.dataset.open}`);
  const a = t.dataset.act;
  if (a === "close") { pendingThen = null; return closeLayer(); }
  if (a === "do-connect") return runConnect(byId(t.dataset.id));
  if (a === "tgl") return t.setAttribute("aria-checked", t.getAttribute("aria-checked") === "true" ? "false" : "true");
  if (a === "do-page-connect") {
    const p = byId(t.dataset.id); t.innerHTML = '<span class="spin"></span>'; t.disabled = true;
    return setTimeout(() => { if (!S.connected.includes(p.id)) S.connected.push(p.id); S.expired = S.expired.filter((x) => x !== p.id); save(); closeLayer(); const f = pendingThen; pendingThen = null; if (f) f(); else route(); toast(`Плагин ${p.name} подключен`); }, 1000);
  }
  if (a === "plus") return openDrop(document.getElementById("plusDrop"), "plus", `<button data-act="mcp">${ico("plus")}Подключить MCP-сервер</button>`);
  if (a === "mcp") { ui.mcp = { url: "", st: "form" }; return go("/plugins/mcp"); }
  if (a === "cats") {
    const counts = (c) => (c === "all" ? all().length : all().filter((p) => (c === "Свои плагины" ? p.own : p.cat === c)).length);
    t.classList.add("is-open");
    return openDrop(document.getElementById("catDrop"), "cats", [["all", "Все категории"], ...CATS.map((c) => [c, c])].map(([v, l]) => `<button data-cat="${esc(v)}" class="${ui.cat === v ? "is-on" : ""}">${esc(l)} <span class="cnt">${counts(v)}</span></button>`).join(""), "drop--cats");
  }
  if (a === "clear-q") { ui.q = ""; document.getElementById("q").value = ""; return renderList(); }
  if (a === "tab-all") { ui.tab = "all"; return renderList(); }
  if (a === "to-my") { ui.tab = "my"; return go("/plugins"); }
  if (a === "page-menu") { const p = byId(location.hash.split("/")[2]); return openDrop(document.getElementById("pageDrop"), "page", menuHtml(p, false), "drop--right"); }
  if (a === "ask-remove") {
    const p = byId(t.dataset.id);
    return modal(`<h4>Удалить плагин?</h4><p>«${esc(p.name)}» исчезнет из «Моих плагинов» и станет недоступна в чате. Сервер можно подключить заново.</p>
      <div class="modal__btns"><button class="btn btn--red" data-act="do-remove" data-id="${p.id}">Удалить</button><button class="btn btn--2" data-act="close">Отмена</button></div>`);
  }
  if (a === "do-remove") { const n = byId(t.dataset.id).name; S.own = S.own.filter((x) => x.id !== t.dataset.id); save(); closeLayer(); ui.tab = "my"; go("/plugins"); return toast(`Плагин ${n} удалён`); }
  if (a === "mcp-check") {
    const url = document.getElementById("mcpUrl").value.trim(); ui.mcp.url = url;
    if (!/^https?:\/\/\S+\.\S+/.test(url)) { ui.mcp.st = "bad"; return route(); }
    if (S.own.some((o) => o.url === url)) { ui.mcp.st = "dup"; return route(); }
    ui.mcp.st = "check"; route();
    return setTimeout(() => { ui.mcp.st = /error/i.test(url) ? "fail" : "preview"; if (location.hash.startsWith("#/plugins/mcp")) route(); }, 1300);
  }
  if (a === "mcp-back") { ui.mcp.st = "form"; return route(); }
  if (a === "mcp-connect") {
    ui.mcp.st = "connecting"; route();
    return setTimeout(() => {
      // адрес со словом «fail» — первая попытка подключения не проходит (состояние из макета)
      if (/fail/i.test(ui.mcp.url) && !ui.mcp.failedOnce) { ui.mcp.failedOnce = true; ui.mcp.st = "connect-fail"; return route(); }
      const id = "mcp-" + Date.now().toString(36);
      S.own.push({ id, own: true, name: "База команды", cat: "Свои плагины", d: "Ищет документы команды и кратко пересказывает найденное.", url: ui.mcp.url, q: ["Найди документ про онбординг", "Что нового в базе за неделю?", "Перескажи регламент отпусков"] });
      save(); ui.mcp = { url: "", st: "form" }; ui.tab = "my"; ui.added = id; go("/plugins");
    }, 1100);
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
  if (a === "reset") { try { localStorage.removeItem(KEY); } catch (er) {} S = fresh(); Object.assign(ui, { tab: "all", cat: "all", q: "", pg: 0, loading: {}, added: null, mcp: { url: "", st: "form" } }); return go("/plugins"); }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "mcpUrl") { ui.mcp.url = e.target.value; const b = document.getElementById("mcpGo"); if (b) b.disabled = !e.target.value.trim(); }
  if (e.target.id === "ask") { const b = document.querySelector("[data-act=send]"); if (b) b.innerHTML = ico(e.target.value.trim() ? "send" : "mic"); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeLayer(); closeDrops(); }
  if (e.key === "Enter" && e.target.id === "ask" && !e.shiftKey) { e.preventDefault(); document.querySelector("[data-act=send]").click(); }
  if (e.key === "Enter" && e.target.id === "mcpUrl") document.getElementById("mcpGo")?.click();
});
document.addEventListener("mouseout", (e) => { const s = e.target.closest && e.target.closest(".sec.is-hover"); if (s && !s.contains(e.relatedTarget)) s.classList.remove("is-hover"); });
function sync() { document.querySelectorAll("i[data-ico]:empty").forEach((i) => (i.outerHTML = ico(i.dataset.ico))); }
route();
