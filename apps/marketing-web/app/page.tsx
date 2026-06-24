/**
 * Landing page — brand-neutral hero section.
 * @module @agrag-labs/marketing-web
 */
import { getBrandConfig } from "@/lib/brand";

export default function HomePage() {
  const brand = getBrandConfig();
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-24">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          {brand.serviceName}
        </h1>
        <p className="mt-6 text-xl leading-8 text-gray-600">{brand.tagline}</p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="/pricing"
            className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Get Started
          </a>
          <a
            href="/about"
            className="text-sm font-semibold leading-6 text-gray-900 hover:text-gray-700"
          >
            Learn more <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
