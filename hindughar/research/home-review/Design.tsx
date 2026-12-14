import React, { useState as state } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu,
  Bell,
  MapPin,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Check,
  House,
  Bookmark,
  UserRound,
  CalendarDays,
  Clock3,
  Search,
  Share2,
  SlidersHorizontal,
  Landmark,
  Users,
  LockKeyhole,
  MailOpen,
  ShieldCheck,
  Settings,
  Globe,
  HelpCircle,
  History,
  Flag,
  BellOff,
  Plus,
  Inbox,
  FileCheck,
  LayoutDashboard,
  ChartColumn,
  Copy,
  KeyRound,
  X,
  PenLine,
  Send,
  Trash2,
  CalendarCheck,
  LogOut,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { routes, Route } from "./routes";
import { Toran, Mark, Skyline } from "./Art";
const keys = Object.keys(routes) as Route[];
const nav: [Route, LucideIcon, string][] = [
  ["H01", House, "घर"],
  ["C01", CalendarDays, "कार्यक्रम"],
  ["V01", Bookmark, "मेरी सूची"],
  ["P01", UserRound, "प्रोफ़ाइल"],
];
const names = ["श्री आनंद मंदिर", "हनुमान गढ़ी", "कनक भवन", "श्री आनंद मंदिर"];
const areas = ["सरयू घाट", "पुराना चौक", "राजकोट", "फूल बाग"];
const days = ["16", "17", "19", "20"];
const titles = ["भजन संध्या", "सुबह की आरती", "सामूहिक कीर्तन", "दीप उत्सव"];
const times = ["शाम 5:00", "सुबह 6:30", "शाम 6:00", "शाम 7:00"];
const audience = [
  "सिर्फ़ मंज़ूर मेहमान",
  "लिंक वाला हर व्यक्ति",
  "सार्वजनिक कार्यक्रम",
  "केवल स्थान की पुष्टि",
];
const follows = [
  "सिर्फ़ बदलाव",
  "शुक्रवार का सारांश और बदलाव",
  "बिना सूचना के जुड़ें",
];
const staff: [Route, LucideIcon, string][] = [
  ["W02", LayoutDashboard, "Overview"],
  ["W03", FileCheck, "Temple claims"],
  ["W05", Flag, "Trust & safety"],
  ["W06", Copy, "Duplicates"],
  ["W07", Users, "Permissions"],
  ["W08", History, "Audit log"],
  ["W09", ChartColumn, "Pilot outcomes"],
];
const menus: [Route, string][] = [
  ["H01", "Devotee"],
  ["F01", "Family host"],
  ["G01", "Guest"],
  ["M01", "Committee"],
  ["W01", "Staff admin"],
];
type Action = Route | (() => void);
const clock = (v: string) => {
  let h = Number(v.slice(0, 2));
  return (
    (h < 4 || h >= 20
      ? "रात "
      : h < 12
        ? "सुबह "
        : h < 16
          ? "दोपहर "
          : "शाम ") +
    (h % 12 || 12) +
    v.slice(2)
  );
};
const formatDate = (v: string) =>
  v
    ? new Date(v + "T12:00").toLocaleDateString("hi-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";
function App() {
  const fromHash = () =>
    keys.find((k) => k === location.hash.slice(1)) || "H01";
  const [page, set] = state<Route>(fromHash),
    [stack, saveStack] = state<{ key: Route; y: number }[]>([]),
    [message, tell] = state(""),
    [modal, prompt] = state<{ title: string; do: () => void } | null>(null);
  const [index, pick] = state(0),
    [scope, area] = state(-1),
    [choice, choose] = state(-1),
    [query, search] = state(""),
    [suggestion, suggest] = state(""),
    [local, place] = state(""),
    [date, day] = state(-1),
    [filter, limit] = state(-1),
    [category, cat] = state(-1);
  const [followed, follow] = state<Record<number, number>>({}),
    [opt, mode] = state(0),
    [alarms, save] = state<Record<number, number>>({}),
    [alarm, remind] = state(0),
    [muted, mute] = state(false),
    [digest, digestSet] = state(false);
  const [topic, select] = state(0),
    [report, write] = state(""),
    [sent, submit] = state(""),
    [language, lang] = state(0),
    [phone, mobile] = state(""),
    [pin, otp] = state(""),
    [login, auth] = state(false),
    [after, target] = state<Route>("P01");
  const [adminEmail, email] = state("reviewer@example.org"),
    [committeeName, committee] = state("श्री आनंद मंदिर समिति"),
    [applyFilter, changeFilter] = state(-1),
    [applyCat, changeCat] = state(-1);
  const [party, title] = state("परिवार का सुंदरकांड"),
    [temple, venue] = state(0),
    [dayOf, when] = state("2027-01-18"),
    [start, at] = state("16:00"),
    [ref, reference] = state("HG-127"),
    [proof, setProof] = state("AY-TR-206"),
    [visibility, aud] = state(0),
    [stage, status] = state("draft"),
    [guest, grant] = state("none"),
    [response, rsvp] = state("");
  const [reportName, setReportName] = state("भजन संध्या"),
    [recordTitle, setRecordTitle] = state("श्री आनंद मंदिर");
  const [notice, name] = state("भजन संध्या"),
    [eventDate, changeDate] = state("2027-01-16"),
    [time, change] = state("17:00"),
    [published, publish] = state("17:00"),
    [old, previous] = state("18:00"),
    [cancelled, cancel] = state(false),
    [reason, why] = state("घाट पर मरम्मत का काम"),
    [events, logs] = state(["समय की पुष्टि · 15 जनवरी, दोपहर 2 बजे"]),
    [backup, delegate] = state(true),
    [approval, verify] = state(false),
    [resolved, resolve] = state(false),
    [occurrence, occur] = state(0);
  const [newEvent, created] = state<{
      name: string;
      date: string;
      time: string;
    } | null>(null),
    [editor, edit] = state(false),
    [note, comment] = state(""),
    [claims, decide] = state("Pending"),
    [paused, freeze] = state(false),
    [adminLog, audit] = state([
      "Timing correction approved",
      "Evidence reviewed",
      "Callback logged",
    ]),
    [region, zone] = state(0),
    [staffActive, activate] = state(true),
    [combined, merge] = state(false),
    [record, inspect] = state(-1);
  const view = React.useRef<HTMLDivElement>(null),
    timer = React.useRef<number>(0);
  const flash = (s: string) => {
    tell(s);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => tell(""), 2800);
  };
  function go(to: Route, replace = false, y = 0) {
    if (!replace && page !== to)
      saveStack([...stack, { key: page, y: view.current?.scrollTop || 0 }]);
    set(to);
    tell("");
    prompt(null);
    history.replaceState(null, "", "#" + to);
    requestAnimationFrame(() => view.current?.scrollTo(0, y));
  }
  function root(to: Route) {
    saveStack([]);
    go(to, true);
  }
  function back() {
    const prev = stack.at(-1);
    saveStack(stack.slice(0, -1));
    go(
      prev?.key ||
        (page.startsWith("W")
          ? "W02"
          : page.startsWith("M")
            ? "M02"
            : page.startsWith("F")
              ? "F01"
              : "H01"),
      true,
      prev?.y,
    );
  }
  function act(a: Action) {
    typeof a === "string" ? go(a) : a();
  }
  function ask(t: string, fn: () => void) {
    prompt({ title: t, do: fn });
  }
  const btn = (
    s: string,
    a: Action,
    I: LucideIcon = ArrowRight,
    alt = false,
  ) => (
    <button className={"btn " + (alt ? "outline" : "")} onClick={() => act(a)}>
      {s}
      <I size={19} />
    </button>
  );
  const icon = (I: LucideIcon, s: string, a: Action) => (
    <button className="icon" aria-label={s} onClick={() => act(a)}>
      <I size={22} />
    </button>
  );
  const row = (I: LucideIcon, s: string, d: string, a: Action) => (
    <button className="row" key={s + d} onClick={() => act(a)}>
      <i>
        <I size={21} />
      </i>
      <b>
        {s}
        <small>{d}</small>
      </b>
      <ChevronRight size={17} />
    </button>
  );
  const top = (s: string, share = false) => (
    <header>
      {icon(ArrowLeft, "वापस", back)}
      <strong>{s}</strong>
      {share ? icon(Share2, "भेजें", "E05") : <span />}
    </header>
  );
  const info = (s: string, warn = false) => (
    <p className={warn ? "notice warn" : "notice"}>
      {warn ? <Clock3 size={19} /> : <ShieldCheck size={19} />}
      {s}
    </p>
  );
  const field = (
    s: string,
    v: string,
    setter: (v: string) => void,
    kind = "text",
    placeholder = "",
  ) => (
    <label>
      {s}
      <input
        type={kind}
        value={v}
        placeholder={placeholder}
        onChange={(e) => setter(e.target.value)}
        maxLength={70}
      />
    </label>
  );
  const options = (
    items: string[],
    v: number,
    fn: (n: number) => void,
    subs: string[] = [],
    disabled: number | boolean[] = -1,
  ) =>
    items.map((s, i) => (
      <button
        className={"option " + (v === i ? "on" : "")}
        key={s}
        aria-pressed={v === i}
        disabled={Array.isArray(disabled) ? disabled[i] : i === disabled}
        onClick={() => fn(i)}
      >
        <b>
          {s}
          <small>{subs[i]}</small>
        </b>
        <i>{v === i && <Check size={16} />}</i>
      </button>
    ));
  const toggle = (s: string, v: boolean, fn: (v: boolean) => void) => (
    <button
      className="row"
      role="switch"
      aria-checked={v}
      onClick={() => fn(!v)}
    >
      <b>{s}</b>
      <span className={"toggle " + (v ? "checked" : "")} />
    </button>
  );
  const remove = (id: number) => {
    const n = { ...alarms };
    delete n[id];
    save(n);
  };

  const current =
    index === 4 && newEvent
      ? newEvent
      : index === 5
        ? { name: party, time: start, date: dayOf }
        : null;
  const id = index < 4 ? index : index === 5 ? temple : 0;
  const currentName = current?.name || titles[index],
    currentTime = current
      ? clock(current.time)
      : index === 0
        ? clock(published)
        : times[index];
  const currentDay = current
    ? new Date(current.date + "T12:00").toLocaleDateString("hi-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : days[index] + " जनवरी 2027";
  const isCancelled =
    page === "E08" ||
    (page === "E05" && stack.at(-1)?.key === "E08") ||
    (index === 0 && cancelled);
  const whenEvent = Date.parse(
    (current?.date || "2027-01-" + days[index]) +
      "T" +
      (current?.time || [published, "06:30", "18:00", "19:00"][index]) +
      ":00+05:30",
  );
  const triggers = [1, 24, 48].map((h) => whenEvent - h * 3600000);
  const elapsed = triggers.map(
    (t) => t <= Date.parse("2027-01-15T14:00:00+05:30"),
  );
  const reminderTimes = triggers.map((stamp, i) =>
    elapsed[i]
      ? "समय बीत गया"
      : new Date(stamp).toLocaleString("hi-IN", {
          day: "numeric",
          month: "short",
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }),
  );

  function showEvent(i: number) {
    pick(i);
    go(!i && cancelled ? "E08" : i in alarms && alarms[i] >= 0 ? "E03" : "E01");
  }
  const displayed = [
    0,
    1,
    2,
    3,
    ...(newEvent ? [4] : []),
    ...(stage === "approved" && visibility === 2 ? [5] : []),
  ];
  function eventData(i: number) {
    const custom =
      i === 4
        ? newEvent
        : i === 5
          ? { date: dayOf, time: start, name: party }
          : null;
    const site = i === 4 ? 0 : i === 5 ? temple : i;
    const iso = custom?.date || "2027-01-" + days[i];
    const startTime = custom?.time || [published, "06:30", "18:00", "19:00"][i];
    return {
      i,
      site,
      iso,
      startTime,
      name: custom?.name || titles[i],
      time: clock(startTime),
      cancelled: i === 0 && cancelled,
    };
  }
  const sorted = displayed
    .map(eventData)
    .sort((a, b) => (a.iso + a.startTime).localeCompare(b.iso + b.startTime));
  const localEvents = sorted.filter((e) => scope < 0 || e.site === scope);
  const upcoming = localEvents.filter((e) => !e.cancelled);
  const next = upcoming[0];
  const cancelledHere = localEvents.find((e) => e.cancelled);
  const item = (i: number) => {
    const extra =
      i === 4
        ? newEvent
        : i === 5
          ? { name: party, date: dayOf, time: start }
          : null;
    return (
      <button className="row" key={i} onClick={() => showEvent(i)}>
        <span className="date">
          {extra ? extra.date.slice(-2) : days[i]}
          <small>
            {extra
              ? new Date(extra.date + "T12:00").toLocaleDateString("hi-IN", {
                  month: "short",
                })
              : "जन"}
          </small>
        </span>
        <b>
          {extra?.name || titles[i]}
          <small>
            {i === 0 && cancelled
              ? "रद्द"
              : extra
                ? clock(extra.time)
                : i === 0
                  ? clock(published)
                  : times[i]}{" "}
            · {names[i < 4 ? i : i === 5 ? temple : 0]}
          </small>
        </b>
        <ChevronRight size={18} />
      </button>
    );
  };
  const templeRow = (i: number) => (
    <button
      className="row"
      key={i}
      onClick={() => {
        pick(i);
        go(i in followed ? "T03" : "T01");
      }}
    >
      <span className="thumb">
        <Skyline variant={i % 2} />
      </span>
      <b>
        {names[i]}
        <small>{areas[i]} · अयोध्या</small>
      </b>
      <ChevronRight size={18} />
    </button>
  );
  const art = (i: number) => (
    <div className="art">
      <Skyline variant={i % 2} />
    </div>
  );
  const home = (
    <>
      <header>
        {icon(Menu, "मेन्यू", "D01")}
        <strong className="brand">
          <Mark />
          HinduGhar
        </strong>
        {icon(Bell, "सूचनाएँ", "N01")}
      </header>
      <button
        className="location"
        onClick={() => {
          choose(scope);
          search("");
          go("L01");
        }}
      >
        <MapPin size={17} />
        {scope < 0 ? "अयोध्या, उत्तर प्रदेश" : areas[scope] + ", अयोध्या"}{" "}
        <ChevronDown size={16} />
      </button>
      <button
        className="search"
        onClick={() => {
          search("");
          go("S01");
        }}
      >
        <Search size={20} />
        मंदिर या मोहल्ला खोजें
      </button>
      {cancelledHere && (
        <button
          className="cancel-banner"
          onClick={() => showEvent(cancelledHere.i)}
        >
          <BellOff size={22} />
          <span>
            <b>भजन संध्या रद्द हुई</b>
            <small>16 जनवरी · श्री आनंद मंदिर · सरयू घाट</small>
            <small>{reason}</small>
          </span>
          <ChevronRight size={19} />
        </button>
      )}
      {next && (
        <>
          <button
            className="hero"
            onClick={() => showEvent(next.i)}
            aria-label={
              next.name +
              "। " +
              names[next.site] +
              ", " +
              areas[next.site] +
              "। " +
              formatDate(next.iso) +
              "। " +
              (next.i === 0
                ? "समय बदला। नया समय " +
                  next.time +
                  " बजे। पहले " +
                  clock(old) +
                  " बजे था।"
                : next.time + " बजे।") +
              " विवरण देखें।"
            }
          >
            {art(next.site)}
            <section>
              <div className="hero-head">
                <h1>{next.name}</h1>
                {next.i === 0 && <em>समय बदला</em>}
              </div>
              <span className="venue">
                {names[next.site]} · {areas[next.site]}
              </span>
              <p>
                {new Date(next.iso + "T12:00").toLocaleDateString("hi-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <div className="between">
                <div>
                  <b>
                    {next.i === 0 ? "नया समय " : ""}
                    {next.time} बजे
                  </b>
                  {next.i === 0 && <small>पहले {clock(old)} बजे था</small>}
                </div>
                <i>
                  <ArrowRight />
                </i>
              </div>
            </section>
          </button>
          {next.i === 0 && (
            <div className="source">
              <ShieldCheck size={17} />
              समिति ने समय बताया · 15 जनवरी, दोपहर 2 बजे
            </div>
          )}
        </>
      )}
      <div className="between">
        <h2>आने वाले कार्यक्रम</h2>
        <button
          className="link"
          onClick={() => {
            limit(scope);
            cat(-1);
            day(-1);
            go("C01");
          }}
        >
          सभी देखें
        </button>
      </div>
      {upcoming.slice(1).map((e) => item(e.i))}
      {upcoming.length < 2 && (
        <p className="empty">
          {next
            ? "इस मोहल्ले में और कोई कार्यक्रम तय नहीं है।"
            : "इस मोहल्ले में अगला कार्यक्रम अभी तय नहीं है।"}
        </p>
      )}
      {scope >= 0 &&
        row(MapPin, "दूसरे मोहल्ले देखें", "अयोध्या के सभी कार्यक्रम", () =>
          area(-1),
        )}
    </>
  );
  const details = (
    <>
      {top("कार्यक्रम का विवरण", true)}
      {art(id)}
      <h1>{currentName}</h1>
      <p>{currentDay}</p>
      {isCancelled ? (
        <>
          {info("कार्यक्रम रद्द हुआ · " + reason, true)}
          <del>{currentTime} बजे</del>
          {info("इस कार्यक्रम के रिमाइंडर बंद हैं।")}
        </>
      ) : (
        <div className="time">
          {index === 0 && <strong>समय बदला</strong>}
          <h1>{currentTime} बजे</h1>
          {index === 0 && <span>पहले {clock(old)} बजे था</span>}
        </div>
      )}
      {info("समिति ने पुष्टि की · 15 जनवरी, दोपहर 2 बजे")}
      {row(
        MapPin,
        names[id],
        areas[id] + ", अयोध्या",
        id in followed ? "T03" : "T01",
      )}
      {!isCancelled && <p>सभी आमंत्रित हैं। प्रवेश निःशुल्क है।</p>}
      <button className="link" onClick={() => go("E06")}>
        <Flag size={15} />
        गलती बताएँ
      </button>
      {page === "E03" && !isCancelled && (
        <>
          {info(
            "रिमाइंडर सेव हुआ · " +
              reminderTimes[Math.max(0, alarms[index] ?? 0)],
          )}
          {btn("मेरी सूची", () => root("V01"), Bookmark, true)}
          {btn(
            "हटाएँ",
            () =>
              ask("रिमाइंडर हटाएँ?", () => {
                remove(index);
                go("E01", true);
              }),
            Trash2,
            true,
          )}
        </>
      )}
      {!isCancelled
        ? btn(
            index in alarms ? "रिमाइंडर बदलें" : "याद दिलाएँ",
            () => {
              remind(Math.max(alarms[index] ?? 0, 0));
              go("E02");
            },
            Bell,
          )
        : btn("मंदिर देखें", "T01", Landmark)}
      {btn("परिवार को भेजें", "E05", Share2, true)}
    </>
  );
  const sheet = (heading: string, content: React.ReactNode, base = details) => (
    <>
      <div className="behind" inert>
        {base}
      </div>
      <div className="scrim" onClick={back} />
      <section className="sheet">
        <div className="between">
          <h2>{heading}</h2>
          {icon(X, "बंद करें", back)}
        </div>
        {content}
      </section>
    </>
  );
  const templeProfile = (
    <>
      {top("मंदिर विवरण")}
      {art(id)}
      <h1>{names[id]}</h1>
      <p>{areas[id]}, अयोध्या</p>
      {page === "T03" || id in followed ? (
        <>
          {info("आप जुड़े हैं · " + follows[followed[id] ?? 0])}
          {btn(
            "सूचना बदलें",
            () => {
              mode(followed[id] ?? 0);
              go("T02");
            },
            Settings,
            true,
          )}
          {btn(
            "जुड़ाव हटाएँ",
            () =>
              ask("मंदिर हटाएँ? आपके सेव रिमाइंडर बने रहेंगे।", () => {
                const f = { ...followed };
                delete f[id];
                follow(f);
                go("T01", true);
              }),
            X,
            true,
          )}
        </>
      ) : (
        btn("मंदिर से जुड़ें", "T02", Plus)
      )}
      <h2>अगला कार्यक्रम</h2>
      {item(id)}
      <div className="panel">
        <h2>दैनिक आरती</h2>
        <p>प्रातः आरती · सुबह 6 बजे</p>
        <p>संध्या आरती · शाम 7:15 बजे</p>
        <small>अंतिम जाँच · 15 जनवरी 2027</small>
      </div>
      {row(Flag, "सुधार भेजें", "समिति से संपर्क करें", "E06")}
    </>
  );
  const invite = (
    <div className="invitation">
      <Toran />
      <small>सादर आमंत्रण</small>
      <h1>{party}</h1>
      <p>
        {formatDate(dayOf)} · {clock(start)} बजे
      </p>
      <b>{names[temple]}</b>
      <p>{areas[temple]}, अयोध्या</p>
    </div>
  );
  const admin = page.startsWith("W");
  const eventInfo = (
    <div className="panel">
      <strong>{notice}</strong>
      <p>
        {formatDate(eventDate)} · {clock(time)} IST
      </p>
      <small>श्री आनंद मंदिर · सरयू घाट</small>
    </div>
  );
  function screen() {
    switch (page) {
      case "H01":
        return home;
      case "E01":
      case "E03":
      case "E08":
        return details;
      case "E02":
        return sheet(
          "याद दिलाएँ",
          <>
            <p>
              {currentName} · {currentDay} · {currentTime}
            </p>
            {options(
              ["1 घंटा पहले", "1 दिन पहले", "2 दिन पहले"],
              alarm,
              remind,
              reminderTimes,
              elapsed,
            )}
            {btn(
              "रिमाइंडर सेव करें",
              () => {
                if (isCancelled || elapsed[alarm] || alarm < 0)
                  return flash("उपलब्ध समय चुनें");
                if (muted) return go("E04");
                save({ ...alarms, [index]: alarm });
                go("E03", true);
              },
              Bell,
            )}
            {btn("अनुमति बंद होने पर देखें", "E04", BellOff, true)}
          </>,
        );
      case "E04":
        return sheet(
          "सूचना बंद है",
          <>
            <p>
              सेव करने पर कार्यक्रम मेरी सूची में रहेगा। फ़ोन पर अलर्ट नहीं
              आएगा।
            </p>
            {btn(
              "सूचना सेटिंग",
              () => {
                mute(true);
                go("P02");
              },
              Settings,
            )}
            {btn(
              "सिर्फ़ मेरी सूची में जोड़ें",
              () => {
                save({ ...alarms, [index]: -1 });
                root("V01");
              },
              Bookmark,
              true,
            )}
          </>,
        );
      case "E05":
        return sheet(
          "परिवार को भेजें",
          <>
            <p>
              {currentName} · {currentDay} ·{" "}
              {isCancelled ? "रद्द" : currentTime}
            </p>
            <div className="panel">hindughar.com/e/A{100 + index}</div>
            <small>डेमो लिंक · लाइव नहीं है</small>
            {btn(
              "लिंक कॉपी करें",
              async () => {
                try {
                  await navigator.clipboard.writeText(
                    "Demo · hindughar.com/e/A" + (100 + index),
                  );
                  flash("लिंक कॉपी हुआ");
                } catch {
                  flash("लिंक चुनकर कॉपी करें");
                }
              },
              Copy,
            )}
            {btn(
              "शेयर विकल्प",
              () => flash("डेमो · कोई संदेश नहीं भेजा गया"),
              Share2,
              true,
            )}
          </>,
        );
      case "E06":
        return (
          <>
            {top("गलती बताएँ")}
            <h2>{currentName}</h2>
            {options(["समय", "जगह", "अन्य"], topic, select)}
            <label>
              सही जानकारी लिखें
              <textarea
                maxLength={180}
                value={report}
                onChange={(e) => write(e.target.value)}
              />
            </label>
            <small>{report.length}/180 · निजी नंबर न लिखें</small>
            {btn(
              "सुधार भेजें",
              () => {
                if (!report.trim()) return flash("सुधार का विवरण लिखें");
                submit(report);
                setReportName(currentName);
                setRecordTitle(names[id]);
                write("");
                resolve(false);
                go("E07", true);
              },
              Send,
            )}
          </>
        );
      case "E07":
        return (
          <>
            {top("सुधार अनुरोध")}
            {info("सुधार का अनुरोध मिला")}
            <h1>HG27</h1>
            <h2>{reportName}</h2>
            <p>{recordTitle}</p>
            <p>जाँच बाकी है। पुष्टि होने तक पहले वाली जानकारी दिखेगी।</p>
            {btn("ठीक है", back, Check)}
          </>
        );
      case "T01":
      case "T03":
        return templeProfile;
      case "T02":
        return sheet(
          "मंदिर की सूचनाएँ",
          <>
            {options(follows, opt, mode, [
              "केवल बदला समय और रद्द होने की जानकारी",
              "हर हफ़्ते के कार्यक्रम और बदलाव",
              "मंदिर आपकी सूची में रहेगा",
            ])}
            {btn(
              "सहेजें",
              () => {
                follow({ ...followed, [id]: opt });
                go("T03", true);
              },
              Check,
            )}
          </>,
          templeProfile,
        );
      case "L01":
        return (
          <>
            {top("ज़िला चुनें")}
            {field("ज़िला या राज्य", query, search, "search", "अयोध्या")}
            {"अयोध्या उत्तर प्रदेश ayodhya uttar pradesh".includes(
              query.trim().toLowerCase(),
            ) ? (
              <>
                {row(MapPin, "अयोध्या", "उत्तर प्रदेश", "L02")}
                {info("अभी सेवा अयोध्या में उपलब्ध है।")}
                {btn("मोहल्ला चुनें", "L02")}
              </>
            ) : (
              info("इस ज़िले में सेवा अभी उपलब्ध नहीं है।", true)
            )}
          </>
        );
      case "L02":
        return (
          <>
            {top("अपना मोहल्ला चुनें")}
            <p>अयोध्या · उत्तर प्रदेश</p>
            {options(["पूरी अयोध्या", ...areas], choice + 1, (n) =>
              choose(n - 1),
            )}
            {btn(
              "लागू करें",
              () => {
                area(choice);
                limit(choice);
                root("H01");
              },
              Check,
            )}
          </>
        );
      case "S01":
        return (
          <>
            {top("मंदिर खोजें")}
            {field(
              "मंदिर या मोहल्ला",
              query,
              search,
              "search",
              "Anand या आनंद",
            )}
            <h2>अयोध्या</h2>
            {names.map(
              (n, i) =>
                (
                  n +
                  " " +
                  areas[i] +
                  " " +
                  ["anand sarayu", "hanuman", "kanak", "anand phool"][i]
                ).includes(query.trim().toLowerCase()) && templeRow(i),
            )}
            {row(Plus, "मंदिर नहीं मिला?", "नया मंदिर सुझाएँ", "S02")}
          </>
        );
      case "S02":
        return (
          <>
            {top("मंदिर सुझाएँ")}
            {field("मंदिर का नाम", suggestion, suggest)}
            {field("गाँव या मोहल्ला", local, place)}
            {info("जाँच के बाद ही मंदिर जोड़ा जाएगा।")}
            {btn(
              "सुझाव भेजें",
              () =>
                suggestion.trim() && local.trim()
                  ? go("S03", true)
                  : flash("नाम और मोहल्ला भरें"),
              Send,
            )}
          </>
        );
      case "S03":
        return (
          <>
            {top("सुझाव मिला")}
            {info("HG-AY-027 · जाँच बाकी है")}
            <h1>{suggestion || "नया मंदिर"}</h1>
            <p>{local || "अयोध्या"}</p>
            {btn("खोज में लौटें", "S01", Search)}
          </>
        );

      case "N01":
        return (
          <>
            {top("सूचनाएँ")}
            <h2>आज</h2>
            {row(
              Clock3,
              cancelled ? "भजन संध्या · रद्द हुई" : "भजन संध्या · समय बदला",
              cancelled
                ? "श्री आनंद मंदिर · सरयू घाट"
                : clock(published) + " बजे · श्री आनंद मंदिर",
              () => showEvent(0),
            )}
            {row(
              MailOpen,
              "निजी निमंत्रण",
              "विवरण देखने के लिए अनुमति चाहिए",
              "G01",
            )}
            {row(BellOff, "रद्द होने का उदाहरण", "नमूना सूचना", () => {
              pick(0);
              go("E08");
            })}
            {btn("सूचना सेटिंग", "P02", Settings, true)}
          </>
        );
      case "D01":
        return (
          <>
            <div className="behind" inert>
              {home}
            </div>
            <div className="scrim" onClick={back} />
            <div className="drawer">
              <header>
                <strong className="brand">
                  <Mark />
                  HinduGhar
                </strong>
                {icon(X, "बंद करें", back)}
              </header>
              <h2>{login ? "नमस्ते, निशा" : "नमस्ते"}</h2>
              {!login &&
                btn(
                  "लॉग इन",
                  () => {
                    target("P01");
                    go("A01");
                  },
                  UserRound,
                )}
              {row(MailOpen, "परिवार का आयोजन", "निमंत्रण बनाएँ", "F01")}
              {row(Landmark, "मंदिर समिति", "अधिकृत सदस्यों के लिए", "M01")}
              {row(Globe, "भाषा", "हिन्दी / English", "D02")}
              {row(HelpCircle, "सहायता", "सवाल और संपर्क", "D03")}
              <small>hindughar.com</small>
            </div>
          </>
        );
      case "D02":
        return (
          <>
            {top("भाषा / Language")}
            {options(["हिन्दी", "English"], language, lang, [
              "अगली आरती कब है?",
              "When is the next aarti?",
            ])}
            {btn(
              "सेव करें / Save",
              () => {
                back();
                flash(
                  language
                    ? "Preference saved · Hindi prototype"
                    : "भाषा सेव हुई",
                );
              },
              Check,
            )}
          </>
        );
      case "D03":
        return (
          <>
            {top("सहायता")}
            <h1>हम कैसे मदद करें?</h1>
            {[
              ["क्या सेवा मुफ़्त है?", "हाँ, कोई शुल्क नहीं है।"],
              ["समय कौन बताता है?", "मंदिर समिति तारीख़ और समय जाँचती है।"],
              [
                "निजी कार्ड कौन देख सकता है?",
                "सिर्फ़ आयोजक से अनुमति पाने वाले लोग।",
              ],
            ].map(([a, b]) => (
              <details key={a}>
                <summary>{a}</summary>
                <p>{b}</p>
              </details>
            ))}
            {field("अपना सवाल लिखें", report, write)}
            {btn(
              "भेजें",
              () => (report.trim() ? go("E07") : flash("सवाल लिखें")),
              Send,
            )}
          </>
        );
      case "C01": {
        const rows = sorted
          .filter(
            (e) =>
              (date < 0 || e.iso === "2027-01-" + date) &&
              (filter < 0 || filter === e.site) &&
              (category < 0 || category === e.i),
          )
          .map((e) => e.i);
        return (
          <>
            {top("कार्यक्रम")}
            <div className="between">
              <h1>
                {date < 0 &&
                rows.some((i) => !eventData(i).iso.startsWith("2027-01"))
                  ? "सभी तारीख़ें"
                  : "जनवरी 2027"}
              </h1>
              {icon(SlidersHorizontal, "फ़िल्टर", () => {
                changeFilter(filter);
                changeCat(category);
                go("C02");
              })}
            </div>
            <div className="week">
              {["शु", "श", "र", "सो", "मं", "बु", "गु"].map((d, i) => (
                <button
                  key={i}
                  className={date === 15 + i ? "picked" : ""}
                  onClick={() => day(date === 15 + i ? -1 : 15 + i)}
                >
                  {d}
                  <b>{15 + i}</b>
                </button>
              ))}
            </div>
            <h2>{filter < 0 ? "सभी मंदिर" : names[filter]}</h2>
            {rows.map(item)}
            {!rows.length && <p>इस चयन के लिए कोई कार्यक्रम नहीं मिला।</p>}
            {btn(
              "सभी कार्यक्रम देखें",
              () => {
                day(-1);
                limit(-1);
                cat(-1);
              },
              CalendarDays,
              true,
            )}
          </>
        );
      }
      case "C02":
        return (
          <>
            {top("फ़िल्टर")}
            <h2>मंदिर</h2>
            {options(["सभी", ...areas], applyFilter + 1, (n) =>
              changeFilter(n - 1),
            )}
            <h2>कार्यक्रम</h2>
            {options(
              ["सभी", ...displayed.map((i) => eventData(i).name)],
              displayed.indexOf(applyCat) + 1,
              (n) => changeCat(displayed[n - 1] ?? -1),
            )}
            {btn(
              "परिणाम देखें",
              () => {
                limit(applyFilter);
                cat(applyCat);
                back();
              },
              Check,
            )}
          </>
        );
      case "V01":
        return (
          <>
            {top("मेरी सूची")}
            <h2>सेव किए कार्यक्रम</h2>
            {!Object.keys(alarms).length && (
              <p>आपने कोई कार्यक्रम सेव नहीं किया।</p>
            )}
            {Object.entries(alarms).map(([i, n]) => (
              <React.Fragment key={i}>
                {item(+i)}
                <small>
                  {n < 0
                    ? "सूचना बंद"
                    : ["1 घंटा", "1 दिन", "2 दिन"][n] + " पहले"}
                </small>
              </React.Fragment>
            ))}
            <h2>मेरे मंदिर</h2>
            {Object.keys(followed).map((i) => templeRow(+i))}
            {btn(
              "मंदिर खोजें",
              () => {
                search("");
                go("S01");
              },
              Search,
              true,
            )}
          </>
        );
      case "P01":
        return (
          <>
            {top("प्रोफ़ाइल")}
            <div className="profile">
              <i>
                <UserRound />
              </i>
              <h1>{login ? "निशा शर्मा" : "नमस्ते"}</h1>
              <small>
                {login
                  ? "+91 •••••• 4821"
                  : "आप बिना लॉग इन किए भी मंदिर देख सकते हैं।"}
              </small>
            </div>
            {!login &&
              btn(
                "लॉग इन",
                () => {
                  target("P01");
                  go("A01");
                },
                UserRound,
              )}
            {row(MailOpen, "परिवार के कार्यक्रम", "निमंत्रण और मेहमान", "F01")}
            {row(Bell, "सूचना सेटिंग", "रिमाइंडर और साप्ताहिक खबर", "P02")}
            {row(Globe, "भाषा", language ? "English" : "हिन्दी", "D02")}
            {row(ShieldCheck, "खाता और गोपनीयता", "डेटा और सुरक्षा", "P03")}
            {row(HelpCircle, "सहायता", "सवाल पूछें", "D03")}
          </>
        );
      case "P02":
        return (
          <>
            {top("सूचना सेटिंग")}
            {toggle("फ़ोन पर सूचनाएँ", !muted, (v) => mute(!v))}
            {toggle("शुक्रवार की खबर", digest, digestSet)}
            <h2>मंदिर के अनुसार</h2>
            {Object.keys(followed).map((k) =>
              row(Landmark, names[+k], follows[followed[+k]], () => {
                pick(+k);
                mode(followed[+k]);
                go("T02");
              }),
            )}
            {info("सेटिंग बदलने पर पहले से सेव कार्यक्रम सूची में रहेंगे।")}
            {btn("ठीक है", back, Check)}
          </>
        );
      case "P03":
        return (
          <>
            {top("खाता और गोपनीयता")}
            {info("निजी कार्ड का विवरण सिर्फ़ मंज़ूर मेहमान देख सकते हैं।")}
            <p>आपके सेव किए मंदिर सार्वजनिक नहीं हैं।</p>
            {login && (
              <>
                {btn(
                  "लॉग आउट",
                  () =>
                    ask("लॉग आउट करें?", () => {
                      auth(false);
                      root("H01");
                    }),
                  LogOut,
                  true,
                )}
                {btn(
                  "डेटा हटाने का अनुरोध",
                  () =>
                    ask("पहचान की पुष्टि करें?", () => {
                      target("P03");
                      otp("");
                      go("A02");
                    }),
                  Trash2,
                  true,
                )}
              </>
            )}
          </>
        );
      case "A01":
        return (
          <>
            {top("लॉग इन")}
            <h1>अपना मोबाइल नंबर भरें</h1>
            <p>डेमो के लिए 9876543210 इस्तेमाल करें। कोई SMS नहीं जाएगा।</p>
            {field("मोबाइल नंबर · +91", phone, mobile, "tel", "10 अंक")}
            {btn(
              "कोड पाएँ",
              () =>
                /^[6-9][0-9]{9}$/.test(phone)
                  ? (otp(""), go("A02"))
                  : flash("सही मोबाइल नंबर भरें"),
              Send,
            )}
            {btn("गोपनीयता", "P03", ShieldCheck, true)}
          </>
        );
      case "A02":
        return (
          <>
            {top("कोड की पुष्टि")}
            <h1>6 अंक का कोड</h1>
            <p>डेमो कोड 246810</p>
            {field("OTP", pin, otp, "tel")}
            {btn(
              "जारी रखें",
              () => {
                if (pin !== "246810") return flash("कोड गलत है");
                auth(true);
                root(after);
                if (after === "P03") flash("अनुरोध दर्ज हुआ · डेमो");
              },
              Check,
            )}
            {btn("कोड फिर से पाएँ", () => flash("डेमो कोड 246810"), Send, true)}
          </>
        );
      case "F01":
        return (
          <>
            {top("परिवार का आयोजन")}
            <div className="invitation">
              <Toran />
              <MailOpen size={38} />
              <h1>अपनों को बुलाएँ</h1>
              <p>मंदिर में पहले से तय आयोजन का निमंत्रण बनाएँ।</p>
            </div>
            {stage === "draft"
              ? btn(
                  "निमंत्रण बनाएँ",
                  () => {
                    target("F02");
                    go(login ? "F02" : "A01");
                  },
                  Plus,
                )
              : row(
                  MailOpen,
                  party,
                  stage === "approved" ? "पुष्टि हुई" : "अनुरोध की स्थिति",
                  stage === "approved" ? "F06" : "F05",
                )}
            {info("स्थान की बुकिंग मंदिर में अलग से होती है।")}
          </>
        );
      case "F02":
        return (
          <>
            {top("आयोजन · 1/3")}
            <h1>कब और कहाँ?</h1>
            <label>
              मंदिर
              <select value={temple} onChange={(e) => venue(+e.target.value)}>
                {names.map((s, i) => (
                  <option key={i} value={i}>
                    {s} · {areas[i]}
                  </option>
                ))}
              </select>
            </label>
            {field("शीर्षक", party, title)}
            {field("तारीख़", dayOf, when, "date")}
            {field("समय · IST", start, at, "time")}
            {field("बुकिंग संदर्भ · निजी", ref, reference)}
            {btn("आगे बढ़ें", () =>
              party.trim() && ref.trim() && dayOf >= "2027-01-16" && start
                ? go("F03")
                : flash("पूरा विवरण और सही तारीख़ भरें"),
            )}
          </>
        );
      case "F03":
        return (
          <>
            {top("निजता · 2/3")}
            <h1>कौन देख सकेगा?</h1>
            {options(audience, visibility, aud, [
              "हर मेहमान को आप अनुमति देंगे।",
              "लिंक आगे भेजने पर कोई भी पढ़ सकता है।",
              "समिति की मंज़ूरी पर सार्वजनिक होगा।",
              "केवल समिति को समय दिखेगा।",
            ])}
            {btn("जाँचें", "F04")}
          </>
        );
      case "F04":
        return (
          <>
            {top("अंतिम जाँच · 3/3")}
            {visibility === 3 ? (
              <p>
                {formatDate(dayOf)} · {start} · {names[temple]}
              </p>
            ) : (
              invite
            )}
            {info(audience[visibility], visibility === 1 || visibility === 2)}
            {btn(
              visibility === 2
                ? "सार्वजनिक करने की सहमति दें"
                : "समिति को भेजें",
              () => {
                status("pending");
                root("F05");
              },
              Send,
            )}
          </>
        );
      case "F05":
        return (
          <>
            {top("अनुरोध की स्थिति")}
            <h1>{party}</h1>
            {stage === "returned" ? (
              <>
                {info("समय या बुकिंग संदर्भ जाँचें", true)}
                {btn("सुधारें", "F02", PenLine)}
              </>
            ) : (
              <>
                {info("मंदिर से पुष्टि बाकी है", true)}
                <p>अनुरोध {ref} · अभी कार्ड नहीं भेज सकते।</p>
                {btn("समिति की तरह जाँचें", "M03", Landmark, true)}
              </>
            )}
          </>
        );
      case "F06":
        return (
          <>
            {top("निमंत्रण प्रबंधन")}
            {invite}
            {info("समिति ने जगह और समय की पुष्टि की")}
            {visibility !== 3 && (
              <>
                {row(
                  Users,
                  "मेहमान",
                  guest === "pending" ? "1 अनुरोध" : response || "जवाब बाकी है",
                  "F07",
                )}
                {btn(
                  "मेहमान की तरह खोलें",
                  guest === "revoked" ? "G03" : "G01",
                  MailOpen,
                )}
                {visibility < 2 &&
                  btn("लिंक बंद करें", "F08", LockKeyhole, true)}
              </>
            )}
          </>
        );
      case "F07":
        return (
          <>
            {top("मेहमानों की सूची")}
            <h1>सीमा · •••• 9834</h1>
            {guest === "allowed" ? (
              <>
                {info(response || "अनुमति मिली")}
                {btn("कार्ड देखें", "G02")}
                {btn(
                  "अनुमति हटाएँ",
                  () => {
                    grant("denied");
                    go("F06");
                  },
                  X,
                  true,
                )}
              </>
            ) : guest === "pending" ? (
              <>
                {btn(
                  "अनुमति दें",
                  () => {
                    grant("allowed");
                    go("F06");
                  },
                  Check,
                )}
                {btn(
                  "मना करें",
                  () => {
                    grant("denied");
                    go("F06");
                  },
                  X,
                  true,
                )}
              </>
            ) : (
              <p>{response || "कोई अनुरोध बाकी नहीं है।"}</p>
            )}
          </>
        );
      case "F08":
        return (
          <>
            {top("लिंक बंद करें")}
            <h1>सभी की पहुँच हटाएँ?</h1>
            {info("पुरानी तस्वीरें अभी भी किसी के पास रह सकती हैं।", true)}
            {btn(
              "लिंक बंद करें",
              () => {
                grant("revoked");
                root("G03");
              },
              LockKeyhole,
            )}
            {btn("रहने दें", back, X, true)}
          </>
        );
      case "G01":
        return guest === "revoked" || visibility === 3 ? (
          unavailable()
        ) : guest === "allowed" ||
          (visibility === 1 && stage === "approved") ||
          (visibility === 2 && stage === "approved") ? (
          guestCard()
        ) : (
          <>
            {top("निमंत्रण")}
            <div className="invitation">
              <Toran />
              <LockKeyhole size={40} />
              <h1>निजी निमंत्रण</h1>
              <p>विवरण के लिए आयोजक से अनुमति लें।</p>
            </div>
            {guest === "none"
              ? btn(
                  "सीमा के रूप में अनुमति माँगें",
                  () => grant("pending"),
                  Send,
                )
              : info(
                  guest === "pending"
                    ? "अनुरोध भेज दिया गया।"
                    : "अनुमति नहीं मिली।",
                )}
            {guest === "pending" &&
              btn("आयोजक की तरह जाँचें", "F07", Users, true)}
          </>
        );
      case "G02":
        return guest === "revoked" || guest === "denied" || visibility === 3
          ? unavailable()
          : stage === "draft" ||
              guest === "allowed" ||
              (visibility > 0 && stage === "approved")
            ? guestCard()
            : unavailable();
      case "G03":
        return unavailable();

      case "M01":
        return (
          <>
            {top("समिति पंजीकरण")}
            <h1>मंदिर की पहचान जाँचें</h1>
            <p>श्री आनंद मंदिर · सरयू घाट</p>
            {field(
              "समिति का नाम",
              committeeName,
              committee,
              "text",
              "नमूना समिति",
            )}
            {field("अधिकार पत्र का संदर्भ", proof, setProof)}
            {info("अलग फ़ोन कॉल पर अनुमति और बैकअप संपादक की जाँच होगी।")}
            {approval
              ? btn("समिति कार्यालय", "M02")
              : btn(
                  "आवेदन भेजें",
                  () => {
                    if (!committeeName.trim() || !proof.trim())
                      return flash("दोनों जानकारी भरें");
                    decide("Pending");
                    go("W03");
                  },
                  FileCheck,
                )}
          </>
        );
      case "M02":
        return (
          <>
            {top("समिति कार्यालय")}
            <small>अयोध्या · अधिकृत संपादक</small>
            <h1>श्री आनंद मंदिर</h1>
            {paused
              ? info("प्रकाशन रोका गया है", true)
              : btn(
                  "कार्यक्रम बनाएँ",
                  () => {
                    name("");
                    changeDate("2027-01-21");
                    change("17:00");
                    go("M04");
                  },
                  Plus,
                )}
            <h2>आपकी समीक्षा</h2>
            {row(
              MailOpen,
              "स्थान की पुष्टि",
              stage === "pending" ? "1 अनुरोध" : "डेमो अनुरोध",
              "M03",
            )}
            {row(
              Flag,
              "सुधार के अनुरोध",
              resolved ? "समीक्षा पूरी" : "समीक्षा बाकी",
              "M09",
            )}
            {row(
              CalendarDays,
              "प्रकाशित कार्यक्रम",
              newEvent?.name || "भजन संध्या",
              "M06",
            )}
            {row(History, "इतिहास और अधिकार", "बैकअप संपादक", "M10")}
          </>
        );
      case "M03":
        return (
          <>
            {top("स्थान की जाँच")}
            <h1>{names[temple]}</h1>
            <p>
              {formatDate(dayOf)} · {clock(start)} बजे
            </p>
            <p>संदर्भ · {ref}</p>
            {visibility === 2 && <h2>{party}</h2>}
            {info(
              "रजिस्टर में स्थान और समय जाँचें। इससे बुकिंग नहीं बनती।",
              true,
            )}
            {btn(
              "पुष्टि करें",
              () =>
                ask("रजिस्टर में समय मिला?", () => {
                  status("approved");
                  root(visibility === 3 ? "M02" : "F06");
                }),
              Check,
            )}
            {btn(
              "सुधार के लिए लौटाएँ",
              () => {
                status("returned");
                root("F05");
              },
              ArrowLeft,
              true,
            )}
          </>
        );
      case "M04":
        return (
          <>
            {top("नई सूचना")}
            {field("कार्यक्रम", notice, name)}
            {field("तारीख़", eventDate, changeDate, "date")}
            {field("समय · IST", time, change, "time")}
            {options(["सिर्फ़ यह आयोजन", "हर सप्ताह"], occurrence, occur)}
            {btn("सूचना जाँचें", () =>
              notice.trim() && eventDate >= "2027-01-16" && time
                ? go("M05")
                : flash("नाम, तारीख़ और समय जाँचें"),
            )}
          </>
        );
      case "M05":
        return (
          <>
            {top("प्रकाशन से पहले")}
            {art(0)}
            {eventInfo}
            {info("सार्वजनिक सूचना · " + (occurrence ? "साप्ताहिक" : "एक बार"))}
            {btn(
              "प्रकाशित करें",
              () => {
                if (paused) return flash("प्रकाशन बंद है");
                created({ name: notice, date: eventDate, time });
                logs([notice + " · प्रकाशित", ...events]);
                root("M06");
              },
              Send,
            )}
            {btn("ड्राफ्ट बदलें", "M04", PenLine, true)}
          </>
        );
      case "M06":
        return (
          <>
            {top("प्रकाशित सूचना")}
            {newEvent && (
              <>
                {info("नई सूचना प्रकाशित हुई")}
                {item(4)}
              </>
            )}
            <h2>16 जनवरी · भजन संध्या</h2>
            {item(0)}
            <small>hindughar.com/e/A100</small>
            {!cancelled && !paused && (
              <>
                {btn(
                  "समय बदलें",
                  () => {
                    change(published);
                    go("M07");
                  },
                  Clock3,
                )}
                {btn("कार्यक्रम रद्द करें", "M08", X, true)}
              </>
            )}
            {row(History, "बदलाव देखें", "सभी संस्करण", "M10")}
          </>
        );
      case "M07":
        return (
          <>
            {top("समय बदलें")}
            <h1>भजन संध्या</h1>
            <p>16 जनवरी · पहले {clock(published)} बजे</p>
            {field("नया समय · IST", time, change, "time")}
            {field("कारण", reason, why)}
            {info("केवल इस तारीख़ पर बदलाव होगा। पुराने अलर्ट बदलेंगे।", true)}
            {btn(
              "नया समय जारी करें",
              () => {
                if (
                  !time ||
                  time === published ||
                  !reason.trim() ||
                  paused ||
                  cancelled
                )
                  return flash("समय, कारण और अनुमति जाँचें");
                previous(published);
                publish(time);
                if (
                  alarms[0] >= 0 &&
                  Date.parse("2027-01-16T" + time + ":00+05:30") -
                    [1, 24, 48][alarms[0]] * 3600000 <=
                    Date.parse("2027-01-15T14:00:00+05:30")
                )
                  save({ ...alarms, 0: -1 });
                logs([published + " → " + time + " · " + reason, ...events]);
                root("M06");
              },
              Check,
            )}
          </>
        );
      case "M08":
        return (
          <>
            {top("कार्यक्रम रद्द करें")}
            <h1>भजन संध्या</h1>
            {field("सार्वजनिक कारण", reason, why)}
            {info("पुराने लिंक पर रद्द होने की सूचना दिखाई देगी।", true)}
            {btn(
              "रद्द करें",
              () =>
                reason.trim() && !paused
                  ? ask("कार्यक्रम रद्द करें?", () => {
                      cancel(true);
                      remove(0);
                      pick(0);
                      logs(["आयोजन रद्द · " + reason, ...events]);
                      root("E08");
                    })
                  : flash("कारण और अनुमति जाँचें"),
              X,
            )}
          </>
        );
      case "M09":
        return (
          <>
            {top("सुधार के अनुरोध")}
            <h1>HG27</h1>
            <h2>{reportName}</h2>
            <p>{recordTitle}</p>
            <p>{sent || "समिति का नया समय पक्का करें।"}</p>
            {resolved ? (
              info("समीक्षा पूरी")
            ) : (
              <>
                {btn("समय में सुधार करें", "M07", PenLine)}
                {btn("जाँच पूरी", () => resolve(true), Check, true)}
                {btn("प्लैटफ़ॉर्म समीक्षा", "W05", Flag, true)}
              </>
            )}
          </>
        );
      case "M10":
        return (
          <>
            {top("इतिहास और अधिकार")}
            {toggle("बैकअप संपादक · सीमा", backup, (v) =>
              ask("बैकअप अधिकार बदलें?", () => {
                delegate(v);
                logs(["बैकअप अधिकार बदले", ...events]);
              }),
            )}
            <h2>बदलाव का इतिहास</h2>
            {events.map((e, i) => (
              <div key={i} className="panel">
                <small>v{events.length - i} · संपादक</small>
                {e}
              </div>
            ))}
          </>
        );
      default:
        return staffView();
    }
  }
  function unavailable() {
    return (
      <>
        {top("निमंत्रण")}
        {info("यह निमंत्रण उपलब्ध नहीं है।", true)}
        {btn("घर पर जाएँ", () => root("H01"), House)}
      </>
    );
  }
  function guestCard() {
    return (
      <>
        {top("निमंत्रण")}
        {invite}
        {response && info(response)}
        {btn("मैं आऊँगी", () => rsvp("सीमा आएँगी"), Check)}
        {btn("नहीं आ पाऊँगी", () => rsvp("सीमा नहीं आएँगी"), X, true)}
      </>
    );
  }
  function recordAction(s: string) {
    audit([s, ...adminLog]);
    flash(s);
  }
  function staffView() {
    const cards = (stats: string[][]) => (
      <div className="cards">
        {stats.map(([s, n, d]) => (
          <div key={s} className="panel">
            <small>{s}</small>
            <h1>{n}</h1>
            <small>{d}</small>
          </div>
        ))}
      </div>
    );
    const detail = (s: string, d: string) => (
      <div className="panel">
        <small>{s}</small>
        <h2>{d}</h2>
      </div>
    );
    switch (page) {
      case "W01":
        return (
          <div className="login">
            <strong className="brand">
              <Mark />
              HinduGhar
            </strong>
            <h1>Staff sign in</h1>
            <p>Review workspace · Demo access</p>
            {field(
              "Work email",
              adminEmail,
              email,
              "email",
              "reviewer@example.org",
            )}
            {field("Verification code · demo 246810", pin, otp, "tel")}
            {btn(
              "Open workspace",
              () =>
                pin === "246810" && adminEmail.includes("@")
                  ? root("W02")
                  : flash("Check email and verification code"),
              KeyRound,
            )}
          </div>
        );
      case "W02":
        return (
          <>
            {cards([
              ["Claims", claims === "Pending" ? "1" : "0", "Awaiting callback"],
              ["Open reports", resolved ? "0" : "1", "Timing discrepancy"],
              [
                "Possible duplicates",
                combined ? "0" : "1",
                "Review before merge",
              ],
            ])}
            <h2>Needs attention</h2>
            {row(Landmark, "Shri Anand Mandir", "AY-184 · " + claims, "W04")}
            {row(
              Flag,
              "Event time reported",
              "HG27 · " + (resolved ? "Resolved" : "Open"),
              "W05",
            )}
            {row(
              Copy,
              "Two similar temple records",
              "Ayodhya · Sarayu Ghat",
              "W06",
            )}
            <h2>Recent decisions</h2>
            {adminLog.slice(0, 3).map((s, i) => (
              <p key={i}>{s}</p>
            ))}
          </>
        );
      case "W03":
        return (
          <>
            {options(["All claims", "Pending"], region, zone)}
            <h2>Ayodhya district</h2>
            {!region || claims === "Pending" ? (
              row(
                Landmark,
                "AY-184 · Shri Anand Mandir",
                claims + " · Assigned to Nisha · 2 days",
                "W04",
              )
            ) : (
              <p>No pending claims.</p>
            )}
          </>
        );
      case "W04":
        return (
          <>
            {cards([
              ["Claim", "AY-184", "Sarayu Ghat"],
              ["Contact", "••• 4821", "Independent callback"],
              ["Status", claims, "Public notices only"],
            ])}
            {detail("Authorization reference", proof)}
            {toggle(
              "Callback, local reference and backup checked",
              editor,
              edit,
            )}
            {btn(
              "Approve notice publisher",
              () => {
                if (!editor) return flash("Complete the checks first");
                decide("Approved");
                verify(true);
                recordAction("AY-184 approved");
              },
              Check,
            )}
            {btn(
              "Request changes",
              () => {
                decide("Returned");
                verify(false);
                recordAction("Claim returned");
              },
              PenLine,
              true,
            )}
            {btn("Review committee workspace", "M02", Landmark, true)}
          </>
        );
      case "W05":
        return (
          <>
            {detail("HG27 · Reported notice", sent || "Time may have changed")}
            {detail(
              "Latest public revision",
              "भजन संध्या · " + clock(published),
            )}
            {field("Decision reason", note, comment)}
            {btn(
              paused ? "Restore publishing" : "Freeze publishing",
              () => {
                if (!note.trim()) return flash("Enter a reason");
                freeze(!paused);
                recordAction((paused ? "Restored" : "Paused") + " · " + note);
              },
              ShieldCheck,
            )}
            {btn(
              "Resolve report",
              () => {
                resolve(true);
                recordAction("HG27 resolved");
              },
              Check,
              true,
            )}
          </>
        );
      case "W06":
        return (
          <>
            {cards([
              [
                "Primary · AY-184",
                "श्री आनंद मंदिर",
                "Sarayu Ghat · 83 followers",
              ],
              [
                "Candidate · AY-208",
                "Anand Mandir",
                "Sarayu Ghat · 12 followers",
              ],
            ])}
            {info(
              "Preserve both links. An independent reviewer must confirm a merge.",
            )}{" "}
            {combined ? (
              <h2>Awaiting second review</h2>
            ) : (
              btn(
                "Propose AY-184 as canonical",
                () =>
                  ask("Send for independent review?", () => {
                    merge(true);
                    recordAction("Duplicate proposal queued");
                  }),
                Copy,
              )
            )}
          </>
        );
      case "W07":
        return (
          <>
            {detail("District reviewer", "Nisha · Ayodhya")}
            {detail("Expiry", "31 March 2027")}
            {toggle("Case review access", staffActive, (v) =>
              ask("Update reviewer access?", () => {
                activate(v);
                recordAction("Reviewer access updated");
              }),
            )}
            {info(
              "Owner permissions require a second authorized administrator.",
            )}
            {btn(
              "Change owner",
              () => flash("Access denied · owner role required"),
              LockKeyhole,
              true,
            )}
          </>
        );
      case "W08":
        return (
          <>
            {field(
              "Search activity",
              query,
              search,
              "search",
              "Correction, HG27 or access",
            )}
            {adminLog.map(
              (s, i) =>
                s.toLowerCase().includes(query.toLowerCase()) && (
                  <React.Fragment key={i}>
                    {row(
                      History,
                      s,
                      "Demo reviewer · AY-" + (adminLog.length - i),
                      () => inspect(record === i ? -1 : i),
                    )}
                    {record === i &&
                      detail(
                        "Immutable activity · Ayodhya",
                        "Record " + (adminLog.length - i) + " · " + s,
                      )}
                  </React.Fragment>
                ),
            )}
          </>
        );
      case "W09":
        return (
          <>
            {options(["All pilot sites", "Sarayu Ghat"], region, zone)}
            {cards(
              region
                ? [
                    ["Coverage", "8 / 10", "80% of eligible events"],
                    ["28-day repeat", "6 / 18", "33% of enrolled households"],
                    ["Corrections", "13 min", "Median lag"],
                  ]
                : [
                    ["Coverage", "24 / 30", "80% of eligible events"],
                    ["28-day repeat", "9 / 30", "30% of enrolled households"],
                    ["Corrections", "12 min", "Median lag"],
                  ],
            )}
            {detail(
              "Timely awareness · matched panel",
              region ? "Small cohort hidden" : "15 / 30 → 20 / 30 · +16.7 pp",
            )}
            {info(
              "Illustrative counts for design review. No live traffic or households.",
            )}
          </>
        );
    }
  }
  const pos = keys.indexOf(page);

  const showScenario = (value: string) => {
    cancel(value === "cancelled");
    why("घाट पर मरम्मत का काम");
    area(value === "single" ? 3 : -1);
    change("17:00");
    publish("17:00");
    previous("18:00");
    if (value === "cancelled") remove(0);
    root("H01");
  };

  return (
    <main className={admin ? "staff" : "mobile"}>
      <div className="toolbar">
        <b>
          HinduGhar <span> / Home review</span>
        </b>
        {page === "H01" && (
          <select
            className="scenario"
            aria-label="Home example"
            value={cancelled ? "cancelled" : scope === 3 ? "single" : "changed"}
            onChange={(e) => showScenario(e.target.value)}
          >
            <option value="changed">Time changed</option>
            <option value="cancelled">Cancelled</option>
            <option value="single">One local event</option>
          </select>
        )}
        <select
          aria-label="Choose a screen"
          value={page}
          onChange={(e) => root(e.target.value as Route)}
        >
          {keys.map((k) => (
            <option key={k} value={k}>
              {k} · {routes[k]}
            </option>
          ))}
        </select>
        {icon(ArrowLeft, "Previous screen", () => root(keys[(pos + 58) % 59]))}
        {icon(ArrowRight, "Next screen", () => root(keys[(pos + 1) % 59]))}
      </div>
      <div className="workspace">
        {!admin ? (
          <aside>
            <div className="brand">
              <Mark />
              HinduGhar
            </div>
            <h1>Ayodhya pilot</h1>
            <p>Explore the same notice as a visitor, a host or a reviewer.</p>
            {menus.map(([k, s]) => (
              <button
                key={k}
                className={
                  k ===
                  (pos < 29
                    ? "H01"
                    : pos < 37
                      ? "F01"
                      : pos < 40
                        ? "G01"
                        : "M01")
                    ? "active"
                    : ""
                }
                onClick={() => root(k)}
              >
                {s}
                <ArrowUpRight size={17} />
              </button>
            ))}
            <small>
              Fictional data · January 2027
              <br />
              No live alerts or bookings.
            </small>
          </aside>
        ) : (
          page !== "W01" && (
            <aside>
              <div className="brand">
                <Mark />
                HinduGhar
              </div>
              {staff.map(([k, I, s]) => (
                <button
                  key={k}
                  className={page === k ? "active" : ""}
                  onClick={() => {
                    search("");
                    root(k);
                  }}
                >
                  <I size={18} />
                  {s}
                </button>
              ))}
              <button onClick={() => root("W01")}>
                <LogOut size={18} />
                Sign out
              </button>
            </aside>
          )
        )}
        <article lang={admin ? "en" : "hi"}>
          <div
            className={page === "H01" ? "body home" : "body"}
            key={page}
            ref={view}
          >
            {admin && page !== "W01" && (
              <>
                <small>OPERATIONS / AYODHYA · DEMO</small>
                <h1>{routes[page]}</h1>
              </>
            )}
            {screen()}
          </div>
          {nav.some(([k]) => k === page) && (
            <nav aria-label="मुख्य नेविगेशन">
              {nav.map(([k, I, s]) => (
                <button
                  key={k}
                  aria-current={page === k ? "page" : undefined}
                  className={page === k ? "selected" : ""}
                  onClick={() => {
                    if (k === "C01") {
                      day(-1);
                      limit(scope);
                      cat(-1);
                    }
                    root(k);
                  }}
                >
                  <I size={21} />
                  {s}
                </button>
              ))}
            </nav>
          )}
          {message && (
            <div className="toast" role="status">
              {message}
            </div>
          )}
          {modal && (
            <div className="dialog">
              <section>
                <h2>{modal.title}</h2>
                {btn(
                  admin ? "Confirm" : "हाँ",
                  () => {
                    prompt(null);
                    modal.do();
                  },
                  Check,
                )}
                {btn(admin ? "Cancel" : "वापस", () => prompt(null), X, true)}
              </section>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
createRoot(document.getElementById("app")!).render(<App />);
