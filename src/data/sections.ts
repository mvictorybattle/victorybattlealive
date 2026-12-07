// Each section's pictures come from images/<slug>/ in this repository:
//   banner.webp is the hero banner, logo.webp (if there) sits on the right of it,
//   and each gallery is a subfolder (images/<slug>/<gallery folder>/).
// scripts/prepare-images.mjs makes these from the original photos.
// The words below came from the old WordPress site (victorybattlealive.com/events/).
// Edit them here to change what the site shows.

export type Section = {
  slug: string;
  title: string;
  /** Small label above the title, e.g. the kind of event. */
  eyebrow?: string;
  text?: string[];
  link?: { href: string; label: string };
  quote?: { text: string[]; by: string };
  /** Galleries shown under the text, each from images/<slug>/<folder>/. A label shows above it. */
  galleries?: { folder: string; label?: string }[];
  /** YouTube videos: a large feature, then a grid of smaller ones. `start` is in seconds. */
  videos?: { feature?: Video; grid?: Video[] };
};

export type Video = { id: string; title: string; start?: number };

export const tagline = "Together Through Arts, Cultural & Wellness Events";

export const intro =
  "Nothing beats the satisfaction of witnessing the final moments of a well-executed event. After all of the unseen tasks that went into creating a memorable event, I consider what laid the groundwork for the audience’s wonderful experience. It began with an audience that feels included in the moment rather than just witnessing it. Their involvement in the experience provides them with something to remember. It raises awareness of one’s greater potential and how to integrate their discovery with those around them.";

/** Token of Gratitude now has its own page (src/pages/token-of-gratitude.astro), which shows these
 * videos and the main gallery. Home and Now show a banner leading to it instead. */
export const tokenOfGratitude: Section = {
  slug: "token-of-gratitude",
  title: "Token of Gratitude",
  eyebrow: "Current",
  text: [
    "Take a moment to reflect with a hot cup of cacao in the palms of your hands. Feel its warmth as you breathe in deep. Be still. And as you breathe out, give yourself the freedom to release your grievances and make room for gratitude. Do it now. Do what brings you joy.",
  ],
  // The kit/ and cacao/ photos stay in images/token-of-gratitude/ for the Now page's ceremony section later.
  galleries: [{ folder: "gallery" }],
  videos: {
    feature: { id: "B5DajzwXDl0", title: "Opening Token of Gratitude" },
    grid: [
      { id: "SBZkXn8dROM", title: "Mom" },
      { id: "qoYrdZ0IZ_w", title: "Auntie Jean" },
      { id: "VnFceeMo6Ug", title: "Dad" },
      { id: "EV9XQ2T5WGw", title: "Mohit" },
      { id: "4wL30IgkZ4w", title: "Joy" },
    ],
  },
};

const hideas: Section = {
  slug: "hideas",
  title: "Hideas",
  eyebrow: "Latest events",
  text: [
    "After having so many great events in Toronto, Hideas has relocated to British Columbia and looks forward to delivering events to the good people of Kelowna, Vernon, Kamloops, Vancouver and Lake Country. Check out Hideas for my latest events.",
  ],
  link: { href: "https://hideas.ca", label: "Visit Hideas" },
};

export const home: Section[] = [{ ...hideas, eyebrow: "Current" }];

export const now: Section[] = [hideas];

