import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { Info } from "../Portal";
function historyList() {
  try {
    return JSON.parse(localStorage.getItem("queries")) || [];
  } catch {
    return [];
  }
}
export default function Contact() {
  const [params] = useSearchParams();
  const [status, set] = useState("");
  const [history, update] = useState(historyList);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    set("Sending…");
    try {
      await emailjs.sendForm(
        "service_p73cw28",
        "template_l8h877l",
        form,
        "D5-RldC84sFFtvfSt",
      );
    } catch {
      set("Message could not be sent. Please try again or call our office.");
      return;
    }
    if (data.has("remember")) {
      const next = [
        ...history,
        {
          date: new Date().toLocaleString(),
          msg: data.get("user_msg"),
          query: data.get("user_query"),
        },
      ];
      try {
        localStorage.setItem("queries", JSON.stringify(next));
        update(next);
      } catch {
        set("Message sent. History could not be saved.");
        return;
      }
    }
    form.reset();
    set("Message sent. Thank you for contacting us.");
  }
  return (
    <section className="bound block enquiry">
      <div>
        <small>New Delhi office</small>
        <h2>Let’s talk</h2>
        <Info />
        <details>
          <summary>My last queries</summary>
          {history.length
            ? history.map((row, i) => (
                <p key={i}>
                  {row.date} · {row.query}
                  <br />
                  {row.msg}
                </p>
              ))
            : "No saved messages."}
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem("queries");
              update([]);
            }}
          >
            Clear history
          </button>
        </details>
      </div>
      <form onSubmit={submit}>
        <h3>
          {params.get("topic") === "callback"
            ? "Request a call"
            : "Send an enquiry"}
        </h3>
        {[
          ["name", "Full name", "text"],
          ["mobile", "Phone number", "tel"],
          ["email", "Email address", "email"],
          ["address", "Address", "text"],
        ].map(([key, label, type]) => (
          <label key={key}>
            {label}
            <input required name={"user_" + key} type={type} />
          </label>
        ))}
        <label>
          Interested in
          <select
            key={params.get("topic")}
            name="user_query"
            defaultValue={params.get("topic") || "visa"}
          >
            {Object.entries({
              visa: "Visa",
              study: "Study abroad",
              tour: "Tours",
              immigration: "Immigration",
              investor: "Business Investor Program",
              callback: "Request a call",
            }).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          Message
          <textarea
            defaultValue={
              params.get("topic") === "visa" && params.get("purpose")
                ? "I would like help with a " +
                  params.get("purpose").toLowerCase() +
                  "."
                : params.get("topic") === "study" && params.get("destination")
                  ? "I would like to enquire about MBBS in " +
                    params.get("destination") +
                    "."
                  : params.get("topic") === "tour" && params.get("destination")
                    ? "I would like to plan a trip to " +
                      params.get("destination") +
                      "."
                    : ""
            }
            name="user_msg"
            required
            placeholder="Destination, plans and best time to call"
          />
        </label>
        <label>
          <input name="remember" type="checkbox" /> Save this message on this
          device
        </label>
        <button disabled={status === "Sending…"} className="action">
          Send enquiry
        </button>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
