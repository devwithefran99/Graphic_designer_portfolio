"use client";

import { useId, useState } from "react";
import { FiTrendingDown, FiTrendingUp } from "react-icons/fi";

const RANGES = [7, 30];

// Days are plain YYYY-MM-DD strings, so format them as UTC to avoid shifting.
const formatDay = (day, options = { day: "numeric", month: "short" }) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    ...options,
  });

const format = (value) => value.toLocaleString("en-US");
const sum = (days, key) => days.reduce((total, day) => total + day[key], 0);

/** Clean, whole-number axis steps: 1, 2, 5, 10, 20, 50… */
function axisTicks(max) {
  const target = Math.max(max, 4) / 4;
  const power = 10 ** Math.floor(Math.log10(target));
  const step = [1, 2, 5, 10]
    .map((factor) => factor * power)
    .find((value) => value >= target);
  const count = Math.ceil(Math.max(max, 4) / step);

  return Array.from({ length: count + 1 }, (_, index) => index * step);
}

/**
 * Smooth line through the points (0-100 on both axes). Monotone, so the curve
 * never dips below zero or rises above a real value between two days.
 */
function smoothPath(points) {
  const slopes = points
    .slice(1)
    .map((point, i) => (point.y - points[i].y) / (point.x - points[i].x));

  const tangents = points.map((_, i) => {
    const before = slopes[i - 1];
    const after = slopes[i];

    if (before === undefined || after === undefined) return before ?? after;
    if (before * after <= 0) return 0;
    return (2 * before * after) / (before + after);
  });

  return points.reduce((path, point, i) => {
    if (i === 0) return `M${point.x},${point.y}`;

    const previous = points[i - 1];
    const third = (point.x - previous.x) / 3;

    return `${path}C${previous.x + third},${
      previous.y + tangents[i - 1] * third
    } ${point.x - third},${point.y - tangents[i] * third} ${point.x},${point.y}`;
  }, "");
}

/** Change against the days just before, or null when they weren't counted. */
function getChange(stats, range) {
  const previous = stats.days.slice(-range * 2, -range);

  if (previous.length < range || !stats.since || stats.since > previous[0].day) {
    return null;
  }

  const before = sum(previous, "visitors");
  if (before === 0) return null;

  const now = sum(stats.days.slice(-range), "visitors");
  return Math.round(((now - before) / before) * 100);
}

function Figure({ label, value, note }) {
  return (
    <div className="min-w-0 sm:border-l sm:border-line sm:pl-5">
      <dt className="text-xs text-paragraph">{label}</dt>
      <dd className="mt-1 text-lg font-bold tracking-tight text-heading sm:text-xl">
        {format(value)}
        {note && (
          <span className="ml-1.5 whitespace-nowrap text-xs font-medium tracking-normal text-paragraph">
            {note}
          </span>
        )}
      </dd>
    </div>
  );
}

