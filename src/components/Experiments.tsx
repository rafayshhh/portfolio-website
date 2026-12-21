"use client";
import { useState } from "react";
import Image from "next/image";
import { Copy } from "./Archive";
import catalog from "@/data/public.json";
const {index}=catalog;

const editions =
  index
    .find((x) => x.id === 1492051915)
    ?.releases.find((x) => x.tag === "bedwars-1.8.9")?.assets ?? [];
export function Packs() {
  const [res, choose] = useState(16),
    [view, set] = useState("gameplay");
  const asset = editions.find(
    (a) =>
      a.file.includes("." + res + "x" + res + ".") && a.file.endsWith(".zip"),
  );
  return (
    <section className="panel">
      <h2>Compare editions</h2>
      <div className="controls">
        {["gameplay", "weapons", "inventory-and-hud", "wool-and-blocks"].map(
          (v) => (
            <button key={v} aria-pressed={view === v} onClick={() => set(v)}>
              {v.replaceAll("-", " ")}
            </button>
          ),
        )}
      </div>
      <a href={"/editions/" + view + ".webp"}>
        <Image
          src={"/editions/" + view + ".webp"}
          width={1500}
          height={844}
          unoptimized
          alt={view + " at 8, 16 and 32 pixels per side, left to right"}
        />
      </a>
      <p>
        Left to right · 8×8, 16×16 and 32×32. Open the image to inspect the full
        comparison.
      </p>
      <div className="controls">
        {[8, 16, 32].map((n) => (
          <button key={n} aria-pressed={res === n} onClick={() => choose(n)}>
            {n}×{n}
          </button>
        ))}
        {asset && (
          <a className="primary" href={asset.url}>
            Download {res}×{res} ZIP
          </a>
        )}
      </div>
      <code style={{ overflowWrap: "anywhere" }}>{asset?.digest}</code>
      <details>
        <summary>All downloads</summary>
        {editions
          .filter((a) => a.file.endsWith(".zip"))
          .map((a) => (
            <p key={a.file}>
              <a href={a.url}>{a.file}</a>
            </p>
          ))}
      </details>
    </section>
  );
}
export function TypeLab() {
  const [text, set] = useState("Rafay");
  const styled = text.replace(/[A-Za-z]/g, (c) =>
    String.fromCodePoint(0x1d400 + c.charCodeAt(0) - (c < "a" ? 65 : 71)),
  );
  return (
    <div>
      <label>
        Text on this device{" "}
        <input
          maxLength={80}
          value={text}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <p style={{ fontSize: "2em", overflowWrap: "anywhere" }}>{styled}</p>
      <Copy value={styled} label="Copy styled text" />
      <p>
        UTF-16 units {text.length} · Code points {Array.from(text).length} ·
        Graphemes{" "}
        {typeof Intl.Segmenter === "function"
          ? Array.from(new Intl.Segmenter("en").segment(text)).length
          : "Unavailable"}
      </p>
      <code style={{ overflowWrap: "anywhere" }}>
        {Array.from(styled)
          .map((c) => "U+" + c.codePointAt(0)!.toString(16).toUpperCase())
          .join(" ")}
      </code>
    </div>
  );
}
export function Plot() {
  const [x, set] = useState("30"),
    [mode, choose] = useState("Degrees");
  const n = Number(x),
    valid = x.trim() !== "" && Number.isFinite(n) && Math.abs(n) <= 360;
  return (
    <>
      <div className="controls">
        <input
          aria-label="Angle"
          type="number"
          value={x}
          onChange={(e) => set(e.target.value)}
        />
        {["Degrees", "Radians"].map((m) => (
          <button key={m} aria-pressed={m === mode} onClick={() => choose(m)}>
            {m}
          </button>
        ))}
      </div>
      <output>
        {valid
          ? "sin(" +
            x +
            ") = " +
            Number(
              Math.sin(mode === "Degrees" ? (n * Math.PI) / 180 : n).toFixed(8),
            )
          : "Enter a number from −360 to 360."}
      </output>
      <h3>y = x² − 4</h3>
      <svg
        viewBox="0 0 320 190"
        width="100%"
        style={{ maxWidth: 500 }}
        aria-label="Quadratic crossing zero at minus two and two"
        role="img"
      >
        <path d="M10 109H310 M160 5V185" stroke="currentColor" />
        <path
          d="M16 29 Q160 317 304 29"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
        />
        {[-2, 2].map((t) => (
          <circle
            key={t}
            cx={160 + 48 * t}
            cy="109"
            r="4"
            fill="currentColor"
          />
        ))}
      </svg>
      <div className="scroll">
        <table>
          <tbody>
            {["x", "y"].map((label, i) => (
              <tr key={label}>
                <th>{label}</th>
                {[-3, -2, -1, 0, 1, 2, 3].map((t) => (
                  <td key={t}>{i ? t * t - 4 : t}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
const moves = ["Start", "1. f3", "1… e5", "2. g4", "2… Qh4#"];
export function Chess() {
  const [step, set] = useState(0);
  const board = Array.from(
    "♜♞♝♛♚♝♞♜♟♟♟♟♟♟♟♟" + " ".repeat(32) + "♙♙♙♙♙♙♙♙♖♘♗♕♔♗♘♖",
  );
  const line = [
    [53, 45],
    [12, 28],
    [54, 38],
    [3, 39],
  ];
  for (const [from, to] of line.slice(0, step)) {
    board[to] = board[from];
    board[from] = " ";
  }
  return (
    <>
      <div className="board" aria-label="Chessboard, White at bottom">
        {board.map((c, i) => (
          <span
            key={i}
            style={{
              background: line[step - 1]?.includes(i)
                ? "#ebbe65"
                : (i + Math.floor(i / 8)) % 2
                  ? "#6fa38e"
                  : "#efebda",
            }}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="controls">
        <button disabled={!step} onClick={() => set(step - 1)}>
          Previous
        </button>
        <output>{moves[step]}</output>
        <button disabled={step === 4} onClick={() => set(step + 1)}>
          Next move
        </button>
      </div>
      <p>
        {
          [
            "Watch f2, the square beside the white king.",
            "The f-pawn leaves the diagonal to e1.",
            "Black clears the queen’s path from d8.",
            "The pawn passes g3. White can no longer use it to block the diagonal.",
            "The queen attacks along h4–g3–f2–e1. White cannot block, capture or escape.",
          ][step]
        }
      </p>
    </>
  );
}
export function Lodge({ printer = false }: { printer?: boolean }) {
  const [layer, set] = useState(4),
    [mode, change] = useState("All"),
    [support, allow] = useState(true),
    [held, hold] = useState(true);
  const blocks = [];
  for (let y = 0; y <= 4; y++)
    for (let x = 0; x < 5; x++)
      for (let z = 0; z < 5; z++) {
        if (
          y < 2
            ? (x > 0 && x < 4 && z > 0 && z < 4) || (x === 2 && z === 4)
            : Math.abs(x - 2) !== 4 - y
        )
          continue;
        if (
          (mode === "Single" && y !== layer) ||
          (mode === "Up to" && y > layer)
        )
          continue;
        blocks.push({ x, y, z });
      }
  const wood = blocks.filter((b) => b.y < 2).length;
  return (
    <>
      <div className="controls">
        {["All", "Single", "Up to"].map((m) => (
          <button key={m} aria-pressed={mode === m} onClick={() => change(m)}>
            {m}
          </button>
        ))}
        <label>
          Layer {layer + 1}{" "}
          <input
            type="range"
            min="0"
            max="4"
            value={layer}
            onChange={(e) => {
              set(+e.target.value);
              if (mode === "All") change("Up to");
            }}
          />
        </label>
      </div>
      <div className="lodge">
        <div>
          {blocks.map(({ x, y, z }) => (
            <i
              key={x + "," + y + "," + z}
              style={{
                transform:
                  "translate3d(" +
                  (x - 2) * 32 +
                  "px," +
                  (2 - y) * 32 +
                  "px," +
                  (z - 2) * 32 +
                  "px)",
                background:
                  printer && x === 1 && z === 4 && !y
                    ? "#ffd251"
                    : y < 2
                      ? "#ba794b"
                      : "#3a746a",
              }}
            >
              <b />
              <em />
            </i>
          ))}
        </div>
      </div>
      <p role="status">
        {wood} wall planks · {blocks.length - wood} roof blocks. Carrying 12
        loose planks and 9 in a shulker leaves {Math.max(wood - 21, 0)} wall
        planks to collect for this view.
      </p>
      {printer && (
        <>
          <p>Target · highlighted doorway post on layer 1</p>
          <div className="controls">
            <label>
              <input
                type="checkbox"
                checked={support}
                onChange={() => allow(!support)}
              />{" "}
              Adjacent support
            </label>
            <label>
              <input
                type="checkbox"
                checked={held}
                onChange={() => hold(!held)}
              />{" "}
              Plank selected
            </label>
          </div>
          <output>
            {!wood || (mode === "Single" && layer !== 0)
              ? "Select layer 1"
              : !support
                ? "Needs support"
                : !held
                  ? "Select a plank"
                  : "Ready to place a plank"}
          </output>
        </>
      )}
    </>
  );
}
export function Hearts({ mob }: { mob: boolean }) {
  const [hp, set] = useState(mob ? 32 : 14),
    [gold, bonus] = useState(true),
    [filter, hide] = useState(false);
  const max = mob ? 40 : 20;
  return (
    <>
      <label>
        Health {hp} HP{" "}
        <input
          type="range"
          min="0"
          step="2"
          max={max}
          value={hp}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <div className="controls">
        <label>
          <input type="checkbox" checked={gold} onChange={() => bonus(!gold)} />{" "}
          Absorption
        </label>
        <label>
          <input
            type="checkbox"
            checked={filter}
            onChange={() => hide(!filter)}
          />{" "}
          Hide at full health
        </label>
      </div>
      {filter && hp === max ? (
        "Hidden by filter"
      ) : (
        <>
          <strong>
            {mob ? "Example mob" : "Player"} · {hp}/{max} HP{" "}
            {gold ? "+ 4 absorption" : ""}
          </strong>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(10,1fr)",
              maxWidth: 340,
              fontSize: 24,
            }}
          >
            {Array.from({ length: hp / 2 + (gold ? 2 : 0) }, (_, i) => (
              <span
                aria-hidden
                key={i}
                style={{ color: i < hp / 2 ? "var(--accent)" : "#ca9218" }}
              >
                ♥
              </span>
            ))}
          </div>
        </>
      )}
    </>
  );
}
export function Desk({ id }: { id: number }) {
  const [i, set] = useState(0);
  const states =
    id === 1476800167
      ? [
          "Idle · Start a conversation",
          "Listening · “Open my notes”",
          "Speaking · “Which folder?”",
        ]
      : id === 1463333630
        ? [
            "Claim · The Transformer removed recurrent layers.",
            "Evidence · The abstract describes a model based on attention without recurrence or convolutions.",
            "Vaswani et al. (2017). Attention Is All You Need. arXiv:1706.03762.",
          ]
        : [
            "Target · Untitled document",
            "Review · Insert a new blank layer",
            "Confirmed · New layer added in this simulation",
          ];
  return (
    <>
      <p role="status">{states[i]}</p>
      {id === 1463333630 && (
        <a href="https://arxiv.org/abs/1706.03762">Read the abstract</a>
      )}
      <div className="controls">
        <button onClick={() => set((i + 1) % 3)}>
          {i === 2
            ? "Restart"
            : id === 1466732463 && i === 1
              ? "Confirm simulation"
              : "Continue"}
        </button>
        <button onClick={() => set(0)}>Cancel</button>
      </div>
    </>
  );
}
