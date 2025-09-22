import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service – Lodea",
  description: "Conditions and rules for using the Lodea application.",
};

export default function TermsPage() {
  return (
    <div className="min-h-full p-8 sm:p-16 max-w-3xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
          Terms of Service
        </h1>
        <p className="text-sm text-black/60 dark:text-white/60 mt-2">
          Last updated: {new Date().toLocaleDateString("en-US")}
        </p>
      </header>

      <section className="space-y-6 text-black/80 dark:text-white/80">
        <p>
          By using Lodea, you agree to the terms below. Please read these conditions carefully before using the app.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">Scope of Service</h2>
          <p>
            Lodea provides a personal wardrobe assistant to help you digitize your wardrobe and receive outfit suggestions. The service is provided &quot;as is&quot; and may be updated from time to time.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">User Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>You are responsible for keeping your account information secure.</li>
            <li>You must not share unlawful content within the app.</li>
            <li>You agree not to infringe upon the rights of third parties.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Disclaimer</h2>
          <p>
            Lodea does not guarantee that the service will be uninterrupted or error-free. Lodea is not liable for indirect damages arising from the use of the service.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Changes</h2>
          <p>
            These terms may be updated from time to time. Updates take effect once published on this page.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>
            For any questions, contact us at <a className="underline" href="mailto:support@lodea.app">support@lodea.app</a>.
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

