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
          We value your privacy. This policy explains what data we collect, how we use it,
          and the choices available to you as a Lodea user.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">Data We Collect</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Account details such as your name, email address, and profile preferences.</li>
            <li>In-app content including clothing photos, tags, wardrobe metadata, and style notes.</li>
            <li>Device identifiers, usage analytics, and diagnostic information used to maintain the service.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">How We Use Data</h2>
          <p>
            We process your data to deliver personalized outfit recommendations, tailor weather and calendar insights, and provide core functionality. Aggregated analytics help us improve reliability and performance. We only disclose information when required to comply with legal obligations or to protect the rights and safety of users.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Photo Storage and Sharing</h2>
          <p>
            Wardrobe photos you upload are stored securely within Lodea&rsquo;s infrastructure. They are never sold or shared with third parties, and access is limited to the features you enable within the app.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Managing Your Data</h2>
          <p>
            You can delete individual wardrobe items, including photos, directly from the app at any time. When you request full account deletion, we remove personal information and content that is not essential for system continuity, retaining only minimal records required for fraud prevention, tax, and legal compliance.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Subscriptions and Billing</h2>
          <p>
            Lodea offers subscription plans at USD&nbsp;7.99 per month and USD&nbsp;59.99 per year. We process payment information securely through our billing partners and keep transaction records only as long as necessary for invoicing, dispute resolution, and regulatory requirements.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
          <p>
            You have the right to access, correct, download, or restrict processing of your personal data. Contact us to initiate any of these requests, and we will respond within a reasonable timeframe.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>
            For privacy questions or requests, email us at <a className="underline" href="mailto:lodeaapp@gmail.com">lodeaapp@gmail.com</a>.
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

