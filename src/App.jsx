import { useState, useEffect, useRef } from "react";
import "./App.css";

/* ---------- DATA (replace with your real data / API) ---------- */
const COURSES = [
  {
    id: "java",
    n: "Full Stack Java",
    t: "Jv",
    dur: "6 months",
    fee: 65000,
    out: "Java Developer",
    syl: [
      "Core & Advanced Java",
      "Spring Boot & REST APIs",
      "React front end",
      "MySQL, Git, deployment",
    ],
    b: 4.5,
    a: 9,
  },
  {
    id: "py",
    n: "Full Stack Python",
    t: "Py",
    dur: "5 months",
    fee: 55000,
    out: "Python Developer",
    syl: ["Python & OOP", "Django & APIs", "PostgreSQL", "Capstone project"],
    b: 4,
    a: 8,
  },
  {
    id: "da",
    n: "Data Analytics",
    t: "Da",
    dur: "4 months",
    fee: 45000,
    out: "Data Analyst",
    syl: [
      "Advanced Excel & SQL",
      "Power BI",
      "Tableau",
      "Business case studies",
    ],
    b: 5,
    a: 9,
  },
  {
    id: "rx",
    n: "React & Frontend",
    t: "Rx",
    dur: "3 months",
    fee: 35000,
    out: "Frontend Developer",
    syl: [
      "HTML, CSS, JavaScript",
      "React & hooks",
      "Tailwind, Git",
      "Portfolio project",
    ],
    b: 3.5,
    a: 7,
  },
  {
    id: "php",
    n: "PHP & MySQL",
    t: "Ph",
    dur: "3 months",
    fee: 30000,
    out: "Web Developer",
    syl: ["PHP fundamentals", "MySQL", "Laravel basics", "Live project"],
    b: 3,
    a: 6,
  },
  {
    id: "sql",
    n: "SQL & Databases",
    t: "Sq",
    dur: "6 weeks",
    fee: 15000,
    out: "Database Analyst",
    syl: ["Queries & joins", "Indexes", "Stored procedures", "Reporting"],
    b: 4,
    a: 7,
  },
];
const FORMATS = [
  ["Live online", "Mon–Fri, 7–9 pm", "25", "Working professionals"],
  ["Weekend", "Sat–Sun, 10 am–2 pm", "30", "Full-time job holders"],
  ["Classroom", "Mon–Fri, 7–9 am or 6–8 pm", "20", "Learners near a centre"],
  ["Hybrid", "3 days online + 2 in centre", "20", "Flexible schedules"],
];
const PLACES = [
  [
    "India",
    130,
    [
      "Mumbai",
      "Pune",
      "Delhi",
      "Bengaluru",
      "Hyderabad",
      "Chennai",
      "Kolkata",
      "Ahmedabad",
    ],
  ],
  ["USA", 25, ["New York", "Austin", "San Jose", "Chicago"]],
  ["UK", 14, ["London", "Manchester", "Leicester"]],
  ["UAE", 12, ["Dubai", "Abu Dhabi", "Sharjah"]],
  ["Canada", 12, ["Toronto", "Vancouver", "Calgary"]],
  ["Australia", 10, ["Sydney", "Melbourne", "Perth"]],
  ["Germany", 8, ["Berlin", "Munich", "Frankfurt"]],
  ["Saudi Arabia", 6, ["Riyadh", "Jeddah"]],
  ["Malaysia", 5, ["Kuala Lumpur", "Penang"]],
  ["South Africa", 5, ["Johannesburg", "Cape Town"]],
  ["Singapore", 3, ["Singapore"]],
  ["Netherlands", 4, ["Amsterdam", "Rotterdam"]],
  ["New Zealand", 4, ["Auckland", "Wellington"]],
  ["Nepal", 4, ["Kathmandu", "Pokhara"]],
  ["Japan", 4, ["Tokyo", "Osaka"]],
  ["Ireland", 3, ["Dublin", "Cork"]],
  ["Qatar", 3, ["Doha"]],
  ["Kenya", 3, ["Nairobi"]],
  ["Sri Lanka", 3, ["Colombo", "Kandy"]],
  ["Oman", 2, ["Muscat"]],
  ["Kuwait", 2, ["Kuwait City"]],
  ["Bahrain", 1, ["Manama"]],
];
const TOTAL = PLACES.reduce((s, p) => s + p[1], 0);
const REVIEWS = [
  [
    "Sunil Deshmukh",
    41,
    "Accountant to Data Analyst",
    "Pune",
    "At 41 I feared starting over. Evening batches fit my job, and my salary rose within five months of finishing.",
  ],
  [
    "Anita Kulkarni",
    36,
    "Teacher to Web Developer",
    "Mumbai",
    "The trainers explained everything patiently. Weekend classes plus recordings meant I never fell behind.",
  ],
  [
    "Rajesh Nair",
    47,
    "Bank Officer to Database Analyst",
    "Dubai",
    "Practical projects mattered more than certificates. I now handle reporting for my whole department.",
  ],
  [
    "Farhan Sheikh",
    33,
    "Sales Executive to Java Developer",
    "Bengaluru",
    "The counsellor was honest about the effort needed. That honesty is why I trusted the programme.",
  ],
];
const USERS = [
  {
    role: "Admin",
    email: "admin@skillyield.in",
    pw: "admin123",
    name: "Shantanu Valekar",
  },
  {
    role: "Student",
    email: "student@skillyield.in",
    pw: "student123",
    name: "Sunil Deshmukh",
  },
  {
    role: "Counsellor",
    email: "counsellor@skillyield.in",
    pw: "counsel123",
    name: "Neha Joshi",
  },
  {
    role: "Trainer",
    email: "trainer@skillyield.in",
    pw: "trainer123",
    name: "Prakash Rane",
  },
];
const STU = [
  { id: 1, n: "Sunil Deshmukh", c: "Data Analytics", city: "Pune" },
  { id: 2, n: "Anita Kulkarni", c: "React & Frontend", city: "Mumbai" },
  { id: 3, n: "Rajesh Nair", c: "SQL & Databases", city: "Dubai" },
];
const LEADS = [
  { id: 1, n: "Vikram Shah", ph: "9800000001", c: "Full Stack Java", s: "New" },
  {
    id: 2,
    n: "Meena Iyer",
    ph: "9800000002",
    c: "Data Analytics",
    s: "Contacted",
  },
  { id: 3, n: "Arun Pawar", ph: "9800000003", c: "PHP & MySQL", s: "Enrolled" },
];
const inr = (n) => "₹" + n.toLocaleString("en-IN");

