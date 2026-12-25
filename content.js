/*
  Inside Fathima’s World: content and hotspot map.
  Edit this file to change labels, add real content or swap assets.
  Layout and animation live in index.html, so nothing there needs to change.

  Coordinates are in pixels of room.jpg (1699 x 1152).
  pts   = outline of the object, used for the hover glow and the click area
  crop  = [x1, y1, x2, y2] box used for the object’s picture inside its space
  dot   = where the soft "look here" glint sits (only on some objects)
*/
window.WORLD = {
  image: { src: "room.jpg", w: 1699, h: 1152 },
  welcome: "Welcome to my world. Take a look around.",
  /* The small name plate above the buttons in the room. */
  plate: { name: "Fathima Habeeba Rizwan", line: "Co-founder of Vivian · Sharjah, UAE" },

  /* Clicking Fathima herself: she smiles and says this in a speech bubble. */
  greeter: { name: "Fathima", hint: "Say hello",
    pts: "860,560 905,528 962,532 1005,578 1012,700 995,800 965,860 850,860 828,760 838,640",
    say: "Hey, welcome! Feel free to look around.", ms: 3400,
    /* Optional: file name of the same room picture with her waving (same size and framing).
       When set, the room fades to it while the bubble shows, then fades back. */
    wave: "" },

  /* Small surprises that are not sections. The guitar plays a chord (sounds.js), floats a few notes
     and calls the kitten out; click the kitten as it trots by and it says hello. */
  extras: {
    /* Click either table lamp to switch the room between night and day (room-day.jpg). */
    daySrc: "room-day.jpg",
    lamps: [
      { name: "The lamp on the drawers", hint: "Switch day and night", dot: [412, 747], pts: "372,684 392,626 438,622 458,682 430,690 420,748 400,748 396,690" },
      { name: "The bedside lamp", hint: "Switch day and night", dot: [1235, 675], pts: "1196,644 1214,602 1252,600 1262,644 1238,650 1236,680 1218,680 1222,650" }
    ],
    guitar: { name: "The guitar", hint: "Play a chord", pts: "709,588 727,588 743,690 760,706 762,732 726,748 721,790 700,776 696,720 714,690" }
  },

  /* "Quick tour" button: the things it lights up, in order, and what Fathima says at the end. */
  tour: ["cup", "laptop", "book", "paper", "gown", "box", "phone"],
  tourEnd: "That’s my room. Pick anything to step inside.",

  /* "Jump to" menu in the welcome card: [label, id of the object it opens]. */
  jumps: [["About me", "cup"], ["Experience", "laptop"], ["Research", "book"], ["Graduation", "gown"], ["Certificates", "cert-1"], ["Vivian", "box"], ["Contact", "phone"], ["CV", "paper"]],

  objects: [
    { id: "box", space: "vivian", name: "The Vivian box", hint: "My clothing brand",
      pts: "1108,930 1170,898 1320,898 1382,980 1378,1058 1258,1090 1130,1078 1106,985",
      crop: [1090, 880, 1395, 1100], dot: [1236, 958] },
    { id: "book", space: "research", name: "The open notebook", hint: "Research and writing",
      pts: "802,945 815,906 960,918 988,930 962,978 920,975",
      crop: [780, 890, 1000, 995], dot: [890, 935] },
    { id: "laptop", space: "work", name: "The laptop", hint: "Experience, finance and skills",
      pts: "567,835 788,912 790,945 910,990 895,1030 645,1040 585,995",
      crop: [540, 815, 940, 1060], dot: [672, 938] },
    { id: "cup", space: "about", name: "The coffee cup", hint: "About me",
      pts: "1010,960 1040,935 1075,918 1100,975 1092,1015 1048,1027 1006,1005",
      crop: [995, 905, 1112, 1035], dot: [1046, 985] },
    { id: "phone", space: "contact", name: "The phone", hint: "Get in touch",
      pts: "1000,1052 1055,1040 1113,1105 1052,1122",
      crop: [985, 1030, 1125, 1135], dot: [1056, 1080] },
    /* The sheet of paper by the laptop: opens the phone straight at the CV app ("app" = that app’s icon name) */
    { id: "paper", space: "contact", app: "cv", name: "The sheet of paper", hint: "My CV",
      pts: "824,1071 914,1014 982,1032 921,1094 904,1093",
      crop: [815, 1005, 990, 1100], dot: [903, 1055] },
    /* The drawn gown stand by the door (an overlay, so it lights up its drawing instead of the picture) */
    { id: "gown", space: "graduation", name: "The graduation gown", hint: "I graduated!", overlay: "gradstand",
      pts: "1300,446 1372,450 1368,520 1362,612 1350,770 1344,824 1282,824 1278,770 1262,612 1284,500 1304,468",
      dot: [1312, 640] },
    { id: "cert-1", space: "certificate-1", name: "Certificate 1", hint: "Education and certifications",
      pts: "879,360 939,360 939,441 879,441", crop: [880, 361, 938, 440] },
    { id: "cert-2", space: "certificate-2", name: "Certificate 2", hint: "Education and certifications",
      pts: "954,326 1058,326 1058,409 954,409", crop: [955, 327, 1057, 408], dot: [1006, 367] },
    { id: "cert-3", space: "certificate-3", name: "Certificate 3", hint: "Education and certifications",
      pts: "1071,360 1133,360 1133,441 1071,441", crop: [1072, 361, 1131, 440] },
    { id: "cert-4", space: "certificate-4", name: "Certificate 4", hint: "Education and certifications",
      pts: "864,454 951,454 951,520 864,520",
      /* in the picture this certificate is half hidden behind her hair, so its frame shows the matching one on the right */
      crop: [1063, 455, 1147, 522] },
    { id: "cert-5", space: "certificate-5", name: "Certificate 5", hint: "Education and certifications",
      pts: "1062,454 1149,454 1149,524 1062,524", crop: [1063, 455, 1147, 522] }
  ],

  /* Every "note" below describes what will go in that slot.
     Replace "body" (currently empty) with real text when it is ready;
     a slot with a body stops showing the "To be added" mark. */
  spaces: {
    vivian: {
      object: "box", kicker: "My clothing brand", title: "Vivian",
      lede: "The clothing brand I built and ran with my sister.",
      embed: "vivian/",
      /* The rooms inside the open box. pages = pictures of the Vivian portfolio pages (files in v/),
         shown in this order when the room opens. The Vivian portfolio itself is never changed. */
      rooms: [
        { id: "collection", name: "Creative direction", pages: [
          /* The welcome banner at the top (it replaced page p12). jumps = [name, date, title of the page it scrolls to]. */
          { welcome: "Welcome to our Vivian designs", line: "Six collections, designed in Sri Lanka and made to order. Tap one to see it.",
            jumps: [["Marble", "August 2025", "Marble collection"], ["Soft", "December 2025", "Soft collection"], ["Polka", "March 2026", "Polka and Lace collections"], ["Saira", "Eid, March 2026", "Saira collection, for Eid"], ["Lace", "June 2026", "Polka and Lace collections"], ["Belle", "September 2026", "Belle collection"]] },
          { p: "p05", title: "Marble collection", src: "v/t/marble.jpg", shift: 459, only: [0, 961],
            story: { title: "The story", text: ["Marble is where Vivian began: two sisters, one industrial sewing machine, and a gap we wanted to fill. No local brand was making its own modest, comfortable and stylish clothes.", "So our first collection was a bold one."],
              facts: [["Launched", "August 2025"], ["Colours", "Sunset, Ocean, Orchid"], ["Orders", "109"], ["Favourite", "Sunset"], ["Price", "LKR 5,400 a set"], ["Status", "Sold out"]] } },
          { p: "p05", title: "Soft collection", src: "v/t/soft.jpg", shift: -461, only: [961, 1920],
            story: { title: "The story", text: ["Marble was bold, and people loved it. Then the requests came in, lots of them, for simpler colours.", "So Soft carried on where Marble left off: the tie top and flowing dress, in two calm, plain shades."],
              facts: [["Launched", "December 2025"], ["Colours", "Sage green, Deep red"], ["Orders", "27"], ["Price", "LKR 5,500 a set"], ["Status", "Sold out"]] } },
          { p: "p06", title: "Polka and Lace collections" }, 
          /* Belle: the same mannequins as page p07, evenly spaced, with room for the story on the right. */
          { p: "p07", title: "Belle collection", src: "v/t/belle.jpg",
            story: { side: "right", title: "The story", text: ["Belle took us one step ahead, in quality and in design.", "It is the collection that truly earned our customers’ satisfaction, and it brought in more orders than any launch before it."],
              facts: [["Launched", "September 2026"], ["Colours", "Mocha, Mauve, Beige"], ["Orders", "120, our most so far"], ["Price", "LKR 8,000 a set"]] } },
          { p: "p08", title: "Saira collection, for Eid",
            story: { title: "The story", text: ["Saira was our first occasion collection, made for Eid.", "One long-sleeved top, five prints, and a little surprise at the back: it laces up. Wear it with a white skirt for Eid morning, then with jeans long after."],
              facts: [["Launched", "March 2026"], ["Occasion", "Eid, our first"], ["Prints", "Navy, Blue, Zariah, Gulnoor, Noor"], ["Orders", "59"], ["Price", "LKR 3,200 a top"]] } }] },
        { id: "production", name: "About us and production", pages: [{ p: "p02", title: "About us" },
          /* Drawn board in place of page p04, about production only. */
          { board: "How we make it", line: "A family start, two machines, and every piece made for the woman who ordered it.",
            resTitle: "What we built it with",
            res: [["Me and my sister", "We run every part of it together, from the first sketch to the finished piece.", "sisters"], ["Two industrial sewing machines", "Where our pieces take shape.", "machine"], ["Our father’s investment", "He backed us at the very beginning.", "seed"], ["Our business knowledge", "Mine and hers, put to work on costs, prices and planning.", "brain"], ["AI automation", "It handles customer replies, so we have more time for making.", "ai"]],
            stepsTitle: "From idea to finished piece",
            steps: [["Research and design", "We study the trends, then adapt them to our customers: modest cuts, long sleeves and breathable fabrics for a tropical climate."], ["Made to measure", "Every order is made to the customer’s own measurements."], ["Small batches, by choice", "For our first 10 months, production was just us. Quality stayed high and nothing was made without an order."], ["Growing with a partner", "We now work with a manufacturer that shares our production values, so we can serve more customers without losing quality."]],
            nums: [["10 months", "of making everything ourselves"], ["6", "collections since August 2025"], ["433", "orders, and no unsold stock"]] },
          { board: "Our plan for production", line: "Why we moved from just us to a manufacturer, and where it takes us.",
            vs: [["Before", "Our first 10 months", ["Me, my sister and our sewing machines", "Small batches, all made to order", "We could only sell as much as we could sew"]], ["Now", "With a manufacturer", ["A partner that shares our production values", "Room to serve many more customers", "Designs and quality still led by us"]]],
            stepsTitle: "Why we made the change",
            steps: [["Orders kept coming", "Lace alone brought in 98 orders. Two pairs of hands can only sew so much."], ["Quality comes first", "We chose a partner whose standards match ours, so growing never means cutting corners."], ["We can finally advertise", "While supply was just us, we stayed organic. With more pieces possible, we can add paid ads."], ["A bigger dream", "The Gulf, worldwide shipping and a store all need more than one sewing room can make."]],
            roadTitle: "What comes next",
            road: ["Scale up without losing quality", "Supply customers in the Gulf", "Ship worldwide", "Fill our first physical store"] }] },
        { id: "service", name: "Customer experience", pages: [
          /* Drawn board in place of the distribution slide (page p04). */
          { board: "Made for her, not for everyone", line: "We chose a small, clear niche, so we can take real care of each customer in it.",
            resTitle: "Our niche approach",
            res: [["One clear customer", "We design for modern, modest-minded women, and we get to know them well.", "sisters"], ["A gap she already felt", "Modest, comfortable and stylish clothes, designed in Sri Lanka for a tropical climate.", "pin"], ["Real followers, not just numbers", "We grew with real, engaged followers, and it brought steady orders and repeat customers.", "bag"]],
            stepsTitle: "How we make it personal",
            steps: [["It starts with a message", "She orders by DM and gets a quick answer to what she asked, from us or from the AI we trained."], ["Her own measurements", "Every order is made to the customer’s own measurements."], ["Listening shapes the next one", "When customers asked for simpler colours after Marble, we made the Soft collection."], ["Opened like a gift", "Each order comes in a kraft box with our pink satin bow and a Vivian thank-you card."]] },
          { board: "The same care, now with AI", line: "We have trained AI to give our customers the same service we do.",
            vs: [["Before", "Just the two of us", ["My sister and I answered every message ourselves", "We learned what our customers ask, and how they like to be helped", "Replies had to wait until we were free"]], ["Now", "With AI automation", ["AI we trained to reply the way we do", "Every message gets a fast, consistent and personal answer", "We have more time for designing and making"]]] }], contact: true },
        { id: "marketing", name: "Marketing and distribution", pages: [
          /* Boards drawn on the page, in place of the picture slides p09 and p13. */
          { board: "Social media strategy", line: "Organic first, data-led, and always our real pieces on real people.",
            steps: [["Start organic", "While supply was just the two of us, we grew for 10 months on organic content and word of mouth."], ["Shoot it for real", "Reels and TikToks built for discovery, with friends as models in our real pieces. Never AI."], ["Launch with a playbook", "A teaser first, then a run of launch posts. Marble’s first three posts each passed 9K views, and every colour sold out."], ["Then add paid", "With a loyal niche audience and a manufacturer in place, we are now adding paid ads."]],
            nums: [["90.8K", "Instagram views in 90 days, up 133.5%, half from non-followers"], ["206K+", "TikTok views"], ["63.4K", "TikTok views in 15 days for the Lace launch"]] },
          "p10",
          /* Drawn board in place of the Lace launch slide (page p11). photos = [picture, description, caption]. */
          { board: "Packaging", line: "Every order leaves us looking like a present, because the box is the first thing she sees.",
            photos: [["v/t/pack-1.jpg", "A brown kraft box tied with a pink satin bow, with a Vivian thank-you card under the ribbon", "The box, the bow and the thank-you card"], ["v/t/pack-2.jpg", "Several kraft boxes with pink satin bows, packed and ready to go", "Our first week of orders, August 2025"]],
            stepsTitle: "The marketing idea behind it",
            steps: [["Sell an experience", "She ordered clothes, but she opens a gift. We want that moment to feel special before she even tries anything on."], ["Look like Vivian every time", "A kraft box and a pink satin bow, on every order. We designed it ourselves, so the bow becomes our signature."], ["Say thank you", "A Vivian card goes in with each order. It is a small touch that makes a brand feel like people."], ["Make it worth sharing", "A pretty box is easy to photograph and hard to keep to yourself. That is word of mouth we don’t have to pay for."]] },
          { board: "Distribution", line: "However you want it, your order finds its way to you.",
            res: [["Island-wide delivery", "We deliver to the whole island, anywhere in Sri Lanka.", "pin"], ["Trusted and quick", "Orders travel with delivery services we trust to be fast and careful.", "van"], ["Pick-up", "Prefer to collect it yourself? You can pick up your order too.", "bag"]] },
          { board: "Strategy and future", line: "From one sewing machine to the world, one collection at a time.",
            steps: [["Real followers", "We wanted every follower to be real and engaged. Targeted growth suited our small batches and still brought steady orders and repeat customers."], ["Content and reach", "Reels and TikToks made for engagement, real models, targeted ads and word of mouth."], ["No unsold stock", "Pre-orders mean we make what is wanted, and never hold unsold stock."], ["What I bring", "Content planning, copywriting, shooting and editing in CapCut, Instagram insights, targeted ads and customer service."]],
            looks: [["v/t/m-marble.jpg", "Marble", "August 2025"], ["v/t/m-lace.jpg", "Lace", "June 2026"], ["v/t/m-belle.jpg", "Belle", "Sept 2026"]],
            road: ["Producing with a manufacturer that matches our quality", "Expanding to the Gulf", "Worldwide shipping", "Our first physical store"] }] },
        { id: "finances", name: "Finance", pages: ["p03"] }
      ],
      /* The building that shows when the box opens (v/tower.webp, Fathima’s own illustration).
         Each floor opens the room named by "room". pts = the floor’s outline on the 805 x 1451 picture. */
      tower: { src: "v/tower.webp", w: 805, h: 1451, alt: "Vivian as a five-floor building with a pink bow on top, with people at work on four of its floors",
        floors: [
          { room: "marketing", name: "Marketing and distribution", pts: "20,205 450,292 792,200 792,440 450,525 20,440" },
          { room: "collection", name: "Creative direction", pts: "20,445 450,530 792,445 792,655 450,750 20,665" },
          { room: "service", name: "Customer experience", pts: "20,670 420,748 420,965 20,885" },
          { room: "finances", name: "Finance", pts: "420,748 792,660 792,880 420,965" },
          { room: "production", name: "Production", pts: "20,890 450,980 792,885 792,1310 450,1445 20,1310" }
        ] },
      /* Colour rounds on the collection pages, as in the Vivian portfolio. Tapping one swaps that look
         to the colour (pictures in c/, copied unchanged from Vivian). x0..x1 = the look, x = each circle, on = the one worn on the page. */
      /* A text version of each Vivian page, shown under it ("Read this page as text") for screen readers and search.
         "## " starts a heading, "- " a list item. Keys are page names, or page:title for a cropped page. */
      pageText: {
        "p02": "## What is Vivian?\nVivian Sri Lanka is an e-commerce clothing brand, launched in August 2025. Started by two sisters with one industrial sewing machine, we design limited, made-to-order collections for modern, modest-minded women, shot on real people in our real clothes.\n## Why Vivian?\nVivian fills a gap in the Sri Lankan market: no local brand was designing and making its own modest, comfortable and stylish clothing. Every piece is designed in Sri Lanka in breathable fabrics made for a tropical climate. Bold. Comfortable. Stylish. All at once.\nVision: To become the go-to name for unique, modest and comfortable fashion, with physical stores, a strong customer base and worldwide shipping that takes Vivian from Sri Lanka and the Gulf to the world.\nMission: To scale production without compromising quality, expand into new markets, and build lasting loyalty by turning every customer into a returning one.\nWhat sets us apart: A personal process: every order is made to the customer’s own measurements. Premium quality and design, priced below the market, to build goodwill from our first launch to today.",
        "p03": "## Achievements\nSales: 433 orders (Instagram 237, TikTok 187) across six collections, all made to order. Marble and Soft sold out in every colour.\n- Marble (August 2025): 109 orders\n- Soft (December 2025): 27 orders\n- Polka (March 2026): 20 orders\n- Saira (Eid, March 2026): 59 orders\n- Lace (June 2026): 98 orders\n- Belle (September 2026): 120 orders\n## LKR 2.51M in sales\nIncome from all 433 orders at our launch prices, in Sri Lankan rupees.\n- Marble: LKR 588,600 (LKR 5,400 a set)\n- Soft: LKR 148,500 (LKR 5,500 a set)\n- Polka: LKR 90,000 (LKR 4,500 a top)\n- Saira: LKR 188,800 (LKR 3,200 a top)\n- Lace: LKR 538,700 (LKR 5,800 a top, LKR 2,500 a skirt)\n- Belle: LKR 960,000 (LKR 8,000 a set)",
        "p04": "## Production\nSmall batches, by choice: For our first 10 months, production was just us. We kept every collection made to order, so quality stayed high and we never held unsold stock.\nScaling with a partner: We now work with a manufacturer that shares our production values, so we can serve a larger customer base without compromising quality.\nOur selection at every stage, from production to preserving to packaging, is aimed at creating an experience.\nPhotos: our first week of orders, August 2025.\n## Distribution and packaging\nDelivery: Pickup and a trusted standard delivery service from day one.\nCustomer care: Customers order by DM. Replies are automated with AI (Claude Code), so every enquiry gets a fast, consistent and personal answer.\nPackaging: Every order ships in a kraft box tied with our signature pink satin bow and a Vivian thank-you card.",
        "p04:Distribution and packaging": "## Distribution and packaging\nDelivery: Pickup and a trusted standard delivery service from day one.\nCustomer care: Customers order by DM. Replies are automated with AI (Claude Code), so every enquiry gets a fast, consistent and personal answer.\nPackaging: Every order ships in a kraft box tied with our signature pink satin bow and a Vivian thank-you card.",
        "p05:Marble collection": "## Marble collection\n- Sunset Ruffle Tie Top with Flowing Dress\n- Sunset Ruffle Tie Top\n- Ocean Flowing Dress\n- Ocean Ruffle Tie Top\nEach piece comes in Sunset, Ocean and Orchid.",
        "p05:Soft collection": "## Soft collection\n- Sage Green Tie Top with Flowing Dress\n- Sage Green Tie Top\n- Deep Red Flowing Dress\n- Deep Red Tie Top\nEach piece comes in Sage green and Deep red.",
        "p06": "## Polka and Lace collections\nPolka: Ivory Polka Top; Midnight Polka Top.\nLace: Polka Lace Top with Satin Skirt; Deep Brown Lace Satin Top with Skirt.\nThe story: Polka and Lace came from our research into 2026 trends, where polka dots and lace were leading. We adapted both to our customers and the Vivian image: long sleeves, modest cuts and soft flared cuffs. Each piece styles two ways, with jeans for every day or a satin skirt for occasions. Lace then built on Polka, bringing the print into the Polka Lace Top.\n- 118 orders across both collections\n- Sold out: Ivory Polka Top, Polka Lace Top\n- 12.2K views on the Deep Brown Lace launch post",
        "p07": "## Belle collection\n- Mocha Belle Set\n- Mauve Belle Set\n- Belle Top (shown with jeans)\n- Beige Belle Set\n- Belle Skirt\nThe set, the top and the skirt come in Mocha, Mauve and Beige.",
        "p08": "## Saira collection, for Eid\nThe Saira top, shown with a white skirt, with jeans, and from the back.\nPrints: Navy Saira, Blue Saira, Zariah, Gulnoor and Noor.",
        "p09": "## Social media strategy\nOrganic first, then paid: While supply was just us, we grew for 10 months on organic content and word of mouth. With a loyal niche audience and a manufacturer in place, we are now adding paid ads.\nLaunch playbook: A teaser, then a run of launch posts. Marble’s first three posts each passed 9K views and every colour sold out. Lace reached 63.4K TikTok views in 15 days.\nContent on Instagram and TikTok: Reels and TikToks built for discovery, shot with friends as real models in our real pieces, never AI.\nGrowth: Instagram views up 133.5% to 90.8K in 90 days, half from non-followers. Over 206K TikTok views.\nOrganic. Data-led.",
        "p10": "## Post performance\nReal results from our Marble and Soft launch posts on Instagram and TikTok.\nOrders by colour: Sunset 61, Ocean 30, Orchid 18, Sage green 14, Deep red 13.\nInstagram engagement rate: Sage green 2.9%, Sunset 2.4%, Deep red 2.1%, Ocean 1.5%, Orchid 1.4%.\nInsight: Sunset drew the most shares (76 on Instagram, 137 on TikTok) and the most orders (61). Engagement rate = likes, comments, reposts and shares divided by views.\n- 40.8K views on our Sunset TikTok\n- 1,266 likes on that one video\n- 378 saves, a strong buying signal\n- 9K+ views on each Marble launch post",
        "p11": "## Lace launch\nCase study, June 2026.\nGoal: Build buzz for our Lace collection before and during launch.\nWhat I did: Planned a five-post TikTok rollout, opening with a teaser that reached 13K views.\nResult: 63.4K views in 15 days. Our Marble launch (August 2025) followed the same playbook: about 62K views, with the Sunset video alone at 40.8K.",
        "p12": "## Our collections\n- Marble (August 2025), our first collection\n- Soft (December 2025)\n- Polka (March 2026)\n- Lace (June 2026)\n- Belle (September to November 2026)\nA new collection is on the way. Every order ships in packaging we designed ourselves.",
        "p13": "## Strategy and future\nVivian, 2025 to present.\nOrganic first: We wanted every follower to be real and engaged. Targeted growth suited our small batches and still brought steady orders and repeat customers.\nContent and reach: Reels and TikToks made for engagement, real models, targeted ads, word of mouth, and pre-orders so we never hold unsold stock.\nWhat’s next: Producing with a manufacturer that matches our quality, then expanding to the Gulf, opening worldwide shipping and our first physical store.\nSkills and tools: Content planning, copywriting, shooting and editing (CapCut), Instagram insights, targeted ads, customer service.\nSelf-starter. Creative."
      },
      /* The orders bars on page p03, top to bottom: [collection, Instagram, TikTok, not split by channel, by colour]. */
      bars: { p03: [["Marble", 56, 53, 0, "Sunset 61, Ocean 30, Orchid 18"], ["Soft", 15, 12, 0, "Sage green 14, Deep red 13"], ["Polka", 13, 7, 0, "Ivory 10, Midnight 10"], ["Saira", 38, 21, 0, "Eid collection, five prints"], ["Lace", 51, 38, 9, "Deep brown 51, Polka lace 38, Satin skirt 9"], ["Belle", 64, 56, 0, "Beige 50, Mauve 49, Mocha 21"]] },
      swatches: [
        { page: "p05", look: "Ruffle tie top with flowing dress", on: 0, x0: 61, x1: 281, sw: [["Sunset", "s0-sunset", 88], ["Ocean", "s0-ocean", 148], ["Orchid", "s0-orchid", 208]] },
        { page: "p05", look: "Ruffle tie top", on: 0, x0: 281, x1: 501, sw: [["Sunset", "s1-sunset", 308], ["Ocean", "s1-ocean", 368], ["Orchid", "s1-orchid", 428]] },
        { page: "p05", look: "Flowing dress", on: 1, x0: 501, x1: 721, sw: [["Sunset", "s2-sunset", 528], ["Ocean", "s2-ocean", 588], ["Orchid", "s2-orchid", 648]] },
        { page: "p05", look: "Ruffle tie top with jeans", on: 1, x0: 721, x1: 941, sw: [["Sunset", "s3-sunset", 748], ["Ocean", "s3-ocean", 808], ["Orchid", "s3-orchid", 868]] },
        { page: "p05", look: "Tie top with flowing dress", on: 0, x0: 981, x1: 1201, sw: [["Sage green", "s4-sage", 1038], ["Deep red", "s4-deepred", 1098]] },
        { page: "p05", look: "Tie top", on: 0, x0: 1201, x1: 1421, sw: [["Sage green", "s5-sage", 1258], ["Deep red", "s5-deepred", 1318]] },
        { page: "p05", look: "Flowing dress", on: 1, x0: 1421, x1: 1641, sw: [["Sage green", "s6-sage", 1478], ["Deep red", "s6-deepred", 1538]] },
        { page: "p05", look: "Tie top with jeans", on: 1, x0: 1641, x1: 1861, sw: [["Sage green", "s7-sage", 1698], ["Deep red", "s7-deepred", 1758]] },
        { page: "p07", look: "Belle top", on: 1, x0: 535, x1: 755, sy: 991, sw: [["Mocha", "belle-mocha-row", 566], ["Mauve", "belle-mauve-row", 622], ["Beige", "belle-beige-row", 678]] },
        { page: "p07", look: "Belle skirt", on: 0, x0: 1015, x1: 1235, sy: 991, sw: [["Mocha", "skirt-mocha-row", 1044], ["Mauve", "skirt-mauve-row", 1102], ["Beige", "skirt-beige-row", 1160]] },
        { page: "p08", look: "Saira top", on: 0, x0: 630, x1: 1290, sy: 951, sw: [["Navy Saira", "saira-navy", 697], ["Blue Saira", "saira-blue", 817], ["Zariah", "saira-zariah", 937], ["Gulnoor", "saira-gulnoor", 1057], ["Noor", "saira-noor", 1177]] }
      ],
      /* Contact details for the customer service room, as shown on the cover of the Vivian portfolio */
      contact: [
        ["Email", "habeebarizwan2@gmail.com", "mailto:habeebarizwan2@gmail.com"],
        ["Instagram", "@vivian.srilanka", "https://www.instagram.com/vivian.srilanka/"],
        ["TikTok", "@vivian.srilankaa", "https://www.tiktok.com/@vivian.srilankaa"]
      ]
    },

    research: {
      object: "book", kicker: "The open notebook", title: "Research and writing",
      lede: "My research projects, written work and the thinking behind them.",
      /* The toolkit under the cards: [heading, [[name, what it is for, drawing (TOOLART in index.html), colour, link]]]. */
      kit: { title: "My research toolkit", line: "The sites I dig in, and the tools that turn what I find into an answer.",
        groups: [
          ["Where I find the data", [
            ["ITC Trade Map", "Who trades what, with whom", "ship", "#2f7fa8", "https://www.trademap.org"],
            ["UNCTAD", "Trade and development figures", "globe", "#3d68ad", "https://unctadstat.unctad.org"],
            ["WTO", "Tariffs and trade rules", "scale", "#28737a", "https://www.wto.org"],
            ["World Bank", "Country and market data", "bars", "#5e4a94", "https://data.worldbank.org"],
            ["IMF", "Economic outlooks", "coin", "#b9632d", "https://www.imf.org"]
          ]],
          ["Where I test it", [
            ["SPSS", "t-tests, ANOVA, MANOVA, regression", "bell", "#5e4a94"],
            ["Jamovi", "Statistics, tables and charts", "box", "#c94f86"],
            ["Excel", "PivotTables, lookups and graphs", "grid", "#3f8f63"]
          ]],
          ["Where I read and write", [
            ["Mendeley", "Sources and citations, in order", "quote", "#a3303b"],
            ["AI research tools", "To help me find papers to read", "spark", "#8a62b5"]
          ]]
        ] },
      slots: [
        { title: "Research projects", note: "Each project, its question and how I approached it.", link: ["Full project on LinkedIn", "https://www.linkedin.com/in/fathima-habeeba-rizwan-1a4101325/details/projects/"], body: "My bachelor’s thesis at Istanbul Medipol University (2025 to 2026), The Uncanny Valley Effect in AI-Generated Advertising, asks how AI-made ads affect consumer trust and brand perception. I ran a between-subjects experiment with 100 participants, comparing an AI-generated and a human-made Coca-Cola Christmas ad." },
        { title: "Written work", note: "Essays, reports and other pieces I have written.", body: "As an SDG Research Intern at Medipol SURKAM in Istanbul (February to July 2026), I collected and checked data from several sources and turned it into structured reports, on deadline." },
        { title: "Analysis", note: "Data and market analysis, with the methods I used.", link: ["Full projects on LinkedIn", "https://www.linkedin.com/in/fathima-habeeba-rizwan-1a4101325/details/projects/"], body: "Target Market Analysis for US fresh grapes (HS 080610), April to June 2025, with a co-contributor: we ranked export markets with RCA analysis and a Target Market Index built from ITC Trade Map, UNCTAD, WTO, World Bank and IMF data. Earlier, in 2023, I analysed a 300-record heart disease dataset in SPSS with t-tests, ANOVA, correlation and regression." },
        { title: "Investigations", note: "Topics I looked into in depth.", body: "" },
        { title: "Findings and insights", note: "What the work showed, in short.", body: "In my thesis, the AI-generated ad made viewers feel more eeriness, and lowered their trust, the expertise they saw in the brand, and their intention to buy. I tested this with t-tests, MANOVA and multiple regression in SPSS." }
      ]
    },

    work: {
      object: "laptop", kicker: "The laptop", title: "Experience, finance and skills",
      lede: "My working life, the finance work I have done and the skills I bring.",
      tabs: [
        { title: "Finance experience", note: "Roles and projects in finance and accounting.",
          /* screen = the windows on this tab (desk.js draws them); the body is only a stand-in. go = [button text, where it leads]. */
          screen: { hi: "My finance side", sub: "From a multinational’s spreadsheets to my own brand’s books.",
            wins: [
              { bar: "Internship", color: "#1f7a5a", when: "Aug to Oct 2023", title: "Finance Intern", org: "Hayleys Group (Hayleys PLC), Colombo", points: ["Kept Excel tracking of key figures for a large multinational group", "Analysed cost structures and trends", "Worked with colleagues across departments"], go: ["See my Excel skills", "tab:Technical and digital skills"] },
              { bar: "Vivian books", color: "#b0416b", when: "Aug 2025 to now", title: "Vivian’s finances", org: "My own brand, run with my sister", nums: [["2.51M", "LKR in sales"], ["433", "orders"], ["6", "collections"]], barsTitle: "Sales by collection, LKR", bars: [["Marble", 588600, "588,600"], ["Soft", 148500, "148,500"], ["Polka", 90000, "90,000"], ["Saira", 188800, "188,800"], ["Lace", 538700, "538,700"], ["Belle", 960000, "960,000"]], points: ["I keep the invoices and customer payment records", "I plan budgets, and track sales and costs"], go: ["Check out the numbers", "room:finances"] }
            ] }, body: "Finance Intern, Hayleys Group (Hayleys PLC), Colombo\nAugust to October 2023\n\n• Kept Excel tracking of key figures for a large multinational group\n• Analysed cost structures and trends\n• Worked with colleagues across departments\n\nAt Vivian I keep the invoice and customer payment records, plan budgets, and track sales and costs." },
        { title: "Professional experience", note: "Where I have worked and what I was responsible for.",
          screen: { hi: "Where I have worked", sub: "Three jobs, three very different desks.", layout: "main",
            wins: [
              { big: true, bar: "Vivian Sri Lanka", color: "#b0416b", when: "Aug 2025 to now", title: "Co-founder", org: "Vivian Sri Lanka", text: "I started Vivian with my sister: an e-commerce clothing brand making modest, made-to-order collections, designed in Sri Lanka.", nums: [["433", "orders"], ["2.51M", "LKR in sales"], ["63.4K", "views in 15 days"]], points: ["Planned the five-post TikTok rollout for our Lace launch", "Grew on organic content and word of mouth for 10 months, then added paid ads", "Kept every collection made to order, so we never held unsold stock", "Moved from making everything ourselves to working with a manufacturer"], go: ["Check out Vivian", "#vivian"] },
              { bar: "Research desk", color: "#3b56a8", when: "Feb to Jul 2026", title: "SDG Research Intern", org: "Medipol SURKAM, Istanbul", points: ["Collected and checked data from several sources", "Wrote structured reports to deadline and presented the findings"], go: ["Check out my research", "#research"] },
              { bar: "Finance desk", color: "#1f7a5a", when: "Aug to Oct 2023", title: "Finance Intern", org: "Hayleys Group, Colombo", go: ["See what I did there", "tab:Finance experience"] }
            ] }, body: "Co-founder, Vivian Sri Lanka\nAugust 2025 to present\n\nI started Vivian with my sister: an e-commerce clothing brand making modest, made-to-order collections, designed in Sri Lanka.\n\n• Six collections and 433 orders, with LKR 2.51M in sales\n• Planned a five-post TikTok rollout for the Lace launch: 63.4K views in 15 days\n• Grew on organic content and word of mouth for the first 10 months, then added paid ads\n• Kept every collection made to order, so we never held unsold stock\n• Moved from making everything ourselves to working with a manufacturer\n\nSDG Research Intern, Medipol SURKAM, Istanbul\nFebruary to July 2026\n\n• Collected and checked data from several sources\n• Wrote structured reports to deadline and presented the findings\n\nFinance Intern, Hayleys Group, Colombo\nAugust to October 2023" },
        { title: "Technical and digital skills", note: "Software, tools and digital skills.",
          hi: "Welcome to my desktop", sub: "Tap an app and I’ll tell you what I get up to in it.",
          /* The apps on the laptop's desktop. icon = a drawing named in index.html (DESK). While apps are listed, they show instead of the body. */
          apps: [
            { name: "CapCut", icon: "video", color: "#33304f", line: "Where Vivian’s Reels and TikToks come together. I shoot them, then I cut them.", chips: ["Shooting", "Editing"] },
            { name: "Instagram", icon: "insta", color: "#c94f86", line: "I post, then I read the numbers. Vivian’s views went up 133.5% to 90.8K in 90 days.", chips: ["Insights", "Post performance"], go: ["Check out the results", "room:marketing"] },
            { name: "TikTok", icon: "tiktok", color: "#28737a", line: "Five posts, teaser first: 63.4K views in 15 days. That was our Lace launch.", chips: ["Launch rollouts", "Short video"] },
            { name: "Higgsfield", icon: "motion", color: "#8a62b5", line: "AI animation. I give a still picture somewhere to go.", chips: ["AI animation"] },
            { name: "Claude Code", icon: "ai", color: "#c4683f", line: "It helps me answer Vivian’s DMs, so every customer gets a quick, personal reply.", chips: ["AI customer replies"] },
            { name: "This site", icon: "site", color: "#b9632d", line: "You’re standing in it. I built this room to show you my work.", chips: ["Website design"] },
            { name: "Excel", icon: "sheet", color: "#3f8f63", line: "Rows, columns, answers. I tracked key figures in it at Hayleys Group.", chips: ["PivotTables", "XLOOKUP", "VLOOKUP"], go: ["Check out my finance side", "tab:Finance experience"] },
            { name: "Power BI", icon: "bi", color: "#9a7008", line: "Numbers land better when you can see them, so I learned to turn them into dashboards.", chips: ["Course completed, December 2026"], go: ["See the certificate", "#certificate-6"] },
            { name: "SPSS", icon: "stats", color: "#5e4a94", line: "100 people, two Christmas ads, one question: can we feel it when AI made it? My thesis lives here.", chips: ["t-tests", "MANOVA", "Regression"], go: ["Check out my thesis", "#research"] },
            { name: "HubSpot", icon: "hub", color: "#d2604a", line: "Certified in social media, and yes, it’s framed on my wall.", chips: ["Certified, February 2026"], go: ["See the certificate", "#certificate-3"] },
            { name: "Targeted ads", icon: "ads", color: "#a53458", line: "Ten months of organic first, then paid ads on top.", chips: ["Paid social"] },
            { name: "Content plan", icon: "plan", color: "#4f8fb8", line: "Every launch starts as a plan and a good first line.", chips: ["Content planning", "Copywriting"] },
            { name: "PowerPoint", icon: "slides", color: "#bb5534", line: "For when the findings need to stand up and speak.", chips: ["Presenting findings"] },
            { name: "Word", icon: "doc", color: "#3d68ad", line: "Structured reports, in on deadline.", chips: ["Reports"] },
            { name: "Outlook", icon: "mail", color: "#2f7fa8", line: "Where my work emails go out from.", chips: ["Email"] }
          ],
          body: "From my work on Vivian:\n\n• Content planning and copywriting\n• Shooting and editing in CapCut\n• Instagram insights and post performance\n• Targeted ads\n• Customer replies automated with AI (Claude Code)\n\nTools:\n\n• Microsoft Excel (PivotTables, XLOOKUP, VLOOKUP), Word, PowerPoint and Outlook\n• Power BI (course completed)\n• HubSpot (certified)\n• IBM SPSS Statistics\n• AI animation in Higgsfield\n• Website design: I built this site" },
        { title: "Professional competencies", note: "How I work: the strengths employers can count on.",
          screen: { hi: "What you can count on", sub: "How I work, and the languages I do it in.", layout: "wide",
            wins: [
              { bar: "How I work", color: "#4a4aa0", title: "My strengths", tiles: [["Customer communication", "From first message to delivered order", "chat", "#b0416b"], ["Partner outreach", "Influencer collaborations for Vivian", "hands", "#8a4fb0"], ["Launch planning", "Promotions from teaser to sold out", "rocket", "#c05a2b"], ["Budgets and sales", "Planned, tracked and checked", "coins", "#1f7a5a"], ["Market research", "Knowing the customer before the product", "lens", "#2f6fa8"]], go: ["Check out my projects", "#research"] },
              { bar: "Languages", color: "#c05a2b", title: "I speak", langs: [["English", "Native", 3], ["Sinhalese", "Native", 3], ["Turkish", "Intermediate", 2], ["Tamil", "Limited working proficiency", 1], ["Hindi", "Limited working proficiency", 1]], go: ["Say hello", "#contact"] }
            ] }, body: "• Customer communication, from first message to delivered order\n• Partner outreach: influencer collaborations for Vivian\n• Launch and promotion planning\n• Budgeting and sales tracking\n• Market research\n\nLanguages: English and Sinhalese (native), Turkish (intermediate), Tamil and Hindi (limited working proficiency)." }
      ]
    },

    about: {
      object: "cup", kicker: "The coffee cup", title: "About me",
      lede: "Pull up a chair. This is me, a little more personally.",
      /* What the page shows (about.js draws it). The slots further down are only a stand-in.
         places = [country, small line, text, drawing, tag]; langs = [hello, how it sounds, language, level, language code]; love = [name, text, drawing]. */
      story: {
        big: [["I’ve lived in"], ["three countries,", 1], ["I speak"], ["five languages,", 2], ["and I’ll talk to"], ["anyone.", 3]],
        intro: "I’m Fathima: an International Trade and Finance graduate, co-founder of a clothing brand with my sister, and the person who built this room to show you around.",
        placesTitle: "Places I’ve called home",
        places: [
          ["Sri Lanka", "Where Vivian comes from", "Our clothes are designed here, and it’s where I did my first finance internship, in Colombo.", "lanka", "Island life"],
          ["Türkiye", "Four years of university", "I came to Istanbul for a degree and left with High Honours, a thesis and my Turkish.", "istanbul", "Student days"],
          ["United Arab Emirates", "Home right now", "I’m in Sharjah, starting my next chapter and ready for work.", "sharjah", "Today"]
        ],
        langsTitle: "I can say hello to a lot of people",
        langs: [["Hello!", "", "English", "Native", "en"], ["ආයුබෝවන්", "Ayubowan", "Sinhalese", "Native", "si"], ["Merhaba!", "", "Turkish", "Intermediate", "tr"], ["வணக்கம்", "Vanakkam", "Tamil", "Limited working", "ta"], ["नमस्ते", "Namaste", "Hindi", "Limited working", "hi"]],
        loveTitle: "What I love",
        love: [["Volunteering", "Giving my time to help people is one of my favourite things to do.", "give"], ["Being social", "New faces, long talks, a room full of people: that’s where I’m happiest.", "people"], ["Making clothes", "My sister and I saw a gap in modest, stylish clothes, so we filled it ourselves.", "dress"], ["Asking why", "What makes people trust an ad? I liked that question so much I wrote a thesis on it.", "spark"]],
        roadTitle: "How I got here",
        road: [["2022", "Started International Trade and Finance in Istanbul, on a Merit Scholarship"], ["2023", "Finance intern at Hayleys Group in Colombo"], ["2025", "Co-founded Vivian with my sister"], ["2026", "SDG research intern at Medipol SURKAM, then graduated"]],
        go: [["Say hello", "#contact"], ["See where I’ve worked", "#work"]]
      },
      slots: [
        { title: "Hello, I’m Fathima", note: "A short personal introduction.", body: "I’m an International Trade and Finance graduate from Istanbul Medipol University, now based in Sharjah, UAE. With my sister, I co-founded Vivian, a made-to-order womenswear brand, and I built this room to show you my work." },
        { title: "My journey", note: "My education and professional path so far.", body: "I studied International Trade and Finance at Istanbul Medipol University from 2022 to 2026, with a Merit Scholarship. Along the way I interned in finance at Hayleys Group in Colombo (2023), co-founded Vivian (2025), and worked as an SDG Research Intern at Medipol SURKAM (2026)." },
        { title: "What I love", note: "My interests, inside and outside work.", body: "" },
        { title: "How I see things", note: "My creative perspective.", body: "" },
        { title: "Where I’m going", note: "My ambitions and my approach to work.", body: "" }
      ]
    },

    contact: {
      object: "phone", kicker: "The phone", title: "Get in touch",
      lede: "The quickest ways to reach me.",
      /* Each row is an app on the phone screen. icon: mail, phone, linkedin, profiles, cv or location.
         body = the detail shown when the app opens; href = where its button goes (leave empty for none), action = what the button says;
         links = optional extra buttons, each { label, href }. */
      rows: [
        { icon: "mail", title: "Email", note: "My email address", body: "habeebarizwan2@gmail.com", href: "mailto:habeebarizwan2@gmail.com", action: "Write an email" },
        { icon: "linkedin", title: "LinkedIn", note: "My LinkedIn profile", body: "Fathima Habeeba Rizwan on LinkedIn", href: "https://www.linkedin.com/in/fathima-habeeba-rizwan-1a4101325/", action: "Open LinkedIn" },
        { icon: "profiles", title: "Profiles", note: "Other profiles and portfolios", body: "Vivian on Instagram @vivian.srilanka and on TikTok @vivian.srilankaa", href: "",
          links: [{ label: "Instagram", href: "https://www.instagram.com/vivian.srilanka/" }, { label: "TikTok", href: "https://www.tiktok.com/@vivian.srilankaa" }] },
        { icon: "cv", title: "CV", note: "View or download my CV", body: "My one-page CV: experience, projects, education and skills.", href: "Fathima_Rizwan_CV.pdf", action: "Open my CV" },
        { icon: "location", title: "Location", note: "Where I’m based", body: "Sharjah, United Arab Emirates", href: "" },
        /* The note app: visitors write a few words, and Send opens their email app with it ready to go to this address. */
        { icon: "note", title: "Leave a note", note: "Write me a quick note", body: "Write a few words, then press Send: your email app opens with the note ready to go.", mailto: "habeebarizwan2@gmail.com", subject: "A note from your portfolio" }
      ]
    },

    /* The gown by the door. diploma.pages = the pictures shown, in order (files in d/); private details are painted over. */
    graduation: {
      object: "gown", kicker: "The graduation gown", title: "I graduated!",
      degree: "BA International Trade and Finance", school: "Istanbul Medipol University, 2022 to 2026",
      lede: "After four years and one thesis, all in English, the gown is mine to hang up.",
      note: "I earned my Merit Scholarship by staying at the top of my department, consistently, for all four years.",
      facts: ["High Honour student", "GPA 3.65 out of 4.00", "Merit Scholarship", "Class of 2026"],
      diploma: { title: "My certificate and diploma", line: "My High Honours certificate and the first page of my diploma supplement. Tap one to read it.", pages: ["d/cert-honours.jpg", "d/diploma-1.jpg"], names: ["My High Honours certificate", "The first page of my diploma supplement"] }
    },

    certificates: {
      object: "cert-5", kicker: "The wall", title: "Certificates and awards",
      lede: "Each frame on my wall stands for a qualification. Tap one to see it.",
      /* One entry per frame, in the order cert-1 to cert-5 above. Entries after the fifth have no frame in the room picture, so they appear on the wall page only. pic = a picture of the certificate, shown in the frame (tall: true for an upright page). */
      items: [
        { name: "BA International Trade and Finance", institution: "Istanbul Medipol University", date: "2022 to 2026", details: "High Honour student, GPA 3.65 out of 4.00. Taught in English. Coursework included customer relationship management, international business negotiations, consumer behaviour, brand management and e-commerce.", file: "", pic: "d/diploma-1.jpg", tall: true },
        { name: "Merit Scholarship", institution: "Istanbul Medipol University", date: "", details: "Earned by staying at the top of my department, consistently, for all four years.", file: "" },
        { name: "HubSpot Social Media Certification", institution: "HubSpot Academy", date: "February 2026", details: "Social monitoring, content strategy, social engagement, social media policies and social ROI. Valid until March 2028.", file: "", pic: "d/cert-hubspot.jpg" },
        { name: "120-Hour TESOL / TEFL Certificate", institution: "World TESOL Academy", date: "August 2024", details: "An accredited course in teaching English to non-native students, in the classroom and online.", file: "", pic: "d/cert-tesol.jpg" },
        { name: "High Honours Certificate", institution: "Istanbul Medipol University", date: "12 June 2026", details: "Yüksek Onur Belgesi in Turkish. Awarded for my results when I graduated from International Trade and Finance (English) as a high honours student.", file: "", pic: "d/cert-honours.jpg" },
        { name: "Complete Guide to Power BI for Data Analysts", institution: "Microsoft Press, on LinkedIn Learning", date: "25 December 2026", details: "Completed the full course, 8 hours 33 minutes. Skills covered: data analysis and Microsoft Power BI.", file: "", pic: "d/cert-powerbi.jpg" }
      ]
    }
  }
};
