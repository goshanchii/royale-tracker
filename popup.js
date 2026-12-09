const PROXY_BASE = "https://cr-proxy.s37uslik.workers.dev/v1";
const browser = globalThis.browser || globalThis.chrome;
const I18N = {
  ru: {
    appSub: "Статистика и лог боёв",
    compareTitle: "Сравнить двух игроков",
    resizeTitle: "Переключить ширину окна",
    refreshTitle: "Обновить все аккаунты",
    settingsTitle: "Настройки и добавление",
    apiKeyLabel: "🔑 JWT API-токен (Developer Portal)",
    saveBtn: "Сохранить",
    tagLabel: "🏷 Тег игрока",
    addBtn: "Добавить",
    widthLabel: "📐 Ширина окна:",
    enterTokenErr: "Введите JWT API-токен!",
    saveTokenFirst: "Сначала сохраните JWT API-токен!",
    specifyTokenSettings: "Укажите API-токен в настройках.",
    tokenSaved: "Токен сохранён.",
    enterTagErr: "Введите тег игрока!",
    alreadyTracked: "Аккаунт {tag} уже в списке отслеживаемых.",
    accountAdded: "Аккаунт {name} добавлен!",
    errForTag: "Ошибка для {tag}: ",
    netErr: "Ошибка сети: ",
    err403: "Ошибка 403: Неверный токен или ваш текущий IP не разрешён.",
    err404: "Ошибка 404: Объект {tag} не найден.",
    errApi: "Ошибка API ({status}): ",
    ranked: "Рейтинговый",
    seasonal: "Сезонный",
    battle: "Бой",
    leader: "Глава",
    coleader: "Соруководитель",
    elder: "Старейшина",
    member: "Участник",
    card: "Карта",
    lvlShort: "Ур.",
    today: "📅 За сегодня",
    wShort: "В",
    lShort: "П",
    dShort: "Н",
    seasonalTrophies: "📈 Сезонные трофеи",
    start: "Старт",
    justNow: "только что",
    minAgo: " мин. назад",
    hAgo: " ч. назад",
    dAgo: " дн. назад",
    archHybrid: "🎲 Гибрид / Микс",
    archHog: "🐷 Хог Цикл",
    archLogbait: "🪵 Логбейт",
    archSiege: "🎯 Осада (Арбалет/Мортира)",
    archBeatdown: "🌋 Тяжёлый Битдаун",
    archBridgespam: "⚔️ Бриджспам",
    archMiner: "⛏ Шахтёр Контроль",
    archLumberloon: "🎈 Ламберлун",
    archMK: "🦍 Мегарыцарь",
    archGY: "💀 Кладбище",
    archRG: "💣 Королевский Гигант",
    verdEven: "⚖️ Равная дуэль",
    verdUpset: "🔥 Апсет (победа над перекачем)",
    verdCrush: "💥 Разгром на 3 короны",
    verdOverlvl: "🧱 Соперник с перекачем",
    verdSolid: "✨ Уверенная победа",
    verdCloseLoss: "💔 Обидное поражение",
    noRecentBattles: "Нет недавних боёв",
    all: "Все",
    noBattlesMode: "Нет боёв в выбранном режиме",
    draw: "Ничья",
    victory: "Победа",
    defeat: "Поражение",
    shieldZero: "🛡 0 (Золотая)",
    you: "Вы",
    opponent: "Соперник",
    compareHeader: "🆚 Сравнение двух игроков",
    p1Placeholder: "Тег игрока 1 (#...)",
    p2Placeholder: "Тег игрока 2 (#...)",
    periodLabel: "📅 Период (С — По)",
    presetToday: "Сегодня",
    preset7d: "7 дней",
    presetAll: "Весь лог",
    battleModeLabel: "Режим боёв:",
    allModes: "Все режимы",
    criteriaTitle: "⚙ Критерии сравнения",
    critWinrate: "📊 Винрейт (%)",
    critWins: "✅ Победы",
    critLosses: "❌ Поражения (меньше = лучше)",
    critCrowns: "👑 Короны за период",
    critTrophies: "🏆 Текущие кубки",
    critBest: "⭐ Рекорд кубков",
    compareRunBtn: "⚡ Сравнить игроков",
    enterBothTags: "Укажите оба тега игроков!",
    selectOneCrit: "Выберите хотя бы один критерий сравнения!",
    loadingData: "Загрузка данных...",
    compareErr: "Ошибка сравнения: ",
    matchesSample: "Матчей в выборке:",
    finalScore: "Итоговый счёт:",
    loadingMember: "Загрузка профиля участника...",
    backToClan: "← Назад в клан",
    close: "✕ Закрыть",
    arena: "Арена",
    inList: "✓ В списке",
    trackBtn: "+ Отслеживать",
    trophies: "🏆 Кубки",
    best: "⭐ Рекорд",
    winrate: "📊 Винрейт",
    wins: "✅ Победы",
    losses: "❌ Поражения",
    donations: "🎁 Донаты",
    viewPlayerBattles: "⚔️ Посмотреть последние бои игрока",
    loadingBattles: "Загрузка боёв...",
    clan: "Клан",
    members: "Участники",
    loadingClan: "Загрузка состава клана...",
    clanLoadErr: "Не удалось загрузить клан: ",
    profileBtn: "👁 Профиль",
    emptyState: "👑 Нет отслеживаемых аккаунтов.<br>Нажмите ⚙ сверху, чтобы вставить токен и добавить тег игрока.",
    tower: "Башня",
    noClan: "Без клана",
    battlesBtn: "⚔️ Бои",
    threeCrowns: "👑 3 короны",
    battleDeck: "🃏 Боевая колода",
    updatedAt: "Обновлено в "
  },
  
};
let currentLang = "ru";
function t(key, vars) {
const dict = I18N || I18N.ru;
let str = dict[key] || I18N.ru[key] || key;
if (vars) {
Object.keys(vars).forEach((k) => {
str = str.replace("{" + k + "}", vars[k]);
});
}
return str;
}
const apiKeyInput = document.getElementById("apiKeyInput");
const saveKeyBtn = document.getElementById("saveKeyBtn");
const playerTagInput = document.getElementById("playerTagInput");
const addAccountBtn = document.getElementById("addAccountBtn");
const refreshAllBtn = document.getElementById("refreshAllBtn");
const toggleSettingsBtn = document.getElementById("toggleSettingsBtn");
const resizeBtn = document.getElementById("resizeBtn");
let compareBtn = document.getElementById("compareBtn");
const widthRange = document.getElementById("widthRange");
const widthValueLabel = document.getElementById("widthValueLabel");
const settingsPanel = document.getElementById("settingsPanel");
const statusMessage = document.getElementById("statusMessage");
const accountsList = document.getElementById("accountsList");
const clanView = document.getElementById("clanView");
let compareView = document.getElementById("compareView");
let apiKey = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzUxMiIsImtpZCI6IjI4YTMxOGY3LTAwMDAtYTFlYi03ZmExLTJjNzQzM2M2Y2NhNSJ9.eyJpc3MiOiJzdXBlcmNlbGwiLCJhdWQiOiJzdXBlcmNlbGw6Z2FtZWFwaSIsImp0aSI6IjZiNWU4Mjc5LTdjMDItNDMwOC05YWVlLTc4ZWRmYzRkMGFlMSIsImlhdCI6MTc5Njc0OTc5MSwic3ViIjoiZGV2ZWxvcGVyLzBmZGQ1MjUwLWM5NGMtNDNiNy05MjZkLTE0NTU0ZTQxODQxZiIsInNjb3BlcyI6WyJyb3lhbGUiXSwibGltaXRzIjpbeyJ0aWVyIjoiZGV2ZWxvcGVyL3NpbHZlciIsInR5cGUiOiJ0aHJvdHRsaW5nIn0seyJjaWRycyI6WyI0Ni4yNDIuMTIuMTcwIiwiNDYuMTM4LjIwLjEzNyIsIjQ1Ljc5LjIxOC43OSJdLCJ0eXBlIjoiY2xpZW50In1dfQ.f3Z2j0l_vs2I0H7SSDw6pDT8lO9odkh0r4yjY5r-MoJChpuOIlY3tVJ44mHaAXfakC7kQ5x6Q90krJL6ctNg3A";
let accounts = new Array();
let popupWidth = 440;
function ensureHeaderControls()  {
  const actions = document.querySelector(".header-actions");
  if (actions && !compareBtn) {
    compareBtn = document.createElement("button");
    compareBtn.id = "compareBtn";
    compareBtn.className = "icon-btn";
    compareBtn.textContent = "🆚";
    actions.insertBefore(compareBtn, actions.firstChild);
  }
  if (!compareView && accountsList && accountsList.parentNode) {
    compareView = document.createElement("section");
    compareView.id = "compareView";
    compareView.className = "clan-view hidden";
    accountsList.parentNode.insertBefore(compareView, accountsList);
  }
}
function applyStaticTranslations() {
const brandSub = document.querySelector(".brand-sub");
if (brandSub) brandSub.textContent = t("appSub");
if (compareBtn) compareBtn.title = t("compareTitle");
if (resizeBtn) resizeBtn.title = t("resizeTitle");
if (refreshAllBtn) refreshAllBtn.title = t("refreshTitle");
if (toggleSettingsBtn) toggleSettingsBtn.title = t("settingsTitle");
const lblKey = document.querySelector('label[for="apiKeyInput"]');
if (lblKey) lblKey.textContent = t("apiKeyLabel");
if (saveKeyBtn) saveKeyBtn.textContent = t("saveBtn");
const lblTag = document.querySelector('label[for="playerTagInput"]');
if (lblTag) lblTag.textContent = t("tagLabel");
if (addAccountBtn) addAccountBtn.textContent = t("addBtn");
const lblWidth = document.querySelector('label[for="widthRange"]');
if (lblWidth) {
lblWidth.innerHTML = t("widthLabel") + ' ' + popupWidth + " px";
}
}
function applyPopupWidth(w) {
const clamped = Math.min(700, Math.max(400, Number(w) || 440));
popupWidth = clamped;
document.documentElement.style.width = clamped + "px";
document.body.style.width = clamped + "px";
if (widthRange) widthRange.value = String(clamped);
const lbl = document.getElementById("widthValueLabel");
if (lbl) lbl.textContent = String(clamped);
}
document.addEventListener("DOMContentLoaded", async () => {
const stored = await browser.storage.local.get(["apiKey", "accounts", "popupWidth"]);
apiKey = stored.apiKey || "";
accounts = Array.isArray(stored.accounts) ? stored.accounts : new Array();
ensureHeaderControls();
applyPopupWidth(stored.popupWidth || 440);
applyStaticTranslations();
if (compareBtn) {
compareBtn.addEventListener("click", () => {
if (!compareView) return;
if (!compareView.classList.contains("hidden")) {
compareView.classList.add("hidden");
return;
}
if (clanView) clanView.classList.add("hidden");
openComparePanel();
});
}
if (apiKey) {
if (apiKeyInput) apiKeyInput.value = apiKey;
} else if (settingsPanel) {
settingsPanel.classList.remove("hidden");
}
renderAccounts();
if (apiKey && accounts.length > 0) {
    refreshAllAccounts();
}
});
if (resizeBtn) {
resizeBtn.addEventListener("click", async () => {
let nextWidth = 540;
if (popupWidth < 500) nextWidth = 540;
else if (popupWidth < 620) nextWidth = 650;
else nextWidth = 440;
applyPopupWidth(nextWidth);
await browser.storage.local.set({ popupWidth: nextWidth });
});
}
if (widthRange) {
widthRange.addEventListener("input", (e) => {
applyPopupWidth(e.target.value);
});
widthRange.addEventListener("change", async (e) => {
await browser.storage.local.set({ popupWidth: Number(e.target.value) });
});
}
if (toggleSettingsBtn) {
toggleSettingsBtn.addEventListener("click", () => {
settingsPanel.classList.toggle("hidden");
});
}
if (saveKeyBtn) {
saveKeyBtn.addEventListener("click", async () => {
const key = apiKeyInput.value.trim();
if (!key) {
showStatus(t("enterTokenErr"), false);
return;
}
apiKey = key;
await browser.storage.local.set({ apiKey: apiKey });
showStatus(t("tokenSaved"), true);
});
}
function parseBattleDate(rawTime) {
if (!rawTime || rawTime.length < 15) return null;
const iso =
rawTime.slice(0, 4) + "-" +
rawTime.slice(4, 6) + "-" +
rawTime.slice(6, 8) + "T" +
rawTime.slice(9, 11) + ":" +
rawTime.slice(11, 13) + ":" +
rawTime.slice(13, 15) + "Z";
const d = new Date(iso);
return isNaN(d.getTime()) ? null : d;
}
function getTodayDateKey() {
const now = new Date();
const y = now.getFullYear();
const m = String(now.getMonth() + 1).padStart(2, "0");
const d = String(now.getDate()).padStart(2, "0");
return y + "-" + m + "-" + d;
}
function calculateDailyStats(acc, battles) {
const todayKey = getTodayDateKey();
if (!Array.isArray(battles)) {
acc.dailyStats = { date: todayKey, wins: 0, losses: 0, draws: 0 };
return;
}
const startOfDay = new Date();
startOfDay.setHours(0, 0, 0, 0);
const startMs = startOfDay.getTime();
let wins = 0;
let losses = 0;
let draws = 0;
for (let i = 0; i < battles.length; i++) {
const b = battles.at(i);
const bDate = parseBattleDate(b.battleTime);
if (!bDate || bDate.getTime() < startMs) continue;
const myTeam = Array.isArray(b.team) && b.team.length > 0 ? b.team.at(0) : {};
const oppTeam = Array.isArray(b.opponent) && b.opponent.length > 0 ? b.opponent.at(0) : {};
const myCrowns = typeof myTeam.crowns === "number" ? myTeam.crowns : 0;
const oppCrowns = typeof oppTeam.crowns === "number" ? oppTeam.crowns : 0;
if (myCrowns > oppCrowns) wins++;
else if (myCrowns < oppCrowns) losses++;
else draws++;
}
acc.dailyStats = {
date: todayKey,
wins: wins,
losses: losses,
draws: draws
};
}
function classifyBattle(b) {
const rawType = String(b.type || "");
const modeStr = b.gameMode ? getReadableText(b.gameMode.name, rawType) : rawType;
const lowerType = rawType.toLowerCase();
const lowerMode = String(modeStr).toLowerCase();
if (
lowerType.includes("pathoflegend") ||
lowerType.includes("ranked") ||
lowerMode.includes("legend") ||
lowerMode.includes("ranked")
) {
return {
category: "ranked",
icon: "⚔️",
label: t("ranked"),
bg: "rgba(159, 122, 234, 0.2)",
color: "#d6bcfa",
border: "rgba(159, 122, 234, 0.5)"
};
}
if (
lowerType === "pvp" ||
lowerType.includes("ladder") ||
lowerType.includes("seasonal") ||
lowerMode.includes("ladder") ||
lowerMode.includes("trophy") ||
lowerMode.includes("seasonal")
) {
return {
category: "seasonal",
icon: "🏆",
label: t("seasonal"),
bg: "rgba(245, 185, 66, 0.18)",
color: "#ffd15c",
border: "rgba(245, 185, 66, 0.5)"
};
}
return {
category: "other",
icon: "🎯",
label: modeStr || t("battle"),
bg: "rgba(113, 128, 150, 0.2)",
color: "#cbd5e0",
border: "rgba(113, 128, 150, 0.4)"
};
}
function recordTrophyPoint(acc, trophies) {
if (typeof trophies !== "number") return;
if (!Array.isArray(acc.trophyHistory)) {
acc.trophyHistory = new Array();
}
const last = acc.trophyHistory.length > 0 ? acc.trophyHistory.at(-1) : null;
if (!last || last.t !== trophies) {
acc.trophyHistory.push({
t: trophies,
ts: Date.now()
});
if (acc.trophyHistory.length > 30) {
acc.trophyHistory = acc.trophyHistory.slice(-30);
}
}
}
function buildHistoryFromBattles(acc, battles) {
if (!Array.isArray(battles) || !acc || !acc.data) return;
const seasonalBattles = battles.filter((b) => classifyBattle(b).category === "seasonal");
if (seasonalBattles.length === 0) {
acc.trophyHistory = [{ t: acc.data.trophies || 0, ts: Date.now() }];
return;
}
const seasonalPoints = new Array();
let runningTrophies = acc.data.trophies;
for (let i = 0; i < seasonalBattles.length; i++) {
const b = seasonalBattles.at(i);
const myTeam = Array.isArray(b.team) && b.team.length > 0 ? b.team.at(0) : {};
if (typeof myTeam.startingTrophies === "number") {
const endTrophies =
typeof myTeam.trophyChange === "number"
? myTeam.startingTrophies + myTeam.trophyChange
: myTeam.startingTrophies;
seasonalPoints.unshift({ t: endTrophies, ts: Date.now() - i * 60000 });
if (i === seasonalBattles.length - 1) {
seasonalPoints.unshift({ t: myTeam.startingTrophies, ts: Date.now() - (i + 1) * 60000 });
}
} else if (typeof myTeam.trophyChange === "number" && typeof runningTrophies === "number") {
seasonalPoints.unshift({ t: runningTrophies, ts: Date.now() - i * 60000 });
runningTrophies -= myTeam.trophyChange;
}
}
if (seasonalPoints.length >= 2) {
acc.trophyHistory = seasonalPoints.slice(-25);
} else {
acc.trophyHistory = [{ t: acc.data.trophies || 0, ts: Date.now() }];
}
}
async function addAccountByTag(rawTagInput) {
if (!apiKey) {
showStatus(t("saveTokenFirst"), false);
return false;
}
let rawTag = String(rawTagInput || "").trim().toUpperCase();
if (!rawTag) {
showStatus(t("enterTagErr"), false);
return false;
}
if (!rawTag.startsWith("#")) {
rawTag = "#" + rawTag;
}
if (accounts.some((acc) => acc.tag === rawTag)) {
showStatus(t("alreadyTracked", { tag: rawTag }), false);
return false;
}
const playerData = await fetchApi("FETCH_PLAYER", rawTag);
const now = new Date().toLocaleTimeString(undefined, {
hour: "2-digit",
minute: "2-digit"
});
const newAcc = {
tag: playerData.tag,
data: playerData,
updatedAt: now,
trophyHistory: [{ t: playerData.trophies || 0, ts: Date.now() }],
dailyStats: { date: getTodayDateKey(), wins: 0, losses: 0, draws: 0 }
};
try {
const battles = await fetchApi("FETCH_BATTLELOG", playerData.tag);
buildHistoryFromBattles(newAcc, battles);
calculateDailyStats(newAcc, battles);
} catch (e) {}
accounts.push(newAcc);
await browser.storage.local.set({ accounts: accounts });
showStatus(t("accountAdded", { name: playerData.name }), true);
renderAccounts();
return true;
}
if (addAccountBtn) {
addAccountBtn.addEventListener("click", async () => {
addAccountBtn.disabled = true;
addAccountBtn.textContent = "...";
try {
const added = await addAccountByTag(playerTagInput.value);
if (added) {
playerTagInput.value = "";
}
} catch (err) {
showStatus(err.message, false);
} finally {
addAccountBtn.disabled = false;
addAccountBtn.textContent = t("addBtn");
}
});
}
if (refreshAllBtn) {
refreshAllBtn.addEventListener("click", () => {
if (!apiKey) {
settingsPanel.classList.remove("hidden");
showStatus(t("specifyTokenSettings"), false);
return;
}
refreshAllAccounts();
});
}
async function refreshAllAccounts() {
refreshAllBtn.disabled = true;
for (let i = 0; i < accounts.length; i++) {
const acc = accounts.at(i);
try {
const freshData = await fetchApi("FETCH_PLAYER", acc.tag);
acc.data = freshData;
acc.updatedAt = new Date().toLocaleTimeString(undefined, {
hour: "2-digit",
minute: "2-digit"
});
recordTrophyPoint(acc, freshData.trophies);
try {
const battles = await fetchApi("FETCH_BATTLELOG", acc.tag);
buildHistoryFromBattles(acc, battles);
calculateDailyStats(acc, battles);
} catch (e) {}
} catch (err) {
showStatus(t("errForTag", { tag: acc.tag }) + err.message, false);
}
}
await browser.storage.local.set({ accounts: accounts });
renderAccounts();
refreshAllBtn.disabled = false;
}
async function fetchApi(type, tag) {
const rawTag = String(tag || "").trim().toUpperCase();
const cleanTag = rawTag.startsWith("#") ? rawTag : "#" + rawTag;
const encodedTag = encodeURIComponent(cleanTag);
const host = "api." + "clashroyale.com";
let path = "/v1/players/" + encodedTag;
if (type === "FETCH_BATTLELOG") {
path = "/v1/players/" + encodedTag + "/battlelog";
} else if (type === "FETCH_CLAN") {
path = "/v1/clans/" + encodedTag;
}
const url = "https://" + host + path;
let response;
try {
response = await fetch(url, {
method: "GET",
headers: {
"Authorization": "Bearer " + apiKey.trim(),
"Accept": "application/json"
}
});
} catch (networkErr) {
throw new Error(t("netErr") + networkErr.message);
}
const text = await response.text();
if (!response.ok) {
if (response.status === 403) {
throw new Error(t("err403"));
}
if (response.status === 404) {
throw new Error(t("err404", { tag: cleanTag }));
}
throw new Error(t("errApi", { status: response.status }) + text);
}
return JSON.parse(text);
}
async function removeAccount(tag) {
accounts = accounts.filter((acc) => acc.tag !== tag);
await browser.storage.local.set({ accounts: accounts });
renderAccounts();
}
function getReadableText(val, fallback) {
if (!val) return fallback;
if (typeof val === "string") return val;
if (typeof val === "object" && val.en) return val.en;
return fallback;
}
function translateClanRole(role) {
const r = String(role || "").toLowerCase();
if (r === "leader") return { text: t("leader"), color: "#ffd15c" };
if (r === "coleader") return { text: t("coleader"), color: "#63b3ed" };
if (r === "elder") return { text: t("elder"), color: "#68d391" };
return { text: t("member"), color: "#8fa3cc" };
}
function getDisplayCardLevel(card) {
if (!card || typeof card.level !== "number") return "";
if (typeof card.maxLevel === "number") {
return 16 - (card.maxLevel - card.level);
}
return card.level;
}
function createCardElement(card) {
const url = card.iconUrls && card.iconUrls.medium ? card.iconUrls.medium : "";
if (!url) return null;
const title = getReadableText(card.name, t("card"));
const realLvl = getDisplayCardLevel(card);
const wrap = document.createElement("div");
wrap.style.position = "relative";
wrap.style.flex = "1 1 0";
wrap.style.minWidth = "0";
wrap.style.borderRadius = "6px";
wrap.style.background = "linear-gradient(180deg, #16223b 0%, #0b111e 100%)";
wrap.style.border = "1px solid #2c406b";
wrap.style.padding = "2px";
wrap.style.boxShadow = "0 2px 5px rgba(0,0,0,0.4)";
wrap.title = title + (realLvl ? " (" + t("lvlShort") + " " + realLvl + ")" : "");
const img = document.createElement("img");
img.src = url;
img.style.width = "100%";
img.style.height = "auto";
img.style.aspectRatio = "4 / 5";
img.style.objectFit = "contain";
img.style.display = "block";
wrap.appendChild(img);
if (realLvl) {
const badge = document.createElement("span");
badge.textContent = realLvl;
badge.style.position = "absolute";
badge.style.bottom = "1px";
badge.style.right = "1px";
badge.style.background = realLvl >= 15 ? "linear-gradient(180deg, #ffd15c, #d68910)" : "rgba(11, 17, 30, 0.92)";
badge.style.color = realLvl >= 15 ? "#1c1303" : "#ffd15c";
badge.style.fontSize = "9px";
badge.style.fontWeight = "800";
badge.style.padding = "0 3px";
badge.style.borderRadius = "4px";
badge.style.lineHeight = "1.25";
badge.style.boxShadow = "0 1px 2px rgba(0,0,0,0.6)";
wrap.appendChild(badge);
}
return wrap;
}
function createCrownSvg(colorHex, filled) {
const crown = document.createElement("span");
crown.textContent = "♛";
crown.style.fontSize = "14px";
crown.style.lineHeight = "1";
crown.style.color = filled ? colorHex : "#3d4c6b";
crown.style.opacity = filled ? "1" : "0.45";
if (filled) {
crown.style.textShadow = "0 0 6px " + colorHex;
}
return crown;
}
function createCrownsDisplay(myCrowns, oppCrowns) {
const box = document.createElement("div");
box.style.display = "flex";
box.style.alignItems = "center";
box.style.gap = "4px";
const blueGroup = document.createElement("div");
blueGroup.style.display = "flex";
blueGroup.style.alignItems = "center";
blueGroup.style.gap = "1px";
for (let i = 0; i < 3; i++) {
blueGroup.appendChild(createCrownSvg("#4299e1", i < myCrowns));
}
const scoreText = document.createElement("span");
scoreText.textContent = myCrowns + ":" + oppCrowns;
scoreText.style.fontSize = "11px";
scoreText.style.fontWeight = "800";
scoreText.style.color = "#f8fafc";
scoreText.style.margin = "0 3px";
const redGroup = document.createElement("div");
redGroup.style.display = "flex";
redGroup.style.alignItems = "center";
redGroup.style.gap = "1px";
for (let i = 0; i < 3; i++) {
redGroup.appendChild(createCrownSvg("#f56565", i < oppCrowns));
}
box.appendChild(blueGroup);
box.appendChild(scoreText);
box.appendChild(redGroup);
return box;
}
function createDailyStatsBar(dailyStats) {
const todayKey = getTodayDateKey();
const isToday = dailyStats && dailyStats.date === todayKey;
const wins = isToday ? dailyStats.wins || 0 : 0;
const losses = isToday ? dailyStats.losses || 0 : 0;
const draws = isToday ? dailyStats.draws || 0 : 0;
const total = wins + losses;
const wr = total > 0 ? Math.round((wins / total) * 100) + "%" : "—";
const bar = document.createElement("div");
bar.style.marginTop = "8px";
bar.style.background = "linear-gradient(90deg, #131d33 0%, #182542 100%)";
bar.style.padding = "7px 10px";
bar.style.borderRadius = "8px";
bar.style.border = "1px solid #2b3f6b";
bar.style.display = "flex";
bar.style.justifyContent = "space-between";
bar.style.alignItems = "center";
bar.style.fontSize = "11px";
const labelSpan = document.createElement("span");
labelSpan.style.color = "#9eb0d4";
labelSpan.style.fontWeight = "600";
labelSpan.textContent = t("today");
const valuesBox = document.createElement("div");
valuesBox.style.display = "flex";
valuesBox.style.alignItems = "center";
valuesBox.style.gap = "6px";
valuesBox.style.fontWeight = "800";
const winSpan = document.createElement("span");
winSpan.style.color = "#68d391";
winSpan.style.background = "rgba(72, 187, 120, 0.15)";
winSpan.style.padding = "2px 6px";
winSpan.style.borderRadius = "5px";
winSpan.textContent = wins + " " + t("wShort");
const lossSpan = document.createElement("span");
lossSpan.style.color = "#fc8181";
lossSpan.style.background = "rgba(245, 101, 101, 0.15)";
lossSpan.style.padding = "2px 6px";
lossSpan.style.borderRadius = "5px";
lossSpan.textContent = losses + " " + t("lShort");
valuesBox.appendChild(winSpan);
valuesBox.appendChild(lossSpan);
if (draws > 0) {
const drawSpan = document.createElement("span");
drawSpan.style.color = "#ffd15c";
drawSpan.style.background = "rgba(245, 185, 66, 0.15)";
drawSpan.style.padding = "2px 6px";
drawSpan.style.borderRadius = "5px";
drawSpan.textContent = draws + " " + t("dShort");
valuesBox.appendChild(drawSpan);
}
const wrSpan = document.createElement("span");
wrSpan.style.color = "#ffd15c";
wrSpan.style.fontSize = "10px";
wrSpan.style.background = "#0e1526";
wrSpan.style.border = "1px solid #2b3f6b";
wrSpan.style.padding = "2px 6px";
wrSpan.style.borderRadius = "5px";
wrSpan.textContent = "WR " + wr;
valuesBox.appendChild(wrSpan);
bar.appendChild(labelSpan);
bar.appendChild(valuesBox);
return bar;
}
function createTrophyChart(history, currentTrophies) {
const points =
Array.isArray(history) && history.length > 0
? history.map((p) => p.t)
: [currentTrophies || 0];
const box = document.createElement("div");
box.style.marginTop = "8px";
box.style.background = "#0f1729";
box.style.padding = "8px 10px";
box.style.borderRadius = "8px";
box.style.border = "1px solid #26385e";
const header = document.createElement("div");
header.style.display = "flex";
header.style.justifyContent = "space-between";
header.style.alignItems = "center";
header.style.fontSize = "10px";
header.style.color = "#8fa3cc";
header.style.marginBottom = "5px";
const minVal = Math.min.apply(null, points);
const maxVal = Math.max.apply(null, points);
const firstPoint = points.at(0) || 0;
const lastPoint = points.at(-1) || 0;
const delta = points.length >= 2 ? lastPoint - firstPoint : 0;
const deltaStr = delta > 0 ? "+" + delta : String(delta);
const deltaColor = delta > 0 ? "#68d391" : delta < 0 ? "#fc8181" : "#8fa3cc";
const titleSpan = document.createElement("span");
titleSpan.style.fontWeight = "600";
titleSpan.textContent = t("seasonalTrophies") + " (" + minVal + " – " + maxVal + ")";
const deltaSpan = document.createElement("span");
deltaSpan.textContent = points.length >= 2 ? deltaStr + " 🏆" : t("start");
deltaSpan.style.fontWeight = "800";
deltaSpan.style.color = deltaColor;
header.appendChild(titleSpan);
header.appendChild(deltaSpan);
box.appendChild(header);
const canvas = document.createElement("canvas");
canvas.width = 400;
canvas.height = 50;
canvas.style.width = "100%";
canvas.style.height = "50px";
canvas.style.display = "block";
const ctx = canvas.getContext("2d");
const plotPoints = points.length === 1 ? [firstPoint, firstPoint] : points;
const span = maxVal - minVal || 1;
const padX = 6;
const padY = 6;
const coords = plotPoints.map((val, idx) => {
const x = padX + (idx / (plotPoints.length - 1)) * (canvas.width - padX * 2);
const y = canvas.height - padY - ((val - minVal) / span) * (canvas.height - padY * 2);
return { x: x, y: y };
});
const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
grad.addColorStop(0, "rgba(255, 209, 92, 0.28)");
grad.addColorStop(1, "rgba(255, 209, 92, 0.0)");
const firstCoord = coords.at(0);
const lastCoord = coords.at(-1);
ctx.beginPath();
ctx.moveTo(firstCoord.x, canvas.height - 2);
coords.forEach((c) => ctx.lineTo(c.x, c.y));
ctx.lineTo(lastCoord.x, canvas.height - 2);
ctx.closePath();
ctx.fillStyle = grad;
ctx.fill();
ctx.beginPath();
coords.forEach((c, idx) => {
if (idx === 0) ctx.moveTo(c.x, c.y);
else ctx.lineTo(c.x, c.y);
});
ctx.strokeStyle = "#ffd15c";
ctx.lineWidth = 2.2;
ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.stroke();
coords.forEach((c, idx) => {
if (idx === 0 || idx === coords.length - 1 || coords.length <= 12) {
ctx.beginPath();
ctx.arc(c.x, c.y, idx === coords.length - 1 ? 3.5 : 2, 0, Math.PI * 2);
ctx.fillStyle = idx === coords.length - 1 ? "#ffffff" : "#ffd15c";
ctx.fill();
}
});
box.appendChild(canvas);
return box;
}
function formatBattleTime(rawTime) {
const date = parseBattleDate(rawTime);
if (!date) return "";
const diffMin = Math.floor((Date.now() - date.getTime()) / 60000);
if (diffMin < 1) return t("justNow");
if (diffMin < 60) return diffMin + t("minAgo");
const diffHours = Math.floor(diffMin / 60);
if (diffHours < 24) return diffHours + t("hAgo");
return Math.floor(diffHours / 24) + t("dAgo");
}
function analyzeMatchup(myCards, oppCards, myCrowns, oppCrowns) {
const calcStats = (cards) => {
if (!Array.isArray(cards) || cards.length === 0) return { avgLvl: 14, names: new Array() };
let lvlSum = 0;
let count = 0;
const names = new Array();
cards.forEach((c) => {
const realLvl = getDisplayCardLevel(c);
if (typeof realLvl === "number") {
lvlSum += realLvl;
count++;
}
const n = getReadableText(c.name, "").toLowerCase();
if (n) names.push(n);
});
return {
avgLvl: count > 0 ? lvlSum / count : 14,
names: names
};
};
const myStat = calcStats(myCards);
const oppStat = calcStats(oppCards);
const oppNames = oppStat.names.join(" ");
let archetype = t("archHybrid");
if (oppNames.includes("hog rider") && (oppNames.includes("musketeer") || oppNames.includes("ice golem") || oppNames.includes("cannon"))) {
archetype = t("archHog");
} else if (oppNames.includes("goblin barrel") && (oppNames.includes("princess") || oppNames.includes("goblin gang") || oppNames.includes("inferno tower"))) {
archetype = t("archLogbait");
} else if (oppNames.includes("x-bow") || oppNames.includes("mortar")) {
archetype = t("archSiege");
} else if (oppNames.includes("golem") || oppNames.includes("lava hound") || oppNames.includes("electro giant")) {
archetype = t("archBeatdown");
} else if (oppNames.includes("pekka") || oppNames.includes("battle ram") || oppNames.includes("bandit") || oppNames.includes("royal ghost")) {
archetype = t("archBridgespam");
} else if (oppNames.includes("miner") && (oppNames.includes("poison") || oppNames.includes("wall breakers"))) {
archetype = t("archMiner");
} else if (oppNames.includes("balloon") && (oppNames.includes("lumberjack") || oppNames.includes("freeze"))) {
archetype = t("archLumberloon");
} else if (oppNames.includes("mega knight")) {
archetype = t("archMK");
} else if (oppNames.includes("graveyard")) {
archetype = t("archGY");
} else if (oppNames.includes("royal giant")) {
archetype = t("archRG");
}
const lvlDiff = myStat.avgLvl - oppStat.avgLvl;
const isWin = myCrowns > oppCrowns;
const isLoss = myCrowns < oppCrowns;
let verdictText = t("verdEven");
let verdictColor = "#9eb0d4";
if (isWin && lvlDiff <= -0.4) {
verdictText = t("verdUpset");
verdictColor = "#ffd15c";
} else if (isWin && myCrowns === 3) {
verdictText = t("verdCrush");
verdictColor = "#68d391";
} else if (isLoss && lvlDiff <= -0.5) {
verdictText = t("verdOverlvl");
verdictColor = "#fc8181";
} else if (isWin) {
verdictText = t("verdSolid");
verdictColor = "#68d391";
} else if (isLoss && Math.abs(myCrowns - oppCrowns) === 1) {
verdictText = t("verdCloseLoss");
verdictColor = "#feb2b2";
}
const totalPower = myStat.avgLvl + oppStat.avgLvl;
const bluePercent = totalPower > 0 ? Math.min(80, Math.max(20, Math.round((myStat.avgLvl / totalPower) * 100))) : 50;
return {
archetype: archetype,
verdictText: verdictText,
verdictColor: verdictColor,
bluePercent: bluePercent
};
}
function renderBattleLog(battles, container, activeFilter) {
const filterMode = activeFilter || "all";
container.innerHTML = "";
if (!Array.isArray(battles) || battles.length === 0) {
const emptyMsg = document.createElement("div");
emptyMsg.textContent = t("noRecentBattles");
emptyMsg.style.fontSize = "11px";
emptyMsg.style.color = "#8fa3cc";
emptyMsg.style.textAlign = "center";
emptyMsg.style.padding = "8px";
container.appendChild(emptyMsg);
return;
}
const filterBar = document.createElement("div");
filterBar.style.display = "flex";
filterBar.style.gap = "5px";
filterBar.style.marginBottom = "4px";
const tabs = [
{ id: "all", text: t("all") },
{ id: "ranked", text: "⚔️ " + t("ranked") },
{ id: "seasonal", text: "🏆 " + t("seasonal") }
];
tabs.forEach((tab) => {
const btn = document.createElement("button");
btn.textContent = tab.text;
const isActive = filterMode === tab.id;
btn.style.flex = "1";
btn.style.fontSize = "10px";
btn.style.fontWeight = "700";
btn.style.padding = "5px 4px";
btn.style.borderRadius = "6px";
btn.style.cursor = "pointer";
btn.style.border = isActive ? "1px solid #ffd15c" : "1px solid #2b3f6b";
btn.style.background = isActive
? "linear-gradient(180deg, #2d4373 0%, #1e2f54 100%)"
: "#121b2e";
btn.style.color = isActive ? "#ffd15c" : "#9eb0d4";
btn.addEventListener("click", () => {
renderBattleLog(battles, container, tab.id);
});
filterBar.appendChild(btn);
});
container.appendChild(filterBar);
const filtered = battles.filter((b) => {
if (filterMode === "all") return true;
return classifyBattle(b).category === filterMode;
});
if (filtered.length === 0) {
const emptyDiv = document.createElement("div");
emptyDiv.textContent = t("noBattlesMode");
emptyDiv.style.fontSize = "11px";
emptyDiv.style.color = "#8fa3cc";
emptyDiv.style.textAlign = "center";
emptyDiv.style.padding = "10px";
container.appendChild(emptyDiv);
return;
}
const recent = filtered.slice(0, 12);
recent.forEach((b) => {
const myTeam = Array.isArray(b.team) && b.team.length > 0 ? b.team.at(0) : {};
const oppTeam = Array.isArray(b.opponent) && b.opponent.length > 0 ? b.opponent.at(0) : {};
const myCrowns = typeof myTeam.crowns === "number" ? myTeam.crowns : 0;
const oppCrowns = typeof oppTeam.crowns === "number" ? oppTeam.crowns : 0;
let borderColor = "#ffd15c";
let cardBg = "linear-gradient(90deg, rgba(255,209,92,0.08) 0%, #162138 35%)";
let outcomeLabel = t("draw");
let outcomeColor = "#ffd15c";
if (myCrowns > oppCrowns) {
borderColor = "#48bb78";
cardBg = "linear-gradient(90deg, rgba(72,187,120,0.12) 0%, #162138 35%)";
outcomeLabel = t("victory");
outcomeColor = "#68d391";
} else if (myCrowns < oppCrowns) {
borderColor = "#f56565";
cardBg = "linear-gradient(90deg, rgba(245,101,101,0.12) 0%, #162138 35%)";
outcomeLabel = t("defeat");
outcomeColor = "#fc8181";
}
const myName = myTeam.name ? myTeam.name : t("you");
const oppName = oppTeam.name ? oppTeam.name : (oppTeam.tag || t("opponent"));
const badgeInfo = classifyBattle(b);
const timeAgo = formatBattleTime(b.battleTime);
let changeText = "";
let changeColor = badgeInfo.color;
if (badgeInfo.category === "ranked") {
if (myCrowns > oppCrowns) {
changeText = "+1 ⚔️";
changeColor = "#68d391";
} else if (myCrowns < oppCrowns) {
if (typeof myTeam.trophyChange === "number" && myTeam.trophyChange < 0) {
changeText = "-1 ⚔️";
changeColor = "#fc8181";
} else {
changeText = t("shieldZero");
changeColor = "#ffd15c";
}
}
} else if (typeof myTeam.trophyChange === "number") {
const sign = myTeam.trophyChange > 0 ? "+" : "";
changeText = sign + myTeam.trophyChange + " " + badgeInfo.icon;
}
const matchup = analyzeMatchup(myTeam.cards, oppTeam.cards, myCrowns, oppCrowns);
const row = document.createElement("div");
row.style.display = "flex";
row.style.flexDirection = "column";
row.style.gap = "6px";
row.style.padding = "8px";
row.style.borderRadius = "8px";
row.style.fontSize = "11px";
row.style.background = cardBg;
row.style.border = "1px solid #26385e";
row.style.borderLeft = "4px solid " + borderColor;
const header = document.createElement("div");
header.style.display = "flex";
header.style.justifyContent = "space-between";
header.style.alignItems = "flex-start";
header.style.gap = "6px";
const leftDiv = document.createElement("div");
leftDiv.style.display = "flex";
leftDiv.style.flexDirection = "column";
leftDiv.style.gap = "4px";
leftDiv.style.minWidth = "0";
leftDiv.style.flex = "1";
const playersRow = document.createElement("div");
playersRow.style.fontWeight = "700";
playersRow.style.fontSize = "11px";
playersRow.style.whiteSpace = "nowrap";
playersRow.style.overflow = "hidden";
playersRow.style.textOverflow = "ellipsis";
playersRow.title = myName + " vs " + oppName;
const mySpan = document.createElement("span");
mySpan.style.color = "#7cc4fa";
mySpan.textContent = myName;
const vsSpan = document.createElement("span");
vsSpan.style.color = "#8fa3cc";
vsSpan.style.fontWeight = "400";
vsSpan.textContent = " vs ";
const oppSpan = document.createElement("span");
oppSpan.style.color = "#feb2b2";
oppSpan.textContent = oppName;
playersRow.appendChild(mySpan);
playersRow.appendChild(vsSpan);
playersRow.appendChild(oppSpan);
const metaRow = document.createElement("div");
metaRow.style.display = "flex";
metaRow.style.alignItems = "center";
metaRow.style.gap = "5px";
metaRow.style.flexWrap = "wrap";
const modeBadge = document.createElement("span");
modeBadge.textContent = badgeInfo.icon + " " + badgeInfo.label;
modeBadge.style.fontSize = "10px";
modeBadge.style.fontWeight = "700";
modeBadge.style.padding = "1px 6px";
modeBadge.style.borderRadius = "5px";
modeBadge.style.background = badgeInfo.bg;
modeBadge.style.color = badgeInfo.color;
modeBadge.style.border = "1px solid " + badgeInfo.border;
metaRow.appendChild(modeBadge);
if (timeAgo) {
const timeSpan = document.createElement("span");
timeSpan.textContent = timeAgo;
timeSpan.style.fontSize = "10px";
timeSpan.style.color = "#8fa3cc";
metaRow.appendChild(timeSpan);
}
leftDiv.appendChild(playersRow);
leftDiv.appendChild(metaRow);
const rightDiv = document.createElement("div");
rightDiv.style.textAlign = "right";
rightDiv.style.display = "flex";
rightDiv.style.flexDirection = "column";
rightDiv.style.gap = "2px";
rightDiv.style.flexShrink = "0";
const scoreDiv = document.createElement("div");
scoreDiv.textContent = outcomeLabel;
scoreDiv.style.fontWeight = "800";
scoreDiv.style.fontSize = "12px";
scoreDiv.style.color = outcomeColor;
rightDiv.appendChild(scoreDiv);
if (changeText) {
const trDiv = document.createElement("div");
trDiv.textContent = changeText;
trDiv.style.fontSize = "10px";
trDiv.style.fontWeight = "700";
trDiv.style.color = changeColor;
rightDiv.appendChild(trDiv);
}
header.appendChild(leftDiv);
header.appendChild(rightDiv);
row.appendChild(header);
const insightBox = document.createElement("div");
insightBox.style.display = "flex";
insightBox.style.flexDirection = "column";
insightBox.style.gap = "5px";
insightBox.style.background = "#0e1628";
insightBox.style.padding = "5px 8px";
insightBox.style.borderRadius = "6px";
insightBox.style.border = "1px solid #213256";
const topInsight = document.createElement("div");
topInsight.style.display = "flex";
topInsight.style.justifyContent = "space-between";
topInsight.style.alignItems = "center";
topInsight.style.fontSize = "10px";
const archSpan = document.createElement("span");
archSpan.style.fontWeight = "700";
archSpan.style.color = "#cbd5e0";
archSpan.textContent = matchup.archetype;
 topInsight.appendChild(archSpan);
    topInsight.appendChild(createCrownsDisplay(myCrowns, oppCrowns));

    const powerBarWrap = document.createElement("div");
    powerBarWrap.style.width = "100%";
    powerBarWrap.style.height = "4px";
    powerBarWrap.style.background = "#f56565";
    powerBarWrap.style.borderRadius = "3px";
    powerBarWrap.style.overflow = "hidden";
    powerBarWrap.title = t("power_ratio");

    const blueFill = document.createElement("div");
    blueFill.style.width = matchup.bluePercent + "%";
    blueFill.style.height = "100%";
    blueFill.style.background = "#4299e1";
    powerBarWrap.appendChild(blueFill);

    const verdictLine = document.createElement("div");
    verdictLine.style.fontSize = "10px";
    verdictLine.style.fontWeight = "700";
    verdictLine.style.color = matchup.verdictColor;
    verdictLine.textContent = matchup.verdictText;

    insightBox.appendChild(topInsight);
    insightBox.appendChild(powerBarWrap);
    insightBox.appendChild(verdictLine);
    row.appendChild(insightBox);

    if (Array.isArray(oppTeam.cards) && oppTeam.cards.length > 0) {
      const oppDeckRow = document.createElement("div");
      oppDeckRow.style.display = "flex";
      oppDeckRow.style.gap = "4px";
      oppDeckRow.style.width = "100%";
      oppDeckRow.style.paddingTop = "4px";
      oppTeam.cards.forEach((c) => {
        const cardEl = createCardElement(c);
        if (cardEl) oppDeckRow.appendChild(cardEl);
      });
      row.appendChild(oppDeckRow);
    }

    container.appendChild(row);
  });
}

