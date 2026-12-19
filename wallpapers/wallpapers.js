/*
  Every wallpaper in the shop: the free ones first (Malenia, Samurai), then newest first. Each piece comes in the one shape it is drawn in.
  Copy this block once per piece:

  {
    id: "jellyfish",                              // short name for the link, no spaces
    name: "Jellyfish",
    price: 1.49,                                  // in US dollars, 0 for a free one
    was: 2.99,                                    // its usual price while on sale, shown struck through (or leave out)
    tags: ["ascii", "animals"],                   // the filters it shows under, from GROUPS at the end of this file
    note: "A sentence or two about the piece.",
    image: "wallpapers/jellyfish.webp",           // a small preview, about 1200 px on the long side
    video: "wallpapers/jellyfish-720p.mp4",       // a short silent preview clip, for a piece that moves (or leave out)
    size: "3840 x 2160",                          // the full file; its shape (16:9, 5:6...) is worked out from this
    link: "https://www.paypal.com/ncp/payment/XXXX",  // its PayPal payment link (a payhip.com/b/... link opens Payhip's checkout instead); leave "" until it is on sale
    tip: "https://www.paypal.com/ncp/payment/XXXX",   // a free piece only: a PayPal or Ko-fi link for a tip, shown under Download (or leave out)
    free: "https://steamcommunity.com/sharedfiles/filedetails/?id=...",  // the free 1080p one on Wallpaper Engine (or leave out)
    hidden: true                                  // off the site for now (or leave out)
  },

  Paid files are never on this site: after a PayPal payment the buyer gets a download link by email.
  A free piece (price 0) can link its full file in files/, which then downloads straight away.
*/

