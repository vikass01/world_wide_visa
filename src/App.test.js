import guides from "./component/universities/guides.json";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";
test("opens country links on a direct study URL", () => {
  window.history.replaceState({}, "", "/study");
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    /Study medicine\s*abroad/,
  );
  expect(
    screen.getByRole("link", { name: "Talk to a study adviser" }),
  ).toHaveAttribute("href", "/contact?topic=study");
  for (const [id, guide] of Object.entries(guides)) {
    const card = screen.getByRole("link", { name: "MBBS in " + guide.name });
    expect(card).toHaveAttribute("href", "/mbbs/" + id);
    expect(card).toHaveTextContent(guide.summary);
    expect(
      card.querySelector(".studyArt div").style.backgroundPosition,
    ).toBeTruthy();
  }
  expect(screen.getAllByText(/87007/)[0]).toHaveAttribute(
    "href",
    "tel:+918700732669",
  );
});
test("homepage opens the callback form", () => {
  window.history.replaceState({}, "", "/");
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
  jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  render(<App />);
  expect(document.querySelector(".studyHero")).toBeNull();
  expect(screen.getByText("Explore services")).toHaveAttribute(
    "href",
    "/services",
  );
  fireEvent.click(screen.getByText("Request a call"));
  expect(screen.getByRole("combobox")).toHaveValue("callback");
  jest.restoreAllMocks();
});

describe("travel pages", () => {
  beforeEach(() => {
    window.IntersectionObserver = class {
      observe() {}
      disconnect() {}
    };
    window.scrollTo = jest.fn();
    jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterEach(() => jest.restoreAllMocks());

  test("tour styles combine with search and reset to all destinations", () => {
    window.history.replaceState({}, "", "/tours");
    render(<App />);
    const cards = () => screen.getAllByRole("link", { name: /Enquire about/ });
    expect(cards()).toHaveLength(15);
    fireEvent.click(screen.getByRole("button", { name: "Nature" }));
    expect(cards()).toHaveLength(4);
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Reykjavik" },
    });
    expect(cards()).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: "City breaks" }));
    fireEvent.click(screen.getByRole("button", { name: "Show all tours" }));
    expect(cards()).toHaveLength(15);
  });
  test("searching by city leads to a tour enquiry", () => {
    window.history.replaceState({}, "", "/tours");
    render(<App />);
    expect(screen.queryByText("Search stays")).not.toBeInTheDocument();
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "Kyoto" },
    });
    expect(screen.queryByText("Switzerland")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Japan"));
    expect(screen.getByRole("combobox")).toHaveValue("tour");
    expect(screen.getByLabelText("Message")).toHaveValue(
      "I would like to plan a trip to Japan.",
    );
  });

  test("the last departure photo opens in the viewer", () => {
    window.history.replaceState({}, "", "/gallery");
    render(<App />);
    const buttons = screen.getAllByRole("button", {
      name: /Open departure photo/,
    });
    expect(buttons).toHaveLength(26);
    fireEvent.click(buttons[25]);
    expect(screen.getByText(/26 \/ 26/)).toBeInTheDocument();
  });
});

describe("MBBS guides", () => {
  beforeEach(() => {
    window.IntersectionObserver = class {
      observe() {}
      disconnect() {}
    };
    window.scrollTo = jest.fn();
    jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });
  afterEach(() => jest.restoreAllMocks());
  test.each(Object.keys(guides))("preserves tables on %s", (id) => {
    window.history.replaceState({}, "", "/mbbs/" + id);
    const { container } = render(<App />);
    const g = guides[id];
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "MBBS in " + g.name,
    );
    expect(container.querySelectorAll("dt")).toHaveLength(g.facts.length);
    const text = container.querySelector("main").textContent;
    const paragraphs = container.querySelectorAll("article p");
    expect(Array.from(paragraphs, (p) => p.textContent).join(" ")).toBe(
      g.intro,
    );
    for (const section of [...g.universities, ...g.details]) {
      if (section.rows)
        for (const row of section.rows.slice(1))
          for (const cell of row) expect(text).toContain(cell);
      else expect(text).toContain(section.value);
    }
  });
  test("legacy link, search and enquiry", () => {
    window.history.replaceState({}, "", "/mbbsinuzbekistan");
    render(<App />);
    expect(window.location.pathname).toBe("/mbbs/uzbekistan");
    fireEvent.change(screen.getByRole("searchbox"), {
      target: { value: "xyz123" },
    });
    expect(screen.getByText(/No matching universities/)).toBeInTheDocument();
    fireEvent.click(screen.getByText("Apply now"));
    expect(screen.getByLabelText("Message")).toHaveValue(
      "I would like to enquire about MBBS in Uzbekistan.",
    );
  });
});

test.each([
  "/",
  "/services",
  "/tours",
  "/study",
  "/about",
  "/gallery",
  "/contact",
  "/mbbs/italy",
])("sharing options on %s", (path) => {
  window.history.replaceState({}, "", path);
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
  jest.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  render(<App />);
  const button = screen.getByRole("button", { name: "Share this page" });
  if (path === "/")
    expect(document.querySelectorAll(".serviceArt div")).toHaveLength(6);
  fireEvent.click(button);
  expect(
    screen.getByRole("link", { name: "Share on WhatsApp" }),
  ).toHaveAttribute(
    "href",
    "https://wa.me/?text=" + encodeURIComponent(window.location.origin + path),
  );
  expect(screen.getAllByRole("link", { name: /Share on/ })).toHaveLength(4);
  fireEvent.keyDown(document, { key: "Escape" });
  expect(button).toHaveAttribute("aria-expanded", "false");
  expect(button).toHaveFocus();
  jest.restoreAllMocks();
});

test("visa services explain four travel purposes and open a tailored enquiry", () => {
  window.history.replaceState({}, "", "/services");
  window.IntersectionObserver = class {
    observe() {}
    disconnect() {}
  };
  window.scrollTo = jest.fn();
  render(<App />);
  expect(screen.getAllByRole("article")).toHaveLength(4);
  fireEvent.click(screen.getByText("Ask about a student visa"));
  expect(screen.getByRole("combobox")).toHaveValue("visa");
  expect(screen.getByLabelText("Message")).toHaveValue(
    "I would like help with a student visa.",
  );
});
