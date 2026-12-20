const BOT_HANDLE = "@sxulove_bot";

const I18N = {
  ru: {
    title: "Огонёк и закрытые вопросы для двоих",
    lead: "Каждый день один неожиданный вопрос. Ответ партнёра скрыт, пока не ответишь сам.",
    ctaOpen: "Открыть @sxulove_bot",
    demoKicker: "ВОПРОС ДНЯ",
    demoQuestion: "Что во мне тебя сразу зацепило?",
    demoLock: "Партнёр уже ответил · Нажми, чтобы открыть",
    demoLockOpen: "Ответы открыты",
    demoYou: "Ты",
    demoPartner: "Партнёр",
    demoAnswerYou: "Твоя улыбка, когда думаешь, что никто не смотрит.",
    demoAnswerPartner: "Как ты слушаешь, даже когда молчишь.",
    demoStreak: "🔥 СТРИК +1",
    demoCta: "Попробовать со своей половинкой",
    howTitle: "Как это работает",
    step1: "Кидаешь ссылку половинке или лучшему другу",
    step2: "Раз в день отвечаете вслепую на общий вопрос или фото-задание",
    step3: "Ответы открываются вместе — растёт общий огонёк и звание пары",
    packsTitle: "Фишки и паки",
    packDaily: "Ежедневный",
    packDailyHint: "бесплатно",
    packDeep: "По душам",
    packDeepHint: "глубокие вопросы",
    packSpicy: "Ночной 18+",
    packSpicyHint: "для пар",
    packFriends: "Для друзей",
    packFriendsHint: "мемные дилеммы",
    freezeTitle: "❄️ Заморозка стрика",
    freezeText: "Спасёт огонёк, если забыли ответить до полуночи.",
    ctaLaunch: "Запустить @sxulove_bot в Telegram",
    ctaCopy: "Скопировать @sxulove_bot",
    copied: "Скопировано!",
    footer: "sxulove · Telegram Bot",
    metaTitle: "sxulove — огонёк и закрытые вопросы для двоих",
    metaDescription: "Каждый день один неожиданный вопрос для двоих. Ответ партнёра скрыт, пока не ответишь сам. Открой @sxulove_bot в Telegram.",
  },
  en: {
    title: "Daily secret questions & streak for two",
    lead: "One unexpected question every day. Your partner’s answer stays hidden until you reply.",
    ctaOpen: "Open @sxulove_bot",
    demoKicker: "QUESTION OF THE DAY",
    demoQuestion: "What hooked you about me right away?",
    demoLock: "Partner already answered · Tap to reveal",
    demoLockOpen: "Answers revealed",
    demoYou: "You",
    demoPartner: "Partner",
    demoAnswerYou: "Your smile when you think nobody is looking.",
    demoAnswerPartner: "The way you listen, even when you stay quiet.",
    demoStreak: "🔥 STREAK +1",
    demoCta: "Try it with your person",
    howTitle: "How it works",
    step1: "Send the link to your partner or best friend",
    step2: "Once a day you both answer the same question or photo task blindly",
    step3: "Answers open together — your shared flame and pair rank grow",
    packsTitle: "Features and packs",
    packDaily: "Daily",
    packDailyHint: "free",
    packDeep: "Deep talk",
    packDeepHint: "deeper questions",
    packSpicy: "Night 18+",
    packSpicyHint: "for couples",
    packFriends: "For friends",
    packFriendsHint: "meme dilemmas",
    freezeTitle: "❄️ Streak freeze",
    freezeText: "Saves the flame if you forget to answer before midnight.",
    ctaLaunch: "Launch @sxulove_bot in Telegram",
    ctaCopy: "Copy @sxulove_bot",
    copied: "Copied!",
    footer: "sxulove · Telegram Bot",
    metaTitle: "sxulove — daily secret questions & streak for two",
    metaDescription: "One unexpected question every day. Your partner’s answer stays hidden until you reply. Open @sxulove_bot on Telegram.",
  },
};

const state = {
  lang: detectLang(),
  opened: false,
};

function detectLang() {
  const saved = localStorage.getItem("sxulove-lang");
  if (saved === "ru" || saved === "en") return saved;
  const raw = (navigator.language || navigator.userLanguage || "ru").toLowerCase();
  return raw.startsWith("ru") ? "ru" : "en";
}

function t(key) {
  return I18N[state.lang][key];
}

function applyLang(lang) {
  state.lang = lang;
  localStorage.setItem("sxulove-lang", lang);
  document.documentElement.lang = lang;
  document.title = t("metaTitle");
  const description = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (description) description.setAttribute("content", t("metaDescription"));
  if (ogTitle) ogTitle.setAttribute("content", t("metaTitle"));
  if (ogDescription) ogDescription.setAttribute("content", t("metaDescription"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (key === "demoLock") {
      node.textContent = state.opened ? t("demoLockOpen") : t("demoLock");
      return;
    }
    if (I18N[state.lang][key]) node.textContent = I18N[state.lang][key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });

  const lockIcon = document.getElementById("lockIcon");
  if (lockIcon) lockIcon.textContent = state.opened ? "🔓" : "🔒";
}

function openDemo() {
  if (state.opened) return;
  state.opened = true;
  const demo = document.getElementById("demo");
  const answers = document.getElementById("answers");
  const lockIcon = document.getElementById("lockIcon");
  demo.classList.add("is-open");
  answers.hidden = false;
  lockIcon.textContent = "🔓";
  const lockLabel = document.querySelector("#lockBtn [data-i18n='demoLock']");
  if (lockLabel) lockLabel.textContent = t("demoLockOpen");
}

async function copyHandle() {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(BOT_HANDLE);
    } else {
      const area = document.createElement("textarea");
      area.value = BOT_HANDLE;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    showToast();
  } catch (error) {
    const area = document.createElement("textarea");
    area.value = BOT_HANDLE;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast();
  }
}

let toastTimer = 0;
function showToast() {
  const toast = document.getElementById("toast");
  toast.hidden = false;
  toast.textContent = t("copied");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 1600);
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

document.getElementById("lockBtn").addEventListener("click", openDemo);
document.getElementById("copyBtn").addEventListener("click", copyHandle);

applyLang(state.lang);