function summarizePeriodStats(playerData, battles, fromMs, toMs, modeFilter) {
  let wins = 0;
  let losses = 0;
  let draws = 0;
  let crowns = 0;

  const list = Array.isArray(battles) ? battles : new Array();
  for (let i = 0; i < list.length; i++) {
    const b = list.at(i);
    if (modeFilter !== "all" && classifyBattle(b).category !== modeFilter) continue;

    const bDate = parseBattleDate(b.battleTime);
    if (bDate) {
      const timeVal = bDate.getTime();
      if (fromMs && timeVal < fromMs) continue;
      if (toMs && timeVal > toMs) continue;
    }

    const myTeam = Array.isArray(b.team) && b.team.length > 0 ? b.team.at(0) : {};
    const oppTeam = Array.isArray(b.opponent) && b.opponent.length > 0 ? b.opponent.at(0) : {};

    const myCrowns = typeof myTeam.crowns === "number" ? myTeam.crowns : 0;
    const oppCrowns = typeof oppTeam.crowns === "number" ? oppTeam.crowns : 0;

    crowns += myCrowns;
    if (myCrowns > oppCrowns) wins++;
    else if (myCrowns < oppCrowns) losses++;
    else draws++;
  }

  const total = wins + losses;
  const winrate = total > 0 ? Number(((wins / total) * 100).toFixed(1)) : 0;

  return {
    name: playerData.name || playerData.tag,
    tag: playerData.tag,
    winrate: winrate,
    wins: wins,
    losses: losses,
    draws: draws,
    crowns: crowns,
    trophies: playerData.trophies || 0,
    bestTrophies: playerData.bestTrophies || 0,
    gamesCount: wins + losses + draws
  };
}

function formatInputDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

function parseLocalBoundary(dateStr, isEnd) {
  if (!dateStr) return null;
  const parts = dateStr.split("-");
  if (parts.length !== 3) return null;
  const year = Number(parts.at(0));
const month = Number(parts.at(1)) - 1;
  const day = Number(parts.at(2));
  const d = isEnd
    ? new Date(year, month, day, 23, 59, 59, 999)
    : new Date(year, month, day, 0, 0, 0, 0);
  return isNaN(d.getTime()) ? null : d.getTime();
}

function openComparePanel() {
  let panel = document.getElementById("compareView");
  if (!panel) {
    panel = document.createElement("div");
    panel.id = "compareView";
    panel.style.background = "#121b2e";
    panel.style.border = "1px solid #2b3f6b";
    panel.style.borderRadius = "10px";
    panel.style.padding = "10px";
    panel.style.marginBottom = "10px";

    const listEl = document.getElementById("accountsList");
    if (listEl && listEl.parentNode) {
      listEl.parentNode.insertBefore(panel, listEl);
    } else {
      document.body.appendChild(panel);
    }
  }

  const clanEl = document.getElementById("clanView");
  if (clanEl) clanEl.classList.add("hidden");

  panel.classList.remove("hidden");
  panel.innerHTML = "";

  const topBar = document.createElement("div");
  topBar.style.display = "flex";
  topBar.style.justifyContent = "space-between";
  topBar.style.alignItems = "center";
  topBar.style.marginBottom = "10px";

  const titleEl = document.createElement("div");
  titleEl.style.fontSize = "14px";
  titleEl.style.fontWeight = "800";
  titleEl.style.color = "#ffd15c";
  titleEl.textContent = "🆚 Сравнение игроков";

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "✕";
  closeBtn.style.background = "rgba(255,255,255,0.06)";
  closeBtn.style.border = "1px solid #2c3e66";
  closeBtn.style.color = "#8fa3cc";
  closeBtn.style.width = "24px";
  closeBtn.style.height = "24px";
  closeBtn.style.borderRadius = "6px";
  closeBtn.style.cursor = "pointer";
  closeBtn.addEventListener("click", () => {
    panel.classList.add("hidden");
  });

  topBar.appendChild(titleEl);
  topBar.appendChild(closeBtn);
  panel.appendChild(topBar);

  const tagsRow = document.createElement("div");
  tagsRow.style.display = "flex";
  tagsRow.style.gap = "6px";
  tagsRow.style.marginBottom = "8px";

  const p1Input = document.createElement("input");
  p1Input.type = "text";
  p1Input.placeholder = "Тег 1 (#...)";
  p1Input.value = Array.isArray(accounts) && accounts.length > 0 ? accounts[0].tag : "";

  const p2Input = document.createElement("input");
  p2Input.type = "text";
  p2Input.placeholder = "Тег 2 (#...)";
  p2Input.value = Array.isArray(accounts) && accounts.length > 1 ? accounts[1].tag : "";

  tagsRow.appendChild(p1Input);
  tagsRow.appendChild(p2Input);
  panel.appendChild(tagsRow);

  if (Array.isArray(accounts) && accounts.length > 0) {
    const quickBar = document.createElement("div");
    quickBar.style.display = "flex";
    quickBar.style.flexWrap = "wrap";
    quickBar.style.gap = "4px";
    quickBar.style.marginBottom = "8px";

    accounts.forEach((acc) => {
      const chip = document.createElement("button");
      chip.textContent = acc.data && acc.data.name ? acc.data.name : acc.tag;
      chip.style.fontSize = "10px";
      chip.style.padding = "2px 7px";
      chip.style.borderRadius = "5px";
      chip.style.background = "#121b2e";
      chip.style.border = "1px solid #2b3f6b";
      chip.style.color = "#9eb0d4";
      chip.style.cursor = "pointer";
      chip.addEventListener("click", () => {
        if (!p1Input.value.trim()) p1Input.value = acc.tag;
        else if (!p2Input.value.trim() && p1Input.value.trim().toUpperCase() !== acc.tag) p2Input.value = acc.tag;
        else p2Input.value = acc.tag;
      });
      quickBar.appendChild(chip);
    });
    panel.appendChild(quickBar);
  }

  const datesBox = document.createElement("div");
  datesBox.style.background = "#0e1526";
  datesBox.style.border = "1px solid #243456";
  datesBox.style.borderRadius = "8px";
  datesBox.style.padding = "8px";
  datesBox.style.marginBottom = "8px";

  const datesHeader = document.createElement("div");
  datesHeader.style.display = "flex";
  datesHeader.style.justifyContent = "space-between";
  datesHeader.style.alignItems = "center";
  datesHeader.style.marginBottom = "6px";

  const datesLabel = document.createElement("span");
  datesLabel.style.fontSize = "11px";
  datesLabel.style.fontWeight = "700";
  datesLabel.style.color = "#a3b5d9";
  datesLabel.textContent = "📅 Период матчей";

  const presetsBox = document.createElement("div");
  presetsBox.style.display = "flex";
  presetsBox.style.gap = "4px";

  const today = new Date();
  const weekAgo = new Date(Date.now() - 7 * 86400000);

  const dateFromInput = document.createElement("input");
  dateFromInput.type = "date";
  dateFromInput.value = formatInputDate(weekAgo);
  dateFromInput.style.flex = "1";
  dateFromInput.style.background = "#0b101d";
  dateFromInput.style.border = "1px solid #2d426e";
  dateFromInput.style.color = "#fff";
  dateFromInput.style.padding = "5px 6px";
  dateFromInput.style.borderRadius = "6px";
  dateFromInput.style.fontSize = "11px";

  const dateToInput = document.createElement("input");
  dateToInput.type = "date";
  dateToInput.value = formatInputDate(today);
  dateToInput.style.flex = "1";
  dateToInput.style.background = "#0b101d";
  dateToInput.style.border = "1px solid #2d426e";
  dateToInput.style.color = "#fff";
  dateToInput.style.padding = "5px 6px";
  dateToInput.style.borderRadius = "6px";
  dateToInput.style.fontSize = "11px";

  const makePreset = (label, fn) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.fontSize = "9px";
    b.style.padding = "2px 6px";
    b.style.borderRadius = "4px";
    b.style.background = "#1c2947";
    b.style.border = "1px solid #334b7d";
    b.style.color = "#cbd5e0";
    b.style.cursor = "pointer";
    b.addEventListener("click", fn);
    presetsBox.appendChild(b);
  };

  makePreset("Сегодня", () => {
    const d = formatInputDate(new Date());
    dateFromInput.value = d;
    dateToInput.value = d;
  });

  makePreset("7 дней", () => {
    dateFromInput.value = formatInputDate(new Date(Date.now() - 7 * 86400000));
    dateToInput.value = formatInputDate(new Date());
  });

  makePreset("Весь лог", () => {
    dateFromInput.value = "";
    dateToInput.value = "";
  });

  datesHeader.appendChild(datesLabel);
  datesHeader.appendChild(presetsBox);
  datesBox.appendChild(datesHeader);

  const dateInputsRow = document.createElement("div");
  dateInputsRow.style.display = "flex";
  dateInputsRow.style.gap = "6px";
  dateInputsRow.appendChild(dateFromInput);
  dateInputsRow.appendChild(dateToInput);
  datesBox.appendChild(dateInputsRow);

  const modeRow = document.createElement("div");
  modeRow.style.display = "flex";
  modeRow.style.alignItems = "center";
  modeRow.style.justifyContent = "space-between";
  modeRow.style.marginTop = "6px";
  modeRow.style.fontSize = "11px";
  modeRow.style.color = "#9eb0d4";

  const modeLbl = document.createElement("span");
  modeLbl.textContent = "Режим боёв:";

  const modeSelect = document.createElement("select");
  modeSelect.style.background = "#0b101d";
  modeSelect.style.border = "1px solid #2d426e";
  modeSelect.style.color = "#fff";
  modeSelect.style.padding = "4px 6px";
  modeSelect.style.borderRadius = "6px";
  modeSelect.style.fontSize = "11px";

  const opts = [
    { val: "all", text: "Все режимы" },
    { val: "ranked", text: "⚔️ Рейтинговый" },
    { val: "seasonal", text: "🏆 Сезонный" }
  ];
  opts.forEach((o) => {
    const optEl = document.createElement("option");
    optEl.value = o.val;
    optEl.textContent = o.text;
    modeSelect.appendChild(optEl);
  });

  modeRow.appendChild(modeLbl);
  modeRow.appendChild(modeSelect);
  datesBox.appendChild(modeRow);
  panel.appendChild(datesBox);

  const criteriaBox = document.createElement("div");
  criteriaBox.style.background = "#0e1526";
  criteriaBox.style.border = "1px solid #243456";
  criteriaBox.style.borderRadius = "8px";
  criteriaBox.style.padding = "8px";
  criteriaBox.style.marginBottom = "8px";

  const critTitle = document.createElement("div");
  critTitle.style.fontSize = "11px";
  critTitle.style.fontWeight = "700";
  critTitle.style.color = "#a3b5d9";
  critTitle.style.marginBottom = "5px";
  critTitle.textContent = "📊 Критерии сравнения";
  criteriaBox.appendChild(critTitle);

  const critGrid = document.createElement("div");
  critGrid.style.display = "grid";
  critGrid.style.gridTemplateColumns = "repeat(2, 1fr)";
  critGrid.style.gap = "4px";

  const criteriaDefs = [
    { key: "winrate", label: "📈 Винрейт", checked: true, higherWins: true, suffix: "%" },
    { key: "wins", label: "✅ Победы", checked: true, higherWins: true, suffix: "" },
    { key: "losses", label: "❌ Поражения", checked: true, higherWins: false, suffix: "" },
    { key: "crowns", label: "👑 Короны", checked: false, higherWins: true, suffix: "" },
    { key: "trophies", label: "🏆 Кубки", checked: true, higherWins: true, suffix: "" },
    { key: "bestTrophies", label: "⭐ Рекорд", checked: false, higherWins: true, suffix: "" }
  ];

  const checkboxes = {};
  criteriaDefs.forEach((c) => {
    const lbl = document.createElement("label");
    lbl.style.display = "flex";
    lbl.style.alignItems = "center";
    lbl.style.gap = "5px";
    lbl.style.fontSize = "10px";
    lbl.style.color = "#cbd5e0";
    lbl.style.cursor = "pointer";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = c.checked;
    cb.style.accentColor = "#f5b942";
    checkboxes[c.key] = cb;

    const txt = document.createElement("span");
    txt.textContent = c.label;

    lbl.appendChild(cb);
    lbl.appendChild(txt);
    critGrid.appendChild(lbl);
  });

  criteriaBox.appendChild(critGrid);
  panel.appendChild(criteriaBox);

  const runBtn = document.createElement("button");
  runBtn.textContent = "⚔️ Сравнить игроков";
  runBtn.className = "btn-gold";
  runBtn.style.width = "100%";
  runBtn.style.marginBottom = "8px";
  panel.appendChild(runBtn);

  const resultBox = document.createElement("div");
  panel.appendChild(resultBox);

   runBtn.addEventListener("click", async () => {
    if (!apiKey) {
      showStatus("Сначала сохраните API-токен в настройках ⚙", false);
      return;
    }

    const t1 = p1Input.value.trim();
    const t2 = p2Input.value.trim();
    if (!t1 || !t2) {
      showStatus("Введите оба тега игроков", false);
      return;
    }
const activeCriteria = criteriaDefs.filter((c) => checkboxes[c.key] && checkboxes[c.key].checked);
if (activeCriteria.length === 0) {
showStatus("Выберите хотя бы один критерий", false);
return;
}
runBtn.disabled = true;
runBtn.textContent = "⏳ Загрузка данных...";
resultBox.innerHTML = "";
try {
const fromMs = parseLocalBoundary(dateFromInput.value, false);
const toMs = parseLocalBoundary(dateToInput.value, true);
const modeFilter = modeSelect.value;
const [p1Data, p1Battles, p2Data, p2Battles] = await Promise.all([
fetchApi("FETCH_PLAYER", t1),
fetchApi("FETCH_BATTLELOG", t1),
fetchApi("FETCH_PLAYER", t2),
fetchApi("FETCH_BATTLELOG", t2)
]);
const s1 = summarizePeriodStats(p1Data, p1Battles, fromMs, toMs, modeFilter);
const s2 = summarizePeriodStats(p2Data, p2Battles, fromMs, toMs, modeFilter);
renderComparisonResult(resultBox, s1, s2, activeCriteria);
} catch (err) {
resultBox.innerHTML = "";
const errEl = document.createElement("div");
errEl.style.color = "#fc8181";
errEl.style.fontSize = "11px";
errEl.textContent = err.message;
resultBox.appendChild(errEl);
} finally {
runBtn.disabled = false;
runBtn.textContent = "⚔️ Сравнить игроков";
}
});
}
function renderComparisonResult(container, s1, s2, activeCriteria) {
container.innerHTML = "";
const card = document.createElement("div");
card.style.background = "#0f1729";
card.style.border = "1px solid #2c406b";
card.style.borderRadius = "8px";
card.style.padding = "8px";
const head = document.createElement("div");
head.style.display = "grid";
head.style.gridTemplateColumns = "1fr auto 1fr";
head.style.alignItems = "center";
head.style.gap = "6px";
head.style.paddingBottom = "6px";
head.style.borderBottom = "1px solid #243456";
head.style.marginBottom = "6px";
const n1 = document.createElement("div");
n1.style.fontSize = "12px";
n1.style.fontWeight = "800";
n1.style.color = "#7cc4fa";
n1.style.textAlign = "left";
n1.textContent = s1.name;
const vs = document.createElement("div");
vs.style.fontSize = "10px";
vs.style.fontWeight = "800";
vs.style.color = "#ffd15c";
vs.textContent = "VS";
const n2 = document.createElement("div");
n2.style.fontSize = "12px";
n2.style.fontWeight = "800";
n2.style.color = "#feb2b2";
n2.style.textAlign = "right";
n2.textContent = s2.name;
head.appendChild(n1);
head.appendChild(vs);
head.appendChild(n2);
card.appendChild(head);
let score1 = 0;
let score2 = 0;
activeCriteria.forEach((c) => {
const v1 = s1[c.key];
const v2 = s2[c.key];
let p1Better = false;
let p2Better = false;
if (v1 !== v2) {
if (c.higherWins) {
p1Better = v1 > v2;
p2Better = v2 > v1;
} else {
p1Better = v1 < v2;
p2Better = v2 < v1;
}
}
if (p1Better) score1++;
if (p2Better) score2++;
const row = document.createElement("div");
row.style.display = "grid";
row.style.gridTemplateColumns = "1fr auto 1fr";
row.style.alignItems = "center";
row.style.padding = "4px 6px";
row.style.borderRadius = "5px";
row.style.background = "#141e36";
row.style.marginBottom = "4px";
row.style.fontSize = "11px";
const val1El = document.createElement("div");
val1El.style.textAlign = "left";
val1El.style.fontWeight = "800";
val1El.style.color = p1Better ? "#68d391" : "#e2e8f0";
val1El.textContent = (p1Better ? "👑 " : "") + v1 + c.suffix;
const midEl = document.createElement("div");
midEl.style.textAlign = "center";
midEl.style.fontSize = "10px";
midEl.style.color = "#8fa3cc";
midEl.textContent = c.label.replace(/^[^\s]+\s/, "");
const val2El = document.createElement("div");
val2El.style.textAlign = "right";
val2El.style.fontWeight = "800";
val2El.style.color = p2Better ? "#68d391" : "#e2e8f0";
val2El.textContent = v2 + c.suffix + (p2Better ? " 👑" : "");
row.appendChild(val1El);
row.appendChild(midEl);
row.appendChild(val2El);
card.appendChild(row);
});
const summary = document.createElement("div");
summary.style.marginTop = "6px";
summary.style.paddingTop = "6px";
summary.style.borderTop = "1px solid #243456";
summary.style.display = "flex";
summary.style.justifyContent = "space-between";
summary.style.alignItems = "center";
summary.style.fontSize = "10px";
summary.style.color = "#9eb0d4";
const gamesInfo = document.createElement("span");
gamesInfo.textContent = t("cmp_matches") + ": " + s1.gamesCount + " vs " + s2.gamesCount;
const totalScore = document.createElement("span");
totalScore.style.fontWeight = "800";
totalScore.style.color = "#ffd15c";
totalScore.textContent = t("cmp_score") + ": " + score1 + " : " + score2;
summary.appendChild(gamesInfo);
summary.appendChild(totalScore);
card.appendChild(summary);
container.appendChild(card);
}
async function openMemberPreview(memberTag, clanData) {
clanView.innerHTML = "";
const loadingDiv = document.createElement("div");
loadingDiv.textContent = t("clan_member_loading");
loadingDiv.style.fontSize = "11px";
loadingDiv.style.color = "#8fa3cc";
loadingDiv.style.textAlign = "center";
loadingDiv.style.padding = "12px";
clanView.appendChild(loadingDiv);
try {
const p = await fetchApi("FETCH_PLAYER", memberTag);
clanView.innerHTML = "";
const topNav = document.createElement("div");
topNav.style.display = "flex";
topNav.style.justifyContent = "space-between";
topNav.style.alignItems = "center";
topNav.style.marginBottom = "10px";
const backBtn = document.createElement("button");
backBtn.textContent = t("clan_back");
backBtn.style.background = "#213256";
backBtn.style.border = "1px solid #3a558c";
backBtn.style.color = "#cbd5e0";
backBtn.style.fontSize = "11px";
backBtn.style.fontWeight = "700";
backBtn.style.padding = "4px 8px";
backBtn.style.borderRadius = "6px";
backBtn.style.cursor = "pointer";
backBtn.addEventListener("click", () => {
renderClanData(clanData);
});
const closeBtn = document.createElement("button");
closeBtn.textContent = t("clan_close");
closeBtn.style.background = "transparent";
closeBtn.style.border = "1px solid #2c3e66";
closeBtn.style.color = "#8fa3cc";
closeBtn.style.fontSize = "11px";
closeBtn.style.padding = "4px 8px";
closeBtn.style.borderRadius = "6px";
closeBtn.style.cursor = "pointer";
closeBtn.addEventListener("click", () => {
clanView.classList.add("hidden");
});
topNav.appendChild(backBtn);
topNav.appendChild(closeBtn);
clanView.appendChild(topNav);
const headerRow = document.createElement("div");
headerRow.style.display = "flex";
headerRow.style.justifyContent = "space-between";
headerRow.style.alignItems = "center";
headerRow.style.marginBottom = "8px";
const titleBox = document.createElement("div");
const nameEl = document.createElement("div");
nameEl.style.fontSize = "15px";
nameEl.style.fontWeight = "800";
nameEl.style.color = "#ffffff";
nameEl.textContent = p.name + " (" + t("lvl_short") + " " + (p.expLevel || 0) + ")";
const tagEl = document.createElement("div");
tagEl.style.fontSize = "11px";
tagEl.style.color = "#8fa3cc";
const arenaName = p.arena ? getReadableText(p.arena.name, p.arena.rawName || t("arena_default")) : t("arena_default");
tagEl.textContent = p.tag + " • " + arenaName;
titleBox.appendChild(nameEl);
titleBox.appendChild(tagEl);
const trackBtn = document.createElement("button");
const alreadyTracked = accounts.some((a) => a.tag === p.tag);
trackBtn.textContent = alreadyTracked ? t("clan_tracked") : t("clan_track");
trackBtn.disabled = alreadyTracked;
trackBtn.className = alreadyTracked ? "btn-blue" : "btn-gold";
trackBtn.style.fontSize = "11px";
trackBtn.style.padding = "5px 9px";
trackBtn.addEventListener("click", async () => {
trackBtn.disabled = true;
trackBtn.textContent = "...";
try {
const ok = await addAccountByTag(p.tag);
if (ok) {
trackBtn.textContent = t("clan_tracked");
trackBtn.className = "btn-blue";
}
} catch (e) {
showStatus(e.message, false);
trackBtn.disabled = false;
trackBtn.textContent = t("clan_track");
}
});
headerRow.appendChild(titleBox);
headerRow.appendChild(trackBtn);
clanView.appendChild(headerRow);
const totalGames = (p.wins || 0) + (p.losses || 0);
const winRate = totalGames > 0 ? (((p.wins || 0) / totalGames) * 100).toFixed(1) + "%" : "—";
const miniGrid = document.createElement("div");
miniGrid.style.display = "grid";
miniGrid.style.gridTemplateColumns = "repeat(3,1fr)";
miniGrid.style.gap = "5px";
miniGrid.style.marginBottom = "8px";
const stats = [
{ label: t("stat_trophies"), val: p.trophies || 0, color: "#ffd15c" },
{ label: t("stat_best"), val: p.bestTrophies || 0, color: "#f8fafc" },
{ label: t("stat_winrate"), val: winRate, color: "#7cc4fa" },
{ label: t("stat_wins"), val: p.wins || 0, color: "#68d391" },
{ label: t("stat_losses"), val: p.losses || 0, color: "#fc8181" },
{ label: t("stat_donations"), val: p.donations || 0, color: "#f8fafc" }
];
stats.forEach((st) => {
const cell = document.createElement("div");
cell.style.background = "#0f1729";
cell.style.border = "1px solid #243456";
cell.style.borderRadius = "6px";
cell.style.padding = "5px 4px";
cell.style.textAlign = "center";
const l = document.createElement("div");
l.style.fontSize = "9px";
l.style.color = "#8fa3cc";
l.textContent = st.label;
const v = document.createElement("div");
v.style.fontSize = "12px";
v.style.fontWeight = "800";
v.style.color = st.color;
v.textContent = st.val;
cell.appendChild(l);
cell.appendChild(v);
miniGrid.appendChild(cell);
});
clanView.appendChild(miniGrid);
if (Array.isArray(p.currentDeck) && p.currentDeck.length > 0) {
const deckRow = document.createElement("div");
deckRow.style.display = "flex";
deckRow.style.gap = "4px";
deckRow.style.width = "100%";
deckRow.style.background = "#0f1729";
deckRow.style.padding = "6px";
deckRow.style.borderRadius = "8px";
deckRow.style.border = "1px solid #243456";
deckRow.style.marginBottom = "8px";
p.currentDeck.forEach((c) => {
const el = createCardElement(c);
if (el) deckRow.appendChild(el);
});
clanView.appendChild(deckRow);
}
const battlesToggle = document.createElement("button");
battlesToggle.textContent = t("clan_view_battles");
battlesToggle.className = "btn-blue";
battlesToggle.style.width = "100%";
battlesToggle.style.fontSize = "11px";
clanView.appendChild(battlesToggle);
const memberBattlesBox = document.createElement("div");
memberBattlesBox.className = "hidden";
memberBattlesBox.style.marginTop = "8px";
memberBattlesBox.style.background = "#0e1526";
memberBattlesBox.style.border = "1px solid #26385e";
memberBattlesBox.style.borderRadius = "8px";
memberBattlesBox.style.padding = "6px";
memberBattlesBox.style.display = "flex";
memberBattlesBox.style.flexDirection = "column";
memberBattlesBox.style.gap = "6px";
memberBattlesBox.style.maxHeight = "260px";
memberBattlesBox.style.overflowY = "auto";
clanView.appendChild(memberBattlesBox);
battlesToggle.addEventListener("click", async () => {
if (!memberBattlesBox.classList.contains("hidden")) {
memberBattlesBox.classList.add("hidden");
return;
}
memberBattlesBox.classList.remove("hidden");
memberBattlesBox.textContent = t("loading_battles");
try {
const bLog = await fetchApi("FETCH_BATTLELOG", p.tag);
renderBattleLog(bLog, memberBattlesBox, "all");
} catch (err) {
memberBattlesBox.textContent = err.message;
}
});
} catch (err) {
clanView.innerHTML = "";
const errDiv = document.createElement("div");
errDiv.style.color = "#fc8181";
errDiv.style.fontSize = "11px";
errDiv.textContent = err.message;
clanView.appendChild(errDiv);
}
}
function renderClanData(clan) {
clanView.innerHTML = "";
const topBar = document.createElement("div");
topBar.style.display = "flex";
topBar.style.justifyContent = "space-between";
topBar.style.alignItems = "flex-start";
topBar.style.marginBottom = "8px";
const titleBox = document.createElement("div");
const titleEl = document.createElement("div");
titleEl.style.fontSize = "15px";
titleEl.style.fontWeight = "800";
titleEl.style.color = "#ffd15c";
titleEl.textContent = "🛡 " + (clan.name || t("clan_default"));
const subEl = document.createElement("div");
subEl.style.fontSize = "10px";
subEl.style.color = "#8fa3cc";
subEl.style.marginTop = "2px";
subEl.textContent =
(clan.tag || "") +
" • " + t("clan_members") + ": " +
(clan.members || 0) +
"/50 • 🏆 " +
(clan.clanScore || 0);
titleBox.appendChild(titleEl);
titleBox.appendChild(subEl);
const closeBtn = document.createElement("button");
closeBtn.textContent = "✕";
closeBtn.style.background = "rgba(255,255,255,0.06)";
closeBtn.style.border = "1px solid #2c3e66";
closeBtn.style.color = "#8fa3cc";
closeBtn.style.width = "24px";
closeBtn.style.height = "24px";
closeBtn.style.borderRadius = "6px";
closeBtn.style.cursor = "pointer";
closeBtn.addEventListener("click", () => {
clanView.classList.add("hidden");
});
topBar.appendChild(titleBox);
topBar.appendChild(closeBtn);
clanView.appendChild(topBar);
if (clan.description) {
const descEl = document.createElement("div");
descEl.style.fontSize = "11px";
descEl.style.color = "#cbd5e0";
descEl.style.background = "#0e1526";
descEl.style.padding = "6px 8px";
descEl.style.borderRadius = "6px";
descEl.style.border = "1px solid #243456";
descEl.style.marginBottom = "8px";
descEl.textContent = clan.description;
clanView.appendChild(descEl);
}
const membersList = Array.isArray(clan.memberList) ? clan.memberList : new Array();
const listWrap = document.createElement("div");
listWrap.style.display = "flex";
listWrap.style.flexDirection = "column";
listWrap.style.gap = "5px";
listWrap.style.maxHeight = "280px";
listWrap.style.overflowY = "auto";
listWrap.style.paddingRight = "2px";
membersList.forEach((m) => {
const row = document.createElement("div");
row.style.display = "flex";
row.style.justifyContent = "space-between";
row.style.alignItems = "center";
row.style.background = "#0f1729";
row.style.border = "1px solid #243456";
row.style.borderRadius = "7px";
row.style.padding = "6px 8px";
row.style.gap = "6px";
const left = document.createElement("div");
left.style.display = "flex";
left.style.flexDirection = "column";
left.style.gap = "2px";
left.style.minWidth = "0";
left.style.flex = "1";
const nameLine = document.createElement("div");
nameLine.style.fontSize = "12px";
nameLine.style.fontWeight = "700";
nameLine.style.color = "#ffffff";
nameLine.style.whiteSpace = "nowrap";
nameLine.style.overflow = "hidden";
nameLine.style.textOverflow = "ellipsis";
nameLine.textContent = "#" + (m.clanRank || "-") + " " + (m.name || "");
const roleInfo = translateClanRole(m.role);
const metaLine = document.createElement("div");
metaLine.style.fontSize = "10px";
metaLine.style.color = roleInfo.color;
metaLine.textContent =
roleInfo.text + " • 🏆 " + (m.trophies || 0) + " • 🎁 " + (m.donations || 0);
left.appendChild(nameLine);
left.appendChild(metaLine);
const right = document.createElement("div");
right.style.display = "flex";
right.style.alignItems = "center";
right.style.gap = "4px";
right.style.flexShrink = "0";
const viewBtn = document.createElement("button");
viewBtn.textContent = t("clan_profile");
viewBtn.style.background = "#213256";
viewBtn.style.border = "1px solid #3a558c";
viewBtn.style.color = "#e2e8f0";
viewBtn.style.fontSize = "10px";
viewBtn.style.fontWeight = "700";
viewBtn.style.padding = "4px 6px";
viewBtn.style.borderRadius = "5px";
viewBtn.style.cursor = "pointer";
viewBtn.addEventListener("click", () => {
openMemberPreview(m.tag, clan);
});
const isTracked = accounts.some((a) => a.tag === m.tag);
const addBtn = document.createElement("button");
addBtn.textContent = isTracked ? "✓" : "+";
addBtn.disabled = isTracked;
addBtn.style.background = isTracked ? "#1a365d" : "#2b6cb0";
addBtn.style.border = "1px solid #4299e1";
addBtn.style.color = "#ffffff";
addBtn.style.fontSize = "11px";
addBtn.style.fontWeight = "800";
addBtn.style.width = "24px";
addBtn.style.height = "23px";
addBtn.style.borderRadius = "5px";
addBtn.style.cursor = isTracked ? "default" : "pointer";
addBtn.addEventListener("click", async () => {
addBtn.disabled = true;
addBtn.textContent = "...";
try {
const ok = await addAccountByTag(m.tag);
if (ok) {
addBtn.textContent = "✓";
addBtn.style.background = "#1a365d";
}
} catch (err) {
showStatus(err.message, false);
addBtn.disabled = false;
addBtn.textContent = "+";
}
});
right.appendChild(viewBtn);
right.appendChild(addBtn);
row.appendChild(left);
row.appendChild(right);
listWrap.appendChild(row);
});
clanView.appendChild(listWrap);
}
async function openClanView(clanTag) {
if (!apiKey) {
showStatus(t("msg_save_token_first"), false);
return;
}
if (compareView) compareView.classList.add("hidden");
clanView.classList.remove("hidden");
clanView.innerHTML = "";
const loading = document.createElement("div");
loading.textContent = t("clan_loading");
loading.style.fontSize = "11px";
loading.style.color = "#8fa3cc";
loading.style.textAlign = "center";
loading.style.padding = "12px";
clanView.appendChild(loading);
try {
const clanData = await fetchApi("FETCH_CLAN", clanTag);
renderClanData(clanData);
} catch (err) {
clanView.innerHTML = "";
const errBox = document.createElement("div");
errBox.style.color = "#fc8181";
errBox.style.fontSize = "11px";
errBox.textContent = t("clan_err") + ": " + err.message;
clanView.appendChild(errBox);
}
}
function renderAccounts() {
accountsList.innerHTML = "";
if (accounts.length === 0) {
const emptyBox = document.createElement("div");
emptyBox.className = "empty-state";
emptyBox.textContent = t("empty_accounts");
accountsList.appendChild(emptyBox);
return;
}
accounts.forEach((acc) => {
const p = acc.data;
const totalGames = (p.wins || 0) + (p.losses || 0);
const winRate =
totalGames > 0
? (((p.wins || 0) / totalGames) * 100).toFixed(1) + "%"
: "—";
const arenaName = p.arena ? getReadableText(p.arena.name, p.arena.rawName || t("arena_default")) : t("arena_default");
const kingLvl = p.kingTowerLevel ? " • " + t("tower_short") + " " + p.kingTowerLevel : "";
const card = document.createElement("div");
card.className = "account-card";
const cardTop = document.createElement("div");
cardTop.style.display = "flex";
cardTop.style.justifyContent = "space-between";
cardTop.style.alignItems = "flex-start";
cardTop.style.marginBottom = "10px";
const infoDiv = document.createElement("div");
const nameRow = document.createElement("div");
nameRow.style.display = "flex";
nameRow.style.alignItems = "center";
nameRow.style.gap = "6px";
const nameSpan = document.createElement("span");
nameSpan.style.fontSize = "16px";
nameSpan.style.fontWeight = "800";
nameSpan.style.color = "#ffffff";
nameSpan.textContent = p.name;
const lvlBadge = document.createElement("span");
lvlBadge.style.fontSize = "10px";
lvlBadge.style.fontWeight = "800";
lvlBadge.style.color = "#63b3ed";
lvlBadge.style.background = "rgba(66, 153, 225, 0.16)";
lvlBadge.style.border = "1px solid rgba(66, 153, 225, 0.4)";
lvlBadge.style.padding = "1px 6px";
lvlBadge.style.borderRadius = "5px";
lvlBadge.textContent = t("lvl_short") + " " + (p.expLevel || 0) + kingLvl;
nameRow.appendChild(nameSpan);
nameRow.appendChild(lvlBadge);
const tagDiv = document.createElement("div");
tagDiv.style.fontSize = "11px";
tagDiv.style.color = "#8fa3cc";
tagDiv.style.marginTop = "3px";
tagDiv.textContent = p.tag + " • " + arenaName;
infoDiv.appendChild(nameRow);
infoDiv.appendChild(tagDiv);
if (p.clan && p.clan.tag) {
const clanBtn = document.createElement("button");
clanBtn.className = "clan-link-btn";
clanBtn.textContent = "🛡 " + p.clan.name + " ▸";
clanBtn.addEventListener("click", () => {
openClanView(p.clan.tag);
});
infoDiv.appendChild(clanBtn);
} else {
const noClanDiv = document.createElement("div");
noClanDiv.style.fontSize = "11px";
noClanDiv.style.color = "#687fa8";
noClanDiv.style.marginTop = "3px";
noClanDiv.textContent = t("no_clan");
infoDiv.appendChild(noClanDiv);
}
const actionsDiv = document.createElement("div");
actionsDiv.style.display = "flex";
actionsDiv.style.alignItems = "center";
actionsDiv.style.gap = "6px";
const battlesBtn = document.createElement("button");
battlesBtn.textContent = "⚔️ Бои";
battlesBtn.style.background = "linear-gradient(180deg, #3182ce 0%, #2b6cb0 100%)";
battlesBtn.style.border = "1px solid #63b3ed";
battlesBtn.style.borderBottom = "2px solid #1a365d";
battlesBtn.style.color = "#ffffff";
battlesBtn.style.fontSize = "11px";
battlesBtn.style.fontWeight = "700";
battlesBtn.style.padding = "4px 9px";
battlesBtn.style.borderRadius = "7px";
battlesBtn.style.cursor = "pointer";
const removeBtn = document.createElement("button");
removeBtn.textContent = "✕";
removeBtn.style.background = "rgba(255, 255, 255, 0.05)";
removeBtn.style.border = "1px solid #2c3e66";
removeBtn.style.color = "#8fa3cc";
removeBtn.style.fontSize = "12px";
removeBtn.style.width = "24px";
removeBtn.style.height = "24px";
removeBtn.style.borderRadius = "6px";
removeBtn.style.cursor = "pointer";
actionsDiv.appendChild(battlesBtn);
actionsDiv.appendChild(removeBtn);
cardTop.appendChild(infoDiv);
cardTop.appendChild(actionsDiv);
card.appendChild(cardTop);
const statsGrid = document.createElement("div");
statsGrid.style.display = "grid";
statsGrid.style.gridTemplateColumns = "repeat(3,1fr)";
statsGrid.style.gap = "6px";
const items = [
{ label: t("stat_trophies"), value: p.trophies || 0, color: "#ffd15c", highlight: true },
{ label: t("stat_best"), value: p.bestTrophies || 0, color: "#f8fafc", highlight: false },
{ label: t("stat_3crowns"), value: p.threeCrownWins || 0, color: "#f8fafc", highlight: false },
{ label: t("stat_wins"), value: p.wins || 0, color: "#68d391", highlight: false },
{ label: t("stat_losses"), value: p.losses || 0, color: "#fc8181", highlight: false },
{ label: t("stat_winrate"), value: winRate, color: "#7cc4fa", highlight: false }
];
items.forEach((item) => {
const cell = document.createElement("div");
cell.style.textAlign = "center";
cell.style.background = item.highlight
? "linear-gradient(180deg, #243354 0%, #162138 100%)"
: "#0f1729";
cell.style.border = item.highlight ? "1px solid #6b5320" : "1px solid #243456";
cell.style.borderRadius = "8px";
cell.style.padding = "6px 4px";
const lbl = document.createElement("div");
lbl.style.fontSize = "10px";
lbl.style.color = "#8fa3cc";
lbl.style.marginBottom = "2px";
lbl.textContent = item.label;
const val = document.createElement("div");
val.style.fontSize = "13px";
val.style.fontWeight = "800";
val.style.color = item.color;
val.textContent = item.value;
cell.appendChild(lbl);
cell.appendChild(val);
statsGrid.appendChild(cell);
});
card.appendChild(statsGrid);
card.appendChild(createDailyStatsBar(acc.dailyStats));
card.appendChild(createTrophyChart(acc.trophyHistory, p.trophies));
if (Array.isArray(p.currentDeck) && p.currentDeck.length > 0) {
const deckWrap = document.createElement("div");
deckWrap.style.marginTop = "8px";
deckWrap.style.background = "#0f1729";
deckWrap.style.padding = "7px";
deckWrap.style.borderRadius = "8px";
deckWrap.style.border = "1px solid #243456";
const deckTitle = document.createElement("div");
deckTitle.style.fontSize = "10px";
deckTitle.style.fontWeight = "600";
deckTitle.style.color = "#8fa3cc";
deckTitle.style.marginBottom = "5px";
deckTitle.textContent = t("battle_deck");
deckWrap.appendChild(deckTitle);
const deckRow = document.createElement("div");
deckRow.style.display = "flex";
deckRow.style.gap = "4px";
deckRow.style.width = "100%";
p.currentDeck.forEach((c) => {
const cardEl = createCardElement(c);
if (cardEl) deckRow.appendChild(cardEl);
});
deckWrap.appendChild(deckRow);
card.appendChild(deckWrap);
}
const battlelogBox = document.createElement("div");
battlelogBox.className = "hidden";
battlelogBox.style.marginTop = "8px";
battlelogBox.style.background = "#0e1526";
battlelogBox.style.border = "1px solid #26385e";
battlelogBox.style.borderRadius = "8px";
battlelogBox.style.padding = "7px";
battlelogBox.style.display = "flex";
battlelogBox.style.flexDirection = "column";
battlelogBox.style.gap = "6px";
battlelogBox.style.maxHeight = "300px";
battlelogBox.style.overflowY = "auto";
card.appendChild(battlelogBox);
const footer = document.createElement("div");
footer.style.marginTop = "7px";
footer.style.fontSize = "10px";
footer.style.color = "#687fa8";
footer.style.textAlign = "right";
footer.textContent = t("updated_at") + " " + acc.updatedAt;
card.appendChild(footer);
battlesBtn.addEventListener("click", async () => {
if (!battlelogBox.classList.contains("hidden")) {
battlelogBox.classList.add("hidden");
return;
}
battlelogBox.classList.remove("hidden");
battlelogBox.textContent = t("loading_battles");
try {
const battles = await fetchApi("FETCH_BATTLELOG", acc.tag);
buildHistoryFromBattles(acc, battles);
calculateDailyStats(acc, battles);
await browser.storage.local.set({ accounts: accounts });
renderBattleLog(battles, battlelogBox, "all");
} catch (err) {
battlelogBox.textContent = err.message;
}
});
removeBtn.addEventListener("click", () => {
removeAccount(acc.tag);
});
accountsList.appendChild(card);
});
}
function showStatus(text, isSuccess) {
statusMessage.textContent = text;
statusMessage.className = "status-message" + (isSuccess ? " success" : "");
statusMessage.classList.remove("hidden");
setTimeout(() => {
statusMessage.classList.add("hidden");
}, 5000);
}
