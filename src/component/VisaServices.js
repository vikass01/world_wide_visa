import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiPhone,
} from "react-icons/fi";
import { FaPassport } from "react-icons/fa";
import "./visaServices.css";

const purposes = [
  [
    "Tourist visa",
    "Planning a holiday or a sightseeing trip? We’ll help you put your itinerary, accommodation plans and travel budget in order.",
    "Your destination, likely dates and who is travelling with you.",
  ],
  [
    "Student visa",
    "We’ll help you work back from your course start date and organise your admission and funding information.",
    "Your institution, intake date and offer status. Mention any scholarship or sponsor.",
  ],
  [
    "Business visit",
    "For a conference, trade fair or client meeting, we’ll help you describe the purpose and schedule of your visit.",
    "The event or host organisation, planned activities and who will cover expenses.",
  ],
  [
    "Family visit",
    "Visiting relatives for a celebration or an extended stay? We’ll help you organise your travel plans and host information.",
    "Your relationship to the host, where you plan to stay and the length of your visit.",
  ],
];
const steps = [
  [
    "Tell us your plans",
    "Start with your destination, reason for travel and approximate dates. If you have a deadline, include it in your message.",
  ],
  [
    "Build a checklist",
    "Review the destination’s official instructions with an adviser. Separate the items you already have from those you need to request.",
  ],
  [
    "Review before submission",
    "Go through names, travel dates and supporting information together. Confirm the official submission process and any appointment details.",
  ],
];
const questions = [
  [
    "What if my trip has more than one purpose?",
    "Describe all planned activities in your enquiry. For example, mention both a conference and a family visit, with the dates for each. We can help you identify what to check with the destination’s visa authority.",
  ],
  [
    "Do I need to send documents with my enquiry?",
    "No. A short description of your plans is enough for the first conversation. Keep passport numbers, bank details and other sensitive information out of the message.",
  ],
  [
    "How much will it cost?",
    "Ask for an itemised estimate for your destination. Separate consultancy charges from official fees and any additional costs such as translations or courier services.",
  ],
  [
    "How long will the application take?",
    "Share your intended departure date so we can help you plan preparation time. Check the relevant visa authority’s current processing estimates before making travel commitments.",
  ],
  [
    "Can you guarantee approval?",
    "No. We help you prepare your application. The immigration authority makes the decision.",
  ],
];
export default function VisaServices() {
  return (
    <main className="visaPage">
      <section className="visaBanner">
        <div className="visaAirport" aria-hidden="true" />
        <div className="bound">
          <small>
            <FaPassport /> Visa services
          </small>
          <h1>
            Plan your trip.
            <br />
            <strong>Prepare your visa.</strong>
          </h1>
          <p>
            From a family visit to your first semester abroad, get personal
            guidance on paperwork, timelines and your next steps.
          </p>
          <Link className="action" to="/contact?topic=visa">
            Talk to a visa adviser <FiArrowRight />
          </Link>
        </div>
      </section>
      <section className="bound block rise">
        <small>Travel purpose</small>
        <h2>What brings you abroad?</h2>
        <div className="visaCards">
          {purposes.map(([title, help, prep], i) => (
            <article key={title}>
              <div className="visaPicture" aria-hidden="true">
                <div
                  style={{
                    backgroundPosition:
                      (i % 2 ? "100%" : "0%") +
                      " " +
                      (i < 2 ? "61.5%" : "100%"),
                  }}
                />
              </div>
              <div className="visaCopy">
                <h3>{title}</h3>
                <p>{help}</p>
                <p>
                  <b>For your first call</b>
                  {prep}
                </p>
                <Link
                  to={
                    "/contact?topic=visa&purpose=" + encodeURIComponent(title)
                  }
                >
                  Ask about a {title.toLowerCase()} <FiArrowUpRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="visaSteps">
        <div className="bound block rise">
          <small>How we help</small>
          <h2>From enquiry to application</h2>
          <ol>
            {steps.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
          <div className="visaNote">
            <FiCheckCircle />{" "}
            <span>
              These are conversation starters. Your destination’s official
              checklist determines which documents you need.
            </span>
          </div>
        </div>
      </section>
      <section className="bound block visaQuestions rise">
        <div>
          <small>Before you apply</small>
          <h2>Common questions</h2>
          <a href="tel:+918700732669">
            <FiPhone /> +91 87007 32669
          </a>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="bound block visaRelated">
        <small>More ways we can help</small>
        <h2>Explore related services</h2>
        <div>
          {Object.entries({
            "/contact?topic=study": "Study abroad",
            "/study": "MBBS abroad",
            "/tours": "Tours & travel",
            "/contact?topic=immigration": "Immigration",
            "/contact?topic=investor": "Business investment",
          }).map(([url, name]) => (
            <Link key={url} to={url}>
              {name} <FiArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