/* ---------- SMALL PARTS ---------- */
const useHash = () => {
  const [h, s] = useState(location.hash || "#/");
  useEffect(() => {
    const f = () => s(location.hash || "#/");
    addEventListener("hashchange", f);
    return () => removeEventListener("hashchange", f);
  }, []);
  return h;
};
const go = (id) => (e) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

function Count({ to, suf = "" }) {
  const [v, setV] = useState(0),
    r = useRef();
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      let s = 0;
      const t = setInterval(() => {
        s += to / 40;
        if (s >= to) {
          s = to;
          clearInterval(t);
        }
        setV(Math.round(s));
      }, 25);
    });
    o.observe(r.current);
    return () => o.disconnect();
  }, [to]);
  return (
    <b ref={r}>
      {v.toLocaleString("en-IN")}
      {suf}
    </b>
  );
}
function Bars({ d }) {
  const m = Math.max(...d.map((x) => x.a));
  return (
    <svg
      viewBox="0 0 400 220"
      className="chart"
      role="img"
      aria-label="Salary before and after"
    >
      {d.map((c, i) => {
        const x = 18 + i * 64;
        return (
          <g key={c.id}>
            <rect
              x={x}
              y={180 - (c.b / m) * 150}
              width="22"
              height={(c.b / m) * 150}
              className="b1"
            >
              <title>
                {c.n} before: {c.b} LPA
              </title>
            </rect>
            <rect
              x={x + 24}
              y={180 - (c.a / m) * 150}
              width="22"
              height={(c.a / m) * 150}
              className="b2"
            >
              <title>
                {c.n} after: {c.a} LPA
              </title>
            </rect>
            <text x={x + 23} y="202" textAnchor="middle">
              {c.t}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
function Line({ v }) {
  const m = Math.max(...v),
    X = (i) => 20 + (i * 360) / (v.length - 1),
    Y = (y) => 170 - (y / m) * 140;
  return (
    <svg viewBox="0 0 400 190" className="chart">
      <polyline
        className="ln"
        points={v.map((y, i) => `${X(i)},${Y(y)}`).join(" ")}
      />
      {v.map((y, i) => (
        <circle key={i} className="pt" cx={X(i)} cy={Y(y)} r="4">
          <title>{y} enrolments</title>
        </circle>
      ))}
    </svg>
  );
}
const Hero = () => (
  <svg viewBox="0 0 420 340" className="hero-art" aria-hidden="true">
    <rect x="30" y="220" width="70" height="90" rx="8" className="h1" />
    <rect x="125" y="170" width="70" height="140" rx="8" className="h2" />
    <rect x="220" y="110" width="70" height="200" rx="8" className="h1" />
    <rect x="315" y="40" width="70" height="270" rx="8" className="h3" />
    <path d="M40 200 L140 150 L235 95 L345 25" className="arrow" />
    <circle cx="345" cy="25" r="11" className="h3" />
    <line x1="20" y1="312" x2="400" y2="312" className="base" />
  </svg>
);

/* ---------- HOME ---------- */
function Home({ theme, user }) {
  const [sel, setSel] = useState(null),
    [open, setOpen] = useState(false),
    [mi, setMi] = useState(0),
    [rv, setRv] = useState(0);
  const [pi, setPi] = useState(0),
    [q, setQ] = useState(""),
    [sal, setSal] = useState(8),
    [hike, setHike] = useState(40),
    [cid, setCid] = useState("da"),
    [sent, setSent] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setRv((x) => (x + 1) % REVIEWS.length), 6000);
    return () => clearInterval(t);
  }, []);
  const c = COURSES.find((x) => x.id === cid),
    extra = (sal * 100000 * hike) / 100,
    pay = Math.ceil(c.fee / (extra / 12));
  const shown = PLACES.filter((p) =>
      (p[0] + p[2].join()).toLowerCase().includes(q.toLowerCase()),
    ),
    P = shown[pi] || shown[0];
  const L = ["courses", "classes", "roi", "locations", "reviews", "faq"];
  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>Call +91 20 0000 0000 · info@skillyield.in</span>
          <span>Mon–Sat, 9 am – 8 pm</span>
        </div>
      </div>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#/" className="brand">
            <span className="mark">S</span>SkillYield
          </a>
          <nav className={"links" + (open ? " show" : "")}>
            <div className="dd">
              <a href="#/" onClick={go("courses")}>
                Courses
              </a>
              <div className="menu">
                {COURSES.map((x) => (
                  <a
                    key={x.id}
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      setSel(x);
                      setOpen(false);
                    }}
                  >
                    {x.n}
                  </a>
                ))}
              </div>
            </div>
            {[
              ["classes", "Classes"],
              ["roi", "Salary & ROI"],
              ["locations", "Locations"],
              ["reviews", "Reviews"],
              ["faq", "FAQ"],
            ].map(([i, l]) => (
              <a
                key={i}
                href="#/"
                onClick={(e) => {
                  go(i)(e);
                  setOpen(false);
                }}
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="nav-cta">
            {theme}
            <a href="#/login" className="btn">
              {user ? "Open portal" : "Login"}
            </a>
            <button
              className="icon burger"
              onClick={() => setOpen(!open)}
              aria-label="Menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>
      <a href="#/" className="side-tab" onClick={go("contact")}>
        Free counselling
      </a>

      <section className="hero wrap">
        <div>
          <h1>Your skills decide your next raise.</h1>
          <p>
            Career upgrade programmes for working professionals aged 30 to 50.
            Evening and weekend batches, practical projects and honest
            counselling, so you grow without leaving your job.
          </p>
          <div className="row">
            <a href="#/" className="btn big" onClick={go("contact")}>
              Book free counselling
            </a>
            <a href="#/" className="btn big line" onClick={go("courses")}>
              Explore courses
            </a>
          </div>
        </div>
        <Hero />
      </section>
      <section className="band">
        <div className="wrap band-in">
          <div>
            <Count to={5000} suf="+" />
            <span>professionals upskilled</span>
          </div>
          <div>
            <Count to={TOTAL} suf="+" />
            <span>cities served</span>
          </div>
          <div>
            <Count to={PLACES.length} suf="+" />
            <span>countries</span>
          </div>
          <div>
            <Count to={78} suf="%" />
            <span>reported a salary rise</span>
          </div>
        </div>
      </section>

      <section id="courses" className="wrap sec">
        <h2>Courses built for career switchers</h2>
        <p className="sub">
          Pick a programme, see the syllabus and decide with clear fees.
        </p>
        <div className="grid">
          {COURSES.map((x) => (
            <article
              key={x.id}
              className="card course"
              onClick={() => setSel(x)}
              tabIndex="0"
              onKeyDown={(e) => e.key === "Enter" && setSel(x)}
            >
              <div className="tile">{x.t}</div>
              <h3>{x.n}</h3>
              <p>
                {x.dur} · Becomes {x.out}
              </p>
              <div className="meta">
                <b>{inr(x.fee)}</b>
                <span>View details</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="classes" className="alt">
        <div className="wrap sec">
          <h2>How our classes work</h2>
          <p className="sub">Choose the format that fits your work hours.</p>
          <div className="tbl">
            <table>
              <thead>
                <tr>
                  <th>Format</th>
                  <th>Timing</th>
                  <th>Batch size</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                {FORMATS.map((f) => (
                  <tr key={f[0]}>
                    {f.map((v, i) =>
                      i ? <td key={i}>{v}</td> : <th key={i}>{v}</th>,
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="ticks">
            <li>Every live class is recorded for revision</li>
            <li>Weekly doubt-clearing sessions</li>
            <li>Real projects reviewed by working developers</li>
            <li>Resume, LinkedIn and interview support</li>
          </ul>
        </div>
      </section>

      <section id="roi" className="wrap sec">
        <h2>See what the upgrade is worth</h2>
        <p className="sub">
          Salary before and after, and a calculator for your own numbers.
        </p>
        <div className="two">
          <div className="card">
            <h3>Typical salary (LPA)</h3>
            <Bars d={COURSES} />
            <p className="legend">
              <i className="b1" />
              Before <i className="b2" />
              After · figures are illustrative
            </p>
          </div>
          <div className="card calc">
            <h3>Payback calculator</h3>
            <label>
              Course
              <select value={cid} onChange={(e) => setCid(e.target.value)}>
                {COURSES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.n}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Current salary: {sal} LPA
              <input
                type="range"
                min="3"
                max="40"
                value={sal}
                onChange={(e) => setSal(+e.target.value)}
              />
            </label>
            <label>
              Expected raise: {hike}%
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={hike}
                onChange={(e) => setHike(+e.target.value)}
              />
            </label>
            <div className="out">
              <div>
                <small>Extra income per year</small>
                <b>{inr(Math.round(extra))}</b>
              </div>
              <div>
                <small>Fee recovered in</small>
                <b>{pay} months</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="locations" className="alt">
        <div className="wrap sec">
          <h2>
            Learn from {TOTAL}+ cities in {PLACES.length}+ countries
          </h2>
          <input
            className="search"
            placeholder="Search a country or city, e.g. Pune"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPi(0);
            }}
            aria-label="Search location"
          />
          <div className="loc">
            <div className="clist">
              {shown.map((p, i) => (
                <button
                  key={p[0]}
                  className={P === p ? "on" : ""}
                  onClick={() => setPi(i)}
                >
                  {p[0]}
                  <span>{p[1]}</span>
                </button>
              ))}
            </div>
            <div className="card">
              {P ? (
                <>
                  <h3>
                    {P[0]} · {P[1]} cities
                  </h3>
                  <div className="chips">
                    {P[2].map((x) => (
                      <span key={x}>{x}</span>
                    ))}
                  </div>
                  <p className="sub">
                    Featured centres and live-online cities shown. Ask us about
                    any other city.
                  </p>
                </>
              ) : (
                <p>No match. Try another name.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="wrap sec">
        <h2>Learners who made the switch</h2>
        <figure className="card review">
          <div className="stars">★★★★★</div>
          <blockquote>{REVIEWS[rv][4]}</blockquote>
          <figcaption>
            <span className="av">{REVIEWS[rv][0][0]}</span>
            <div>
              <b>
                {REVIEWS[rv][0]}, {REVIEWS[rv][1]}
              </b>
              <small>
                {REVIEWS[rv][2]} · {REVIEWS[rv][3]}
              </small>
            </div>
          </figcaption>
        </figure>
        <div className="dots">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              className={i === rv ? "on" : ""}
              onClick={() => setRv(i)}
              aria-label={"Review " + (i + 1)}
            />
          ))}
        </div>
      </section>

      <section id="faq" className="alt">
        <div className="wrap sec narrow">
          <h2>Questions we hear often</h2>
          {[
            [
              "I am over 40. Is it too late?",
              "No. Most of our learners are between 30 and 50. Batches move at a working-professional pace.",
            ],
            [
              "Can I continue my job?",
              "Yes. Evening, weekend and hybrid batches are designed around full-time jobs.",
            ],
            [
              "Do you guarantee a job?",
              "No honest institute can. We provide training, projects, interview preparation and referrals.",
            ],
            [
              "Can I pay in instalments?",
              "Yes. Fees can be split into monthly instalments. Our counsellor will explain the plan.",
            ],
          ].map(([a, b]) => (
            <details key={a}>
              <summary>{a}</summary>
              <p>{b}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="wrap">
        <div className="cta">
          <div>
            <h2>Talk to a counsellor before you decide.</h2>
            <p>Share your number. We call back within one working day.</p>
          </div>
          {sent ? (
            <p className="ok">Thank you. We will call you soon.</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <input
                required
                pattern="[0-9]{10}"
                placeholder="10-digit mobile number"
                aria-label="Mobile"
              />
              <button className="btn big dark">Request a call</button>
            </form>
          )}
        </div>
      </section>

      <footer>
        <div className="wrap foot">
          <div>
            <a href="#/" className="brand">
              <span className="mark">S</span>SkillYield
            </a>
            <p>Upgrade your skills. Raise your earning curve.</p>
          </div>
          <div>
            <b>Courses</b>
            {COURSES.slice(0, 4).map((x) => (
              <a
                key={x.id}
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  setSel(x);
                }}
              >
                {x.n}
              </a>
            ))}
          </div>
          <div>
            <b>Explore</b>
            {L.map((i) => (
              <a key={i} href="#/" onClick={go(i)}>
                {i[0].toUpperCase() + i.slice(1)}
              </a>
            ))}
          </div>
          <div>
            <b>Portals</b>
            <a href="#/login">Admin</a>
            <a href="#/login">Student</a>
            <a href="#/login">Counsellor</a>
            <a href="#/login">Trainer</a>
          </div>
          <div>
            <b>Contact</b>
            <span>Pune, Maharashtra</span>
            <span>info@skillyield.in</span>
            <span>+91 20 0000 0000</span>
          </div>
        </div>
        <p className="copy">
          © 2026 SkillYield. Privacy · Terms · Refund policy
        </p>
      </footer>

      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div className="card box" onClick={(e) => e.stopPropagation()}>
            <button
              className="icon x"
              onClick={() => setSel(null)}
              aria-label="Close"
            >
              ✕
            </button>
            <h2>{sel.n}</h2>
            <div className="facts">
              <div>
                <small>Duration</small>
                <b>{sel.dur}</b>
              </div>
              <div>
                <small>Fee</small>
                <b>{inr(sel.fee)}</b>
              </div>
              <div>
                <small>Career role</small>
                <b>{sel.out}</b>
              </div>
            </div>
            <h3>Syllabus</h3>
            <ol>
              {sel.syl.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <a
              href="#/"
              className="btn big"
              onClick={(e) => {
                setSel(null);
                go("contact")(e);
              }}
            >
              Ask a counsellor
            </a>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- LOGIN ---------- */
function Login({ onLogin, theme }) {
  const [role, setRole] = useState("Admin"),
    [email, setEmail] = useState(""),
    [pw, setPw] = useState(""),
    [err, setErr] = useState("");
  const demo = USERS.find((u) => u.role === role);
  const submit = (e) => {
    e.preventDefault();
    const u = USERS.find(
      (u) =>
        u.role === role &&
        u.email === email.trim().toLowerCase() &&
        u.pw === pw,
    );
    u
      ? onLogin(u)
      : setErr("Email or password is incorrect for the " + role + " portal.");
  };
  return (
    <div className="auth">
      <div className="auth-art">
        <a href="#/" className="brand">
          <span className="mark">S</span>SkillYield
        </a>
        <h2>Welcome back.</h2>
        <p>One sign-in for admins, students, counsellors and trainers.</p>
      </div>
      <form className="auth-form" onSubmit={submit}>
        <div className="row between">
          <a href="#/">← Back to website</a>
          {theme}
        </div>
        <h2>Sign in</h2>
        <div className="tabs">
          {USERS.map((u) => (
            <button
              type="button"
              key={u.role}
              className={role === u.role ? "on" : ""}
              onClick={() => {
                setRole(u.role);
                setErr("");
              }}
            >
              {u.role}
            </button>
          ))}
        </div>
        <label>
          Email
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            required
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />
        </label>
        {err && (
          <p className="err" role="alert">
            {err}
          </p>
        )}
        <button className="btn big">Sign in as {role}</button>
        <p className="hint">
          Demo login: {demo.email} / {demo.pw}{" "}
          <button
            type="button"
            className="link"
            onClick={() => {
              setEmail(demo.email);
              setPw(demo.pw);
            }}
          >
            Fill it
          </button>
        </p>
      </form>
    </div>
  );
}

/* ---------- PORTAL ---------- */
function Portal({ user, onLogout, theme }) {
  const TABS = {
    Admin: ["Overview", "Students"],
    Student: ["My courses", "Schedule"],
    Counsellor: ["Leads", "Follow-ups"],
    Trainer: ["Batches", "Attendance"],
  }[user.role];
  const [tab, setTab] = useState(TABS[0]),
    [stu, setStu] = useState(STU),
    [leads, setLeads] = useState(LEADS),
    [att, setAtt] = useState({}),
    [saved, setSaved] = useState(false),
    [f, setF] = useState({ n: "", c: COURSES[0].n, city: "" });
  const Stat = ([l, v]) => (
    <div className="card stat" key={l}>
      <small>{l}</small>
      <b>{v}</b>
    </div>
  );
  const views = {
    Overview: (
      <>
        <div className="stats">
          {[
            ["Students", stu.length],
            ["Open leads", leads.filter((l) => l.s !== "Enrolled").length],
            ["Active batches", 6],
            ["Revenue (month)", "₹4.2L"],
          ].map(Stat)}
        </div>
        <div className="card">
          <h3>Enrolments, last 8 months</h3>
          <Line v={[12, 18, 15, 24, 31, 28, 40, 46]} />
        </div>
      </>
    ),
    Students: (
      <>
        <form
          className="card addf"
          onSubmit={(e) => {
            e.preventDefault();
            setStu([...stu, { ...f, id: Date.now() }]);
            setF({ ...f, n: "", city: "" });
          }}
        >
          <input
            required
            placeholder="Student name"
            value={f.n}
            onChange={(e) => setF({ ...f, n: e.target.value })}
          />
          <select
            value={f.c}
            onChange={(e) => setF({ ...f, c: e.target.value })}
          >
            {COURSES.map((x) => (
              <option key={x.id}>{x.n}</option>
            ))}
          </select>
          <input
            required
            placeholder="City"
            value={f.city}
            onChange={(e) => setF({ ...f, city: e.target.value })}
          />
          <button className="btn">Add student</button>
        </form>
        <div className="card tbl">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Course</th>
                <th>City</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {stu.map((s) => (
                <tr key={s.id}>
                  <td>{s.n}</td>
                  <td>{s.c}</td>
                  <td>{s.city}</td>
                  <td>
                    <button
                      className="link red"
                      onClick={() => setStu(stu.filter((x) => x.id !== s.id))}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    ),
    "My courses": (
      <div className="card">
        <h3>Your progress</h3>
        {[
          ["Data Analytics", 68],
          ["SQL & Databases", 100],
        ].map(([n, p]) => (
          <div key={n} className="pg">
            <span>
              {n}
              <b>{p}%</b>
            </span>
            <div className="bar">
              <i style={{ width: p + "%" }} />
            </div>
          </div>
        ))}
        <p className="sub">Fee status: ₹30,000 paid · ₹15,000 due 5 Dec</p>
      </div>
    ),
    Schedule: (
      <div className="card tbl">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Time</th>
              <th>Topic</th>
              <th>Trainer</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Mon", "7–9 pm", "Power BI dashboards", "Prakash Rane"],
              ["Wed", "7–9 pm", "DAX basics", "Prakash Rane"],
              ["Sat", "10 am–1 pm", "Case study", "Prakash Rane"],
            ].map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    Leads: (
      <div className="card tbl">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Interested in</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l) => (
              <tr key={l.id}>
                <td>{l.n}</td>
                <td>
                  <a href={"tel:" + l.ph}>{l.ph}</a>
                </td>
                <td>{l.c}</td>
                <td>
                  <select
                    value={l.s}
                    onChange={(e) =>
                      setLeads(
                        leads.map((x) =>
                          x.id === l.id ? { ...x, s: e.target.value } : x,
                        ),
                      )
                    }
                  >
                    {["New", "Contacted", "Enrolled"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    "Follow-ups": (
      <div className="card">
        <h3>Call today</h3>
        {leads
          .filter((l) => l.s !== "Enrolled")
          .map((l) => (
            <p key={l.id} className="row between">
              <span>
                {l.n} · {l.c}
              </span>
              <a className="btn" href={"tel:" + l.ph}>
                Call
              </a>
            </p>
          ))}
      </div>
    ),
    Batches: (
      <div className="card tbl">
        <table>
          <thead>
            <tr>
              <th>Batch</th>
              <th>Timing</th>
              <th>Students</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Data Analytics B7", "Mon–Fri 7–9 pm", 24],
              ["SQL Weekend B3", "Sat–Sun 10–2", 18],
              ["React B5", "Mon–Fri 7–9 am", 21],
            ].map((r) => (
              <tr key={r[0]}>
                {r.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
    Attendance: (
      <form
        className="card"
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
      >
        <h3>Today's attendance</h3>
        {stu.map((s) => (
          <label key={s.id} className="chk">
            <input
              type="checkbox"
              checked={!!att[s.id]}
              onChange={() => {
                setAtt({ ...att, [s.id]: !att[s.id] });
                setSaved(false);
              }}
            />
            {s.n}
          </label>
        ))}
        <button className="btn">Save attendance</button>
        {saved && (
          <p className="ok">
            Saved: {Object.values(att).filter(Boolean).length} of {stu.length}{" "}
            present.
          </p>
        )}
      </form>
    ),
  };
  return (
    <div className="portal">
      <aside>
        <a href="#/" className="brand">
          <span className="mark">S</span>SkillYield
        </a>
        <small className="role">{user.role} portal</small>
        {TABS.map((t) => (
          <button
            key={t}
            className={tab === t ? "on" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
        <div className="me">
          <span className="av">{user.name[0]}</span>
          <div>
            <b>{user.name}</b>
            <small>{user.email}</small>
          </div>
        </div>
        <button onClick={onLogout}>Log out</button>
      </aside>
      <main>
        <div className="row between">
          <h1>{tab}</h1>
          {theme}
        </div>
        {views[tab]}
      </main>
    </div>
  );
}

/* ---------- APP ---------- */
export default function App() {
  const h = useHash(),
    [dark, setDark] = useState(() => localStorage.getItem("sy-dark") === "1"),
    [user, setUser] = useState(() =>
      JSON.parse(localStorage.getItem("sy-user") || "null"),
    );
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("sy-dark", dark ? 1 : 0);
  }, [dark]);
  const theme = (
    <button
      className="icon"
      onClick={() => setDark(!dark)}
      aria-label="Switch light or dark theme"
    >
      {dark ? "☀" : "☾"}
    </button>
  );
  const login = (u) => {
    setUser(u);
    localStorage.setItem("sy-user", JSON.stringify(u));
    location.hash = "#/portal";
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("sy-user");
    location.hash = "#/";
  };
  if (h === "#/portal" && user)
    return <Portal user={user} onLogout={logout} theme={theme} />;
  if (h === "#/login" || h === "#/portal")
    return <Login onLogin={login} theme={theme} />;
  return <Home theme={theme} user={user} />;
}