export const highlights: Section[] = [
  {
    slug: "artery",
    title: "Artery",
    eyebrow: "Past events",
    text: [
      "Prior to the pandemic, I started planning smaller, more intimate events outside of large venue spaces. In 2018, I joined Artery, an event production platform, and began hosting events in my Toronto loft studio. Prior to all in-person events being cancelled due to lockdowns in 2020, Artery chose me to be their Event Ambassador, which allowed me to host events in other people’s spaces.",
    ],
  },
  {
    slug: "field-trip",
    title: "The Field Trip Program",
    eyebrow: "Team building & corporate events",
    text: [
      "My love for muddy obstacle course races like Tough Mudder inspired the creation of The Field Trip Program, which took place inside a massive indoor obstacle course called Pursuit OCR.",
      "The Field Trip Program was given residence within the awe-inspiring 10,000 square foot space before the building was torn down for condo development. My corporate team building programme stripped away participants’ titles and seniority, introducing them to new forms of communication as they raced through Pursuit OCR’s obstacle course.",
      "All levels and abilities were accommodated so that everyone felt truly part of the programme. By the end of the event, the participants had a new understanding of their higher potential and how to apply their abilities in their position.",
    ],
  },
  {
    slug: "camp-pursuit",
    title: "Camp Pursuit",
    eyebrow: "Youth events & programming",
    text: [
      "I had the pleasure of running my own summer camp programme at Pursuit OCR during the summer of 2017. Every day was jam-packed with creativity, physical activity, and games. Camp Pursuit OCR was also a hit with private and city camps throughout the GTA. Every day I welcomed busloads of kids that lined the street outside of Camp Pursuit.",
      "Every week, the kids at Camp Pursuit produced a full-length feature video. Their new communication and production skills were put to the challenge with an end-of-week film screening.",
    ],
    quote: {
      text: [
        "Working with Victory Battle for our programming at Pursuit OCR has been a great experience from start to finish. Victory’s attentiveness is equalled only by the relentless energy he brings to everything he does. Victory was tasked with creating engaging programming for both our corporate field trip program and our kids summer camp. Given that both demographics couldn’t be more different, it was remarkable that Victory was able to create programs that were entertaining and educational for both but still spoke to the ethos of our facility. Not only did he ensure that every guest for both groups was provided with curated activities, he was also able to weave those activities into a larger cohesive experience for the group.",
        "Coupled with his unique knowledge of fitness and audio/visual expertise, he was also able to capture those experiences for each group so everyone had something to take away with them. The kids news portion of the kids camp programming was a highlight for all of them that I’m sure will be cherished. We will engage Victory’s services again in the future as soon as the opportunity presents itself.",
      ],
      by: "Wil Mclean, Owner of Pursuit OCR",
    },
    videos: { feature: { id: "YAlbrlWEmQg", title: "Camp Pursuit" } },
  },
  {
    slug: "boobyball",
    title: "Live Charity Broadcasting: Booby Ball at Rebel Nightclub",
    eyebrow: "Charity events · Support in the fight against breast cancer",
    text: [
      "The first ever broadcast of the 2018 Booby Ball To Fight Breast Cancer went live without a hitch after a tumultuous afternoon of troubleshooting IP networks and problem solving audio / video channels. I co-hosted the entire hour-long broadcast with nearly a dozen guest speakers. As each guest speaker discussed their personal journeys, I managed the graphics and media files associated with each segment. Working under pressure seems to bring out the best in me.",
    ],
    videos: { feature: { id: "4WlAimkoJCQ", title: "Booby Ball live broadcast", start: 68 } },
  },
  {
    slug: "dance-on-cancer",
    title: "Dance On Cancer’s Grave",
    eyebrow: "Charity events · Relay For Life team",
    text: [
      "Shortly after my dear friend Danielle passed from her long battle with breast cancer, I formed my first Relay For Life team in her honour. I created a campaign for our pledge drive called “Dance On Cancer’s Grave” using my passion for event planning and my social media skills. The idea was inspired by a series of dance videos performed by people who have been affected by or lost someone to cancer. Each video began with a brief cancer prevention tip, followed by a dance from one of our special guests.",
      "The pledge drive concluded with an event at Revival Nightclub featuring celebrity guests and performers. Our team was recognised as one of the top five pledge drive campaigns in the Greater Toronto Area. Not bad for our first time.",
    ],
    videos: { feature: { id: "unmg1U-T7Gk", title: "Dance On Cancer’s Grave", start: 38 } },
  },
  {
    slug: "union-summer",
    title: "Toronto’s Union Station Pedestrian Terrace Launch",
    eyebrow: "Special event & presentation",
    text: [
      "To commemorate the opening of the new Union Station Pedestrian Terrace, BaAM media commissioned me to host an hour-long programme on the TD stage several days a week. In order to drive traffic to my show, I also created media content for their social media accounts.",
      "The theme was fitness and health. It had to be entertaining and informative in order to quickly capture an audience’s attention and create an experience. I drew volunteers from the captivated audience seated around a small table facing the event stage. One such demonstration, The One Minute Push Up, demonstrated that you could complete a difficult exercise using only your body weight… and one single rep.",
    ],
  },
  {
    slug: "soho-house",
    title: "Soho House",
    eyebrow: "Pop-up gym programming",
    text: [
      "Toronto’s most well-known private social club makes no concessions to their reputation. I was honoured to be asked to design a series of unique group fitness classes for their pop-up gym. Because this gym was only temporary, I’d have to make them exciting quickly. I created several Soho House exclusive group fitness programmes, including Varsity Allstars (HIIT Cardio), Pause (Breath Work), and Prison Break, a strength training programme based on body weight resistance exercises commonly used in jail. These classes drew on my extensive experience instructing large group fitness classes, certifying new group instructors, and delivering fitness trends workshops to my colleagues.",
    ],
  },
  {
    slug: "live-stream",
    title: "Live Streaming & Broadcasting",
    eyebrow: "Multimedia",
    text: [
      "I’ve always been fascinated by new innovations and technology that make professional-level programming accessible to anyone willing to learn it. With each advancement in multimedia technology, there is a new cost reduction and a better approach to its execution. I am able to engage complex multimedia systems in my personal studio or on location to reach a larger audience.",
    ],
  },
];

/** Short names for the jump buttons on the Highlights page. */
export const shortNames: Record<string, string> = {
  artery: "Artery",
  "field-trip": "Field Trip",
  "camp-pursuit": "Camp Pursuit",
  boobyball: "Booby Ball",
  "dance-on-cancer": "Dance On Cancer’s Grave",
  "union-summer": "Union Station",
  "soho-house": "Soho House",
  "live-stream": "Live Streaming",
};
