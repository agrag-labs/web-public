/**
 * Pricing page — placeholder for marketing site.
 * @module @agrag-labs/marketing-web
 */
import { getBrandConfig } from "@/lib/brand";

export default function PricingPage() {
  const brand = getBrandConfig();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-24">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">Pricing</h1>
        <p className="mt-4 text-lg text-gray-600">
          Simple, transparent pricing for {brand.serviceName}.
        </p>
        <p className="mt-8 text-sm text-gray-500">Plans coming soon.</p>
      </section>
    </main>
  );
}
