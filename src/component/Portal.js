import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiMenu,
  FiX,
  FiPhone,
  FiClock,
  FiMail,
  FiGlobe,
  FiBriefcase,
  FiMap,
} from "react-icons/fi";
import {
  FaPlane,
  FaGraduationCap,
  FaPassport,
  FaStethoscope,
} from "react-icons/fa";
import * as flags from "country-flag-icons/react/3x2";
import CanvasBackdrop from "./CanvasBackdrop";

import guides from "./universities/guides.json";
const links = {
  "/": "Home",
  "/about": "About us",
  "/services": "Visa services",
  "/study": "MBBS abroad",
  "/tours": "Tours",
  "/gallery": "Gallery",
  "/contact": "Contact",
};
const services = [
  [
    FaGraduationCap,
    "Study abroad",
    "Compare courses, shortlist universities and prepare your application for the next intake.",
    "/contact?topic=study",
  ],
  [
    FaPassport,
    "Visa assistance",
    "Get help organising paperwork for a tourist, student or business visa.",
    "/services",
  ],
  [
    FaStethoscope,
    "MBBS abroad",
    "Explore medical universities, tuition and accommodation across 13 countries.",
    "/study",
  ],
  [
    FiMap,
    "Tours & travel",
    "Explore destinations and plan a personalised itinerary for your next trip.",
    "/tours",
  ],
  [
    FiGlobe,
    "Immigration",
    "Discuss your destination, family plans and relocation timeline with an adviser.",
    "/contact?topic=immigration",
  ],
  [
    FiBriefcase,
    "Business investment",
    "Talk through your business goals and prepare questions for an investor programme.",
    "/contact?topic=investor",
  ],
];
const phone = (
  <a href="tel:+918700732669">
    <FiPhone /> +91 87007 32669
  </a>
);
const email = (
  <a href="mailto:mangalammigration@gmail.com">
    <FiMail /> mangalammigration@gmail.com
  </a>
);
const hours = (
  <span>
    <FiClock /> Mon–Fri 10:00–18:00 · Sat 11:00–15:00
  </span>
);
export function Info() {
  return (
    <div className="infoBlock">
      {phone}
      {email}
      <span>
        16, 17, 38 and 39, Sevak Park, Uttam Nagar, West Delhi, New Delhi –
        110059
      </span>
      {hours}
    </div>
  );
}
function Brand() {
  return (
    <Link to="/" className="identity">
      <img
        src="/mangalam-logo.png"
        alt="Mangalam Migration Services"
        width="900"
        height="300"
      />
    </Link>
  );
}

