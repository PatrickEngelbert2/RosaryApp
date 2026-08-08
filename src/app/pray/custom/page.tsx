import { Suspense } from "react";
import { PrayRosaryClient } from "@/components/rosary/PrayRosaryClient";

export default function CustomPrayPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
      <header className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-gold-500">
          Pray the Rosary
        </p>
        <h1 className="mt-2 text-3xl font-bold text-blue-900">
          Follow a built-in Rosary or a saved guide
        </h1>
        <p className="mt-3 leading-7 text-slate-700">
          Today&apos;s traditional mystery set is selected automatically. You can also choose any
          other mystery set or a guide you have saved.
        </p>
      </header>
      <Suspense
        fallback={
          <p className="rounded-lg border border-blue-900/10 bg-white p-4 text-slate-700 shadow-sm">
            Loading prayer guide...
          </p>
        }
      >
        <PrayRosaryClient />
      </Suspense>
    </div>
  );
}
