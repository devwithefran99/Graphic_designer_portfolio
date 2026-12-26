"use client";

/** Shown when a page can't be loaded, e.g. the database is unreachable. */
export default function ErrorPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-black tracking-tight text-heading">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm leading-6 text-paragraph">
        The page could not be loaded right now. Please try again in a moment.
      </p>
      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-6 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-on-primary transition-colors hover:bg-primary-hover"
      >
        Try again
      </button>
    </div>
  );
}
