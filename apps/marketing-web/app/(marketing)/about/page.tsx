/**
 * About page — placeholder for marketing site.
 * @module @agrag-labs/marketing-web
 */
import { getBrandConfig } from "@/lib/brand";

export default function AboutPage() {
  const brand = getBrandConfig();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-24">
      <section className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          About {brand.serviceName}
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">{brand.description}</p>
        {brand.supportEmail && (
          <p className="mt-4 text-sm text-gray-500">
            Contact us at{" "}
            <a href={`mailto:${brand.supportEmail}`} className="text-blue-600 hover:underline">
              {brand.supportEmail}
            </a>
          </p>
        )}
      </section>
    </main>
  );
}
