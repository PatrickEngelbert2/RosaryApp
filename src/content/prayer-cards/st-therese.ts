import type { PrayerCardCollection } from "@/lib/prayer-cards/types";

const novena = {
  publication: "A Novena to the Little Flower: St. Therese of the Child Jesus and of the Holy Face",
  author: "Rev. Edward F. Garesché, S.J.",
  publisher: "Diederich-Schaefer Co., Milwaukee",
  year: 1925,
  url: "https://distantreader.org/stacks/pamphlets/pdf/005457174.pdf",
  rights: "us-public-domain" as const,
  rightsNote: "Public domain in the United States.",
};

export const stTherese = {
  slug: "st-therese-of-lisieux",
  title: "St. Thérèse of Lisieux",
  subtitle: "The Little Flower",
  religiousTitle: "St. Thérèse of the Child Jesus and the Holy Face",
  description: "Bring an intention to prayer with the Little Flower, a French Carmelite who found a path to holiness in small acts of love and trust in God.",
  facts: [
    { label: "Life", value: "1873–1897" },
    { label: "Feast day", value: "October 1" },
    { label: "Titles", value: "Doctor of the Church · Patroness of the missions" },
  ],
  theme: "rose",
  defaultArtworkId: "mehoffer-1929",
  defaultPrayerId: "traditional-prayer",
  artwork: [
    {
      id: "mehoffer-1929",
      title: "St. Thérèse of Lisieux",
      credit: "Józef Mehoffer; photograph by Ablakok",
      year: 1929,
      imagePath: "/prayer-cards/st-therese/mehoffer-1929.jpg",
      width: 2336,
      height: 3480,
      alt: "Józef Mehoffer’s painting of St. Thérèse lifting roses toward a crucifix, surrounded by angels.",
      rights: "cc-by-sa-4.0",
      license: "Creative Commons Attribution-ShareAlike 4.0 International",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sources: [
        { label: "Wikimedia Commons source record", href: "https://commons.wikimedia.org/wiki/File:J%C3%B3zef_Mehoffer_-_%C5%9Awi%C4%99ta_Teresa_z_Lisieux.jpg" },
        { label: "Ablakok on Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/User:Ablakok" },
      ],
      modifications: "Original JPEG retained. Web delivery uses resized, compressed copies with the full composition preserved.",
    },
    {
      id: "historical-1915",
      title: "The Little Flower",
      credit: "P. J. Kenedy & Sons, via Project Gutenberg",
      year: 1915,
      imagePath: "/prayer-cards/st-therese/historical-1915.jpg",
      width: 1024,
      height: 1317,
      alt: "Historical sepia devotional portrait of Thérèse holding roses and a crucifix.",
      rights: "us-public-domain",
      license: "Public domain in the United States",
      sources: [
        { label: "Thoughts of the Servant of God, Thérèse of the Child Jesus; The Little Flower of Jesus", href: "https://www.gutenberg.org/ebooks/72720" },
        { label: "Library of Congress record", href: "https://lccn.loc.gov/16002159" },
      ],
      modifications: "Project Gutenberg’s portrait JPEG retained. Web delivery uses proportional resizing and compression.",
    },
    {
      id: "heavenly-roses",
      title: "Heavenly Roses",
      credit: "Walk the Rosary",
      imagePath: "/prayer-cards/st-therese/heavenly-roses.png",
      width: 1122,
      height: 1402,
      alt: "Devotional illustration of St. Thérèse holding a crucifix and pink and ivory roses, with a luminous halo and falling petals.",
      rights: "ai-generated",
      license: "Original AI-generated devotional artwork for Walk the Rosary, supplied by Patrick Engelbert",
      sources: [],
      modifications: "Supplied PNG retained. Web delivery uses proportional resizing and compression.",
    },
  ],
  prayers: [
    {
      id: "traditional-prayer",
      title: "Traditional Prayer to the Little Flower",
      description: "For a personal intention and the intercession of Our Lady.",
      paragraphs: [
        "O little Therese of the Child Jesus, who during thy short life on earth became a mirror of angelic purity, of love strong as death, and of whole-hearted abandonment to God, now that thou rejoicest in the reward of thy virtues, cast a glance of pity on me as I leave all things in thy hands. Make my troubles thine own—speak a word for me to our Lady Immaculate, whose flower of special love thou wert—to that Queen of heaven “who smiled on thee at the dawn of life.” Beg her as Queen of the Heart of Jesus to obtain for me by her powerful intercession, the grace I yearn for so ardently at this moment, and that she join with it a blessing that may strengthen me during life, defend me at the hour of death, and lead me straight on to a happy eternity.",
      ],
      afterPrayer: { text: "Continue with the Hail Holy Queen", href: "/prayers#hail-holy-queen" },
      source: { ...novena, printedPages: "38–39" },
    },
    {
      id: "love-of-god",
      title: "Prayer for the Love of God",
      description: "To grow in love of God and let that love guide everyday actions.",
      paragraphs: [
        "Flower of fervor and love, dear St. Therese, of the Child Jesus and the Holy Face, we beseech you with the most yearning desire to have pity on us and by your intercession enkindle in our hearts a pure love of God like to your own. Help us to realize how good God is in Himself and how worthy of all our love. Lift our minds above the sordid things of earth to contemplate the beauty of Jesus, the amiableness of His Sacred Heart, His immense love which makes Him grieve that we love Him so little in return. Remind us often to repeat an act of the pure love of God, saying with all our hearts, “My God, I love you above all things for Your own sake, because You are infinitely worthy of all my love; and I am sorry for all my sins for the love of You.” Make this love the inspiration of our slightest actions, the ruling motive of our lives and help us, in imitation of your example, to teach this love to the entire world.",
        "Ask for us also, we pray, the favors which each one wishes personally to obtain through this holy novena. Amen.",
      ],
      source: { ...novena, printedPages: "35", note: "Concluding prayer for the ninth day of the novena." },
    },
    {
      id: "spiritual-blessings",
      title: "Prayer to the Little Flower for Spiritual Blessings",
      description: "For the Church, its missions, and the grace to practice the Little Way.",
      paragraphs: [
        "Dear Little Flower of Jesus, St. Therese of the Child Jesus and of the Holy Face, behold us here gathered together to render thanks to God for the sublime and heavenly favors which He has poured down upon you and for the mighty power which He has given you to obtain from His goodness a shower of roses to cast upon mankind.",
        "We rejoice that God has so evidently heard your sublime and trusting prayer that you might spend your eternity in doing good upon earth. We ardently desire to partake in the spiritual blessings which the Sacred Heart of Jesus has designed to give to the world through your intercession.",
        "We hope, through this novena, not only to obtain for ourselves the special favors we ask, but to gain for the entire Church, for its priests, for our parish, and all parishes, for all dioceses throughout the world, for all Catholic good works, and for the entire Catholic faithful and particularly for those for whom we wish especially to pray, a shower of graces and blessings through your holy and powerful intercession",
        "We desire to obtain also the conversion of sinners, the prosperity and progress of the Catholic missions, the success of the lay apostolate, union and cooperation among Catholic societies and good works, the growth of Catholic literature and all that may help for the conversion and sanctification of the entire world. Teach us your little way, of love, intention and desire, your art of appealing to the Sacred Heart of Jesus through little offerings and sacrifices, made with great love, and your entire conformity to the will of God. Whatever is wanting to our poor prayers during this novena, do You supply it from the exhaustless treasuries of the merits of Jesus and of Mary and of the angels and saints in heaven. Amen.",
      ],
      source: { ...novena, printedPages: "14–17", note: "The prayer continues across the illustration on page 16." },
    },
  ],
  education: [
    {
      question: "Who was St. Thérèse?",
      answer: "Thérèse Martin entered the Carmelite convent in Lisieux, France, at fifteen and died at twenty-four. The Church named her a Doctor of the Church in recognition of what her teaching offers Christians everywhere. She is also a patroness of the missions, which she supported through prayer.",
    },
    {
      question: "What is the Little Way?",
      answer: "The Little Way begins with trusting God’s merciful love. It means accepting our smallness and letting love shape ordinary things, such as doing an unnoticed task or treating a difficult person with patience.",
    },
    {
      question: "Why is she associated with roses?",
      answer: "Thérèse wanted to spend her heaven doing good on earth. The traditional image of a shower of roses expresses the graces people ask for through her prayers. A physical rose is neither required nor a guarantee that a request has been answered.",
    },
    {
      question: "Why do Catholics ask saints to pray for them?",
      answer: "Catholics worship God alone. Asking a saint to intercede means asking that saint to pray to God for us, much as we ask a friend to pray for us.",
    },
    {
      question: "Can non-Catholics use these prayer cards?",
      answer: "Yes. You are welcome to read, learn, or pray as you feel comfortable. You can also take a quiet moment to bring your intention directly to God.",
    },
  ],
  furtherReading: {
    label: "Read Pope Francis on St. Thérèse’s Little Way",
    href: "https://www.vatican.va/content/francesco/en/apost_exhortations/documents/20231015-santateresa-delbambinogesu.html",
  },
} satisfies PrayerCardCollection;
