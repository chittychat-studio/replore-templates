/*
  content.js: everything listed on The Token Room pages. Edit here; the pages read it.
  Headlines and paragraphs live in the HTML. Every game, drink, score, price and address is sample content for a
  fictional bar; the games are invented, not real titles.
  Original work for Cardzo. MIT licence.
*/

/* Opening hours by weekday (0 = Sunday). close after midnight is written past 24 (25 = 1:00). */
export const HOURS = [
  { day: "Sunday", open: 12, close: 22 },
  { day: "Monday", open: 16, close: 23 },
  { day: "Tuesday", open: 16, close: 23 },
  { day: "Wednesday", open: 16, close: 24 },
  { day: "Thursday", open: 16, close: 24 },
  { day: "Friday", open: 15, close: 26 },
  { day: "Saturday", open: 12, close: 26 }
];
export const ADULTS_FROM = 20; /* 18+ only from this hour */

/* The floor. span: tile width on the home shelf (1 to 3). colors: marquee ground and ink. cell: x, y on the floor map. */
export const GAMES = [
  { id: "comet", name: "Comet Cadets", genre: "Shooter", players: "1 to 2", tokens: 1, cabs: 2, span: 3, bg: "#1B2A6B", ink: "#FFC43D", note: "Steer a tiny ship through falling rocks. The house demo runs on the cabinet up top.", cell: [3, 2] },
  { id: "tortoise", name: "Turbo Tortoise", genre: "Racing", players: "1 to 4", tokens: 2, cabs: 4, span: 3, bg: "#2E7D32", ink: "#F7EAD3", note: "Four linked seats, one very fast tortoise each. Best with a group.", cell: [6, 2] },
  { id: "dojo", name: "Dojo Dusk", genre: "Fighting", players: "2", tokens: 1, cabs: 2, span: 2, bg: "#F2542D", ink: "#15100E", note: "Six fighters, one rooftop, sunset every round.", cell: [15, 2] },
  { id: "ferry", name: "Night Ferry", genre: "Pinball", players: "1 to 4", tokens: 2, cabs: 1, span: 2, bg: "#4FD3E0", ink: "#15100E", note: "A pinball table with a working foghorn and a ramp round the lighthouse.", cell: [3, 7] },
  { id: "bakery", name: "Beat Bakery", genre: "Rhythm", players: "1 to 2", tokens: 1, cabs: 2, span: 2, bg: "#FFC43D", ink: "#3A1F35", note: "Knead, fold and slap the dough on the beat. Floor pads, not buttons.", cell: [11, 8] },
  { id: "harbour", name: "Block Harbour", genre: "Puzzle", players: "1 to 2", tokens: 1, cabs: 3, span: 2, bg: "#9BE25A", ink: "#15100E", note: "Stack falling containers on the quay before the tide comes in.", cell: [19, 2] },
  { id: "rumble", name: "Rooftop Rumble", genre: "Fighting", players: "2 to 4", tokens: 1, cabs: 1, span: 2, bg: "#3A1F35", ink: "#FF8A3D", note: "Team brawler across four city roofs. Pigeons are neutral.", cell: [19, 8] },
  { id: "lighthouse", name: "Lighthouse Keeper", genre: "Pinball", players: "1 to 4", tokens: 2, cabs: 1, span: 2, bg: "#F7EAD3", ink: "#1B2A6B", note: "Keep the lamp lit. Multiball when the storm hits.", cell: [7, 7] },
  { id: "kart", name: "Canal Karts", genre: "Racing", players: "1 to 2", tokens: 1, cabs: 2, span: 3, bg: "#FF8A3D", ink: "#15100E", note: "Narrowboats, but fast. Locks are shortcuts if you time them.", cell: [11, 2] },
  { id: "steps", name: "Step Shop", genre: "Rhythm", players: "1 to 2", tokens: 1, cabs: 1, span: 3, bg: "#15100E", ink: "#9BE25A", note: "A dance machine with songs from a corner shop radio.", cell: [15, 8] }
];
export const GENRES = ["All", "Fighting", "Racing", "Pinball", "Rhythm", "Puzzle", "Shooter"];

