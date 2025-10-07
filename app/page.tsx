import { storeLinks } from "@/constants/storeLinks";

export default function Home() {
  const hasAppStore = Boolean(storeLinks.appStore);
  const hasGooglePlay = Boolean(storeLinks.googlePlay);
  return (
    <div className="min-h-full grid place-items-center p-8 sm:p-20">
      <main className="max-w-3xl text-center flex flex-col items-center gap-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 px-3 py-1 text-xs/5 text-black/70 dark:text-white/70">
          <span className="size-2 rounded-full bg-emerald-500" />
          Coming soon for Android
        </div>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
          Digitize your wardrobe with Lodea,
          <br className="hidden sm:block" />
          discover your best outfit every day
        </h1>
        <p className="text-base sm:text-lg text-black/70 dark:text-white/70 max-w-2xl">
          Lodea is your personal wardrobe assistant that lets you save your
          clothes and recommends smart outfits based on the weather and your
          calendar.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <a
            href={hasAppStore ? storeLinks.appStore : "#"}
            className={`h-12 px-6 rounded-full bg-black text-white dark:bg-white dark:text-black inline-flex items-center justify-center gap-2 transition ${
              hasAppStore
                ? "hover:opacity-90"
                : "opacity-50 pointer-events-none"
            }`}
            aria-label="Download on the App Store"
            aria-disabled={!hasAppStore}
            tabIndex={hasAppStore ? 0 : -1}
            target="_blank"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-5"
              fill="currentColor"
            >
              <path d="M17.564 13.729c-.03-3.008 2.457-4.458 2.57-4.531-1.403-2.05-3.584-2.33-4.356-2.36-1.859-.19-3.628 1.09-4.57 1.09-.96 0-2.404-1.07-3.957-1.04-2.03.03-3.914 1.182-4.96 3-2.12 3.67-.54 9.1 1.52 12.074 1.01 1.45 2.21 3.07 3.79 3.01 1.53-.06 2.11-.98 3.96-.98 1.83 0 2.39.98 3.98.95 1.65-.03 2.7-1.48 3.71-2.94 1.17-1.72 1.65-3.39 1.67-3.48-.04-.02-3.21-1.23-3.26-4.79zM14.63 4.86c.82-1 1.37-2.38 1.22-3.76-1.18.05-2.62.79-3.46 1.78-.76.88-1.43 2.3-1.25 3.65 1.32.1 2.67-.67 3.49-1.67z" />
            </svg>
            App Store
          </a>
          <a
            href={hasGooglePlay ? storeLinks.googlePlay : "#"}
            className={`h-12 px-6 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center gap-2 transition ${
              hasGooglePlay
                ? "hover:bg-black/5 dark:hover:bg-white/10"
                : "opacity-50 pointer-events-none"
            }`}
            aria-label="Get it on Google Play"
            aria-disabled={!hasGooglePlay}
            tabIndex={hasGooglePlay ? 0 : -1}
            target="_blank"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              className="size-5"
              fill="currentColor"
            >
              <path d="M1.5 2.933v18.134c0 .59.64.96 1.148.66l11.016-6.404-12.164-7.07a.75.75 0 0 0-.5-.125zm13.053 11.36 3.797 2.207c.59.343 1.334-.082 1.334-.76V8.26c0-.678-.745-1.103-1.334-.76l-3.797 2.208-2.243 1.304zm-1.04-.604-11.82 6.872 8.495-9.816zM3.693 2.273l9.82 11.331 2.095-1.217-10.84-9.05c-.45-.376-1.075.136-.775.936z" />
            </svg>
            Google Play
          </a>
        </div>
      </main>
    </div>
  );
}
