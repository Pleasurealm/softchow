/* SoftChow — seed content (London). Tile/thumbnail imagery is rendered as
   warm tone fields (editorial placeholder) so every screen is populated
   without external photography. */
window.SC_DATA = {
  me: { name: "Moses", username: "moses_eats", following: 42, followers: 108, lists: 6 },

  // Warm editorial tones used as thumbnail/hero fields
  tones: {
    italian:  "#b5442e", ramen: "#8a5a2b", coffee: "#6f4a2f", cheese: "#c08a3e",
    pizza:    "#a8432b", sushi: "#3f5648", wine: "#6d2b3a", bakery: "#c2915a",
    thai:     "#7a6a2b", tapas: "#9c3b28", dim: "#7a4a3a", ink: "#141210",
  },

  // ── Restaurants (name, address, hours, cuisine, curator rating) ──
  restaurants: {
    river_cafe:   { id: "river_cafe",   name: "The River Cafe",   cuisine: "Italian", tone: "italian", address: "Thames Wharf, Rainville Rd, London W6", hours: "12:30–15:00 · 19:00–23:00", rating: "9.4" },
    padella:      { id: "padella",      name: "Padella",          cuisine: "Italian", tone: "pizza",   address: "6 Southwark St, London SE1", hours: "12:00–15:45 · 17:00–22:00", rating: "9.1" },
    koya:         { id: "koya",         name: "Koya Bar",         cuisine: "Ramen",   tone: "ramen",   address: "50 Frith St, Soho, London W1", hours: "10:00–22:30", rating: "8.9" },
    bao:          { id: "bao",          name: "BAO Soho",         cuisine: "Taiwanese", tone: "dim",   address: "53 Lexington St, Soho, London W1", hours: "12:00–22:00", rating: "9.0" },
    stjohn:       { id: "stjohn",       name: "St. JOHN",         cuisine: "British", tone: "wine",    address: "26 St John St, London EC1", hours: "12:00–15:00 · 18:00–23:00", rating: "9.3" },
    monmouth:     { id: "monmouth",     name: "Monmouth Coffee",  cuisine: "Coffee",  tone: "coffee",  address: "27 Monmouth St, London WC2", hours: "08:00–18:00", rating: "8.7" },
    brat:         { id: "brat",         name: "Brat",             cuisine: "Basque",  tone: "cheese",  address: "4 Redchurch St, Shoreditch, London E1", hours: "18:00–22:30", rating: "9.2" },
    barrafina:    { id: "barrafina",    name: "Barrafina",        cuisine: "Tapas",   tone: "tapas",   address: "26-27 Dean St, Soho, London W1", hours: "12:00–23:00", rating: "9.0" },
  },

  // ── Dishes keyed by restaurant ──
  dishes: {
    river_cafe: [ { name: "Tagliarini with white truffle", tone: "italian" }, { name: "Chocolate Nemesis", tone: "dim" } ],
    padella:    [ { name: "Pici cacio e pepe", tone: "cheese" }, { name: "Pappardelle, beef shin ragù", tone: "pizza" } ],
    koya:       [ { name: "Kake udon", tone: "ramen" }, { name: "English breakfast udon", tone: "coffee" } ],
    bao:        [ { name: "Classic bao", tone: "dim" }, { name: "Fried chicken bao", tone: "bakery" } ],
    stjohn:     [ { name: "Roast bone marrow", tone: "wine" }, { name: "Welsh rarebit", tone: "cheese" } ],
    monmouth:   [ { name: "Filter, single origin", tone: "coffee" } ],
    brat:       [ { name: "Whole grilled turbot", tone: "cheese" }, { name: "Burnt cheesecake", tone: "bakery" } ],
    barrafina:  [ { name: "Tortilla", tone: "tapas" }, { name: "Gambas al ajillo", tone: "italian" } ],
  },

  // ── Curators / taste makers ──
  curators: {
    alan:      { id: "alan",      name: "Alan Yau",      handle: "alanyau",      role: "Taste maker" },
    madame:    { id: "madame",    name: "Madame Fan",    handle: "madame_fan",   role: "Taste maker" },
    tokutoku:  { id: "tokutoku",  name: "Tokutoku",      handle: "tokutoku",     role: "Taste supplier" },
    philippe:  { id: "philippe",  name: "Philippe Venault", handle: "p_venault", role: "Taste maker" },
    karolay:   { id: "karolay",   name: "Karolay Navarro", handle: "karolay",    role: "Taste supplier" },
  },

  // ── Curated lists (Chowlists / Wishlists) ──
  lists: [
    { id: "coffee_london", title: "Coffee London",       curator: "madame_fan",  type: "chowlist", privacy: "open",    tone: "coffee",  items: ["monmouth"] },
    { id: "ramenology",    title: "Ramenology",           curator: "tokutoku",    type: "chowlist", privacy: "open",    tone: "ramen",   items: ["koya"] },
    { id: "san_seb",       title: "San Sebastian Cheesecake", curator: "p_venault", type: "chowlist", privacy: "gated", tone: "cheese", items: ["brat"] },
    { id: "pizza_napoli",  title: "Pizza in Napoli",      curator: "karolay",     type: "wishlist", privacy: "open",    tone: "pizza",   items: ["padella"] },
    { id: "italian_london",title: "Italian, London",      curator: "moses_eats",  type: "chowlist", privacy: "private", tone: "italian", items: ["river_cafe","padella"] },
    { id: "soho_late",     title: "Soho, After Dark",     curator: "moses_eats",  type: "wishlist", privacy: "open",    tone: "wine",    items: ["bao","barrafina"] },
  ],

  // ── Following activity feed ──
  activity: [
    { curator: "alan",     act: "added", target: "river_cafe", list: "Chowlist", when: "2h" },
    { curator: "madame",   act: "recommended", target: "monmouth", list: "Coffee London", when: "5h" },
    { curator: "tokutoku", act: "added", target: "koya", list: "Ramenology", when: "1d" },
    { curator: "philippe", act: "rated", target: "brat", list: "Chowlist", when: "2d" },
    { curator: "karolay",  act: "added", target: "padella", list: "Wishlist", when: "3d" },
  ],

  // ── Discover (similar to your lists) ──
  discover: ["stjohn", "barrafina", "bao", "brat"],

  searchDims: ["Cuisine", "Taste maker", "Restaurant", "Dish"],
};
