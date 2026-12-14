import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  BellRing,
  CalendarDays,
  Check,
  ChevronRight,
  ChevronDown,
  Clock3,
  Copy,
  Eye,
  Flag,
  Flower2,
  Globe2,
  Heart,
  House,
  Landmark,
  LockKeyhole,
  MailOpen,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sunrise,
  Sunset,
  UsersRound,
  UserRound,
  Wifi,
  BatteryFull,
  Signal,
  X,
  History,
  LogOut,
  PenLine,
  CircleAlert,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Mark, Skyline, Toran } from "./Art";

const places = [
  [
    "श्री आनंद मंदिर",
    "Shri Anand Mandir",
    "सरयू घाट",
    "Sarayu Ghat",
    "भगवान राम का मंदिर",
    "Ram temple",
  ],
  [
    "शिव शक्ति मंदिर",
    "Shiv Shakti Mandir",
    "पुराना चौक",
    "Purana Chowk",
    "शिव मंदिर",
    "Shiva temple",
  ],
  [
    "श्री आनंद मंदिर",
    "Shri Anand Mandir",
    "फूल बाग",
    "Phool Bagh",
    "श्री कृष्ण मंदिर",
    "Krishna temple",
  ],
];
const sample = [
  ["भजन संध्या", "Bhajan Sandhya", "2027-01-16", "17:00", "18:00"],
  ["सुबह की आरती", "Morning Aarti", "2027-01-17", "06:00", ""],
  ["सामूहिक कीर्तन", "Community Kirtan", "2027-01-19", "16:30", ""],
];
type Notice = {
  id: number;
  site: number;
  name: string;
  date: string;
  time: string;
  old: string;
  cancel: boolean;
  log: string[];
  published: string;
};
const seed: Notice[] = sample.map(([name, , date, time, old], i) => ({
  id: i,
  site: i,
  name,
  date,
  time,
  old,
  cancel: false,
  log: [...(old ? [old] : []), time],
  published: "14:00",
}));
const blank = {
  site: 0,
  name: "",
  date: "2027-01-18",
  time: "16:00",
  ref: "",
  mode: 0,
};
type Stage = "draft" | "queued" | "confirmed" | "returned" | "revoked";
type Guest = "idle" | "requested" | "allowed" | "denied" | "yes" | "no";
type Role = "visitor" | "host" | "editor";
const tasks: [Role, LucideIcon, string, string, string][] = [
  ["visitor", House, "Devotee", "Find a temple & set alerts", "home"],
  ["host", MailOpen, "Family host", "Create a family invitation", "host"],
  ["editor", Landmark, "Mandir samiti", "Review & publish notices", "desk"],
];
function App() {
  const [en, language] = useState(false),
    t = (h: string, e: string) => (en ? e : h);
  const [role, setRole] = useState<Role>("visitor"),
    [page, show] = useState("home"),
    [stack, history] = useState<string[]>([]);
  const [site, choose] = useState(0),
    [id, pick] = useState(0),
    [query, search] = useState(""),
    [local, city] = useState(false);
  const [events, update] = useState(seed),
    [draft, edit] = useState(seed[0]);
  const [alerts, setAlerts] = useState<Record<number, number>>({}),
    [pref, option] = useState(0);
  const [saved, save] = useState<Record<number, number>>({}),
    [alarm, remind] = useState(0);
  const [signed, login] = useState(false),
    [code, otp] = useState(""),
    [target, dest] = useState("profile");
  const [invite, form] = useState(blank),
    [stage, status] = useState<Stage>("draft"),
    [guest, access] = useState<Guest>("idle");
  const [corrections, setCorrections] = useState<number[]>([]);
  const [issue, report] = useState(""),
    [reports, record] = useState<{ id: number; msg: string }[]>([]),
    [req, request] = useState("");
  const [msg, say] = useState(""),
    [menu, open] = useState(false),
    [showReset, reset] = useState(false);
  const view = React.useRef<HTMLDivElement>(null);
  const timer = React.useRef<number>(0);
  function flash(s: string) {
    say(s);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => say(""), 2600);
  }
  function move(p: string) {
    show(p);
    open(false);
    say("");
    view.current?.scrollTo(0, 0);
  }
  function go(p: string) {
    history([...stack, page]);
    move(p);
  }
  function root(p: string) {
    history([]);
    move(p);
  }
  function back() {
    history(stack.slice(0, -1));
    move(stack.at(-1) || tasks.find((v) => v[0] === role)![4]);
  }
  function switchTo(r: Role, p: string) {
    setRole(r);
    root(p);
    search("");
    if (p === "event") choose(event.site);
  }
  function auth(p: string) {
    if (signed) go(p);
    else {
      dest(p);
      otp("");
      go("login");
    }
  }
  const name = (i: number) => places[i][en ? 1 : 0],
    area = (i: number) => places[i][en ? 3 : 2] + t(" · अयोध्या", " · Ayodhya");
  const title = (a: Notice) =>
    a.id < 3 && a.name === sample[a.id][0] ? sample[a.id][en ? 1 : 0] : a.name;
  const date = (d: string) =>
    new Date(d + "T12:00:00").toLocaleDateString(en ? "en-IN" : "hi-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  const clock = (s: string) => {
    const h = Number(s.slice(0, 2));
    return (
      (en
        ? ""
        : h < 5
          ? "रात "
          : h < 12
            ? "सुबह "
            : h < 16
              ? "दोपहर "
              : h < 19
                ? "शाम "
                : "रात ") +
      (h % 12 || 12) +
      s.slice(2) +
      (en ? (h >= 12 ? " pm" : " am") : "")
    );
  };
  const moment = () => "14:00";
  const list = [...events].sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time),
  );
  const event = events.find((v) => v.id === id)!,
    temple = list.filter((v) => v.site === site);
  const alertLabels = [
    t("सिर्फ़ समय में बदलाव और रद्द होने पर", "Changes and cancellations"),
    t("हर शुक्रवार और ज़रूरी बदलाव", "Friday digest and changes"),
    t("बिना सूचना के जुड़ें", "Follow silently"),
  ];
  const reminderLabels = [
    t("1 घंटा पहले", "1 hour before"),
    t("1 दिन पहले", "1 day before"),
    t("2 दिन पहले", "2 days before"),
  ];
  const audience = [
    t("सिर्फ़ मंज़ूर मेहमान", "Approved guests only"),
    t("लिंक वाले सभी लोग", "Anyone with the link"),
    t("सार्वजनिक कार्यक्रम", "Public event"),
    t("सिर्फ़ स्थान की पुष्टि", "Venue block only"),
  ];
  const modeHelp = [
    t(
      "हर नए मेहमान को आप अनुमति देंगे।",
      "Approve each guest before they see details.",
    ),
    t(
      "लिंक आगे भेजने पर भी विवरण दिखेंगे।",
      "Anyone receiving a forward can read the details.",
    ),
    t(
      "समिति की पुष्टि के बाद नाम और समय सब देखेंगे।",
      "Title and time visible to everyone after review.",
    ),
    t("न कार्ड बनेगा, न कोई सूचना जाएगी।", "No invite or public notification."),
  ];
  const button = (
    label: string,
    action: () => void,
    Icon: LucideIcon = ArrowRight,
    kind = "primary",
  ) => (
    <button className={"btn " + kind} onClick={action}>
      {label}
      <Icon size={19} />
    </button>
  );
  const row = (
    Icon: LucideIcon,
    label: string,
    sub: string,
    action: () => void,
  ) => (
    <button key={label + sub} className="row" onClick={action}>
      <span className="ico">
        <Icon size={20} />
      </span>
      <span className="grow">
        {label}
        <small>{sub}</small>
      </span>
      <ChevronRight size={18} />
    </button>
  );
  const top = (label: string) => (
    <header>
      <button aria-label="Back" className="round" onClick={back}>
        <ArrowLeft />
      </button>
      <h2>{label}</h2>
    </header>
  );
  const note = (s: string, good = false) => (
    <div className={good ? "note ok" : "note"}>
      {good ? <ShieldCheck size={19} /> : <CircleAlert size={18} />}
      {s}
    </div>
  );
  const radio = (
    items: string[],
    val: number,
    fn: (i: number) => void,
    desc?: string[],
  ) =>
    items.map((x, i) => (
      <button
        className={"option " + (val === i ? "on" : "")}
        aria-pressed={val === i}
        key={x}
        onClick={() => fn(i)}
      >
        <span className="grow">
          {x}
          {desc && <small>{desc[i]}</small>}
        </span>
        <i>{val === i && <Check size={14} />}</i>
      </button>
    ));
  function openEvent(a: Notice) {
    pick(a.id);
    choose(a.site);
    go("event");
  }
  function follow() {
    option(alerts[site] ?? 0);
    go("prefs");
  }
  function templeRow(i: number) {
    return (
      <button
        key={i}
        className="row"
        onClick={() => {
          choose(i);
          go("temple");
        }}
      >
        <div className="thumb">
          <Skyline variant={i === 2 ? 1 : 0} />
        </div>
        <span className="grow">
          {name(i)}
          <small>{area(i)}</small>
        </span>
        <ChevronRight size={18} />
      </button>
    );
  }
  function eventRow(a: Notice, admin = false) {
    return (
      <button
        key={a.id}
        className="row"
        onClick={() => {
          if (admin) {
            pick(a.id);
            go("manage");
          } else openEvent(a);
        }}
      >
        <div className="date">
          {a.date.slice(-2)}
          <small>
            {new Date(a.date + "T12:00").toLocaleDateString(en ? "en" : "hi", {
              month: "short",
            })}
          </small>
        </div>
        <span className="grow">
          {title(a)}
          <small>
            {name(a.site)} · {clock(a.time)}
          </small>
          {a.cancel ? (
            <em>{t("रद्द हुआ", "Cancelled")}</em>
          ) : (
            a.old && <em>{t("समय बदला", "Time changed")}</em>
          )}
        </span>
        <ChevronRight size={18} />
      </button>
    );
  }
  function timing(a: Notice) {
    return (
      <>
        <h1>{title(a)}</h1>
        <p>
          <CalendarDays />
          {date(a.date)} · 2027
        </p>
        <h2>
          {clock(a.time)} {a.old && <del>{clock(a.old)}</del>}
        </h2>
        {a.cancel
          ? note(t("कार्यक्रम रद्द हो गया है।", "Event cancelled."))
          : a.old &&
            note(
              t(
                "समय बदल गया है। नया समय ऊपर है।",
                "Time changed. The new time is above.",
              ),
            )}
        <p>
          <MapPin />
          {name(a.site)} · {area(a.site)}
        </p>
      </>
    );
  }
  const verified = (a: Notice) => (
    <div className="verified">
      <BadgeCheck size={18} />
      {t("समिति ने पुष्टि की", "Committee confirmed")} · {clock(a.published)}{" "}
      IST
    </div>
  );
  function hero(a: Notice) {
    return (
      <button className="hero" onClick={() => openEvent(a)}>
        <div className="image">
          <Skyline variant={a.site % 2} />
          <span className="overlay">
            <MapPin size={14} />
            {area(a.site)}
          </span>
        </div>
        <div className="summary">
          <div className="spread">
            <strong>{title(a)}</strong>
            {(a.cancel || a.old) && (
              <em>
                {a.cancel
                  ? t("रद्द", "Cancelled")
                  : t("समय बदला", "Time changed")}
              </em>
            )}
          </div>
          <small>
            {name(a.site)} · {date(a.date)}
          </small>
          <div className="spread">
            <b>
              {clock(a.time)} {a.old && <del>{clock(a.old)}</del>}
            </b>
            <span className="cta">
              <ArrowUpRight size={21} />
            </span>
          </div>
        </div>
      </button>
    );
  }
  function fields(
    obj: typeof invite | Notice,
    change: (v: { date?: string; time?: string; name?: string }) => void,
  ) {
    return (
      <>
        <label>
          {t("कार्यक्रम का नाम", "Event name")}
          <input
            maxLength={48}
            value={obj.name}
            placeholder={t("जैसे परिवार का पाठ", "Family prayer")}
            onChange={(e) => change({ name: e.target.value })}
          />
        </label>
        <div className="split">
          <label>
            {t("तारीख़", "Date")}
            <input
              type="date"
              min="2027-01-16"
              max="2027-12-31"
              value={obj.date}
              onChange={(e) => change({ date: e.target.value })}
            />
          </label>
          <label>
            {t("समय", "Time")} · IST
            <input
              type="time"
              value={obj.time}
              onChange={(e) => change({ time: e.target.value })}
            />
          </label>
        </div>
      </>
    );
  }
  function valid(o: typeof invite | Notice) {
    if (
      o.name.trim().length < 3 ||
      o.date < "2027-01-16" ||
      o.date > "2027-12-31" ||
      !o.time
    ) {
      flash(
        t(
          "नाम, 2027 की सही तारीख़ और समय भरें",
          "Check event name, 2027 date and time",
        ),
      );
      return false;
    }
    return true;
  }
  function invitation() {
    return (
      <div className="card">
        <Toran />
        <Flower2 />
        <small>{t("सादर आमंत्रण", "You are invited")}</small>
        <h1>{invite.name}</h1>
        <b>
          {date(invite.date)} 2027 · {clock(invite.time)}
        </b>
        <p>
          {name(invite.site)}
          <br />
          {area(invite.site)}
        </p>
      </div>
    );
  }
  function publish(a: Notice) {
    const old = events.find((v) => v.id === a.id);
    const updated = {
      ...a,
      old: old && a.time !== old.time ? old.time : a.old,
      log: [...(old?.log || []), a.cancel ? "×" : a.time],
      published: moment(),
    };
    if (a.id in saved)
      setCorrections((prev) => Array.from(new Set([...prev, a.id])));
    update([...events.filter((v) => v.id !== a.id), updated]);
    pick(a.id);
    if (
      a.cancel ||
      (a.id in saved &&
        Date.parse(a.date + "T" + a.time + "Z") <=
          Date.parse("2027-01-15T14:00Z") + [1, 24, 48][saved[a.id]] * 3600000)
    ) {
      const c = { ...saved };
      delete c[a.id];
      save(c);
    }
    root("published");
  }
  const [scope, setScope] = useState(0),
    [choice, setChoice] = useState(0),
    [district, setDistrict] = useState(""),
    [village, setVillage] = useState("");
  const scopes = [
    t("पूरी अयोध्या", "All Ayodhya"),
    ...places.map((v) => v[en ? 3 : 2]),
  ];
  const scoped = scope ? list.filter((a) => a.site === scope - 1) : list;
  const focal = scoped.find((a) => !a.cancel) ?? scoped[0];
  const ap = stage === "confirmed" && invite.mode !== 3;
  const canRead =
    ap && (invite.mode !== 0 || ["allowed", "yes", "no"].includes(guest));
  const selected = tasks.find((v) => v[0] === role)!;
  const home = role === "visitor";
  function screen(): React.ReactNode {
    switch (page) {
      case "home":
        return (
          <>
            <div className="spread brand">
              <Mark />
              <strong>{local ? "AyodhyaWale" : "HinduGhar"}</strong>
              <button onClick={() => language(!en)} className="lang">
                {en ? "हिंदी" : "EN"}
              </button>
              <button
                className="round"
                aria-label="Notifications"
                onClick={() => go("news")}
              >
                <Bell size={21} />
              </button>
            </div>
            <button
              className="text"
              onClick={() => {
                setChoice(scope);
                setDistrict("");
                go("district");
              }}
            >
              <MapPin size={18} />
              {scopes[scope]} · {t("उत्तर प्रदेश", "Uttar Pradesh")}{" "}
              <ChevronDown size={17} />
            </button>
            <div className="spread intro">
              <div>
                <small>
                  {local
                    ? "AyodhyaWale.com  ·  HinduGhar"
                    : t("शुक्रवार, 15 जनवरी 2027", "Friday, 15 January 2027")}
                </small>
                <h1>
                  {local
                    ? t("अयोध्या में इस हफ़्ते", "This week in Ayodhya")
                    : t("अयोध्या में आपका स्वागत है", "Welcome to Ayodhya")}
                </h1>
              </div>
            </div>
            <button
              className="search"
              onClick={() => {
                search("");
                go("search");
              }}
            >
              <Search size={20} />
              {t("मंदिर या मोहल्ला खोजें", "Search temples or localities")}
            </button>
            <section>{hero(focal)}</section>
            {local && (
              <>
                <h2>{t("घाट और मोहल्ले", "Explore by locality")}</h2>
                <div className="localities">
                  {places.map((v, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        choose(i);
                        go("temple");
                      }}
                    >
                      {v[en ? 3 : 2]}
                    </button>
                  ))}
                </div>
              </>
            )}
            <div className="spread">
              <h2>{t("आने वाले कार्यक्रम", "Coming up")}</h2>
              <button className="text" onClick={() => go("calendar")}>
                {t("सभी देखें", "View all")}
              </button>
            </div>
            {scoped
              .filter((v) => v.id !== focal.id)
              .slice(0, 2)
              .map((v) => eventRow(v))}
            <h2>{t("पास के मंदिर", "Local temples")}</h2>
            {places.map((_, i) => (!scope || scope === i + 1) && templeRow(i))}
          </>
        );
      case "district":
        return (
          <>
            {top(t("ज़िला चुनें", "Choose district"))}
            <input
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder={t("ज़िला या राज्य खोजें", "Find district or state")}
            />
            <h2>{t("उपलब्ध क्षेत्र", "Available district")}</h2>
            {"ayodhya अयोध्या uttar pradesh उत्तर प्रदेश".includes(
              district.trim().toLowerCase(),
            )
              ? row(
                  MapPin,
                  t("अयोध्या", "Ayodhya"),
                  t("उत्तर प्रदेश", "Uttar Pradesh"),
                  () => go("scope"),
                )
              : note(
                  t(
                    "पायलट अभी अयोध्या में है।",
                    "Pilot currently covers Ayodhya.",
                  ),
                )}
          </>
        );
      case "scope":
        return (
          <>
            {top(t("अपना मोहल्ला", "Choose locality"))}
            <small>
              {t("अयोध्या · उत्तर प्रदेश", "Ayodhya · Uttar Pradesh")}
            </small>
            {radio(scopes, choice, setChoice)}
            {button(
              t("लागू करें", "Apply"),
              () => {
                setScope(choice);
                root("home");
              },
              Check,
            )}
          </>
        );
      case "receipt":
        return (
          <>
            {top(t("सुझाव", "Suggestion"))}
            <div className="card">
              <Toran />
              <BadgeCheck size={42} />
              <h1>{t("सुझाव मिला", "Suggestion received")}</h1>
              <b>HG-AY-027</b>
              <p>
                {req} · {village}
              </p>
            </div>
            {note(
              t(
                "जाँच के बाद ही मंदिर सूची में दिखेगा।",
                "The temple needs review before listing.",
              ),
            )}
            {button(
              t("खोज में लौटें", "Return to search"),
              () => {
                request("");
                setVillage("");
                root("search");
              },
              Search,
            )}
          </>
        );
      case "search":
        return (
          <>
            {top(t("मंदिर खोजें", "Find a temple"))}
            <input
              autoFocus
              placeholder={t("जगह या मंदिर", "Temple or locality")}
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            {places.map(
              (v, i) =>
                (v.join(" ") + " Ayodhya अयोध्या")
                  .toLowerCase()
                  .includes(query.trim().toLowerCase()) && templeRow(i),
            )}
            <section>
              {row(
                Plus,
                t("मंदिर नहीं मिला?", "Missing temple?"),
                t("समिति से जाँच का अनुरोध करें", "Request a listing review"),
                () => go("request"),
              )}
            </section>
          </>
        );
      case "request":
        return (
          <>
            {top(t("नया मंदिर सुझाएँ", "Suggest temple"))}
            <label>
              {t("मंदिर का नाम", "Temple name")}
              <input value={req} onChange={(e) => request(e.target.value)} />
            </label>
            <label>
              {t("गाँव या मोहल्ला", "Village or locality")}
              <input
                value={village}
                onChange={(e) => setVillage(e.target.value)}
              />
            </label>
            {button(
              t("जाँच के लिए भेजें", "Submit for review"),
              () => {
                if (req.trim().length < 3 || village.trim().length < 2)
                  return flash(
                    t("पूरा नाम और जगह लिखें", "Enter name and area"),
                  );
                go("receipt");
              },
              Send,
            )}
          </>
        );
      case "temple":
        return (
          <>
            {top(t("मंदिर", "Temple"))}
            <div className="image">
              <Skyline variant={site === 2 ? 1 : 0} />
            </div>
            <h1>{name(site)}</h1>
            <p>
              <MapPin />
              {area(site)}
            </p>
            {button(
              site in alerts
                ? t("सूचनाएँ बदलें", "Manage updates")
                : t("मंदिर से जुड़ें", "Follow temple"),
              follow,
              Heart,
            )}
            <h2>{t("कार्यक्रम", "Events")}</h2>
            {temple.map((a) => eventRow(a))}
            <h2>{t("रोज़ की आरती", "Daily aarti")}</h2>
            <p>
              <Sunrise />
              {clock("06:00")} <Sunset />
              {clock("18:30")}
            </p>
          </>
        );
      case "calendar":
        return (
          <>
            {top(t("कार्यक्रम", "Events"))}
            <small>
              {t(
                "अयोध्या · जनवरी से दिसंबर 2027",
                "Ayodhya · January to December 2027",
              )}
            </small>
            {list.map((a) => eventRow(a))}
          </>
        );
      case "event":
        return (
          <>
            {top(t("कार्यक्रम का विवरण", "Event details"))}
            <div className="image short">
              <Skyline variant={site === 2 ? 1 : 0} />
            </div>
            {timing(event)}
            {verified(event)}
            {!event.cancel &&
              button(
                id in saved
                  ? t("रिमाइंडर बदलें", "Edit reminder")
                  : t("याद दिलाएँ", "Remind me"),
                () => {
                  remind(saved[id] ?? 0);
                  go("alarm");
                },
                BellRing,
              )}
            {button(
              t("परिवार को भेजें", "Share with family"),
              () => go("share"),
              Share2,
              "secondary",
            )}
            {row(Landmark, name(site), area(site), () => go("temple"))}
            {row(
              Flag,
              t("गलती बताएँ", "Report a mistake"),
              t("समिति जाँच करेगी", "For committee review"),
              () => go("report"),
            )}
          </>
        );
      case "share":
        return (
          <>
            {top(t("सार्वजनिक लिंक", "Public link"))}
            {hero(event)}
            <p>hindughar.com/e/A{100 + id}</p>
            {note(
              t(
                "यह डेमो है। लाइव लिंक अभी नहीं बना है।",
                "Demo only. No live link has been created.",
              ),
            )}
            {button(
              t("संदेश कॉपी करें", "Copy demo message"),
              async () => {
                try {
                  await navigator.clipboard.writeText(
                    "[Demo] " +
                      title(event) +
                      " · " +
                      (event.cancel
                        ? "Cancelled"
                        : date(event.date) + " " + clock(event.time)) +
                      " · hindughar.com/e/A" +
                      (100 + id),
                  );
                  flash(t("कॉपी हुआ", "Copied"));
                } catch {
                  flash(t("लिंक चुनकर कॉपी करें", "Select the link to copy"));
                }
              },
              Copy,
            )}
          </>
        );
      case "report":
        return (
          <>
            {top(t("सुधार का अनुरोध", "Request correction"))}
            <h2>{title(event)}</h2>
            <textarea
              maxLength={180}
              placeholder={t("क्या सुधारना है?", "What needs correction?")}
              value={issue}
              onChange={(e) => report(e.target.value)}
            />
            {button(
              t("भेजें", "Submit"),
              () => {
                if (issue.trim().length < 4)
                  return flash(t("विवरण भरें", "Add details"));
                record([...reports, { id, msg: issue }]);
                report("");
                back();
                flash(t("समिति की सूची में जोड़ा", "Sent to committee queue"));
              },
              Send,
            )}
          </>
        );
      case "prefs":
        return (
          <>
            {top(t("मंदिर की सूचनाएँ", "Temple updates"))}
            <h1>{name(site)}</h1>
            {radio(alertLabels, pref, option)}
            {button(
              t("सेव करें", "Save"),
              () => {
                setAlerts({ ...alerts, [site]: pref });
                root("saved");
              },
              Check,
            )}
            {site in alerts &&
              button(
                t("मंदिर हटाएँ", "Unfollow"),
                () => {
                  const next = { ...alerts };
                  delete next[site];
                  setAlerts(next);
                  root("saved");
                },
                X,
                "secondary",
              )}
          </>
        );
      case "alarm":
        return (
          <>
            {top(t("याद दिलाएँ", "Remind me"))}
            {timing(event)}
            {radio(reminderLabels, alarm, remind)}
            {note(
              t(
                "डेमो सूची में सेव होगा। वास्तविक अलर्ट नहीं जाएगा।",
                "Saved in the demo. No real alert will be sent.",
              ),
            )}
            {button(
              t("रिमाइंडर सेव करें", "Save reminder"),
              () => {
                if (
                  event.date + "T" + event.time <=
                  new Date(
                    Date.parse("2027-01-15T14:00Z") +
                      [1, 24, 48][alarm] * 3600000,
                  )
                    .toISOString()
                    .slice(0, 16)
                )
                  return flash(t("यह समय बीत चुका है", "This time has passed"));
                save({ ...saved, [id]: alarm });
                root("saved");
              },
              Check,
            )}
            {id in saved &&
              button(
                t("हटाएँ", "Remove"),
                () => {
                  const next = { ...saved };
                  delete next[id];
                  save(next);
                  root("saved");
                },
                X,
                "secondary",
              )}
          </>
        );
      case "saved":
        return (
          <>
            {top(t("मेरी सूची", "Saved"))}
            <h2>{t("रिमाइंडर", "Reminders")}</h2>
            {!Object.keys(saved).length && (
              <p>{t("कोई रिमाइंडर नहीं", "No reminders yet")}</p>
            )}
            {list
              .filter((a) => a.id in saved)
              .map((a) => (
                <React.Fragment key={a.id}>
                  {eventRow(a)}
                  <small>{reminderLabels[saved[a.id]]}</small>
                </React.Fragment>
              ))}
            <h2>{t("मेरे मंदिर", "Following")}</h2>
            {Object.keys(alerts).map((k) => (
              <React.Fragment key={k}>
                {templeRow(+k)}
                <small>{alertLabels[alerts[+k]]}</small>
              </React.Fragment>
            ))}
            {button(
              t("मंदिर खोजें", "Find temples"),
              () => go("search"),
              Search,
              "secondary",
            )}
          </>
        );
      case "news":
        return (
          <>
            {top(t("सूचनाएँ", "Updates"))}
            {list
              .filter((a) => a.cancel || a.old)
              .filter(
                (a) =>
                  a.id in saved ||
                  alerts[a.site] < 2 ||
                  corrections.includes(a.id),
              )
              .map((a) => eventRow(a))}
            <p>
              {t(
                "आपके चुने मंदिरों की नई खबर यहाँ दिखेगी।",
                "Changes from followed temples appear here.",
              )}
            </p>
            {button(t("मेरी सूची", "Saved"), () => root("saved"), Heart)}
          </>
        );
      case "profile":
        return (
          <>
            {top(t("मेरी प्रोफ़ाइल", "Profile"))}
            {signed ? (
              <h1>{t("नमस्ते, निशा", "Namaste, Nisha")}</h1>
            ) : (
              button(t("लॉग इन", "Sign in"), () => auth("profile"), UserRound)
            )}
            {row(
              Globe2,
              "हिन्दी / English",
              t("भाषा बदलें", "Change language"),
              () => language(!en),
            )}
            {row(
              MailOpen,
              t("परिवार का निमंत्रण", "Family invitation"),
              t("आयोजक बनें", "Host a gathering"),
              () => switchTo("host", "host"),
            )}
            {row(
              Landmark,
              t("मंदिर समिति", "Temple team"),
              t("संपादक का डेमो", "Editor demo"),
              () => switchTo("editor", "desk"),
            )}
            {signed &&
              button(
                t("लॉग आउट", "Sign out"),
                () => {
                  login(false);
                  root("home");
                },
                LogOut,
                "secondary",
              )}
          </>
        );
      case "login":
        return (
          <>
            {top(t("लॉग इन", "Sign in"))}
            <Smartphone size={44} />
            <h1>{t("अपना नंबर जाँचें", "Verify your number")}</h1>
            <p>+91 •••••• 4821</p>
            {note(
              t(
                "डेमो नंबर है। कोई SMS नहीं जाएगा।",
                "Demo number. No SMS will be sent.",
              ),
            )}
            {button(t("कोड पाएँ", "Get code"), () => go("otp"), Send)}
          </>
        );
      case "otp":
        return (
          <>
            {top(t("मोबाइल जाँच", "Verification"))}
            <h1>{t("कोड भरें", "Enter code")}</h1>
            <p>Demo OTP · 246810</p>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={code}
              onChange={(e) => otp(e.target.value.replace(/\D/g, ""))}
            />
            {button(
              t("आगे बढ़ें", "Continue"),
              () => {
                if (code !== "246810")
                  return flash(t("कोड सही नहीं है", "Incorrect code"));
                login(true);
                root(target);
              },
              Check,
            )}
          </>
        );

      case "host":
        if (!signed && stage !== "draft")
          return (
            <>
              {top(t("परिवार का कार्यक्रम", "Family events"))}
              {button(t("लॉग इन", "Sign in"), () => auth("host"), UserRound)}
            </>
          );
        return (
          <>
            {top(t("परिवार का कार्यक्रम", "Family events"))}
            {stage === "draft" ? (
              <>
                <div className="card welcome">
                  <Toran />
                  <MailOpen size={48} />
                  <h1>{t("अपनों को बुलाएँ", "Bring family together")}</h1>
                  <p>
                    {t(
                      "मंदिर में अपने आयोजन का सुंदर निमंत्रण बनाएँ।",
                      "Make a personal invitation for your temple gathering.",
                    )}
                  </p>
                </div>
                {note(
                  t(
                    "पहले मंदिर से बुकिंग करें। यहाँ समिति तारीख़ और समय की पुष्टि करेगी।",
                    "Book directly with the temple first. The committee checks venue and time here.",
                  ),
                )}
                {button(
                  t("निमंत्रण बनाएँ", "Create invitation"),
                  () => auth("details"),
                  Plus,
                )}
              </>
            ) : (
              <>
                {invitation()}
                <h2>{audience[invite.mode]}</h2>
                {stage === "queued" && (
                  <>
                    {note(
                      t(
                        "समिति से पुष्टि बाकी है।",
                        "Waiting for venue confirmation.",
                      ),
                    )}
                    {button(
                      t("समिति का डेमो खोलें", "Review as committee"),
                      () => switchTo("editor", "review"),
                      Landmark,
                      "secondary",
                    )}
                  </>
                )}
                {stage === "returned" && (
                  <>
                    {note(
                      t(
                        "बुकिंग संदर्भ या समय जाँचें।",
                        "Check booking reference or time.",
                      ),
                    )}
                    {button(
                      t("सुधार करें", "Edit request"),
                      () => {
                        status("draft");
                        go("details");
                      },
                      PenLine,
                    )}
                  </>
                )}
                {stage === "confirmed" && (
                  <>
                    {note(
                      t(
                        "समिति ने जगह और समय की पुष्टि की।",
                        "Committee confirmed venue and time.",
                      ),
                      true,
                    )}
                    {ap &&
                      button(
                        t("मेहमान की तरह देखें", "Open as guest"),
                        () => switchTo("visitor", "guest"),
                        Eye,
                      )}
                    {guest === "requested" && (
                      <>
                        <h2>
                          {t("सीमा · अनुमति माँगी", "Seema · Access requested")}
                        </h2>
                        {button(
                          t("अनुमति दें", "Approve guest"),
                          () => access("allowed"),
                          Check,
                        )}
                        {button(
                          t("अनुमति न दें", "Deny"),
                          () => access("denied"),
                          X,
                          "secondary",
                        )}
                      </>
                    )}
                    {["allowed", "yes", "no"].includes(guest) && (
                      <p>
                        {t("सीमा", "Seema")} ·{" "}
                        {guest === "yes"
                          ? t("आएँगी", "Attending")
                          : guest === "no"
                            ? t("नहीं आएँगी", "Declined")
                            : t("अनुमति मिली", "Approved")}
                      </p>
                    )}
                    {ap &&
                      invite.mode < 2 &&
                      button(
                        t("लिंक बंद करें", "Revoke access"),
                        () => go("revoke"),
                        LockKeyhole,
                        "secondary",
                      )}
                  </>
                )}
                {stage === "revoked" && (
                  <>
                    {note(
                      t("पुराना लिंक बंद है।", "This link has been revoked."),
                    )}
                    {button(
                      t("मेहमान की तरह देखें", "Open as guest"),
                      () => switchTo("visitor", "guest"),
                      Eye,
                    )}
                  </>
                )}
              </>
            )}
          </>
        );
      case "details":
        return (
          <>
            {top(t("आयोजन", "Gathering"))}
            <small>01 / 03</small>
            <h1>{t("कब और कहाँ?", "When and where?")}</h1>
            <label>
              {t("मंदिर", "Temple")}
              <select
                value={invite.site}
                onChange={(e) => form({ ...invite, site: +e.target.value })}
              >
                {places.map((_, i) => (
                  <option key={i} value={i}>
                    {name(i)} · {area(i)}
                  </option>
                ))}
              </select>
            </label>
            {fields(invite, (x) => form({ ...invite, ...x }))}
            <label>
              {t("बुकिंग संदर्भ · समिति के लिए", "Booking reference · private")}
              <input
                value={invite.ref}
                placeholder="Demo · HG123"
                maxLength={24}
                onChange={(e) => form({ ...invite, ref: e.target.value })}
              />
            </label>
            {button(t("आगे बढ़ें", "Continue"), () => {
              if (valid(invite)) {
                if (invite.ref.trim().length < 3)
                  return flash(t("संदर्भ भरें", "Add booking reference"));
                go("privacy");
              }
            })}
          </>
        );
      case "privacy":
        return (
          <>
            {top(t("कौन देख सकेगा?", "Choose audience"))}
            <small>02 / 03</small>
            {radio(
              audience,
              invite.mode,
              (v) => form({ ...invite, mode: v }),
              modeHelp,
            )}
            {button(t("कार्ड जाँचें", "Review card"), () => go("preview"), Eye)}
          </>
        );
      case "preview":
        return (
          <>
            {top(t("अंतिम जाँच", "Final review"))}
            <small>03 / 03</small>
            {invitation()}
            {note(modeHelp[invite.mode])}
            {button(
              invite.mode === 2
                ? t("सार्वजनिक करने की सहमति दें", "Consent to public listing")
                : t("समिति को भेजें", "Send for review"),
              () => {
                status("queued");
                root("host");
              },
              Send,
            )}
          </>
        );
      case "revoke":
        return (
          <>
            {top(t("लिंक बंद करें?", "Revoke link?"))}
            {note(
              t(
                "सभी मेहमानों की पहुँच बंद होगी। पहले सेव की गई तस्वीरें रह सकती हैं।",
                "All guests lose access. Previously saved images may remain.",
              ),
            )}
            {button(
              t("हाँ, बंद करें", "Confirm revocation"),
              () => {
                status("revoked");
                access("idle");
                root("host");
              },
              LockKeyhole,
            )}
          </>
        );
      case "guest":
        return (
          <>
            {top(t("निमंत्रण", "Invitation"))}
            {!ap ? (
              note(t("यह निमंत्रण उपलब्ध नहीं है।", "Invitation unavailable."))
            ) : !canRead ? (
              <>
                <div className="card">
                  <Toran />
                  <LockKeyhole size={46} />
                  <h1>{t("निजी निमंत्रण", "Private invitation")}</h1>
                  <p>
                    {t(
                      "विवरण के लिए आयोजक की अनुमति चाहिए।",
                      "The host must approve you to see details.",
                    )}
                  </p>
                </div>
                {guest === "idle"
                  ? button(
                      t("सीमा के रूप में अनुमति माँगें", "Request as Seema"),
                      () => access("requested"),
                      Send,
                    )
                  : note(
                      guest === "denied"
                        ? t("अनुमति नहीं मिली", "Request declined")
                        : t("अनुरोध भेजा गया", "Request sent"),
                    )}
                {button(
                  t("आयोजक का डेमो", "Switch to host"),
                  () => switchTo("host", "host"),
                  UsersRound,
                  "secondary",
                )}
              </>
            ) : (
              <>
                {invitation()}
                {["yes", "no"].includes(guest) ? (
                  note(
                    guest === "yes"
                      ? t("आप आ रहे हैं।", "You are attending.")
                      : t("जवाब भेजा गया।", "Your decline was recorded."),
                    true,
                  )
                ) : (
                  <>
                    {button(
                      t("मैं आऊँगी", "I will attend"),
                      () => access("yes"),
                      Check,
                    )}
                    {button(
                      t("नहीं आ पाऊँगी", "Cannot attend"),
                      () => access("no"),
                      X,
                      "secondary",
                    )}
                  </>
                )}
              </>
            )}
          </>
        );
      case "desk":
        return (
          <>
            {top(t("समिति कार्यालय", "Committee desk"))}
            <small>
              {t("डेमो · अधिकृत संपादक", "Demo · authorized editor")}
            </small>
            <h1>{t("अयोध्या के कार्यक्रम", "Ayodhya events")}</h1>
            {button(
              t("कार्यक्रम जोड़ें", "New notice"),
              () => {
                edit({
                  ...seed[0],
                  name: "",
                  date: "2027-01-20",
                  time: "10:00",
                  id: Math.max(...events.map((a) => a.id)) + 1,
                  old: "",
                  log: [],
                });
                go("write");
              },
              Plus,
            )}
            <h2>{t("समीक्षा", "Inbox")}</h2>
            {stage === "queued" &&
              row(
                MailOpen,
                t("परिवार का अनुरोध", "Venue request"),
                date(invite.date),
                () => go("review"),
              )}
            {!reports.length && stage !== "queued" && (
              <p>{t("अभी कोई अनुरोध नहीं", "No pending requests")}</p>
            )}
            {reports.map((r, i) => (
              <div className="box" key={i}>
                <small>{title(events.find((a) => a.id === r.id)!)}</small>
                <p>{r.msg}</p>
                {button(
                  t("कार्यक्रम जाँचें", "Inspect event"),
                  () => {
                    pick(r.id);
                    go("manage");
                  },
                  Eye,
                  "secondary",
                )}
                {button(
                  t("जाँच पूरी", "Mark resolved"),
                  () => record(reports.filter((x) => x !== r)),
                  Check,
                  "secondary",
                )}
              </div>
            ))}
            <h2>{t("सभी सूचनाएँ", "All notices")}</h2>
            {list.map((a) => eventRow(a, true))}
          </>
        );
      case "review":
        return (
          <>
            {top(t("जगह की पुष्टि", "Venue review"))}
            {stage === "queued" && (
              <>
                <h1>{name(invite.site)}</h1>
                <p>{area(invite.site)}</p>
                <h2>
                  {date(invite.date)} · {clock(invite.time)}
                </h2>
                <p>
                  {t("संदर्भ", "Reference")} · {invite.ref}
                </p>
                <p>{audience[invite.mode]}</p>
                {invite.mode === 2 && <h2>{invite.name}</h2>}
                {note(
                  t(
                    "मंदिर का रजिस्टर देखकर समय और जगह जाँचें।",
                    "Check date, venue and time in the temple register.",
                  ),
                )}
                {button(
                  t("पुष्टि करें", "Confirm venue"),
                  () => {
                    status("confirmed");
                    if (invite.mode === 2)
                      publish({
                        id: Math.max(...events.map((a) => a.id)) + 1,
                        site: invite.site,
                        name: invite.name,
                        date: invite.date,
                        time: invite.time,
                        old: "",
                        log: [],
                        cancel: false,
                        published: "",
                      });
                    switchTo("host", "host");
                  },
                  Check,
                )}
                {button(
                  t("सुधार के लिए लौटाएँ", "Return for edits"),
                  () => {
                    status("returned");
                    switchTo("host", "host");
                  },
                  RotateCcw,
                  "secondary",
                )}
              </>
            )}
          </>
        );
      case "manage":
        return (
          <>
            {top(t("सूचना प्रबंधन", "Manage notice"))}
            {timing(event)}
            {verified(event)}
            {!event.cancel && (
              <>
                {button(
                  t("समय बदलें", "Change time"),
                  () => {
                    edit(event);
                    go("write");
                  },
                  Clock3,
                )}
                {button(
                  t("कार्यक्रम रद्द करें", "Cancel event"),
                  () => {
                    edit({ ...event, cancel: true });
                    go("check");
                  },
                  X,
                  "secondary",
                )}
              </>
            )}
            <h2>{t("बदलाव का इतिहास", "Revision history")}</h2>
            {event.log.map((v, i) => (
              <p key={i}>
                <History /> v{i + 1} ·{" "}
                {v === "×" ? t("रद्द", "Cancelled") : clock(v)}
              </p>
            ))}
            {button(
              t("सार्वजनिक पेज देखें", "Public view"),
              () => {
                choose(event.site);
                switchTo("visitor", "event");
              },
              Eye,
              "secondary",
            )}
          </>
        );
      case "write":
        return (
          <>
            {top(t("सूचना बनाएँ", "Edit notice"))}
            {events.some((a) => a.id === draft.id) ? (
              <>
                <h1>{title(draft)}</h1>
                <label>
                  {t("नया समय", "New time")} · IST
                  <input
                    type="time"
                    value={draft.time}
                    onChange={(e) =>
                      edit({ ...draft, time: e.target.value, old: event.time })
                    }
                  />
                </label>
              </>
            ) : (
              <>
                <select
                  value={draft.site}
                  onChange={(e) => edit({ ...draft, site: +e.target.value })}
                >
                  {places.map((_, i) => (
                    <option key={i} value={i}>
                      {name(i)} · {area(i)}
                    </option>
                  ))}
                </select>
                {fields(draft, (x) => edit({ ...draft, ...x }))}
              </>
            )}
            {button(
              t("जाँचें", "Preview"),
              () => {
                if (valid(draft)) {
                  if (
                    draft.old === draft.time ||
                    events.some(
                      (a) => a.id === draft.id && a.time === draft.time,
                    )
                  )
                    return flash(t("अलग समय भरें", "Choose a different time"));
                  go("check");
                }
              },
              Eye,
            )}
          </>
        );
      case "check":
        return (
          <>
            {top(t("प्रकाशन से पहले", "Before publishing"))}
            {timing(draft)}
            {note(
              t(
                "यह बदलाव सभी को दिखाई देगा।",
                "Everyone will see this update.",
              ),
            )}
            {button(
              draft.cancel
                ? t("रद्द होने की सूचना दें", "Confirm cancellation")
                : t("प्रकाशित करें", "Publish"),
              () => publish(draft),
              Send,
            )}
          </>
        );
      case "published":
        return (
          <>
            {top(t("सूचना जारी हुई", "Notice published"))}
            {note(t("सार्वजनिक पेज अपडेट हुआ।", "Public page updated."), true)}
            {timing(event)}
            {button(
              t("सार्वजनिक पेज देखें", "Public view"),
              () => {
                choose(event.site);
                switchTo("visitor", "event");
              },
              Eye,
            )}
            {button(
              t("कार्यालय", "Desk"),
              () => root("desk"),
              Landmark,
              "secondary",
            )}
          </>
        );
    }
  }
  const nav: [string, LucideIcon, string][] = [
    ["home", House, t("घर", "Home")],
    ["calendar", CalendarDays, t("कार्यक्रम", "Events")],
    ["saved", Heart, t("मेरी सूची", "Saved")],
    ["profile", UserRound, t("प्रोफ़ाइल", "Profile")],
  ];
  const controls = (
    <>
      <div className="kicker">EXPLORE AS</div>
      {tasks.map(([r, I, label, detail, p]) => (
        <button
          key={r}
          className={"task " + (role === r ? "active" : "")}
          onClick={() => switchTo(r, p)}
        >
          <I />
          <span className="grow">
            {label}
            <small>{detail}</small>
          </span>
          <ChevronRight size={16} />
        </button>
      ))}
      <div className="kicker">ENTRY POINT</div>
      {[false, true].map((v) => (
        <button
          key={String(v)}
          className="domain"
          onClick={() => {
            city(v);
            switchTo("visitor", "home");
          }}
        >
          {v ? "ayodhyawale.com" : "hindughar.com"}
          {local === v ? <Check size={17} /> : <ArrowUpRight size={17} />}
        </button>
      ))}
      <div className="spread">
        <button className="text" onClick={() => language(!en)}>
          <Globe2 size={16} /> {en ? "हिन्दी" : "English"}
        </button>
        <button className="text" onClick={() => reset(true)}>
          <RotateCcw size={16} /> Reset demo
        </button>
      </div>
      {showReset && (
        <div className="box">
          Clear this session?
          {button("Start over", () => window.location.reload(), RotateCcw)}
          {button("Keep exploring", () => reset(false), X, "secondary")}
        </div>
      )}
    </>
  );
  return (
    <main>
      <aside>
        <div className="brand">
          <Mark />
          <strong>HinduGhar</strong>
        </div>
        <h3>Ayodhya pilot</h3>
        <p>Explore one event from three different perspectives.</p>
        {controls}
        <footer>
          Interactive prototype · Sample data
          <br />
          No real bookings, messages or alerts.
        </footer>
      </aside>
      <article>
        <button className="mobile" onClick={() => open(!menu)}>
          Demo · {selected[2]}{" "}
          {menu ? <X size={17} /> : <ChevronDown size={17} />}
        </button>
        {menu ? (
          <div className="drawer">
            {controls}
            <footer>Sample data only · No live actions</footer>
          </div>
        ) : (
          <>
            <div className="status">
              <b>2:00</b>
              <Signal />
              <Wifi />
              <BatteryFull />
            </div>
            <div lang={en ? "en" : "hi"} className="body" ref={view} key={page}>
              {screen()}
            </div>
            {msg && (
              <div className="toast" role="status">
                {msg}
              </div>
            )}
            <nav>
              {home ? (
                nav.map(([p, I, s]) => (
                  <button
                    key={p}
                    className={p === page ? "selected" : ""}
                    onClick={() => root(p)}
                  >
                    <I size={22} />
                    {s}
                  </button>
                ))
              ) : (
                <>
                  <button onClick={() => root(selected[4])}>
                    {React.createElement(selected[1], { size: 20 })}
                    {selected[2]}
                  </button>
                  <button onClick={() => switchTo("visitor", "home")}>
                    <House size={20} />
                    {t("सार्वजनिक पेज", "Public home")}
                  </button>
                </>
              )}
            </nav>
          </>
        )}
      </article>
    </main>
  );
}
createRoot(document.getElementById("app")!).render(<App />);
