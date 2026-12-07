import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PrayerCardReader } from "@/components/prayer-cards/PrayerCardReader";
import { LittleFlowerSurprise } from "@/components/prayer-cards/little-flower/LittleFlowerSurprise";
import styles from "@/components/prayer-cards/prayer-cards.module.css";
import { getPrayerCardCollection, prayerCardCollections } from "@/content/prayer-cards/collections";

type CollectionPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return prayerCardCollections.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const collection = getPrayerCardCollection((await params).slug);
  if (!collection) notFound();

  const title = `${collection.title} Prayer Cards`;
  const artwork = collection.artwork.find(({ id }) => id === collection.defaultArtworkId) ?? collection.artwork[0];
  return {
    title,
    description: collection.description,
    openGraph: {
      title: `${title} | Walk the Rosary`,
      description: collection.description,
      images: [{
        url: new URL(artwork.imagePath, "https://walktherosary.vercel.app/"),
        width: artwork.width,
        height: artwork.height,
        alt: `${artwork.alt} ${artwork.credit}. ${artwork.license}.`,
      }],
    },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const collection = getPrayerCardCollection((await params).slug);
  if (!collection) notFound();

  return (
    <div className={styles.shell} data-theme={collection.theme}>
      <div className={styles.container}>
        <header className={styles.collectionHeader}>
          <Link className={styles.backLink} href="/prayer-cards"><span aria-hidden="true">← </span>Prayer Cards</Link>
          {collection.slug === "st-therese-of-lisieux" ? (
            <div className="flex items-center gap-2 sm:gap-4">
              <h1>{collection.title}</h1>
              <LittleFlowerSurprise />
            </div>
          ) : (
            <h1>{collection.title}</h1>
          )}
          {collection.religiousTitle ? <p className={styles.religiousTitle}>{collection.religiousTitle}</p> : null}
          <p className={styles.intro}>{collection.description}</p>
          {collection.facts ? (
            <dl className={styles.facts}>
              {collection.facts.map(({ label, value }) => (
                <div key={label}><dt className="sr-only">{label}</dt><dd>{label === "Feast day" ? "Feast day " : ""}{value}</dd></div>
              ))}
            </dl>
          ) : null}
        </header>
        <PrayerCardReader key={collection.slug} collection={collection} />
        {collection.education.length ? (
          <section className={styles.education} aria-labelledby="prayer-card-education">
            <h2 id="prayer-card-education">Learn about this devotion</h2>
            {collection.education.map(({ question, answer }) => (
              <details className={styles.disclosure} key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
            {collection.furtherReading ? <p><a href={collection.furtherReading.href}>{collection.furtherReading.label}</a></p> : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}
