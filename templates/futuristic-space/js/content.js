/*
  content.js: the data the pages share. Edit rides, rates and the next launch here.
  Every name, date, price and figure is SAMPLE content for the Perigee template.
  The physics (period, speed, passes, sun-synchronous tilt) is computed in js/orbit-math.js and is real.
  Original work for Cardzo. MIT licence.
*/
window.PG = {
  brand: "Perigee Rideshare",
  nextRide: "07",
  // launch window opens (UTC). The countdown in the hero and the telemetry bar counts to this.
  nextWindow: "2027-03-14T09:20:00Z",
  rides: [
    { id: "06", orbit: "sso", name: "Sun-synchronous", alt: 510, inc: 97.4, window: "2026-12-09", windowLabel: "9 Dec 2026", open: 0, ports: 16, status: "closed", site: "Northern coastal pad (sample)" },
    { id: "07", orbit: "sso", name: "Sun-synchronous", alt: 550, inc: 97.6, window: "2027-03-14", windowLabel: "14 Mar 2027", open: 4, ports: 16, status: "filling", site: "Northern coastal pad (sample)" },
    { id: "08", orbit: "mid", name: "Mid inclination", alt: 525, inc: 53.0, window: "2027-05-02", windowLabel: "2 May 2027", open: 11, ports: 16, status: "open", site: "Eastern range (sample)" },
    { id: "09", orbit: "sso", name: "Sun-synchronous", alt: 600, inc: 97.8, window: "2027-06-20", windowLabel: "20 Jun 2027", open: 16, ports: 16, status: "open", site: "Northern coastal pad (sample)" },
    { id: "10", orbit: "low", name: "Low inclination", alt: 700, inc: 10.0, window: "2027-09-01", windowLabel: "Sep 2027, date to follow", open: 16, ports: 16, status: "open", site: "Equatorial sea platform (sample)" }
  ],
  // price per kilogram by orbit family, EUR, sample. The picker multiplies by the payload mass.
  rates: { sso: 6400, mid: 5900, low: 7200 },
  minimum: { sso: 25600, mid: 23600, low: 28800 },
  orbits: {
    sso: { label: "Sun-synchronous", short: "SSO", note: "Same local time over every place it passes. Most imaging satellites live here." },
    mid: { label: "Mid inclination", short: "53 deg", note: "Covers the busy middle latitudes, with more passes a day over them." },
    low: { label: "Low inclination", short: "10 deg", note: "Stays near the equator; many passes a day over the tropics, none over the poles." }
  },
  sizes: [
    { id: "3u", label: "3U CubeSat", kg: 4 },
    { id: "6u", label: "6U CubeSat", kg: 10 },
    { id: "12u", label: "12U CubeSat", kg: 20 },
    { id: "micro", label: "Microsat, up to 150 kg", kg: 80 }
  ]
};
