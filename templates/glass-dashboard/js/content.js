/*
  content.js: the one file to edit for the dashboard's data and labels. Both pages read it (window.SUNFIELD); the
  scripts work out everything else from it (totals, the battery through the day, the energy flows, carbon avoided).
  Plain script, so it also works when a page is opened from disk.
  Everything is sample data: Sunfield, its arrays, members and every number below are invented.
  Original work for Cardzo. MIT licence.
*/
window.SUNFIELD = {
  name: "Sunfield",
  site: "Sunfield community solar co-op (sample)",
  // The dashboard clock. "13:20" shows the sample as a sunny afternoon; "live" follows the visitor's own clock.
  clock: "13:20",

  // Today, hour by hour (00 to 23). gen = what the six arrays made, use = what the co-op's members used. MW, sample.
  today: {
    gen: [0, 0, 0, 0, 0, 0, 0.05, 0.32, 0.78, 1.25, 1.66, 1.94, 2.08, 2.12, 2.01, 1.76, 1.38, 0.86, 0.34, 0.06, 0, 0, 0, 0],
    use: [0.42, 0.38, 0.36, 0.35, 0.36, 0.44, 0.62, 0.81, 0.86, 0.78, 0.72, 0.74, 0.8, 0.77, 0.74, 0.78, 0.9, 1.08, 1.22, 1.18, 1.02, 0.86, 0.68, 0.52]
  },
  // The last 7 and 30 days, one value per day (MWh). Labels are worked out from today's date.
  week: { gen: [11.2, 13.8, 9.4, 14.6, 15.1, 12.3, 14.9], use: [16.4, 15.9, 16.8, 16.1, 15.2, 15.7, 16.0] },
  month: {
    gen: [8.1, 9.6, 12.4, 13.3, 10.2, 6.8, 7.4, 11.9, 14.2, 14.8, 13.1, 9.9, 12.6, 13.9, 15.0, 14.4, 11.1, 8.7, 10.8, 12.9, 13.6, 14.1, 11.2, 13.8, 9.4, 14.6, 15.1, 12.3, 14.9, 14.0],
    use: [16.9, 16.2, 15.8, 16.4, 17.1, 17.6, 17.2, 16.0, 15.6, 15.5, 15.9, 16.3, 16.0, 15.7, 15.1, 15.4, 16.2, 16.8, 16.5, 16.0, 15.8, 15.6, 16.3, 16.4, 15.9, 16.8, 16.1, 15.2, 15.7, 16.0]
  },

  battery: { capacity: 4.0, start: 1.1, maxRate: 1.0 },   // MWh, MWh at midnight, MW in or out
  carbonFactor: 0.38,                                       // tonnes CO2 per MWh from the local grid, sample

  arrays: [
    { id: "A1", name: "North Meadow", kwp: 520, now: 0.94, status: "online", checked: "06:40", strings: 12 },
    { id: "A2", name: "Mill Lane", kwp: 380, now: 0.91, status: "online", checked: "06:52", strings: 9 },
    { id: "A3", name: "Old Orchard", kwp: 410, now: 0.62, status: "cleaning", checked: "09:15", strings: 10, note: "Panels being washed, rows 1 to 4 off until 15:00" },
    { id: "A4", name: "Ridge", kwp: 460, now: 0.88, status: "online", checked: "07:05", strings: 11 },
    { id: "A5", name: "Brook", kwp: 300, now: 0.41, status: "fault", checked: "11:20", strings: 8, note: "String 6 reading near zero: likely a loose connector", weak: [5] },
    { id: "A6", name: "Long Acre", kwp: 430, now: 0.92, status: "online", checked: "07:30", strings: 10 }
  ],

  maintenance: [
    { p: "high", t: "Brook: check the connector on string 6", who: "Field team", due: "Today", done: false },
    { p: "mid", t: "Old Orchard: finish washing rows 1 to 4", who: "Cleaning crew", due: "Today 15:00", done: false },
    { p: "low", t: "Mill Lane: trim the hedge shading row 9 after 16:00", who: "Volunteers", due: "Saturday", done: false },
    { p: "low", t: "Battery: quarterly cell balance", who: "Supplier", due: "4 Nov", done: true }
  ],

  members: [
    { group: "Village homes", count: "212 homes", kwh: 41820 },
    { group: "Primary school", count: "1 site", kwh: 6240 },
    { group: "Farm co-op dairy", count: "3 sites", kwh: 11470 },
    { group: "Community hall", count: "1 site", kwh: 1980 },
    { group: "Workshop units", count: "14 units", kwh: 8630 }
  ]
};