export function NavNew() {
  const [open, toggle] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    toggle(false);
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    document.querySelectorAll(".rise").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <>
      <div className="strip">
        <div className="bound">
          {phone}
          {email}
          {hours}
        </div>
      </div>
      <header
        className="mast"
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="bound">
          <Brand />
          <nav className={open ? "expanded" : ""} onClick={() => toggle(false)}>
            {Object.entries(links).map(([url, name]) => (
              <NavLink key={url} to={url}>
                {name}
              </NavLink>
            ))}
          </nav>
          <Link
            className="action"
            to="/contact?topic=callback"
            onClick={() => toggle(false)}
          >
            Request a call <FiArrowUpRight />
          </Link>
          <button
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="bottom">
      <div className="bound">
        <div>
          <Brand />
          <Info />
        </div>
        <div>
          <h3>Explore</h3>
          {Object.entries(links).map(([url, name]) => (
            <Link key={url} to={url}>
              {name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Additional contacts</h3>
          <a href="tel:+9111214569">+91 (11) 214-569</a>
          <a href="tel:+919891012345">+91 98910 12345</a>
          <a href="mailto:eng.vikas90@gmail.com">eng.vikas90@gmail.com</a>
        </div>
      </div>
    </footer>
  );
}
export function StudyPage() {
  return (
    <main>
      <section className="studyHero">
        <img
          src="/study-lab.png"
          alt="Medical students examining a model of the human heart in a teaching lab"
        />
        <div className="bound">
          <small>
            <FaGraduationCap aria-hidden="true" /> MBBS abroad
          </small>
          <h1>
            Study medicine
            <br />
            <strong>abroad</strong>
          </h1>
          <p>
            Compare universities, tuition fees and course lengths across{" "}
            {Object.keys(guides).length} countries. Get help building a
            shortlist that fits your goals and budget.
          </p>
          <Link className="action" to="/contact?topic=study">
            Talk to a study adviser <FiArrowRight />
          </Link>
        </div>
      </section>
      <Study />
    </main>
  );
}

function Study() {
  return (
    <section className="bound block rise">
      <small>Medical education</small>
      <h2>Where would you like to study?</h2>
      <p>
        Choose a country to explore MBBS programmes. Confirm current costs and
        entry requirements with the university before applying.
      </p>
      <div className="studyCards">
        {Object.entries(guides).map(
          ([id, { name, code, illustration, summary }]) => {
            const Flag = flags[code];
            const position =
              (illustration % 3) * 50 +
              "% " +
              Math.floor(illustration / 3) * 25 +
              "%";
            return (
              <Link key={id} to={"/mbbs/" + id} aria-label={"MBBS in " + name}>
                <div className="studyArt" aria-hidden="true">
                  <div style={{ backgroundPosition: position }} />
                </div>
                <h3>
                  <Flag aria-hidden="true" />
                  {name}
                  <FiArrowUpRight aria-hidden="true" />
                </h3>
                <p>{summary}</p>
              </Link>
            );
          },
        )}
      </div>
    </section>
  );
}
export function Services() {
  return (
    <section className="bound block rise">
      <small>Our services</small>
      <h2>How can we help you?</h2>
      <div className="studyCards serviceCards">
        {services.map(([Icon, name, desc, url], index) => (
          <Link key={name} to={url}>
            <div className="serviceArt" aria-hidden="true">
              <div
                style={{
                  backgroundPosition:
                    (index % 2) * 100 + "% " + Math.floor(index / 2) * 50 + "%",
                }}
              />
            </div>
            <h3>
              <Icon aria-hidden="true" />
              {name}
              <FiArrowUpRight aria-hidden="true" />
            </h3>
            <p>{desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
export function About() {
  return (
    <>
      <section className="bound block companyIntro">
        <div>
          <small>About Mangalam</small>
          <h2>From New Delhi to the world</h2>
          <p>
            For over a decade, Mangalam Migration Services has helped students
            choose courses, prepare university applications and navigate the
            visa process. Our team also works with families, holidaymakers and
            business travellers.
          </p>
          <h3>Meet our founders</h3>
          {[
            ["Mangal Verma · CEO", "mangal.verma"],
            ["Mike Ross · CTO", "mike.rose"],
          ].map(([name, id]) => (
            <p key={id}>
              {name}
              <br />
              <a href={"mailto:" + id + "@mangalammigrationservices.com"}>
                {id}@mangalammigrationservices.com
              </a>
            </p>
          ))}
        </div>
        <img
          className="founderPortrait"
          src="/founder.jpeg"
          alt="Mangal Verma, founder of Mangalam Migration Services"
        />
      </section>
      <Services />
    </>
  );
}
function Times() {
  const [now, set] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => set(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="bound times">
      {Object.entries({
        "New Delhi": "Asia/Kolkata",
        "New York": "America/New_York",
        London: "Europe/London",
        Tokyo: "Asia/Tokyo",
      }).map(([city, timeZone]) => (
        <span key={city}>
          {city}{" "}
          <b>
            {now.toLocaleTimeString("en-US", {
              timeZone,
              hour: "2-digit",
              minute: "2-digit",
            })}
          </b>
        </span>
      ))}
    </div>
  );
}
export function Home() {
  return (
    <>
      <section className="sky">
        <CanvasBackdrop />
        <div className="bound stage">
          <div className="pitch">
            <small>
              <FaPlane /> Study · Travel · Migrate
            </small>
            <h1>
              Your future,
              <br />
              <em>worldwide.</em>
            </h1>
            <p>
              Expert guidance for studying abroad, visa applications and
              international travel, from your first question to your flight.
            </p>
            <div className="choices">
              <Link to="/contact" className="action">
                Book a consultation <FiArrowRight />
              </Link>
              <Link to="/services" className="action outline">
                Explore services
              </Link>
            </div>
          </div>
          <div className="scene">
            <img
              src="/student.png"
              alt="Student with books against an international skyline"
            />
            <Link to="/study">
              <FaGraduationCap /> MBBS in 13 countries <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
      <div className="quick bound">
        {services.slice(0, 4).map(([Icon, name, , url]) => (
          <Link key={name} to={url}>
            <Icon />
            {name}
            <FiArrowUpRight />
          </Link>
        ))}
      </div>
      <Study />
      <Services />
      <section className="bound block rise">
        <small>Before you apply</small>
        <h2>Planning your first call</h2>
        {[
          [
            "What should I have ready?",
            "Bring your preferred destinations, approximate budget and travel dates. For study enquiries, include your latest qualifications and preferred course.",
          ],
          [
            "Can I compare medical programmes?",
            "Yes. Start with our country guides and bring your shortlist. Ask about tuition, accommodation, teaching language and clinical training.",
          ],
          [
            "How do I request a callback?",
            "Select Request a call, enter your phone number and include a convenient time and time zone in your message.",
          ],
        ].map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
      <Times />
    </>
  );
}
