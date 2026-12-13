import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/dm-sans/index.css";
import "./style.css";
import {
  mugs,
  moods,
  sizes,
  colours,
  type Colour,
  type Mug,
  type Size,
} from "./catalogue";
import { MugArt, Flower } from "./MugArt";

type Line = { mug: Mug; colour: Colour; size: Size; quantity: number };
const lineKey = (item: Line) => [item.mug.id, item.colour, item.size].join("-");
const path = window.location.pathname;
const productOptions = new URLSearchParams(location.search);
const product = mugs.find((m) => path === "/product/" + m.id);
const home = path === "/";
const collection = path === "/collection";
const currency = (n: number) => "£" + n;
function Arrow() {
  return (
    <svg
      width="23"
      height="20"
      viewBox="0 0 24 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden
    >
      <path d="M1 10h21m-8-8 8 8-8 8" />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand flex items-center gap-2" href="/">
      <svg
        aria-hidden
        viewBox="-80 -80 160 160"
        width="33"
        height="33"
        fill="var(--red)"
      >
        <Flower />
      </svg>
      Williams Mug Store
    </a>
  );
}
function Header({ count, open }: { count: number; open: () => void }) {
  const [menu, toggle] = useState(false);
  return (
    <header
      id="top"
      className="wrap flex items-center justify-between relative"
    >
      <Brand />
      <nav className={menu ? "shown" : ""} aria-label="Main">
        <a aria-current={home ? "page" : undefined} href="/">
          Home
        </a>
        <a aria-current={collection ? "page" : undefined} href="/collection">
          Shop all
        </a>
        <a onClick={() => toggle(false)} href="/#moods">
          Shop by mood
        </a>
        <a onClick={() => toggle(false)} href="/#story">
          Our story
        </a>
      </nav>
      <div className="flex items-center">
        <button
          className="flex items-center gap-2"
          onClick={open}
          aria-label={"Shopping bag, " + count + " items"}
        >
          <svg
            width="22"
            height="25"
            viewBox="0 0 24 26"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            aria-hidden
          >
            <path d="M4 8h16l2 16H2ZM8 11V6a4 4 0 0 1 8 0v5" />
          </svg>
          <span className="hidden sm:inline">Bag</span> ({count})
        </button>
        <button
          className="menu"
          aria-expanded={menu}
          aria-label="Menu"
          onClick={() => toggle(!menu)}
        >
          {menu ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
function Card({
  mug,
  colour = mug.colours[0],
  size = "",
}: {
  mug: Mug;
  colour?: Colour;
  size?: string;
}) {
  const Title = collection ? "h2" : "h3";
  return (
    <a
      className="card block"
      href={"/product/" + mug.id + "?" + new URLSearchParams({ colour, size })}
    >
      <div style={{ background: mug.ground }} className="art">
        <MugArt mug={mug} colour={colour} />
      </div>
      <div className="flex justify-between items-baseline gap-1 mt-3">
        <Title>{mug.name} mug</Title>
        <span>{currency(mug.price)}</span>
      </div>
      <svg
        width="56"
        height="14"
        role="img"
        aria-label={mug.colours.join(", ")}
        className="mt-2"
      >
        {mug.colours.map((c, i) => (
          <circle key={c} cx={7 + i * 20} cy="7" r="6" fill={colours[c]} />
        ))}
      </svg>
    </a>
  );
}
const moodCopy = ["A little lift", "A moment alone", "A change of pace"];
function Home() {
  useEffect(() => {
    const loader = document.createElement("script");
    loader.type = "module";
    loader.src = "/moments/moments.js";
    document.head.append(loader);
    return () => loader.remove();
  }, []);
  return (
    <>
      <section className="hero" data-enter="fade">
        <div className="wrap stage">
          <div className="intro">
            <h1>
              Mugs for
              <br />
              <em>every mood.</em>
            </h1>
            <p>
              Eight patterns, five colours. Pick a favourite for your first
              coffee or your last cup of tea.
            </p>
            <a href="/collection" className="action">
              Explore mugs <Arrow />
            </a>
          </div>
          <a
            className="feature"
            href="/product/cosmos"
            aria-label="View Cosmos mug"
          >
            <MugArt mug={mugs[0]} />
            <div className="flex justify-between items-center">
              <span>Cosmos &nbsp; / &nbsp; £{mugs[0].price}</span>
              <Arrow />
            </div>
          </a>
        </div>
      </section>
      <section className="block-section">
        <div className="wrap">
          <div className="flex justify-between items-center mb-8">
            <h2>Featured mugs</h2>
            <a className="link" href="/collection">
              Shop all <Arrow />
            </a>
          </div>
          <div className="cards">
            {mugs.slice(0, 4).map((m) => (
              <Card mug={m} key={m.id} />
            ))}
          </div>
        </div>
      </section>
      <section id="moods" className="block-section">
        <div className="wrap">
          <h2>Shop by mood</h2>
          <div>
            {moods.map((m, i) => (
              <a className="mood" href={"/collection?mood=" + m} key={m}>
                <svg
                  viewBox="-80 -80 160 160"
                  fill="var(--red)"
                  width="55"
                  aria-hidden
                >
                  {i === 0 ? (
                    <Flower />
                  ) : i === 1 ? (
                    <path d="M22 -72A74 74 0 1 0 73 35A64 64 0 0 1 22 -72" />
                  ) : (
                    <path d="M-77 0 0 -77 77 0 0 77Z" />
                  )}
                </svg>
                <span className="mood-name">{m}</span>
                <span className="aside">{moodCopy[i]}</span>
                <MugArt mug={mugs[[5, 7, 4][i]]} />
                <Arrow />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section id="story" className="block-section">
        <div className="wrap story-grid">
          <div>
            <h2>Our story</h2>
            <p data-moment="word-highlight">
              Williams Mug Store began with a question. Why do we reach for{" "}
              <strong>the same mug</strong> each morning?
            </p>
            <p>
              It might be the shape of the handle, or the colour that catches
              your eye. Our collection starts with those small details.
            </p>
            <a className="action" href="/collection">
              Explore mugs <Arrow />
            </a>
          </div>
          <MugArt mug={mugs[6]} />
        </div>
      </section>
    </>
  );
}
function Collection() {
  const [current, setParams] = useState(
    () => new URLSearchParams(location.search),
  );
  const params = new URLSearchParams(current);
  const colour = params.get("colour") as Colour | null;
  const size = params.get("size") as Size | null;
  const mood = moods.find((m) => params.get("mood") === m);
  const results = mugs.filter(
    (m) =>
      (!mood || m.mood === mood) &&
      (!colour || m.colours.includes(colour)) &&
      (!size || m.sizes.includes(size)),
  );
  function filter(key: string, value: string) {
    if (value) params.set(key, value);
    else params.delete(key);
    history.replaceState(null, "", path + (params.size ? "?" + params : ""));
    setParams(new URLSearchParams(params));
  }
  return (
    <section className="wrap page">
      <h1>{mood ? mood + " mugs" : "All mugs"}</h1>
      <div className="filters flex flex-wrap items-end gap-x-4 gap-y-2">
        {Object.entries({ colour: Object.keys(colours), size: sizes }).map(
          ([key, list]) => (
            <label key={key} className="grid min-w-0 gap-1 text-sm font-medium">
              {key === "colour" ? "Colour" : "Size"}
              <select
                className="text-base font-normal"
                value={params.get(key) || ""}
                onChange={(e) => filter(key, e.target.value)}
              >
                <option value="">
                  {key === "colour" ? "All colours" : "All sizes"}
                </option>
                {list.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
          ),
        )}
        <a className="underline underline-offset-4" href="/collection">
          Clear filters
        </a>
        <p aria-live="polite" className="ml-auto">
          {results.length} {results.length === 1 ? "mug" : "mugs"}
        </p>
      </div>
      <div className="cards">
        {results.map((m) => (
          <Card
            key={m.id}
            mug={m}
            colour={colour || undefined}
            size={size || ""}
          />
        ))}
      </div>
      {!results.length && (
        <p className="py-12">
          No mugs match this selection. Try another colour or size.
        </p>
      )}
    </section>
  );
}
function Product({ mug, add }: { mug: Mug; add: (line: Line) => void }) {
  const [colour, setColour] = useState(
    mug.colours.find((c) => c === productOptions.get("colour")) ||
      mug.colours[0],
  );
  const [size, setSize] = useState(
    mug.sizes.find((s) => s === productOptions.get("size")) || mug.sizes[0],
  );
  return (
    <section className="wrap product">
      <div className="art" style={{ background: mug.ground }}>
        <MugArt mug={mug} colour={colour} />
      </div>
      <div>
        <a className="link" href="/collection">
          ← All mugs
        </a>
        <h1>{mug.name} mug</h1>
        <p className="text-xl">{currency(mug.price)}</p>
        <p className="my-6">{mug.description}</p>
        <fieldset>
          <legend>Colour · {colour}</legend>
          {mug.colours.map((c) => (
            <button
              aria-label={c}
              aria-pressed={colour === c}
              key={c}
              onClick={() => setColour(c)}
            >
              <span style={{ background: colours[c] }} />
            </button>
          ))}
        </fieldset>
        <fieldset>
          <legend>Size</legend>
          {mug.sizes.map((s) => (
            <button
              aria-pressed={size === s}
              key={s}
              onClick={() => setSize(s)}
            >
              {s}
            </button>
          ))}
        </fieldset>
        <button
          className="action w-full"
          onClick={() => add({ mug, size, colour, quantity: 1 })}
        >
          Add to bag <Arrow />
        </button>
      </div>
    </section>
  );
}
function readBag(): Line[] {
  try {
    const stored = JSON.parse(sessionStorage.getItem("mug-demo-v1") || "[]");
    return stored.flatMap((line: Line) => {
      const mug = mugs.find((m) => m.id === line.mug.id);
      return mug &&
        mug.colours.includes(line.colour) &&
        mug.sizes.includes(line.size) &&
        Number.isSafeInteger(line.quantity) &&
        line.quantity > 0
        ? [{ ...line, mug }]
        : [];
    });
  } catch {
    return [];
  }
}
function App() {
  const bag = useRef<HTMLDialogElement>(null);
  const [lines, setLines] = useState<Line[]>(readBag);
  useEffect(() => {
    try {
      sessionStorage.setItem("mug-demo-v1", JSON.stringify(lines));
    } catch {
      /* The bag still works in memory when browser storage is disabled. */
    }
  }, [lines]);
  useEffect(() => {
    document.title =
      (product?.name || (collection ? "Collection" : "Home")) +
      " | Williams Mug Store";
  }, []);
  function change(item: Line, n: number) {
    setLines((old) =>
      old
        .map((line) =>
          lineKey(line) === lineKey(item)
            ? { ...line, quantity: line.quantity + n }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }
  function add(item: Line) {
    if (lines.some((line) => lineKey(line) === lineKey(item))) change(item, 1);
    else setLines([...lines, item]);
    bag.current?.showModal();
  }
  return (
    <>
      <Header
        count={lines.reduce((sum, l) => sum + l.quantity, 0)}
        open={() => bag.current?.showModal()}
      />
      <main>
        {home ? (
          <Home />
        ) : collection ? (
          <Collection />
        ) : product ? (
          <Product mug={product} add={add} />
        ) : (
          <section className="wrap page">
            <h1>Page not found</h1>
            <a className="link" href="/collection">
              All mugs
            </a>
          </section>
        )}
      </main>
      <footer>
        <div className="wrap flex flex-wrap justify-between items-center gap-6">
          <Brand />
          <a href="/collection">Shop all</a>
          <a href="/#story">Our story</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <dialog ref={bag} aria-labelledby="bag-title">
        <div className="flex justify-between items-center mb-8">
          <h2 id="bag-title">Your bag</h2>
          <button
            className="text-3xl"
            aria-label="Close bag"
            onClick={() => bag.current?.close()}
          >
            ×
          </button>
        </div>
        {!lines.length && <p>Your bag is empty.</p>}
        {lines.map((l) => (
          <div key={lineKey(l)} className="line">
            <MugArt mug={l.mug} colour={l.colour} />
            <div>
              <strong>{l.mug.name}</strong>
              <p>
                {l.colour} · {l.size}
              </p>
              <div className="flex items-center">
                <button
                  aria-label={"Decrease " + l.mug.name}
                  onClick={() => change(l, -1)}
                >
                  −
                </button>
                {l.quantity}
                <button
                  aria-label={"Increase " + l.mug.name}
                  onClick={() => change(l, 1)}
                >
                  +
                </button>
              </div>
            </div>
            <div>
              {currency(l.quantity * l.mug.price)}
              <button
                className="block underline text-sm"
                onClick={() => change(l, -l.quantity)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
        <p aria-live="polite" className="text-xl my-6">
          Subtotal{" "}
          {currency(
            lines.reduce((sum, l) => sum + l.quantity * l.mug.price, 0),
          )}
        </p>
        <button className="action w-full" onClick={() => bag.current?.close()}>
          Continue browsing <Arrow />
        </button>
        <p className="mt-6 text-sm">
          This sample bag lasts for this browser tab. Checkout is unavailable.
        </p>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
