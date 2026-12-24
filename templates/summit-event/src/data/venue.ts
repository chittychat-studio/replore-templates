/*
  venue.ts: the venue, travel and hotels. SAMPLE venue and hotels: the building, address, hotels
  and rates are invented. Rotterdam is real; check every travel line against your own venue.

  The map on the home and venue pages is drawn in SVG from `map` below (src/components/VenueMap.astro).
  It is a diagram, not to scale; swap the labels for your own streets and stops.
*/
import type { Hotel, TravelOption } from "./types";

export const venue = {
  name: "Silo Maashaven",
  address: ["Graansilokade 12", "3072 AP Rotterdam", "Netherlands"],
  /** One paragraph on the venue page. */
  about: [
    "A 1910 grain silo on the south bank of the Maas, converted into a venue in 2019. The main hall sits under the old concrete hoppers; the Graanzaal looks across the water to the city; the Loft is up in the old elevator tower.",
    "Everything is on one site, step-free and reachable by lift. Wifi covers every room, and there are power sockets at every row in both talk rooms.",
  ],
  /** Short facts beside the map on the home page. */
  facts: [
    { value: "6 min", label: "by metro from Rotterdam Centraal" },
    { value: "3 rooms", label: "all step-free, all captioned" },
    { value: "1910", label: "when the silo first took grain" },
  ],
  directionsUrl: "https://www.openstreetmap.org/search?query=Maashaven%20Rotterdam",
  /** Labels on the SVG map. */
  map: {
    river: "Nieuwe Maas",
    basin: "Maashaven",
    venueLabel: "Silo Maashaven",
    metro: "Metro Maashaven",
    tram: "Tram 20, 23",
    hotels: "Hotels",
    north: "North",
  },
};

export const travel: TravelOption[] = [
  {
    mode: "By train",
    detail: [
      "Rotterdam Centraal has direct trains from Amsterdam (40 minutes), Schiphol Airport (25 minutes), Brussels (70 minutes) and Paris (2 hours 40). From Centraal, take the metro.",
    ],
  },
  {
    mode: "By metro",
    detail: [
      "Metro D or E from Rotterdam Centraal to Maashaven, five stops and six minutes. Leave the station by the harbour exit; the silo is a four-minute walk along the quay.",
      "Tap in and out with a contactless bank card; no ticket needed.",
    ],
  },
  {
    mode: "By tram",
    detail: ["Trams 20 and 23 stop at Maashaven, on the same square as the metro exit."],
  },
  {
    mode: "By bike",
    detail: [
      "Guarded bike parking for 300 bikes beside the main entrance, free for attendees. Rental bikes are at Rotterdam Centraal.",
    ],
  },
  {
    mode: "By plane",
    detail: [
      "Schiphol (Amsterdam) has the most flights and a direct train to Rotterdam Centraal. Rotterdam The Hague Airport is closer but smaller; a bus and metro get you to the venue in about 40 minutes.",
    ],
  },
  {
    mode: "By car",
    detail: [
      "There is no parking at the venue. The nearest public garage is a ten-minute walk away. We recommend the train: Rotterdam is easy without a car.",
    ],
  },
];

export const hotels: Hotel[] = [
  {
    name: "Hotel Kraanbaan",
    walk: 6,
    from: 139,
    note: "Code QUORUM27 for 15% off until 1 March. Quiet rooms on the courtyard side.",
    href: "https://kraanbaan.example",
  },
  {
    name: "Pakhuis Hotel",
    walk: 11,
    from: 165,
    note: "In an old coffee warehouse. Breakfast included with code QUORUM27.",
    href: "https://pakhuishotel.example",
  },
  {
    name: "The Ferry Rooms",
    walk: 14,
    from: 118,
    note: "Small rooms, big windows, five minutes from the water taxi.",
    href: "https://ferryrooms.example",
  },
  {
    name: "Wilhelmina Quay Hotel",
    walk: 22,
    from: 189,
    note: "Across the bridge, with a gym and a late kitchen.",
    href: "https://wilhelminaquay.example",
  },
  {
    name: "Hostel Zuid",
    walk: 9,
    from: 42,
    note: "Dorms and private rooms. Good for the community and student rate.",
    href: "https://hostelzuid.example",
  },
];

export const accessibility = [
  "Step-free from the street to every room, with two lifts",
  "Accessible toilets on every floor",
  "Reserved seats at the front of Silo Hall and the Graanzaal, with space for wheelchairs",
  "Live captions on the screens in both talk rooms, and an induction loop in Silo Hall",
  "A quiet room on the second floor, and a prayer and parents' room next to it",
  "Assistance dogs welcome; water bowls at the entrance",
];