export default function VisitorChart({ stats }) {
  const [range, setRange] = useState(7);
  const [active, setActive] = useState(null);
  const gradientId = useId();

  if (!stats) {
    return (
      <section className="rounded-2xl border border-line bg-card p-4 sm:p-6">
        <h2 className="text-base font-bold text-heading">Visitors</h2>
        <p className="mt-3 text-sm text-paragraph">
          Visitor numbers could not be loaded. Refresh the page to try again.
        </p>
      </section>
    );
  }

  const days = stats.days.slice(-range);
  const today = days[days.length - 1];
  const ticks = axisTicks(Math.max(...days.map((day) => day.visitors)));
  const top = ticks[ticks.length - 1];
  const labelEvery = range === 7 ? 1 : 7;
  const best = days.reduce((a, b) => (b.visitors > a.visitors ? b : a));
  const change = getChange(stats, range);

  const points = days.map((day, index) => ({
    x: (index / (days.length - 1)) * 100,
    y: 100 - (day.visitors / top) * 100,
  }));
  const line = smoothPath(points);
  // The marker rests on today and follows the pointer.
  const marker = points[active ?? days.length - 1];
  const selected = active === null ? null : days[active];

  const onPointer = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const position = (event.clientX - box.left) / box.width;
    const index = Math.round(position * (days.length - 1));

    setActive(Math.min(days.length - 1, Math.max(0, index)));
  };

  const onKeyDown = (event) => {
    const last = days.length - 1;
    const current = active ?? last;
    const next = {
      ArrowLeft: Math.max(0, current - 1),
      ArrowRight: Math.min(last, current + 1),
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
  };

  return (
    <section className="min-w-0 rounded-2xl border border-line bg-card bg-gradient-to-b from-primary/[0.07] to-transparent to-60% p-4 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-heading">Visitors</h2>
          <p className="mt-0.5 text-xs text-paragraph">Last {range} days</p>
        </div>

        <div className="flex shrink-0 rounded-full border border-line bg-page p-1">
          {RANGES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={range === value}
              onClick={() => {
                setRange(value);
                setActive(null);
              }}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                range === value
                  ? "bg-primary text-on-primary"
                  : "text-paragraph hover:text-heading"
              }`}
            >
              {value} days
            </button>
          ))}
        </div>
      </div>

      {/* ---------- numbers ---------- */}
      <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-5xl font-extrabold leading-none tracking-tight text-heading sm:text-6xl">
            {format(sum(days, "visitors"))}
          </p>
          {change !== null && (
            <p className="flex items-center gap-1.5 text-xs text-paragraph">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-bold ${
                  change >= 0
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-heading"
                }`}
              >
                {change >= 0 ? (
                  <FiTrendingUp size={13} />
                ) : (
                  <FiTrendingDown size={13} />
                )}
                {change > 0 ? "+" : ""}
                {change}%
              </span>
              vs previous {range} days
            </p>
          )}
        </div>

        <dl className="grid grid-cols-3 gap-3 sm:flex sm:gap-5">
          <Figure label="Today" value={today.visitors} />
          <Figure label="Page views" value={sum(days, "views")} />
          <Figure
            label="Best day"
            value={best.visitors}
            note={best.visitors > 0 ? formatDay(best.day) : null}
          />
        </dl>
      </div>

      {/* ---------- area chart ---------- */}
      <div className="mt-8 flex gap-4">
        <div
          aria-hidden
          className="relative h-48 w-6 shrink-0 text-right text-[11px] tabular-nums text-paragraph sm:h-64"
        >
          {ticks.map((tick) => (
            <span
              key={tick}
              className="absolute right-0 translate-y-1/2 leading-none"
              style={{ bottom: `${(tick / top) * 100}%` }}
            >
              {format(tick)}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1 pr-2">
          <div
            role="group"
            tabIndex={0}
            aria-label={`Visitors per day, last ${range} days. Use the left and right arrow keys to read each day.`}
            onKeyDown={onKeyDown}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) {
                setActive((current) => current ?? days.length - 1);
              }
            }}
            onBlur={() => setActive(null)}
            onPointerMove={onPointer}
            onPointerDown={onPointer}
            onPointerLeave={(event) => {
              // On touch, keep the tapped day open.
              if (event.pointerType === "mouse") setActive(null);
            }}
            className="relative h-48 cursor-crosshair touch-pan-y sm:h-64"
          >
            {ticks.map((tick) => (
              <span
                key={tick}
                aria-hidden
                className={`absolute inset-x-0 h-px ${
                  tick === 0 ? "bg-line" : "bg-line/40"
                }`}
                style={{ bottom: `${(tick / top) * 100}%` }}
              />
            ))}

            {/* key = replay the reveal when the range changes */}
            <svg
              key={range}
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full animate-[chart-reveal_900ms_cubic-bezier(0.22,1,0.36,1)] overflow-visible text-primary"
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${line}L100,100L0,100Z`} fill={`url(#${gradientId})`} />
              <path
                d={line}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {selected && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-px bg-primary/50"
                style={{ left: `${marker.x}%` }}
              />
            )}

            <span
              aria-hidden
              className="pointer-events-none absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary ring-4 ring-primary/25"
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
            />

            {selected && (
              <div
                className="pointer-events-none absolute top-0 z-10 w-32 rounded-xl border border-line bg-page px-3.5 py-2.5 shadow-xl shadow-black/15"
                style={{
                  // Beside the guide line, on whichever side has more room.
                  left:
                    marker.x < 50
                      ? `min(calc(${marker.x}% + 14px), calc(100% - 8rem))`
                      : `max(calc(${marker.x}% - 8rem - 14px), 0px)`,
                }}
              >
                <p className="text-[11px] text-paragraph">
                  {formatDay(selected.day, {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                  })}
                </p>
                <p className="mt-1 text-base font-extrabold leading-tight text-heading">
                  {format(selected.visitors)}{" "}
                  <span className="text-xs font-medium text-paragraph">
                    {selected.visitors === 1 ? "visitor" : "visitors"}
                  </span>
                </p>
                <p className="text-xs text-paragraph">
                  {format(selected.views)}{" "}
                  {selected.views === 1 ? "page view" : "page views"}
                </p>
              </div>
            )}
          </div>

          <div
            aria-hidden
            className="relative mt-4 h-4 text-[11px] text-paragraph"
          >
            {days.map(
              (day, index) =>
                // counted back from today, so today always has a label
                (days.length - 1 - index) % labelEvery === 0 && (
                  <span
                    key={day.day}
                    className={`absolute -translate-x-1/2 whitespace-nowrap ${
                      index === (active ?? days.length - 1)
                        ? "font-bold text-heading"
                        : ""
                    }`}
                    style={{ left: `${points[index].x}%` }}
                  >
                    {range === 7
                      ? formatDay(day.day, { weekday: "short" })
                      : formatDay(day.day)}
                  </span>
                )
            )}
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {selected &&
          `${formatDay(selected.day)}: ${selected.visitors} visitors, ${selected.views} page views`}
      </p>

      <p className="mt-5 text-xs leading-5 text-paragraph">
        {stats.since
          ? `Counting since ${formatDay(stats.since, {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}. `
          : "No visits recorded yet. "}
        Each person counts once per day. Your own visits are skipped while you
        are signed in.
      </p>

      <details className="mt-2 text-xs text-paragraph">
        <summary className="w-fit cursor-pointer py-1 font-semibold text-primary">
          Show as table
        </summary>
        <div className="mt-2 max-h-64 overflow-y-auto">
          <table className="w-full max-w-md text-left tabular-nums">
            <thead>
              <tr className="border-b border-line text-heading">
                <th className="py-2 font-semibold">Day</th>
                <th className="py-2 text-right font-semibold">Visitors</th>
                <th className="py-2 text-right font-semibold">Page views</th>
              </tr>
            </thead>
            <tbody>
              {[...days].reverse().map((day) => (
                <tr key={day.day} className="border-b border-line/40">
                  <td className="py-2">{formatDay(day.day)}</td>
                  <td className="py-2 text-right">{format(day.visitors)}</td>
                  <td className="py-2 text-right">{format(day.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