/* Pixel icons, 12 by 12. Letters map to the PALETTE; "." is empty. */
export const PALETTE = { k: "#15100E", w: "#F7EAD3", y: "#FFC43D", r: "#F2542D", g: "#9BE25A", c: "#4FD3E0", p: "#3A1F35", b: "#8A4B2A", o: "#FF8A3D" };
export const ICONS = {
  cocktail: ["kkkkkkkkkkkk", "kcccccccrrck", ".kccccccrrk.", "..kcccccck..", "...kcccck...", "....kcck....", ".....kk.....", ".....kk.....", ".....kk.....", ".....kk.....", "...kkkkkk...", "............"],
  beer: ["..wwwwwww...", ".wwwwwwwww..", ".kwwwwwwwk..", ".kyyyyyyyk..", ".kyywyyyykkk", ".kyyyyyyyk.k", ".kyyyyywyk.k", ".kyyyyyyyk.k", ".kyywyyyykkk", ".kyyyyyyyk..", ".kkkkkkkkk..", "............"],
  can: ["...kkkkkk...", "..kwwwwwwk..", "..kggggggk..", "..kggggggk..", "..kgwwwwgk..", "..kgwggwgk..", "..kgwwwwgk..", "..kggggggk..", "..kggggggk..", "..kwwwwwwk..", "...kkkkkk...", "............"],
  fries: ["..y.y..y.y..", "..y.yy.y.y..", ".yy.yy.yyy..", ".yyyyyyyyy..", "kkkkkkkkkkk.", "krrrrrrrrrk.", ".krrwwwrrk..", ".krwrrrwrk..", ".krrwwwrrk..", ".krrrrrrrk..", "..kkkkkkk...", "............"],
  hotdog: ["............", "............", "..oooooooo..", ".oooooooooo.", "orrrrrrrrrro", "oryryryryrro", "orrrrrrrrrro", ".oooooooooo.", "..oooooooo..", "............", "............", "............"],
  popcorn: ["...w.w.w....", "..wwwwwwww..", ".wwwywwwyww.", ".wwwwwwwwww.", ".kkkkkkkkkk.", ".krwrwrwrwk.", ".krwrwrwrwk.", "..krwrwrwk..", "..krwrwrwk..", "..krwrwrwk..", "..kkkkkkkk..", "............"],
  coffee: ["....w..w....", "...w..w.....", "....w..w....", "............", ".kkkkkkkk...", ".kwwwwwwkkk.", ".kwwwwwwk.k.", ".kwwwwwwk.k.", ".kwwwwwwkkk.", "..kwwwwk....", "kkkkkkkkkk..", "............"],
  pizza: ["oooooooooooo", "kyyyyyyyyyyk", ".kyyryyyyyk.", ".kyyyyyryyk.", "..kyyyyyyk..", "..kyryyyyk..", "...kyyyyk...", "...kyyryk...", "....kyyk....", "....kyyk....", ".....kk.....", "............"],
  coin: ["...kkkkkk...", "..kyyyyyyk..", ".kyywwyyyyk.", ".kywyyyyyyk.", ".kyykkkkyyk.", ".kyyykkyyyk.", ".kyyykkyyyk.", ".kyyykkyyyk.", ".kyyykkyyyk.", ".kyyyyyyyyk.", "..kyyyyyyk..", "...kkkkkk..."]
};

/* Power-ups: the menu. Prices are sample prices in pounds. */
export const MENU = {
  cocktails: { label: "Cocktails", items: [
    { name: "Extra Life", desc: "Gin, cucumber, lime, soda", price: 9.5, icon: "cocktail" },
    { name: "High Score Sour", desc: "Rye, lemon, cherry, egg-free foam", price: 10, icon: "cocktail" },
    { name: "Continue?", desc: "Espresso, vodka, coffee liqueur", price: 10.5, icon: "coffee" },
    { name: "Two Player", desc: "A sharing jug for two, rum and pineapple", price: 18, icon: "cocktail" }
  ]},
  beer: { label: "Beer and cider", items: [
    { name: "Pixel Pale", desc: "Local pale ale, 4.2%, pint", price: 6, icon: "beer" },
    { name: "Bonus Stage Lager", desc: "Crisp lager, 4.5%, pint", price: 5.8, icon: "beer" },
    { name: "Orchard Cider", desc: "Dry apple cider, 5%, pint", price: 6.2, icon: "beer" }
  ]},
  free: { label: "No alcohol", items: [
    { name: "Lime Rush", desc: "Lime soda, mint, lots of ice", price: 4, icon: "can" },
    { name: "Ghost Cola", desc: "House cola, cherry on the side", price: 3.5, icon: "can" },
    { name: "Flat White", desc: "Coffee for the late shift", price: 3.2, icon: "coffee" }
  ]},
  snacks: { label: "Snacks", items: [
    { name: "Token Fries", desc: "Skin-on, salt and vinegar", price: 4.5, icon: "fries" },
    { name: "Boss Dog", desc: "Smoked sausage, mustard, onions", price: 7, icon: "hotdog" },
    { name: "Slice Mode", desc: "A big slice, margherita or pepperoni", price: 4, icon: "pizza" },
    { name: "Popcorn Bucket", desc: "Sweet, salted or half and half", price: 3.5, icon: "popcorn" }
  ]}
};

/* High scores this week on Comet Cadets. Sample scores. */
export const SCORES = [
  { name: "KAT", score: 184200 }, { name: "OMR", score: 171950 }, { name: "JUN", score: 160300 },
  { name: "BEA", score: 142775 }, { name: "SAL", score: 139010 }, { name: "RAJ", score: 120440 },
  { name: "PIP", score: 98600 }, { name: "LOU", score: 87205 }
];

/* The week. Index matches Date.getDay() (0 = Sunday). */
export const WEEK = [
  { day: "SUN", title: "Family day", text: "All ages until 18:00. Half-price tokens before 14:00." },
  { day: "MON", title: "Free play hour", text: "17:00 to 18:00, every cabinet on free play." },
  { day: "TUE", title: "Pinball league", text: "Four rounds on Night Ferry. Sign up at the bar." },
  { day: "WED", title: "Fighting night", text: "Dojo Dusk bracket, winner stays on." },
  { day: "THU", title: "Quiz and quarters", text: "Pub quiz, then the winners spend the pot on tokens." },
  { day: "FRI", title: "Late shift", text: "Open until 2:00. DJ from 21:00." },
  { day: "SAT", title: "High score Saturday", text: "Beat the board on Comet Cadets before close." }
];

/* Tokens: price per token in pounds and the bonus bands. */
export const TOKEN_PRICE = 1;
export const BONUS = [{ from: 50, extra: 0.2 }, { from: 20, extra: 0.1 }];

/* Booth packages (per person, sample prices). */
export const PACKAGES = [
  { id: "play", name: "Just play", price: 10, text: "10 tokens each and a booth for two hours" },
  { id: "pizza", name: "Play and pizza", price: 18, text: "15 tokens, a pizza between two, soft drinks" },
  { id: "party", name: "Full party", price: 28, text: "25 tokens, food, a host and a private high-score board" }
];
