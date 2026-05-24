import { business } from "./business";

export interface NavLink {
  name: string;
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

export interface Contributor {
  slug: string;
  name: string;
  role: string;
  region: string;
  bio: string;
  bioLong: string[];
  image: ImageRef;
  works: { title: string; year: string; format: string }[];
  links: { label: string; href: string }[];
}

export interface CatalogueItem {
  catalog: string;
  title: string;
  author: string;
  format: string;
  edition: string;
  year: string;
  blurb: string;
  cover: ImageRef;
}

export interface JournalIssue {
  number: string;
  season: string;
  title: string;
  contributors: string[];
  available: boolean;
}

export interface ResidencyOption {
  value: string;
  label: string;
  description: string;
}

export interface SiteContent {
  nav: {
    links: NavLink[];
    cta: NavLink;
  };
  hero: {
    catalogMark: string;
    foreword: string;
    headline: string[];
    sublede: string;
    callouts: { label: string; value: string }[];
    image: ImageRef;
  };
  manifesto: {
    section: string;
    heading: string;
    body: string[];
    marginalia: { note: string; cite: string }[];
  };
  catalogue: {
    section: string;
    heading: string;
    intro: string;
    items: CatalogueItem[];
  };
  contributors: {
    section: string;
    heading: string;
    intro: string;
    people: Contributor[];
  };
  journal: {
    section: string;
    heading: string;
    intro: string;
    issues: JournalIssue[];
  };
  residency: {
    section: string;
    heading: string;
    intro: string;
    benefits: string[];
    options: ResidencyOption[];
  };
  letters: {
    section: string;
    heading: string;
    intro: string;
  };
  faq: {
    heading: string;
    items: { question: string; answer: string }[];
  };
  footer: {
    copyright: string;
    statement: string;
    links: NavLink[];
  };
  metadata: {
    title: string;
    description: string;
    ogImage: string;
  };
}

export const content: SiteContent = {
  nav: {
    links: [
      { name: "Manifesto", href: "#manifesto" },
      { name: "Catalogue", href: "#catalogue" },
      { name: "Contributors", href: "#contributors" },
      { name: "Journal", href: "#journal" },
      { name: "Residency", href: "#residency" },
    ],
    cta: { name: "Correspondence", href: "#letters" },
  },

  hero: {
    catalogMark: "Cat. No. 042 / MMXXVI",
    foreword: "Foreword",
    headline: ["Books worth", "their", "margins."],
    sublede:
      "An independent press in lower Manhattan. We make limited editions, host writing residencies, and publish a quarterly journal for readers who underline.",
    callouts: [
      { label: "Founded", value: "MMXIX" },
      { label: "Editions / yr", value: "9" },
      { label: "Residents", value: "12" },
      { label: "Readers", value: "4,200" },
    ],
    image: {
      src: "/images/hero.jpg",
      alt: "A reader holding open a hardcover book beside a desk lamp in a quiet room.",
    },
  },

  manifesto: {
    section: "§ I",
    heading: "A press in the slow tradition.",
    body: [
      "Vellum publishes nine titles a year. Not ninety. Each book is set by hand in the typographer's room above the shop on Hudson Street, printed on uncoated cream stock, and stitched in signatures of sixteen. The covers are debossed. The paper is heavy.",
      "We believe in the marginal. The note pencilled in the gutter, the corner folded down at 3 a.m., the underline that returns to you years later in a different room. The book is not finished when it leaves the press — it is finished when it has been read.",
      "Twice a year we open the residency, four weeks above the shop with a key to the library and dinner with the editors on Thursdays. We expect very little. We pay attention.",
    ],
    marginalia: [
      {
        note: "Set in Caslon, printed letterpress, bound in cloth.",
        cite: "Production notes, Cat. 041",
      },
      {
        note: "The reading room opens at noon on weekdays. Tea is on the table.",
        cite: "House notice, 142 Hudson",
      },
    ],
  },

  catalogue: {
    section: "§ II",
    heading: "Recent editions.",
    intro:
      "Limited editions of 500 to 1,200 copies. Each one numbered, signed where the author was willing, and shipped in cream wrap with the catalogue card slipped inside.",
    items: [
      {
        catalog: "041",
        title: "The Long Afternoon",
        author: "Helen Briar",
        format: "Hardcover · cloth",
        edition: "ed. of 800",
        year: "2026",
        blurb:
          "Nine essays on attention, the slow hour, and the difficulty of sitting still in a room with one chair.",
        cover: {
          src: "/images/cat-01.jpg",
          alt: "A clothbound hardcover book photographed in warm afternoon light.",
        },
      },
      {
        catalog: "040",
        title: "Inland",
        author: "Ana Kovach",
        format: "Paperback · French fold",
        edition: "ed. of 1,200",
        year: "2026",
        blurb:
          "A novel in fourteen letters from the dry side of the mountains, written across one long winter on a borrowed table.",
        cover: {
          src: "/images/cat-02.jpg",
          alt: "A paperback book resting on a wooden table beside a folded napkin.",
        },
      },
      {
        catalog: "039",
        title: "Marginalia: Vol. III",
        author: "ed. Theo Marin",
        format: "Quarterly anthology",
        edition: "ed. of 500",
        year: "2025",
        blurb:
          "Sixty-four pieces of writing in the margins. Annotations, errata, footnotes, asides — collected from a year of reading.",
        cover: {
          src: "/images/cat-03.jpg",
          alt: "A stack of slim cream-colored paperback journals.",
        },
      },
      {
        catalog: "038",
        title: "The Hour Before the Hour",
        author: "Otto Sand",
        format: "Hardcover · debossed",
        edition: "ed. of 600",
        year: "2025",
        blurb:
          "Poems written between five and six in the morning across a single calendar year. Set in 11 pt Bembo on Mohawk superfine.",
        cover: {
          src: "/images/cat-04.jpg",
          alt: "A hardcover poetry collection on a wooden writing desk.",
        },
      },
      {
        catalog: "037",
        title: "A Field Guide to the Edges",
        author: "Beatrice Akram",
        format: "Paperback · gatefold",
        edition: "ed. of 1,000",
        year: "2025",
        blurb:
          "Six walks along the unimproved coastline of the lower 48, with maps drawn the morning after each one was taken.",
        cover: {
          src: "/images/cat-05.jpg",
          alt: "An open paperback with hand-drawn coastline maps.",
        },
      },
      {
        catalog: "036",
        title: "Lighthouse Inventory",
        author: "Pál Renner",
        format: "Hardcover · slipcased",
        edition: "ed. of 400",
        year: "2025",
        blurb:
          "An inventory, room by room, of a lighthouse keeper's cottage on the easternmost point of the country.",
        cover: {
          src: "/images/cat-06.jpg",
          alt: "A slipcased hardcover book photographed against a cream background.",
        },
      },
    ],
  },

  contributors: {
    section: "§ III",
    heading: "Editors & contributors.",
    intro:
      "The small standing staff and the wider circle of writers and translators who keep the press alive. Click any portrait for the full biography and a reading list.",
    people: [
      {
        slug: "theo-marin",
        name: "Theo Marin",
        role: "Editor in Chief",
        region: "New York",
        bio:
          "Founding editor. Sets type by hand on Tuesdays. Reads everything submitted.",
        bioLong: [
          "Founded Vellum in 2019 after seven years at a larger trade house, with the founding belief that publishing fewer books better was the only honest answer to a glutted shelf.",
          "Edits two to three titles a year and the quarterly anthology Marginalia. Teaches a workshop on close reading at the New School every other spring.",
          "Sets type by hand on Tuesday afternoons. Will answer any letter, eventually, posted to the shop on Hudson Street.",
        ],
        image: {
          src: "/images/person-01.jpg",
          alt: "Editorial portrait of a person in dark turtleneck with a stack of books behind.",
        },
        works: [
          { title: "Marginalia: Vol. III (editor)", year: "2025", format: "Anthology" },
          { title: "On the Long Sentence", year: "2024", format: "Essay" },
          { title: "Letters from the Reading Room", year: "2023", format: "Pamphlet" },
        ],
        links: [
          { label: "Email", href: "mailto:theo@vellum.palmstreetweb.design" },
          { label: "Substack", href: "https://vellumpress.substack.com" },
        ],
      },
      {
        slug: "anya-bell",
        name: "Anya Bell",
        role: "Managing Editor",
        region: "Brooklyn",
        bio:
          "Manages the line. Translates from the Czech. Believes in the long footnote.",
        bioLong: [
          "Joined the press in 2021 as managing editor. Runs the production schedule and the printer relationships in Hudson, Verona, and Reykjavík.",
          "Translates from the Czech and the Slovak. Two of those translations sit in the recent catalogue. A third is at the binder now.",
          "Maintains the press's reading list of long footnotes. Will hand it to anyone who asks in person at the shop.",
        ],
        image: {
          src: "/images/person-02.jpg",
          alt: "Editorial portrait of a person in a knit sweater holding a manuscript.",
        },
        works: [
          { title: "Inland (translation)", year: "2026", format: "Novel" },
          { title: "The Bone Reader (translation)", year: "2024", format: "Stories" },
          { title: "On Footnotes", year: "2023", format: "Pamphlet" },
        ],
        links: [
          { label: "Email", href: "mailto:anya@vellum.palmstreetweb.design" },
          { label: "Reading list", href: "#letters" },
        ],
      },
      {
        slug: "ines-cardoza",
        name: "Inés Cardoza",
        role: "Designer & Compositor",
        region: "Mexico City",
        bio:
          "Designs every book and the journal. Insists on cream stock. Owns the only Vandercook.",
        bioLong: [
          "Designs every cover and interior the press has ever published. Joined as a freelance compositor in 2020 and refused to leave.",
          "Studied typography in Den Haag and has been quietly arguing about cream paper ever since. The argument has, so far, been winning.",
          "Operates the Vandercook proofing press on the second floor on Saturdays. Visitors welcome, by appointment.",
        ],
        image: {
          src: "/images/person-03.jpg",
          alt: "Editorial portrait of a person beside a vintage letterpress.",
        },
        works: [
          { title: "Catalogue 036–041 (design)", year: "2024–2026", format: "Series" },
          { title: "On the Page Before the Page", year: "2024", format: "Essay" },
          { title: "Vellum Spec Sheet", year: "Standing", format: "Pamphlet" },
        ],
        links: [
          { label: "Email", href: "mailto:ines@vellum.palmstreetweb.design" },
          { label: "Instagram", href: "https://instagram.com/vellumpress" },
        ],
      },
      {
        slug: "marcus-okafor",
        name: "Marcus Okafor",
        role: "Contributing Editor",
        region: "Lisbon",
        bio:
          "Lives abroad. Edits the long essays. Visits the shop in October.",
        bioLong: [
          "Came to Vellum from a small literary magazine in Lagos. Stayed for the long essays.",
          "Lives in Lisbon, edits across time zones, and reads everything in airports. Visits the shop in October each year for the autumn cycle.",
          "Believes the essay is the most underrated form in English. Has been at work on a book about it since 2022.",
        ],
        image: {
          src: "/images/person-04.jpg",
          alt: "Editorial portrait of a person against a soft warm wall.",
        },
        works: [
          { title: "Letters to a Younger Essay", year: "2025", format: "Long essay" },
          { title: "The Form of the Form", year: "2024", format: "Essay" },
        ],
        links: [
          { label: "Email", href: "mailto:marcus@vellum.palmstreetweb.design" },
        ],
      },
      {
        slug: "beatrice-akram",
        name: "Beatrice Akram",
        role: "Author in Residence",
        region: "Maine · NYC",
        bio:
          "Fall 2025 resident. Wrote A Field Guide to the Edges on the second floor.",
        bioLong: [
          "Author of A Field Guide to the Edges, the fall 2025 hardcover. Walked six unimproved coastlines for the book and drew the maps the following morning.",
          "Spent the fall of 2025 in the press residency, working on the second floor of the shop. The maps for the book were drawn there.",
          "Returns to teach the December seminar on long-form nonfiction.",
        ],
        image: {
          src: "/images/person-05.jpg",
          alt: "Editorial portrait of a person beside a sketch of a coastline.",
        },
        works: [
          { title: "A Field Guide to the Edges", year: "2025", format: "Paperback" },
          { title: "Two Long Walks", year: "2022", format: "Pamphlet" },
        ],
        links: [
          { label: "Email", href: "mailto:beatrice@vellum.palmstreetweb.design" },
        ],
      },
    ],
  },

  journal: {
    section: "§ IV",
    heading: "The quarterly journal.",
    intro:
      "Marginalia is the quarterly anthology of writing in the margins. Annotations, errata, footnotes, the small thing said in passing. Four issues a year, posted with the spring, summer, autumn, and winter editions.",
    issues: [
      {
        number: "Vol. III · Iss. 04",
        season: "Winter 2025",
        title: "On the Quiet Page",
        contributors: ["H. Briar", "M. Okafor", "B. Akram", "P. Renner"],
        available: true,
      },
      {
        number: "Vol. III · Iss. 03",
        season: "Autumn 2025",
        title: "Errata: a kind of love",
        contributors: ["A. Bell", "T. Marin", "O. Sand"],
        available: true,
      },
      {
        number: "Vol. III · Iss. 02",
        season: "Summer 2025",
        title: "The Long Footnote",
        contributors: ["A. Kovach", "I. Cardoza", "B. Akram"],
        available: true,
      },
      {
        number: "Vol. III · Iss. 01",
        season: "Spring 2025",
        title: "Notes Toward an Edition",
        contributors: ["T. Marin", "A. Bell", "M. Okafor"],
        available: false,
      },
    ],
  },

  residency: {
    section: "§ V",
    heading: "Apply for the residency.",
    intro:
      "Four weeks above the shop. A small bedroom, a writing room with a long oak table, a key to the library, and dinner with the editors on Thursdays. We open two cycles a year — autumn and spring.",
    benefits: [
      "Four weeks at 142 Hudson Street",
      "Stipend of $2,400 and a complete set of the recent catalogue",
      "Access to the Vandercook proofing press on Saturdays",
      "A final reading at the shop, if you would like one",
    ],
    options: [
      {
        value: "autumn-2026",
        label: "Autumn cycle · Sep 14 – Oct 11, 2026",
        description: "Applications open through May 31. Reading committee replies in July.",
      },
      {
        value: "spring-2027",
        label: "Spring cycle · Feb 1 – Feb 28, 2027",
        description: "Applications open Sep 1 – Oct 31, 2026. Reading committee replies in December.",
      },
      {
        value: "autumn-2027",
        label: "Autumn cycle · Sep 13 – Oct 10, 2027",
        description: "Applications open Mar 1 – May 31, 2027. Reading committee replies in July.",
      },
    ],
  },

  letters: {
    section: "§ VI",
    heading: "Stay in correspondence.",
    intro:
      "Once a month we send a letter. New editions, the residency calendar, the reading list, the occasional pencilled note from the editor. Nothing else.",
  },

  faq: {
    heading: "Frequently asked.",
    items: [
      {
        question: "How do I order an edition from the catalogue?",
        answer:
          "Write to the shop at correspondence@vellum.palmstreetweb.design with the catalogue number and a mailing address. We confirm by return post and invoice on shipment. International orders are welcome and ship within five business days.",
      },
      {
        question: "Is the shop open to visitors?",
        answer:
          "The reading room at 142 Hudson Street is open Tuesday through Saturday, noon to six. Tea is on the table. The Vandercook proofing press on the second floor can be visited Saturdays by appointment.",
      },
      {
        question: "Do you accept unsolicited manuscripts?",
        answer:
          "We read open submissions in May and November. A short letter and the first twenty pages, in any format, posted or emailed to submissions@vellum.palmstreetweb.design. Replies within sixty days.",
      },
      {
        question: "How is the journal different from the residency?",
        answer:
          "The journal, Marginalia, is the quarterly anthology — open to outside contributors and posted four times a year. The residency is the four-week stay above the shop, twice a year, with a stipend and a final reading. They are not connected; you may apply to either or both.",
      },
    ],
  },

  footer: {
    copyright: `© MMXIX — MMXXVI · ${business.name}, an independent press.`,
    statement:
      "Set in Fraunces and Inter. Printed letterpress where we can, offset where we cannot.",
    links: [
      { name: "Privacy", href: "#privacy" },
      { name: "Terms", href: "#terms" },
      { name: "Colophon", href: "#colophon" },
    ],
  },

  metadata: {
    title: `${business.name} — An independent press for limited editions`,
    description:
      "Vellum is an independent press in lower Manhattan. Limited hardcover editions, a writing residency above the shop, and the quarterly journal of attentive reading.",
    ogImage: "/opengraph-image",
  },
};
