import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCompass,
  FiSearch,
  FiClock,
  FiMapPin,
} from "react-icons/fi";
import * as flags from "country-flag-icons/react/3x2";
import destinations from "./destinations.json";
import "./tours.css";

const styles = ["All trips", ...new Set(destinations.map((d) => d.style))];
const normalize = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function TripCard({ trip }) {
  const { name, code, tile, places, idea, days } = trip;
  const Flag = flags[code];
  return (
    <Link
      className="tourCard"
      to={"/contact?topic=tour&destination=" + encodeURIComponent(name)}
      aria-label={"Enquire about " + name}
    >
      <div className="tourScene" aria-hidden="true">
        <div
          style={{
            backgroundPosition:
              (tile % 3) * 50 + "% " + Math.floor(tile / 3) * 25 + "%",
          }}
        />
        <span>
          <FiClock /> {days} days
        </span>
      </div>
      <div className="tourCopy">
        <h3>
          <Flag aria-hidden="true" />
          {name}
        </h3>
        <b>
          <FiMapPin /> {places}
        </b>
        <p>{idea}</p>
        <span>
          Plan this trip <FiArrowUpRight />
        </span>
      </div>
    </Link>
  );
}

export default function Tours() {
  const [query, setQuery] = useState("");
  const [style, setStyle] = useState(styles[0]);
  const matches = destinations.filter(
    (d) =>
      (style === styles[0] || style === d.style) &&
      normalize([d.name, d.places, d.idea, d.code].join(" ")).includes(
        normalize(query),
      ),
  );
  return (
    <main className="tourPage">
      <section className="tourHero">
        <div className="bound">
          <small>
            <FiCompass /> Tours & travel
          </small>
          <h1>
            Where to <strong>next?</strong>
          </h1>
          <p>
            Take a train through the Alps, wander Kyoto’s gardens or spend a
            week by the sea. Pick a route and we’ll help you make it your own.
          </p>
          <Link className="action" to="/contact?topic=tour">
            Plan a custom trip <FiArrowRight />
          </Link>
        </div>
      </section>
      <section className="bound tourFinder">
        <div className="tourHeading">
          <div>
            <small>Itinerary ideas</small>
            <h2>Explore destinations</h2>
          </div>
          <label>
            <FiSearch />
            <input
              type="search"
              aria-label="Search destinations"
              placeholder="Search countries or cities"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div className="tourFilters" role="group" aria-label="Trip style">
          {styles.map((item) => (
            <button
              key={item}
              aria-pressed={style === item}
              onClick={() => setStyle(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="tourCount" role="status">
          {matches.length
            ? matches.length +
              (matches.length === 1 ? " trip idea" : " trip ideas") +
              " · Suggested durations are flexible."
            : "No matching destinations."}
        </p>
        <div className="tourResults rise">
          {matches.map((trip) => (
            <TripCard key={trip.code} trip={trip} />
          ))}
        </div>
        {!matches.length && (
          <button
            className="action"
            onClick={() => {
              setQuery("");
              setStyle(styles[0]);
            }}
          >
            Show all tours
          </button>
        )}
      </section>
      <section className="bound tourAdvice rise">
        <div>
          <small>Travel planning</small>
          <h2>Make the route yours</h2>
          <p>
            Tell us where you’re starting from, your travel dates, group size
            and budget. Mention one experience you wouldn’t want to miss.
          </p>
          <Link className="action" to="/contact?topic=tour">
            Discuss your plans <FiArrowRight />
          </Link>
        </div>
        <div>
          <details open>
            <summary>Can I change the itinerary?</summary>
            <p>
              Yes. Use these ideas as starting points. For a slower trip, ask to
              spend extra time in one city or swap a sightseeing day for a free
              afternoon.
            </p>
          </details>
          <details>
            <summary>What does the trip price include?</summary>
            <p>
              These are sample routes. Ask for an itemised quote covering
              transport, activities, transfers and any extra costs before you
              commit.
            </p>
          </details>
          <details>
            <summary>Can you help with visa planning?</summary>
            <p>
              Share your passport country and planned stops. Our{" "}
              <Link to="/services">visa services team</Link> can help organise
              your questions and paperwork. Check current entry rules and travel
              advisories before booking.
            </p>
          </details>
        </div>
      </section>
    </main>
  );
}
