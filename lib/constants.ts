type Event = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: Event[] = [
  {
    title: "React Summit 2026",
    image: "/images/event1.png",
    slug: "react-summit-2026",
    location: "Amsterdam, Netherlands",
    date: "Mar 10–12, 2026",
    time: "09:00 – 18:00",
  },
  {
    title: "Next.js Conf 2026",
    image: "/images/event2.png",
    slug: "nextjs-conf-2026",
    location: "San Francisco, CA, USA",
    date: "May 5–6, 2026",
    time: "10:00 – 17:30",
  },
  {
    title: "JSConf US 2026",
    image: "/images/event3.png",
    slug: "jsconf-us-2026",
    location: "Denver, CO, USA",
    date: "Jun 15–17, 2026",
    time: "09:30 – 17:00",
  },
  {
    title: "NodeConf EU 2026",
    image: "/images/event4.png",
    slug: "nodeconf-eu-2026",
    location: "Lisbon, Portugal",
    date: "Apr 21–23, 2026",
    time: "09:00 – 17:00",
  },
  {
    title: "PyCon US 2026",
    image: "/images/event5.png",
    slug: "pycon-us-2026",
    location: "Pittsburgh, PA, USA",
    date: "May 20–28, 2026",
    time: "09:00 – 18:00",
  },
  {
    title: "HackMIT 2026",
    image: "/images/event6.png",
    slug: "hackmit-2026",
    location: "Cambridge, MA, USA",
    date: "Sep 26–27, 2026",
    time: "18:00 – 20:00 (kickoff)",
  },
  {
    title: "Google I/O 2026 (Community Track)",
    image: "/images/event-full.png",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "May 12–14, 2026",
    time: "10:00 – 19:00",
  },
  {
    title: "Open Source Summit 2026",
    image: "/images/event1.png",
    slug: "open-source-summit-2026",
    location: "Berlin, Germany",
    date: "Oct 7–9, 2026",
    time: "09:00 – 17:30",
  },
];
