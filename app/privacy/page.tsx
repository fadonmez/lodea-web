import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy – Lodea",
  description:
    "How Lodea processes, stores, and protects user data.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-full p-8 sm:p-16 max-w-3xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Privacy Policy
        </h1>
        <p className="text-sm text-black/60 dark:text-white/60 mt-2">
          Last updated: {new Date().toLocaleDateString("en-US")}
        </p>
      </header>

      <section className="space-y-6 text-black/80 dark:text-white/80">
        <p>
          We value your privacy. This page explains what data we collect, how we use it,
          and your rights regarding your personal information.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">Data We Collect</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Account information (name, email, etc.)</li>
            <li>In-app content (clothing photos, tags, and notes)</li>
            <li>Device and usage information (cookies and analytics)</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">How We Use Data</h2>
          <p>
            We use data to provide personalized outfit suggestions, improve the
            experience, and ensure security. We do not share data with third parties
            except where required by law.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
          <p>
            You have the right to access, correct, delete, and restrict processing of
            your data. Contact us to exercise these rights.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>
            For privacy-related questions, email us at <a className="underline" href="mailto:support@lodea.app">support@lodea.app</a>.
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

