/**
 * Every fact about the church shown on this site lives here.
 * Sources: unitedchurchhamburg.com (2019/2020) and the church's banner visible in its own photos.
 * Nothing here is invented: where the church has not yet provided information, the value is `null`
 * and the site shows a neutral "to follow" note instead. See docs/QUESTIONS.md.
 */

export const church = {
  name: "United Church of God",
  /** As written on the church's banner. */
  fullName: "United Church of God International, Grace Arena Hamburg",
  shortName: "Grace Arena Hamburg",
  place: "Grace Arena · Hamburg",
  /**
   * The public address of this site: used for link previews (WhatsApp, Facebook), the canonical
   * address, the sitemap and search results. Set NEXT_PUBLIC_SITE_URL when the site moves to the
   * church's own domain (unitedchurchhamburg.com still serves the old WordPress site).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://unitedchurchhamburg.netlify.app").replace(/\/$/, ""),
  description:
    "United Church of God, Grace Arena Hamburg: a Christian church in Hamburg committed to making disciples of all nations, that Christ might have the pre-eminence in all things.",

  address: {
    street: "Osterrade 12",
    city: "Hamburg",
    country: "Germany",
    postcode: null as string | null,
  },
  transit: {
    stop: "BG Klinikum Boberg",
    buses: ["12", "29", "134", "534", "X32", "X80"],
    walk: "5 min on foot",
  },
  /** Not published by the church yet. */
  serviceTimes: null as { day: string; time: string; label: string }[] | null,
  email: null as string | null,
  phone: null as string | null,
  social: [] as { label: string; href: string }[],

  pastor: { name: "Pastor S. Enofe" },

  /**
   * Legal details for the Impressum (§ 5 DDG) and privacy policy. Only the church can supply these;
   * while they are null the pages show "[wird ergänzt]".
   */
  legal: {
    /** Legal name of the body running the site, e.g. the registered association (e.V.). */
    name: null as string | null,
    /** Person(s) authorised to represent it (e.g. the board). */
    representedBy: null as string | null,
    /** If registered: court and number, e.g. "Amtsgericht Hamburg, VR 12345". */
    register: null as string | null,
    /** Person responsible for the content (§ 18 Abs. 2 MStV), with address. */
    contentResponsible: null as string | null,
  },
} as const;

export const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Osterrade 12, Hamburg")}`;

export const vision = {
  verse: "That He might have the pre-eminence in all things.",
  reference: "Colossians 1:18",
  statement: "God desires to give His Son pre-eminence in all things. This purpose of God for His Son is also the Vision for the Church.",
  values: [
    { key: "A", title: "Loving Him", text: "Loving Him with all our heart, soul, mind and strength." },
    { key: "B", title: "Being transformed", text: "Being transformed more and more into His image." },
    { key: "C", title: "Witnessing", text: "Witnessing for Him through our lifestyle and words." },
    { key: "D", title: "Working together", text: "Working together with Him to build His church." },
  ],
} as const;

export const mission = {
  heading: "Our mission and our goal",
  verse: "All authority has been given to Me in heaven and on earth. Go therefore and make disciples of all nations.",
  reference: "Matthew 28:18–19",
  statement:
    "We are committed to the Great Commission to make disciples of all nations. That involves leading people to Christ by the testimony of our life and words, integrating them into the fellowship of His church and helping them to grow into spiritual maturity. In addition we join with others in helping take the gospel to all nations.",
  /** The statement above, in its own four movements (the church's words, not new ones). */
  steps: [
    { title: "Leading people to Christ", text: "By the testimony of our life and words." },
    { title: "Integrating them into fellowship", text: "Into the fellowship of His church." },
    { title: "Growing into maturity", text: "Helping them to grow into spiritual maturity." },
    { title: "To all nations", text: "Joining with others in helping take the gospel to all nations." },
  ],
} as const;

