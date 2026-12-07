import type { Metadata } from "next";
import Link from "next/link";
import { PrayerCardArtwork } from "@/components/prayer-cards/PrayerCardArtwork";
import styles from "@/components/prayer-cards/prayer-cards.module.css";
import { prayerCardCollections } from "@/content/prayer-cards/collections";
import { prayerCardHref } from "@/lib/prayer-cards/selection";

const description = "Discover Catholic prayers and sacred art from the Carmelite tradition, with St. Thérèse of Lisieux and St. John of the Cross.";

export const metadata: Metadata = {
  title: "Prayer Cards",
  description,
  openGraph: { title: "Prayer Cards | Walk the Rosary", description },
};

export default function PrayerCardsPage() {
  return (
    <div className={styles.shell}>
      <div className={styles.container}>
        <header className={styles.libraryHeader}>
          <h1>Prayer Cards</h1>
          <p>Discover Catholic prayers and devotions for daily life. Find a quiet moment to pray, learn from the saints, and grow closer to Christ.</p>
        </header>
        <ul className={styles.libraryList}>
          {prayerCardCollections.map((collection) => {
            const artwork = collection.artwork.find(({ id }) => id === collection.defaultArtworkId) ?? collection.artwork[0];
            return (
              <li key={collection.slug} className={styles.libraryEntry} data-theme={collection.theme}>
                <div className={styles.libraryArt}>
                  <PrayerCardArtwork artwork={artwork} sizes="(max-width: 639px) 120px, (max-width: 767px) 152px, 184px" />
                </div>
                <div className={styles.libraryCopy}>
                  {collection.subtitle ? <p className={styles.kicker}>{collection.subtitle}</p> : null}
                  <h2>{collection.title}</h2>
                  <p>{collection.description}</p>
                  <Link
                    aria-label={`View prayer cards for ${collection.title}`}
                    className={styles.primaryLink}
                    href={prayerCardHref(collection.slug)}
                  >
                    View prayer cards <span aria-hidden="true">→</span>
                  </Link>
                  <p className={styles.libraryCredit}>
                    {artwork.sources[0] ? <a href={artwork.sources[0].href}>{artwork.credit}</a> : artwork.credit}
                    {artwork.year ? `, ${artwork.year}` : ""} · {artwork.licenseUrl ? <a href={artwork.licenseUrl}>{artwork.license}</a> : artwork.license}.
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
