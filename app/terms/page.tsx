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
          By using Lodea, you agree to the terms below. Please review these conditions carefully, as they describe your rights and responsibilities when accessing the service.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">Scope of Service</h2>
          <p>
            Lodea provides a wardrobe management application that lets you digitize clothing items, generate outfit suggestions, and plan looks around weather and calendar events. The service is provided &ldquo;as is&rdquo; and may evolve with feature updates or improvements.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">User Responsibilities</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Maintain accurate account information and protect your login credentials.</li>
            <li>Ensure that content you upload, including wardrobe photos, does not infringe the rights of others or violate applicable laws.</li>
            <li>Use Lodea in accordance with these terms and refrain from interfering with or disrupting the service.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">User Content and Photo Storage</h2>
          <p>
            Photos and wardrobe data you upload remain your content. You grant Lodea a limited license to store and process this content solely to operate core features. We do not sell or share your photos with third parties, and access is restricted to the in-app experiences you initiate.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Account Deletion and Data Retention</h2>
          <p>
            You may remove individual wardrobe items, including associated images, directly within the app at any time. If you request to close your account, we delete personal information and content that is not essential to maintain system integrity, retaining only minimal records that are required for legal, tax, or fraud-prevention purposes.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Subscriptions and Billing</h2>
          <p>
            Lodea offers subscription plans priced at USD&nbsp;7.99 per month and USD&nbsp;59.99 per year. Subscriptions renew automatically unless canceled before the end of the current billing period. By subscribing, you authorize recurring charges and agree to comply with the payment terms provided by our billing partners.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Disclaimer</h2>
          <p>
            We strive to deliver a reliable service but cannot guarantee uninterrupted availability or error-free operation. Lodea and its affiliates are not liable for indirect, incidental, or consequential damages arising from your use of the app, to the fullest extent permitted by law.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Changes</h2>
          <p>
            We may update these terms periodically. Material changes take effect once posted on this page, and continued use after an update constitutes acceptance of the revised terms.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>
            For questions about these terms, email us at <a className="underline" href="mailto:lodeaapp@gmail.com">lodeaapp@gmail.com</a>.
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

