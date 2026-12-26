import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiSearch,
  FiBookOpen,
} from "react-icons/fi";
import * as flags from "country-flag-icons/react/3x2";
import CanvasBackdrop from "../CanvasBackdrop";
import guides from "./guides.json";
import "./guide.css";

function DataTable({ columns, rows, label }) {
  return (
    <div className="guideTable" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {columns.map((column, i) => (
              <th key={i} scope="col">
                {column
                  .replace(/TUTION\s*FEE/g, "TUITION FEE")
                  .replace("HOSTAL", "HOSTEL")
                  .replace("ACCOMOTETION", "ACCOMMODATION")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={j}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Directory({ guide }) {
  const [query, setQuery] = useState("");
  const columns = guide.universities[0].rows[0];
  const groups = guide.universities.map(({ rows }, index) => {
    const body = index ? rows : rows.slice(1);
    const grouped = columns.length > 1 && body[0]?.length === 1;
    const entries = grouped ? body.slice(1) : body;
    return {
      title: grouped ? body[0][0] : "",
      rows: entries.filter(
        (row) =>
          !query.trim() ||
          (row[0] !== "Grand Total" &&
            row.join(" ").toLowerCase().includes(query.toLowerCase().trim())),
      ),
    };
  });
  return (
    <section className="guideDirectory rise">
      <div className="guideTools">
        <h2>{columns.length === 1 ? "Universities" : "Universities & fees"}</h2>
        <label>
          <FiSearch />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search universities"
            placeholder="Search universities"
          />
        </label>
      </div>
      <p>
        Compare the listings below. On small screens, swipe across a table to
        see all columns.
      </p>
      {groups.map(
        ({ title, rows }, i) =>
          rows.length > 0 && (
            <div key={i}>
              {title && <h3>{title}</h3>}
              <DataTable
                columns={columns}
                rows={rows}
                label={title || guide.heading}
              />
            </div>
          ),
      )}
      {groups.every((group) => !group.rows.length) && (
        <p role="status">
          No matching universities.{" "}
          <button onClick={() => setQuery("")}>Clear search</button>
        </p>
      )}
    </section>
  );
}
function Guide({ guide, id }) {
  const navigate = useNavigate();
  const { name, code, facts, details } = guide;
  const Flag = flags[code];
  const firstProfile = details.findIndex((item) => item.type === "h3");
  const notes = firstProfile < 0 ? details : details.slice(0, firstProfile);
  const apply = "/contact?topic=study&destination=" + encodeURIComponent(name);
  useEffect(() => {
    const original = document.title;
    document.title = "MBBS in " + name + " | Mangalam Migration Services";
    return () => {
      document.title = original;
    };
  }, [name]);
  return (
    <main className="medical">
      <div className="guideHero">
        <CanvasBackdrop />
        <div className="bound">
          <div>
            <Link to="/study">
              <FiArrowLeft /> All MBBS destinations
            </Link>
            <h1>
              MBBS in <strong>{name}</strong>
            </h1>
            <p>
              Explore medical universities in {name}, review programme details
              and prepare your questions for an admissions adviser.
            </p>
            <div className="guideActions">
              <Link className="action" to={apply}>
                Apply now <FiArrowRight />
              </Link>
              <select
                aria-label="Change country"
                value={id}
                onChange={(e) => navigate("/mbbs/" + e.target.value)}
              >
                {Object.entries(guides).map(([key, g]) => (
                  <option key={key} value={key}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="guidePhoto">
            <img src="/medical-campus.png" alt="Medical students on campus" />
            <span>
              <Flag />
              {name}
            </span>
          </div>
        </div>
      </div>
      <div className="bound">
        <aside className="guideNotice">
          Some entries refer to past intakes. Confirm fees, course duration and
          eligibility with the university and check recognition with the
          relevant medical regulator before applying.
        </aside>
        <section className="guideOverview rise">
          <article>
            <small>
              <FiBookOpen /> Programme overview
            </small>
            <h2>Studying in {name}</h2>
            {guide.intro
              .split(/(?<=\.)\s+(?=[A-Z])/)
              .reduce((parts, line) => {
                if (!parts.length || parts[parts.length - 1].length > 300)
                  parts.push(line);
                else parts[parts.length - 1] += " " + line;
                return parts;
              }, [])
              .map((part, i) => (
                <p key={i}>{part}</p>
              ))}
          </article>
          <div className="guideFacts">
            <h2>At a glance</h2>
            <dl>
              {facts.map(([key, value], i) => (
                <div key={i}>
                  <dt>{key}</dt>
                  <dd>
                    {key === "Capital" && guide.capital ? guide.capital : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <Directory guide={guide} />
        <section className="guideNotes">
          <h2>Fees & application notes</h2>
          <ul>
            {notes.map(({ value }, i) => (
              <li key={i}>{value}</li>
            ))}
          </ul>
        </section>
        {firstProfile >= 0 && (
          <section className="guideProfile rise">
            <small>University profile</small>
            {details
              .slice(firstProfile)
              .map(({ type, value, title, rows }, i) => {
                if (rows)
                  return (
                    <div key={i}>
                      {title && <h3>{title}</h3>}
                      <DataTable
                        label={title || "Annual fees"}
                        columns={rows[0]}
                        rows={rows.slice(1)}
                      />
                    </div>
                  );
                if (type === "h3" || type === "h1")
                  return i === 0 ? (
                    <h2 key={i}>{value}</h2>
                  ) : (
                    <h3 key={i}>{value}</h3>
                  );
                return <p key={i}>{value}</p>;
              })}
          </section>
        )}
        <section className="guideEnd">
          <img
            loading="lazy"
            src="/medical-study.png"
            alt="Stethoscope and anatomy textbook"
          />
          <div>
            <h2>Plan your application</h2>
            <p>
              Share your preferred intake, budget and academic background to
              discuss your options in {name}.
            </p>
            <Link className="action" to={apply}>
              Talk to an adviser <FiArrowRight />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
export default function MedicalGuide() {
  const id = useParams().id.toLowerCase();
  if (!Object.hasOwn(guides, id))
    return (
      <main className="bound block">
        <h2>Country guide unavailable</h2>
        <Link className="action" to="/study">
          Browse MBBS destinations
        </Link>
      </main>
    );
  return <Guide key={id} id={id} guide={guides[id]} />;
}
