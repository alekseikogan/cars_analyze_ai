import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "lang";
export const LANGUAGES = ["ru", "en"];

const dict = {
  ru: {
    "nav.evaluate": "Оценка",
    "nav.auction": "Аукцион",
    "nav.chat": "Чат с ИИ",
    "nav.logout": "Выйти",
    "nav.login": "Войти",
    "nav.register": "Регистрация",
    "lang.switch": "Switch to English",

    "role.support": "Техподдержка",
    "role.auction_manager": "Менеджер аукциона",

    "common.loading": "Загрузка...",
    "common.km": "км",
    "common.priceTbd": "цена уточняется",
    "common.available": "Доступно",
    "common.reserved": "Забронировано",
    "common.nothingFound": "Ничего не найдено",

    "home.eyebrow": "Аукцион открыт",
    "home.title": "Автомобили, доступные к торгам",
    "home.lede": "Цена уже посчитана. Откройте карточку лота или, если вы в штате, спросите ассистента в чате.",
    "home.search": "Поиск по каталогу",
    "home.searchPlaceholder": "Марка, модель или кузов",
    "home.loading": "Загружаем лоты...",
    "home.count": "{n} доступно",

    "list.title": "Аукцион",
    "list.lede": "Машины, готовые к продаже / бронированию.",
    "list.empty": "Пока нет лотов. Сначала отправьте авто на оценку.",

    "detail.loading": "Загрузка карточки...",
    "detail.notFound": "Лот не найден",
    "detail.backToList": "Назад к списку",
    "detail.back": "← К списку",
    "detail.year": "Год",
    "detail.body": "Кузов",
    "detail.mileage": "Пробег",
    "detail.color": "Цвет",
    "detail.price": "Оценка цены",
    "detail.confidence": "Уверенность ML",
    "detail.status": "Статус",
    "detail.availableToReserve": "Доступно к брони",
    "detail.reserving": "Бронируем...",
    "detail.reserve": "Забронировать авто",
    "detail.managerOnly": "Бронировать может менеджер аукциона.",
    "detail.loginAsManager": "Чтобы забронировать, войдите как менеджер аукциона.",
    "detail.alreadyReserved": "Уже забронировано",
    "detail.reserved": "Вы успешно забронировали авто",
    "detail.done": "Готово!",
    "detail.ok": "Отлично",

    "eval.title": "Оценка автомобиля",
    "eval.lede": "Заполните данные — отправим на enrichment и ML, потом появится ссылка на аукцион.",
    "eval.brand": "Марка",
    "eval.brandPlaceholder": "Начните вводить марку...",
    "eval.model": "Модель",
    "eval.modelPlaceholder": "Найдите модель...",
    "eval.modelPickBrand": "Сначала выберите марку",
    "eval.year": "Год",
    "eval.body": "Кузов",
    "eval.mileage": "Пробег (км)",
    "eval.color": "Цвет (необязательно)",
    "eval.errBrand": "Выберите марку и модель",
    "eval.errMileage": "Укажите корректный пробег",
    "eval.submitting": "Отправка...",
    "eval.submit": "Отправить на оценку",
    "eval.statusTitle": "Статус заявки #{id}",
    "eval.stepAccepted": "Принято",
    "eval.stepProcessing": "Оценивается (CV / enrichment + ML)",
    "eval.stepReady": "Готово",
    "eval.now": "Сейчас:",
    "eval.open": "Открыть на аукционе",
    "eval.waitListing": "Ждём появление лота на аукционе...",
    "eval.failed": "Оценка не удалась. Попробуйте ещё раз.",
    "status.created": "Принято",
    "status.processing": "Оценивается (enrichment + ML)",
    "status.ready": "Готово к аукциону",
    "status.failed": "Ошибка оценки",

    "login.eyebrow": "Личный кабинет",
    "login.title": "Вход",
    "auth.login": "Логин",
    "auth.password": "Пароль",
    "auth.role": "Роль",
    "login.pending": "Входим...",
    "login.submit": "Войти",
    "login.noAccount": "Нет аккаунта?",
    "login.toRegister": "Зарегистрироваться",
    "login.demo": "Демо: support / support123 — техподдержка, manager / manager123 — менеджер аукциона.",
    "register.eyebrow": "Новый сотрудник",
    "register.title": "Регистрация",
    "register.roleHint": "Техподдержка спрашивает про машины. Менеджер аукциона ещё и бронирует лоты.",
    "register.pending": "Создаём...",
    "register.submit": "Создать аккаунт",
    "register.haveAccount": "Уже есть аккаунт?",
    "register.toLogin": "Войти",

    "chat.checking": "Проверяем сессию...",
    "chat.new": "Новый чат",
    "chat.searchHistory": "Поиск по истории",
    "chat.noSessions": "Пока нет диалогов",
    "chat.emptySession": "Пустой чат",
    "chat.delete": "Удалить чат",
    "chat.eyebrow": "Чат с ИИ",
    "chat.emptyTitle": "Спросите про машины на аукционе",
    "chat.emptyLede": "Ассистент смотрит каталог, цену и статус. История хранится в этой сессии.",
    "chat.thinking": "Смотрю каталог...",
    "chat.placeholder": "Напишите вопрос и нажмите Enter",
    "chat.send": "Отправить",
    "chat.suggestions": [
      "Какие BMW сейчас доступны?",
      "Сколько стоит Toyota Camry?",
      "Покажи забронированные лоты",
    ],
  },
  en: {
    "nav.evaluate": "Evaluate",
    "nav.auction": "Auction",
    "nav.chat": "AI chat",
    "nav.logout": "Log out",
    "nav.login": "Log in",
    "nav.register": "Sign up",
    "lang.switch": "Переключить на русский",

    "role.support": "Support",
    "role.auction_manager": "Auction manager",

    "common.loading": "Loading...",
    "common.km": "km",
    "common.priceTbd": "price pending",
    "common.available": "Available",
    "common.reserved": "Reserved",
    "common.nothingFound": "Nothing found",

    "home.eyebrow": "Auction is open",
    "home.title": "Cars available for bidding",
    "home.lede": "Prices are already estimated. Open a lot card or, if you are staff, ask the assistant in the chat.",
    "home.search": "Search the catalog",
    "home.searchPlaceholder": "Brand, model or body type",
    "home.loading": "Loading lots...",
    "home.count": "{n} available",

    "list.title": "Auction",
    "list.lede": "Cars ready for sale or reservation.",
    "list.empty": "No lots yet. Submit a car for evaluation first.",

    "detail.loading": "Loading the lot...",
    "detail.notFound": "Lot not found",
    "detail.backToList": "Back to the list",
    "detail.back": "← Back to the list",
    "detail.year": "Year",
    "detail.body": "Body type",
    "detail.mileage": "Mileage",
    "detail.color": "Color",
    "detail.price": "Estimated price",
    "detail.confidence": "ML confidence",
    "detail.status": "Status",
    "detail.availableToReserve": "Available to reserve",
    "detail.reserving": "Reserving...",
    "detail.reserve": "Reserve this car",
    "detail.managerOnly": "Only an auction manager can reserve.",
    "detail.loginAsManager": "Log in as an auction manager to reserve.",
    "detail.alreadyReserved": "Already reserved",
    "detail.reserved": "The car has been reserved",
    "detail.done": "Done!",
    "detail.ok": "Great",

    "eval.title": "Car evaluation",
    "eval.lede": "Fill in the details: the car goes through LLM enrichment and ML pricing, then a link to the auction lot appears.",
    "eval.brand": "Brand",
    "eval.brandPlaceholder": "Start typing a brand...",
    "eval.model": "Model",
    "eval.modelPlaceholder": "Find a model...",
    "eval.modelPickBrand": "Pick a brand first",
    "eval.year": "Year",
    "eval.body": "Body type",
    "eval.mileage": "Mileage (km)",
    "eval.color": "Color (optional)",
    "eval.errBrand": "Pick a brand and a model",
    "eval.errMileage": "Enter a valid mileage",
    "eval.submitting": "Submitting...",
    "eval.submit": "Submit for evaluation",
    "eval.statusTitle": "Request #{id} status",
    "eval.stepAccepted": "Accepted",
    "eval.stepProcessing": "Evaluating (CV / enrichment + ML)",
    "eval.stepReady": "Done",
    "eval.now": "Now:",
    "eval.open": "Open on the auction",
    "eval.waitListing": "Waiting for the lot to appear on the auction...",
    "eval.failed": "Evaluation failed. Please try again.",
    "status.created": "Accepted",
    "status.processing": "Evaluating (enrichment + ML)",
    "status.ready": "Ready for auction",
    "status.failed": "Evaluation failed",

    "login.eyebrow": "Staff area",
    "login.title": "Log in",
    "auth.login": "Login",
    "auth.password": "Password",
    "auth.role": "Role",
    "login.pending": "Logging in...",
    "login.submit": "Log in",
    "login.noAccount": "No account?",
    "login.toRegister": "Sign up",
    "login.demo": "Demo: support / support123 for support, manager / manager123 for auction manager.",
    "register.eyebrow": "New employee",
    "register.title": "Sign up",
    "register.roleHint": "Support asks about cars. An auction manager can also reserve lots.",
    "register.pending": "Creating...",
    "register.submit": "Create account",
    "register.haveAccount": "Already have an account?",
    "register.toLogin": "Log in",

    "chat.checking": "Checking your session...",
    "chat.new": "New chat",
    "chat.searchHistory": "Search history",
    "chat.noSessions": "No conversations yet",
    "chat.emptySession": "Empty chat",
    "chat.delete": "Delete chat",
    "chat.eyebrow": "AI chat",
    "chat.emptyTitle": "Ask about cars on the auction",
    "chat.emptyLede": "The assistant checks the catalog, prices and statuses. History is kept in this session.",
    "chat.thinking": "Checking the catalog...",
    "chat.placeholder": "Type a question and press Enter",
    "chat.send": "Send",
    "chat.suggestions": [
      "Which BMWs are available now?",
      "How much is a Toyota Camry?",
      "Show reserved lots",
    ],
  },
};

const LOCALES = { ru: "ru-RU", en: "en-GB" };

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // localStorage недоступен
  }
  return navigator.language?.toLowerCase().startsWith("ru") ? "ru" : "en";
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      const value = dict[lang][key] ?? dict.ru[key] ?? key;
      if (!vars || typeof value !== "string") return value;
      return value.replace(/\{(\w+)\}/g, (_, name) => String(vars[name] ?? ""));
    },
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, t, locale: LOCALES[lang] }),
    [lang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={t("lang.switch")}>
      {LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          className={code === lang ? "active" : ""}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
