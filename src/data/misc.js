// Misc posts: conference trips, talks, experiences and photos.
// Each post gets a card on /misc and its own page at /misc/<slug>.
//
// To add a post, copy the template below to the TOP of the `posts` list and fill it in.
// Put its photos in public/images/misc/<slug>/ and refer to them as '/images/misc/<slug>/photo.jpg'.
//
//   {
//     slug: 'my-trip-2026',             // URL: /misc/my-trip-2026 (lowercase, hyphens, unique)
//     title: 'My Trip 2026 @ Somewhere',
//     date: '2026-12-01',               // YYYY-MM-DD, posts are sorted newest first
//     location: 'City, Country',        // optional
//     tags: ['conference', 'talk'],     // optional
//     cover: '/images/misc/my-trip-2026/cover.jpg', // optional, shown on the card and at the top
//     excerpt: 'One sentence shown on the Misc listing.',
//     body: [
//       'A plain string is a paragraph. **bold** and [links](https://example.com) work.',
//       { heading: 'A section heading' },
//       { image: '/images/misc/my-trip-2026/1.jpg', caption: 'Optional caption' },
//       { gallery: ['/images/misc/my-trip-2026/2.jpg', '/images/misc/my-trip-2026/3.jpg'] },
//       { quote: 'A quote or highlight.' },
//     ],
//   },

export const posts = [
  {
    slug: "indics-2026",
    title: "ACM IndiCS Seminar 2026 @ Infosys Mangalore",
    date: "2026-12-09",
    location: "Infosys Mangalore campus, India",
    tags: ["seminar", "ACM IndiCS"],
    cover: "/images/indics-2026/1.jpg",
    excerpt:
      "Four days of talks and discussions on designing private and secure systems for humans, plus an evening at the beach.",
    body: [
      "From 6 to 9 December 2026 I attended the **ACM IndiCS Seminar** on designing private and secure systems for humans, hosted at the Infosys Mangalore campus. The seminar brought together researchers working on usable security and privacy for talks, interactive sessions and group discussions.",
      {
        image: "/images/indics-2026/1.jpg",
        caption: "Group photo of the seminar participants",
      },
      { heading: "Talks and discussions" },
      "Alongside the talks, we were split into small groups to brainstorm open problems. Each group came up with its own research questions, which we plan to carry forward in the coming days, whether as a new tool, a grant proposal or a paper.",
      {
        gallery: [
          "/images/indics-2026/2.jpg",
          "/images/indics-2026/3.jpg",
          "/images/indics-2026/4.jpg",
        ],
        caption: "Session, talks and group discussions",
      },
      { heading: "Evening at the Panambur beach" },
      "After the sessions we headed out to visit a temple, and ended the day watching the sunset at Panambur Beach.",
      { image: "/images/indics-2026/5.jpg", caption: "Beach excursion" },
      { heading: "Heading back to Kolkata" },
      "The return journey was fun too: lots of waiting at the airport, good food at the lounge, and plenty of laughs. With Christmas around the corner, there are many more memories to make.",
      {
        gallery: [
          "/images/indics-2026/8.jpg",
          "/images/indics-2026/6.jpg",
          "/images/indics-2026/7.jpg",
        ],
        caption: "Some fun time at the airport along the way back to Kolkata",
      },
    ],
  },
  {
    slug: "asiaccs-2026",
    title: "Organizing ACM AsiaCCS 2026",
    date: "2026-06-05",
    location: "The Chancery Pavilion, Bangalore, India",
    tags: ["conference", "ACM AsiaCCS", "organizing-committee"],
    cover: "/images/asiaccs-2026/3.jpg",
    excerpt:
      "A behind-the-scenes look at helping organize ACM AsiaCCS 2026, one of the major security conferences in Asia.",
    body: [
      "**ACM AsiaCCS** (the ACM Asia Conference on Computer and Communications Security) is one of the leading security conferences in Asia, bringing together researchers from academia and industry to present work across systems, network, software and usable security and privacy. The 2026 edition was a few packed days of paper sessions, keynotes and workshops.",
      { image: "/images/asiaccs-2026/3.jpg", caption: "At ACM AsiaCCS 2026" },

      "This year I served on the **organizing committee**, my first time seeing a major security conference from the other side. That meant weeks of planning before the event, and then making sure everything ran smoothly for speakers and attendees once it began.",
      {
        gallery: ["/images/asiaccs-2026/4.jpg", "/images/asiaccs-2026/5.jpg", "/images/asiaccs-2026/7.jpeg"],
        caption: "Sessions, keynotes and the venue",
      },

      "Most of my time went into **heading the student volunteer team**: planning shifts, assigning people to registration, session rooms and help desks, and being the go-to person whenever something needed fixing on the spot. Coordinating a large team across parallel sessions taught me a lot about planning and staying calm under pressure, and the volunteers were fantastic throughout.",
      {
        image: "/images/asiaccs-2026/1.jpg",
        caption: "The organizing team and volunteers",
      },
      "A big thank you to the organizing team and every volunteer who made it happen. I'm proud to have been a small part of it!",
      { image: "/images/asiaccs-2026/8.jpg", caption: "My organizing committee badge" },

    ],
  },
];
// Newest first.
export const sortedPosts = [...posts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// '2025-08-15' -> { day: '15', month: 'Aug', year: '2025' }. Done by hand so the
// prerendered HTML and the browser always agree.
export function dateParts(iso) {
  const [year, month, day] = iso.split("-");
  return { day, month: MONTHS[Number(month) - 1], year };
}

export const formatDate = (iso) => {
  const { day, month, year } = dateParts(iso);
  return `${day} ${month} ${year}`;
};
