import type { PrayerCardCollection } from "@/lib/prayer-cards/types";

const livingFlame = {
  publication: "The Living Flame of Love, with His Letters, Poems, and Minor Writings",
  author: "St. John of the Cross",
  translator: "David Lewis",
  publisher: "Thomas Baker, London",
  year: 1919,
  rights: "us-public-domain" as const,
  rightsNote: "Public domain in the United States.",
};

export const stJohnOfTheCross = {
  slug: "st-john-of-the-cross",
  title: "St. John of the Cross",
  subtitle: "The Mystical Doctor",
  description: "Pray with a Carmelite priest and mystic whose writings help us seek God in silence, trust, and love.",
  facts: [
    { label: "Life", value: "1542–1591" },
    { label: "Feast day", value: "December 14" },
    { label: "Title", value: "Doctor of the Church" },
  ],
  theme: "carmelite",
  defaultArtworkId: "carmelite-portrait-1892",
  defaultPrayerId: "prayer-of-the-enamoured-soul",
  artwork: [
    {
      id: "carmelite-portrait-1892",
      title: "St. John of the Cross",
      credit: "Frontispiece published by H. Oudin, Paris",
      year: 1892,
      imagePath: "/prayer-cards/st-john-of-the-cross/carmelite-portrait-1892.jpg",
      width: 1248,
      height: 1874,
      alt: "St. John in a Carmelite habit with a crucifix and book, illuminated by a shaft of light.",
      rights: "us-public-domain",
      license: "Public domain in the United States",
      sources: [
        { label: "Wikimedia Commons source record", href: "https://commons.wikimedia.org/wiki/File:Vie_et_oeuvres_spirituelles_de_Saint_Jean_de_la_Croix_(1892)_(14772548182).jpg" },
        { label: "Vie et œuvres spirituelles de Saint Jean de la Croix", href: "https://archive.org/details/vieetoeuvresspir01john" },
      ],
      modifications: "Source JPEG retained without edits.",
    },
    {
      id: "vision-la-fosse",
      title: "The Vision of St. John of the Cross",
      credit: "Charles de la Fosse, The Metropolitan Museum of Art",
      imagePath: "/prayer-cards/st-john-of-the-cross/vision-la-fosse.jpg",
      width: 2814,
      height: 3825,
      alt: "A chalk drawing of St. John kneeling before a vision of Christ carrying the cross.",
      rights: "cc0",
      license: "Public domain (CC0)",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      sources: [
        { label: "The Met collection record", href: "https://www.metmuseum.org/art/collection/search/337511" },
      ],
      modifications: "The Met's open-access JPEG retained without edits.",
    },
  ],
  prayers: [
    {
      id: "prayer-of-the-enamoured-soul",
      title: "Prayer of the Enamoured Soul",
      description: "A prayer of surrender to God's will and trust in his mercy.",
      paragraphs: [
        "O Lord God, my Love, if Thou art still mindful of my sins, and wilt not grant my petitions, Thy will be done, for that is my chief desire. Show Thou Thy goodness and mercy, and Thou shalt be known by them. If it be that Thou art waiting for my good works that in them Thou mayest grant my petition, do Thou give them and work them in me: send also the penalties which Thou wilt accept, and do Thou inflict them. But if Thou art not waiting for my good works; what art Thou waiting for, O most merciful Lord? why tarriest Thou? For if at last it must be grace and mercy, for which I pray in Thy Son, do Thou accept my worthless offering, according to Thy will, and give me this good also according to Thy will. O Lord Almighty, my spirit has fainted within me because it has forgotten to feed upon Thee. I knew Thee not, O my Lord, when I went after vanity.",
        "Who can free himself from base and mean ways, if Thou, O my God, wilt not lift him up to Thee in pure love? Thou hastenest joyfully and lovingly, O Lord, to raise up him who has offended Thee, but I make no haste to honour and raise him up who has offended me. How shall a man raise himself up to Thee, for he is born and bred in misery, if Thou wilt not lift him up with the hand that made him? O Lord Almighty, if the shadow of the power of Thy justice in earthly sovereigns who govern and rule the nations can do so much, what cannot Thy almighty justice do, dealing with the just man and the sinner?",
        "O Lord my God, Thou art not estranged from him who does not estrange himself from Thee. How is it that men say Thou art absent? O Lord my God, who is there that seeks Thee in pure and true love, who does not find thee to be the joy of His will? It is Thou who art the first to show Thyself, going forth to meet those who desire to meet Thee. Thou wilt not take away from me, O my God, what Thou hast once given me in Thy only begotten Son Jesus Christ, in Whom Thou hast given me all I desire. I will therefore rejoice, Thou wilt not tarry if I wait for Thee. Wait in hope then, O my soul, for from henceforth thou mayest love God in thy heart.",
        "The heavens are mine, the earth is mine, and the nations are mine: mine are the just, and the sinners are mine: mine are the angels, and the Mother of God; all things are mine, God Himself is mine and for me, because Christ is mine, and all for me. What dost thou then ask for, what dost thou seek for, O my soul? All is thine, all is for thee; do not take less, nor rest with the crumbs which fall from the table of Thy Father. Go forth and exult in thy glory, hide thyself in it, and rejoice, and thou shalt obtain all the desires of thy heart.",
        "O sweetest love of God, too little known; he who has found Thee is at rest; let everything change, O my God, that we may rest in Thee. Everywhere with Thee, O my God, everywhere all things with Thee as I wish. O my Love, all for Thee, nothing for me: nothing for Thee, everything for me. All sweetness and delight for Thee, none for me: all bitterness and trouble for me, none for Thee. O my God, how sweet to me Thy presence, who art the sovereign Good. I will draw near to Thee in silence, and will uncover Thy feet, that it may please Thee to unite me to Thyself, making my soul Thy bride: I will rejoice in nothing till I am in Thine arms. O Lord, I beseech Thee, leave me not for a moment, because I know not the value of my soul.",
      ],
      source: {
        ...livingFlame,
        printedPages: "248–250",
        url: "https://restorationchristianculture.org/wp-content/uploads/living-flame.pdf#page=304",
      },
    },
    {
      id: "prayer-for-light-and-love",
      title: "Prayer for Light and Love",
      description: "A prayer for words that help others, and for the grace to follow Jesus.",
      paragraphs: [
        "O my God, sweetness and joy of my heart, behold how my soul for love of Thee will occupy itself with these maxims of love and light. For though the words thereof are mine, I have not the meaning and the power, and these are more pleasing to Thee than the language and the knowledge thereof. Nevertheless, O Lord, it may be that some may be drawn by them to serve and love Thee, and profit where I fail: that will be a consolation to me, if through me Thou shalt find in others what Thou canst not find in me. O my Lord, Thou lovest discretion, and light, but love, more than all the other operations of the soul; so then let these maxims furnish discretion to the wayfarer, enlighten him by the way, and supply him with motives of love for his journey. Away, then, with the rhetoric of the world, sounding words and the dry eloquence of human wisdom, weak and delusive, never pleasing unto Thee. Let us speak to the heart words flowing with sweetness and love, and such as Thou delightest in. Thou wilt be pleased herein, O my God, and it may be that Thou wilt also remove the hindrance and the stones of stumbling from before many souls who fall through ignorance, and who for want of light wander out of the right way, though they think they are walking in it, and following in all things in the footsteps of Thy most sweet Son Jesus Christ our Lord, and imitating Him in their life, state, and virtues according to the rule of detachment and poverty of spirit. But, O Father of mercy, do Thou give us this grace, for without Thee, O Lord, we shall do nothing.",
      ],
      source: {
        ...livingFlame,
        printedPages: "185–186",
        url: "https://restorationchristianculture.org/wp-content/uploads/living-flame.pdf#page=241",
        note: "The complete prologue to Spiritual Maxims, given a descriptive title here.",
      },
    },
  ],
  education: [
    {
      question: "Who was St. John of the Cross?",
      answer: "John was a Spanish Carmelite priest who worked with St. Teresa of Ávila to renew their order. Their reform emphasized quiet prayer, simplicity, and life in community. The Church honors him as a Doctor of the Church for his teaching on prayer and union with God.",
    },
    {
      question: "What is he known for?",
      answer: "Known as the Mystical Doctor, John wrote poems and guides about how God's love changes a person. In The Living Flame of Love, he uses the image of fire to describe the Holy Spirit warming and transforming the heart.",
    },
    {
      question: "What is the dark night?",
      answer: "John uses the image of night for a spiritual purification in which God loosens the attachments that keep us from loving freely. Prayer may feel dry or unfamiliar during this process. Its purpose is deeper faith and union with God. A period of sadness or distress alone does not tell us that we are experiencing what John describes.",
    },
    {
      question: "Why do Catholics ask saints to pray for them?",
      answer: "Catholics worship God alone. Asking for a saint's intercession means asking that saint to pray to God for us, as we might ask a friend to pray for us. The two prayers on this card were written by John and are addressed directly to God.",
    },
    {
      question: "Can non-Catholics use these prayer cards?",
      answer: "Yes. You are welcome to read slowly, pray the words that speak to you, or sit quietly with one line.",
    },
  ],
  furtherReading: {
    label: "Read Pope Benedict XVI on St. John of the Cross",
    href: "https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20110216.html",
  },
} satisfies PrayerCardCollection;