export const faith = {
  verse:
    "There is one body and one Spirit, just as also you were called in one hope of your calling; one Lord, one faith, one baptism; one God and Father of all, who is over all and through all and in all.",
  reference: "Ephesians 4:4–6",
  beliefs: [
    "The Lord Jesus Christ, who truly is the Son of God, was born of a virgin, lived without sin and died on the cross as an atonement for sin. He rose from the dead, ascended into heaven and will return to earth again to take the saints home.",
    "There is one God, who exists in three persons: Father, Son, and the Holy Spirit.",
    "That Jesus is Lord in heaven, on earth and in hell.",
  ],
} as const;

/**
 * "Man's Greatest Need (Salvation)" by Pastor S. Enofe, from the church's home page.
 * Wording kept; only spelling and punctuation corrected (e.g. Savour → Saviour, Damination → Damnation).
 */
export const goodNews = {
  title: "Man’s greatest need",
  subtitle: "Salvation",
  intro:
    "Salvation is an act of saving or being saved from harm or loss. It means being saved, that is, deliverance from the power and penalty of sin, and being saved into eternal rest in the glory of God to reign with Him for ever.",
  sections: [
    {
      heading: "What is salvation?",
      paragraphs: [
        "Salvation is an act of saving or being saved from harm or loss. It means being saved, that is, deliverance from the power and penalty of sin, and being saved into eternal rest in the glory of God to reign with Him for ever.",
      ],
    },
    {
      heading: "Why do men need to be saved?",
      paragraphs: [
        "The Bible states that all have sinned and come short of the glory of God (Romans 3:23). This is an inheritance we got from our Adamic nature, which by consequence is death (Romans 6:23a). For what is man’s advantage if he gain the whole world, and lose himself, or be cast away? (Luke 9:25).",
        "Man could be tempted to think of the material satisfaction, I mean all that makes man enjoy or feel fulfilled or have the sense of belonging, having earthly things like houses, varieties of model dresses, having the latest cars, and other pleasurable things. Note that God is not against you enjoying your life, looking good and living the very best of your life. God’s wish is that you be prosperous and be in good health as your soul prospereth. Amen!",
        "Friends, you can see that our good God is highly concerned about the spiritual and physical well-being of His creations.",
      ],
    },
    {
      heading: "The way out of damnation",
      paragraphs: [
        "There is therefore now no condemnation to them which are in Christ Jesus, who walk not after the flesh, but after the Spirit. For the law of the Spirit of life in Christ Jesus hath made me free from the law of sin and death (Romans 8:1–2).",
      ],
    },
  ],
  reasons: [
    { title: "To be free from condemnation", ref: "Romans 8:1" },
    { title: "Peace with our Creator", text: "God will keep you in perfect peace, whose mind is stayed on Him.", ref: "Isaiah 26:3" },
    { title: "Eternal life", text: "Life without an end.", ref: "John 3:16" },
  ],
  closing: [
    "My beloved friends, know that there is no shortcut to salvation, for the word of God declares: “Neither is there salvation in any other: for there is none other name under heaven given among men, whereby we must be saved”, but the name Jesus. Amen.",
    "The big question asked from generation to generation has not changed. Have you received the Lord Jesus into your heart as your Lord and personal Saviour? If not, now is the moment you can’t afford to miss. Make no delay, for a minute may be too late.",
  ],
  prayer:
    "Lord Jesus, I acknowledge I have no right to be called your child. I deeply regret my past deeds and I come to you, Lord, today, confessing and repenting of all I have ever done, that you forgive me all my sins. I believe you died and rose again for me, and I am ready and willing to accept you into my heart as my Lord and my Saviour. Thank you, Lord, for accepting me. Amen!",
  signoff: ["God richly bless you,", "In His vineyard,"],
  author: "Pastor S. Enofe",
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/good-news", label: "The Good News" },
  { href: "/community", label: "Community" },
  { href: "/visit", label: "Visit" },
] as const;
