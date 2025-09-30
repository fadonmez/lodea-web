import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support – Lodea",
  description: "Get support for Lodea and contact our team for assistance.",
};

export default function SupportPage() {
  return (
    <div className="min-h-full p-8 sm:p-16 max-w-2xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Support
        </h1>
        <p className="text-sm text-black/60 dark:text-white/60 mt-2">
          We&rsquo;re here to help with any questions or issues regarding Lodea.
        </p>
      </header>

      <section className="space-y-6 text-black/80 dark:text-white/80">
        <div>
          <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
          <p>
            Reach our support team at
            <a className="underline ml-1" href="mailto:lodeaapp@gmail.com">
              lodeaapp@gmail.com
            </a>
            . We&rsquo;ll get back to you as soon as possible.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Helpful Resources</h2>
          <p>
            Check our{" "}
            <Link className="underline" href="/privacy">
              Privacy
            </Link>{" "}
            and{" "}
            <Link className="underline" href="/terms">
              Terms
            </Link>{" "}
            pages for policy details.
          </p>
        </div>
      </section>

      <footer className="mt-10">
        <Link href="/" className="text-sm underline">
          Back to home
        </Link>
      </footer>
    </div>
  );
}
