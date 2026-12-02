export interface ShopProduct {
  slug: string;
  name: string;
  tagline: string;
  price: number;
  listPrice: number;
  gumroad: string;
  problem: string;
  inside: string[];
  forWho: string;
}

export const products: ShopProduct[] = [
  {
    slug: "outfit-planner",
    name: "What-to-Wear Outfit Planner",
    tagline: "A whole year of \u201cwhat to wear\u201d \u2014 decided in advance, from clothes you already own.",
    price: 12,
    listPrice: 24,
    gumroad: "https://getdigitalnest.gumroad.com/l/outfit-edits-outfit-planner",
    problem: "Standing in front of a full closet thinking \u201cI have nothing to wear\u201d is not a wardrobe problem \u2014 it is a planning problem. Without a plan you re-wear the same five outfits, forget the good pieces at the back of the rail, and buy new clothes that do not match anything you own. That costs money every single month.",
    inside: [
      "12 monthly outfit calendars \u2014 a planned look for every day of the year",
      "Weekly outfit-planning pages to map the week in ten minutes",
      "A full wardrobe inventory, so you finally know what you actually own",
      "\u201cShop your closet\u201d prompts that build new outfits from old pieces",
      "Seasonal capsule checklists for spring, summer, fall and winter",
    ],
    forWho: "For anyone who loves clothes but hates the daily decision \u2014 especially if your closet is full and your mornings are still stressful.",
  },
  {
    slug: "capsule-workbook",
    name: "Capsule Wardrobe Workbook",
    tagline: "Fewer pieces, better outfits: build a capsule wardrobe that actually mixes and matches.",
    price: 9,
    listPrice: 18,
    gumroad: "https://getdigitalnest.gumroad.com/l/outfit-edits-capsule-workbook",
    problem: "A closet full of random pieces gives you random outfits. Most wardrobes are worn about 20% of the time \u2014 the rest is money hanging on a rail. A capsule fixes that, but only if it is built on what you own and how you live, not on a generic list from the internet.",
    inside: [
      "A step-by-step wardrobe audit \u2014 keep, fix, or release, piece by piece",
      "Season-by-season capsule planner pages",
      "Declutter decision pages for the \u201cbut I might wear it\u201d pile",
      "A gap list and shopping list, so new buys fill holes instead of adding clutter",
      "A cost-per-wear tracker that shows which pieces truly earn their place",
    ],
    forWho: "For women who want a smaller wardrobe that works harder \u2014 including the over-40 and over-50 readers who ask us for exactly this.",
  },
  {
    slug: "style-workbook",
    name: "Personal Style Workbook",
    tagline: "Find the style that is actually yours \u2014 and stop copying outfits that never feel right.",
    price: 10,
    listPrice: 20,
    gumroad: "https://getdigitalnest.gumroad.com/l/outfit-edits-style-workbook",
    problem: "Saving hundreds of outfit photos and still not knowing your style is exhausting. Trends change every month; the women who always look put-together are not chasing them \u2014 they know their colours, their shapes and their formulas, and they repeat them.",
    inside: [
      "Style identity worksheets to name your personal look in your own words",
      "A colour-palette finder \u2014 the shades that flatter you, on one page",
      "Body-shape dressing guides that work with your shape, not against it",
      "Signature outfit formulas you can repeat all season without looking repetitive",
      "A style-goals tracker for the season ahead",
    ],
    forWho: "For anyone rebuilding their style \u2014 a new season of life, a new job, or simply tired of outfits that look great on someone else.",
  },
  {
    slug: "travel-planner",
    name: "Travel Outfit Packing Planner",
    tagline: "Pack light, dress well: a planned outfit for every day of the trip, from one small capsule.",
    price: 8,
    listPrice: 16,
    gumroad: "https://getdigitalnest.gumroad.com/l/outfit-edits-travel-planner",
    problem: "Overpacking is just under-planning. A suitcase stuffed with \u201cjust in case\u201d pieces still leaves you with nothing that goes together \u2014 and overweight-baggage fees are the most expensive outfit you will ever buy.",
    inside: [
      "Trip capsule builders for 3, 5 and 7-day trips",
      "Weather-based packing checklists \u2014 cold, mild and warm destinations",
      "An outfit-per-day planner, so every day is decided before you leave",
      "Carry-on maths: how many outfits each piece must earn",
      "A rewear and laundry planner for longer trips",
    ],
    forWho: "For travellers who want one carry-on and zero outfit stress \u2014 city breaks, winter trips and capsule-wardrobe fans alike.",
  },
  {
    slug: "wedding-planner",
    name: "The Wedding Guest Outfit Planner",
    tagline: "Every invitation, sorted \u2014 the right outfit, on budget, with nothing bought twice.",
    price: 8,
    listPrice: 16,
    gumroad: "https://getdigitalnest.gumroad.com/l/outfit-edits-wedding-planner",
    problem: "Wedding season quietly drains money: a new dress for every invitation, shoes that match nothing, and a closet of one-time outfits. The guests who look best are rarely the ones who spent most \u2014 they planned, and they re-wore cleverly.",
    inside: [
      "A dress-code decoder \u2014 black tie to garden party, translated",
      "Outfit option worksheets for each invitation",
      "A budget tracker for the whole season",
      "Accessories and shoes pairing pages \u2014 use what you own first",
      "A photo-ready checklist for the day itself",
      "A rewear planner, so one great outfit works all season",
    ],
    forWho: "For anyone with more than one wedding or big occasion this year \u2014 and for Christmas-party and work-event dressing too.",
  },
  {
    slug: "free-outfit-plan",
    name: "The 7-Day Outfit Plan & Wardrobe Planner",
    tagline: "Our free starter planner: one page for your wardrobe, seven days of outfits from pieces you own.",
    price: 0,
    listPrice: 0,
    gumroad: "https://getdigitalnest.gumroad.com/l/outfit-edits-free-outfit-plan",
    problem: "Start here. Before you buy anything \u2014 including our bigger planners \u2014 see what your current wardrobe can already do. Most readers are surprised: a week of good outfits is usually already hanging in the closet.",
    inside: [
      "A one-page wardrobe planner \u2014 pin it inside the closet door",
      "Seven days of outfit formulas built from staple pieces",
      "A quick wins checklist for the pieces you forgot you owned",
    ],
    forWho: "For every Outfit Edits reader. Free, printable, and a perfect first step before the full planners.",
  },
];
