export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string; // human readable
  time: string; // human readable
}

// Realistic upcoming or popular developer events with matching images under public/images
export const events: Event[] = [
  {
    title: "React Conf 2026",
    image: "/images/event1.png",
    slug: "react-conf-2026",
    location: "San Francisco, CA, USA",
    date: "March 18-19, 2026",
    time: "All day",
  },
  {
    title: "PyCon US 2026",
    image: "/images/event2.png",
    slug: "pycon-us-2026",
    location: "Salt Lake City, UT, USA",
    date: "April 22–30, 2026",
    time: "Various sessions",
  },
  {
    title: "Google I/O 2026",
    image: "/images/event3.png",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "May 12-14, 2026",
    time: "9:00 AM – 5:00 PM",
  },
  {
    title: "JSNation 2026",
    image: "/images/event4.png",
    slug: "jsnation-2026",
    location: "Amsterdam, Netherlands",
    date: "June 9-10, 2026",
    time: "10:00 AM – 6:00 PM",
  },
  {
    title: "HackMIT 2026",
    image: "/images/event5.png",
    slug: "hackmit-2026",
    location: "Cambridge, MA, USA",
    date: "September 12-14, 2026",
    time: "12:00 PM – 12:00 PM",
  },
];