window.WALLPAPERS = [
  {
    id: "malenia",
    name: "Malenia",
    price: 0,
    tags: ["ascii", "night", "fantasy"],
    note: "A warrior in silver with a crimson cape stands in a field of tall grass under the stars, drawn in letters. The wind lifts her hair and cape and runs through the grass in gusts; scarlet petals blow past, gold dust rises, a star falls now and then and a gleam runs down her blade.",
    image: "wallpapers/malenia.webp",
    video: "wallpapers/malenia-720p.mp4",
    size: "3840 x 2160",
    link: "files/malenia-3840x2160.mp4",
    tip: "https://www.paypal.com/ncp/payment/559QWA4WBFSA8"
  },
  {
    id: "samurai",
    name: "Samurai",
    price: 0,
    tags: ["ascii", "nature", "night", "fantasy"],
    note: "A ronin in a straw hat stands under a crimson maple in the dark, drawn in letters. The wind streams his cloak and shakes leaves from the tree; twice a squall sweeps the field and turns the grass from red to green and back, a star falls behind him now and then and light runs down his sword.",
    image: "wallpapers/samurai.webp",
    video: "wallpapers/samurai-720p.mp4",
    size: "3840 x 2160",
    link: "files/samurai-3840x2160.mp4",
    tip: "https://www.paypal.com/ncp/payment/4CNNCES23P8GU"
  },
  {
    id: "sunset",
    name: "Sunset",
    price: 1.49,
    was: 2.99,
    tags: ["pixel", "city"],
    note: "A suspension bridge and the city behind it, seen across the river as the sun goes down between its towers. Cars cross the bridge, its lamps and the city's windows come on, birds fly home, a plane blinks across the sky and a small boat crosses the river.",
    image: "wallpapers/sunset-wide.webp",
    video: "wallpapers/sunset-wide-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/EB6H93WHNT6NL"
  },
  {
    id: "solitude",
    name: "Solitude",
    price: 1.49,
    was: 2.99,
    tags: ["pixel", "city", "night", "winter"],
    note: "A snowy path on a winter night, an empty bus shelter and three old lamps between blocks of flats. A black cat sits alone in the lamplight while the snow keeps falling.",
    image: "wallpapers/solitude-wide.webp",
    video: "wallpapers/solitude-wide-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/Y9FJC3ZF4AHAL"
  },
  {
    id: "waterfall",
    name: "Waterfall",
    price: 1.49,
    was: 2.99,
    tags: ["pixel", "nature", "winter"],
    note: "A wide waterfall between red cliffs, a bench under one tree by the stream. A winter day and night, then a spring day and night, with snow, blossom and fireflies in turn.",
    image: "wallpapers/waterfall-wide.webp",
    video: "wallpapers/waterfall-wide-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/27SSM7UWXRWQY"
  },
  {
    id: "betrayal",
    name: "Betrayal",
    price: 1.49,
    was: 2.99,
    tags: ["ascii", "night", "fantasy"],
    note: "Under the stars and a full moon an angel with a bloodied sword hovers over the one who betrayed heaven, both drawn in letters, silver with crimson wings. The fallen one turns slowly as it falls towards the grass, its feathers drifting loose; the victor's wings beat slowly, petals blow past and gusts run through the grass.",
    image: "wallpapers/betrayal.webp",
    video: "wallpapers/betrayal-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/8NLJW9TTT63K6"
  },
  {
    id: "field",
    name: "Field",
    price: 1.49,
    was: 2.99,
    tags: ["ascii", "nature", "night"],
    note: "A field of daisies at the blue hour, drawn in letters. You glide slowly forward through the grass as the wind runs over it in waves; the cloud parts, the moon lights the whole field, fireflies rise out of the grass and stars fall, then the cloud closes over the moon again.",
    image: "wallpapers/field.webp",
    video: "wallpapers/field-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/RGE962UZF8PJL"
  },
  {
    id: "aurora",
    name: "Aurora",
    price: 1.49,
    was: 2.99,
    tags: ["ascii", "nature", "night", "winter"],
    note: "A frozen lake far in the north at night, drawn in letters. The northern lights flare into curtains across the sky, surge in green, pink, violet and crimson and settle back into an arc, the black ice giving them back, stars falling now and then.",
    image: "wallpapers/aurora.webp",
    video: "wallpapers/aurora-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/MA7QZWCW72U5Y"
  },
  {
    id: "lakeside",
    name: "Lakeside",
    price: 1.49,
    was: 2.99,
    tags: ["pixel", "nature"],
    note: "An old willow by a lake, a wooden swing hanging from its branch, through summer, autumn and winter and back to summer again.",
    image: "wallpapers/lakeside-wide.webp",
    video: "wallpapers/lakeside-wide-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/923N86VK6DB9C"
  },
  {
    id: "jellyfish",
    name: "Jellyfish",
    price: 1.49,
    was: 2.99,
    tags: ["ascii", "animals"],
    note: "A jellyfish drawn in letters, drifting out across the dark water and back. Every beat of its bell sends a new wave of colour down to the tips.",
    image: "wallpapers/jellyfish.webp",
    video: "wallpapers/jellyfish-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/4L9HUBV6Z85EN"
  },
  {
    id: "seaside",
    name: "Seaside",
    price: 1.49,
    was: 2.99,
    tags: ["pixel", "rooms"],
    note: "A sunlit room high above the sea, its French doors and two side windows open onto the balcony. Noon, sunset and dawn come round in turn while the cat sleeps on the rug and the curtains lift in the breeze.",
    image: "wallpapers/seaside-wide.webp",
    video: "wallpapers/seaside-wide-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/HVFG2YXRSTBHA"
  },
  {
    id: "christmas-eve",
    name: "Christmas Eve",
    price: 1.49,
    was: 2.99,
    tags: ["pixel", "rooms", "winter"],
    note: "A living room on Christmas Eve in the early 2000s: snow past the window, the fire burning beside an armchair, the tree lit in the corner by an old lamp, the TV playing and the cat asleep on the rug.",
    image: "wallpapers/christmas-eve-wide.webp",
    video: "wallpapers/christmas-eve-wide-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/XG936LMFZLXWG"
  },
  {
    id: "christmas-tree",
    name: "Christmas Tree",
    price: 1.49,
    was: 2.99,
    tags: ["ascii", "winter"],
    note: "A Christmas tree drawn in letters, turning slowly on the spot in the falling snow, presents at its foot and a Merry Christmas underneath.",
    image: "wallpapers/christmas-tree.webp",
    video: "wallpapers/christmas-tree-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/878U3JKM5RQ84"
  },
  {
    id: "betta-fish",
    name: "Betta Fish",
    price: 1.49,
    was: 2.99,
    tags: ["ascii", "animals"],
    note: "A fighting fish drawn in letters, all veils. It swims out to one side as it climbs, turns, dives back across to the other and comes home, and on every beat a wave of new colour runs from its gills out to the hem of every fin.",
    image: "wallpapers/betta-fish.webp",
    video: "wallpapers/betta-fish-720p.mp4",
    size: "3840 x 2160",
    link: "https://www.paypal.com/ncp/payment/TTBCD3HPS6SA8"
  }
];

/*
  The filters over the shelf, in this order: [key, the word on its button]. A piece shows under a filter
  when its `tags` list that key; a filter no piece lists is left off.
*/

window.GROUPS = [
  // how it is drawn
  [["ascii", "ASCII"], ["pixel", "Pixel art"]],
  // what it shows
  [["nature", "Nature"], ["city", "City"], ["night", "Night"], ["winter", "Winter"], ["rooms", "Cozy rooms"], ["animals", "Animals"], ["fantasy", "Fantasy"]]
];
