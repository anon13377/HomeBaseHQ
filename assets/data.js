/* Home Base HQ. Single source of truth for the weekday missions.
   Edit here and every day page, the hub, and the point math follow. */

/* Week order runs heaviest to lightest: Friday is the easy day. */

const DAYS = [
{ id:"mon", name:"Monday", zone:"🚪 ENTRY", room:"Garage Door + Front Door", emoji:"🚪",
  rule:"MICROFIBER AND THE ALL-PURPOSE SPRAY · BOTH DOORS, NOT JUST ONE",
  dish:{am:{e:"top rack", m:"bottom rack"}, pm:{e:"bottom rack", m:"top rack"}},
  e:["Wipe BOTH door handles, both sides, and the light switches. Microfiber and the all-purpose spray",
     "Every backpack on a hook, zipped, off the floor. Both doors",
     "Every coat and jacket hung up. None on the bench, none on the stair rail",
     "Wipe the bench and the shelf, odds and ends to their real spots"],
  m:["Every shoe matched into a pair, at both doors",
     "All pairs in one straight row against the wall",
     "Shoes that do not belong here go back to their own closet",
     "Shake out both mats, then sweep both entry floors"],
  e2t:"E's room reset",
  e2:["Bed made, floor completely clear",
      "Desk and nightstand cleared off",
      "Dirty clothes in the hamper, nothing shoved under the bed"],
  m2t:"💜 M ZONE A · Sleep and Totes",
  m2:["Bed made, Sleep Squad on the pillows",
      "Headboard ledge is just for the decorations",
      "All three totes out, lids SNAPPED, slid back straight",
      "Nothing loose under the bed at all",
      "Window sill cleared, floor vents clear",
      "Floor around the bed completely clear"],
  notes:[] },

{ id:"tue", name:"Tuesday", zone:"🚿 BATHROOMS", room:"Both Bathrooms", emoji:"🚿",
  rule:"PICK UP AND PUT AWAY · NO CLEANERS, NO TOILETS, NO SINKS",
  dish:{am:{e:"bottom rack", m:"top rack"}, pm:{e:"top rack", m:"bottom rack"}},
  e:["Wipe the door handle and light switch. Microfiber and the all-purpose spray",
     "Toothbrushes and toothpaste put away in the drawer",
     "Everything else off the counter. Hair stuff in its bin, no cups, no bottles. Bare counter",
     "Hang the towels straight",
     "Bath toys back in their bin"],
  m:["Both bathroom trashes emptied, new bags in",
     "Every piece of clothing off both bathroom floors. Dirty to the hamper, clean back to your room",
     "Everything else off both floors",
     "Sweep both bathroom floors, behind the door and around the toilet base"],
  e2t:"E's desk and dresser",
  e2:["Clear the whole desk and dresser top",
      "Put away what belongs somewhere else",
      "Close every drawer all the way"],
  m2t:"💜 M's room quick reset",
  m2:["Bed made, Sleep Squad on the pillows",
      "Floor completely clear",
      "Clothes in the hamper or folded in the drawer",
      "Desk mat cleared to bare mat",
      "Every drawer pushed all the way in"],
  notes:[
    {t:"alert", h:"Nobody is cleaning a toilet.", b:"Not yet. Tuesday is pick up, put away, empty the trash, and sweep. That is the whole job."}
  ]},

{ id:"wed", name:"Wednesday", zone:"🛋️ LIVING ROOM", room:"Living Room", emoji:"🛋️",
  rule:"DUST HIGH FIRST, THEN WIPE LOW · NOTHING TOUCHES THE TV SCREEN",
  dish:{am:{e:"top rack", m:"bottom rack"}, pm:{e:"bottom rack", m:"top rack"}},
  e:["Wipe the door handle and light switch. Microfiber and the all-purpose spray",
     "Dust the high shelves and picture frames FIRST, high to low",
     "Wipe the remotes and the controllers with a microfiber",
     "Clear and wipe the coffee table and the end tables",
     "Clear and wipe the TV stand, top AND shelves. Remotes to the remote spot, cords tucked"],
  m:["Everything on the floor that is not furniture goes to its real spot",
     "Cushions straightened, pillows up, blankets folded",
     "Look under the couch and behind the pillows"],
  e2t:"E's closet and drawers",
  e2:["Clean clothes folded and put where they belong",
      "Drawers actually close",
      "Shoes paired on the closet floor"],
  m2t:"💜 M ZONE B · Desk and Dresser",
  m2:["Desk mat cleared to bare mat, chair pushed in",
      "Back ledge tidy, everything in the fidget caddy actually in it",
      "Desk lower shelf bins lined up straight in a row, lids on",
      "Dresser top down to the 5 things: lamp, jewelry stand, MVA box, frame, lava lamp",
      "Every dresser drawer pushed all the way in. If a drawer will not shut, it is too full, so fold it, do not shove it",
      "The four under-dresser bins pushed in",
      "Both pink towers closed, tops cleared",
      "All clothing off the floor and out of the corners"],
  notes:[
    {t:"danger", h:"Do not touch the TV screen.", b:"No spray, no microfiber, no paper towel, nothing. The stand and the shelves get wiped. The screen does not."},
    {t:"alert", h:"This desk is the homework zone.", b:"It has to start empty or homework has nowhere to go."}
  ]},

{ id:"thu", name:"Thursday", zone:"🧹 FLOORS + STAIRS", room:"Every Floor In The House", emoji:"🧹",
  rule:"FLOORS ARE ALWAYS LAST · PICK EVERYTHING UP BEFORE ANYTHING ELSE",
  dish:{am:{e:"bottom rack", m:"top rack"}, pm:{e:"top rack", m:"bottom rack"}},
  e:["Vacuum the living room, edges first, then the middle",
     "Vacuum the hallway and your own bedroom, including under the bed",
     "Sweep, then mop the kitchen floor",
     "DUMP the mop water and refill it clean",
     "Sweep, then mop both bathroom floors with the fresh water"],
  m:["Pick up every single thing off every floor first. That is what makes the vacuuming possible",
     "Vacuum your own bedroom, including under the bed"],
  e2t:"🪜 The Stairs (broom and brush, no vacuum)",
  e2:["Carry off every single thing sitting on a step",
      "Wipe the handrail on the way up. Microfiber and the all-purpose spray",
      "Top step DOWN: brush the edges, the corners, and the front lip",
      "Sweep each step into the dustpan before moving down",
      "Do the tall part of the step, the bit you kick with your toe",
      "Scuff marks with the eraser sponge, not a wet rag"],
  m2t:"💜 M's room quick reset",
  m2:["Bed made, Sleep Squad on the pillows",
      "Floor completely clear",
      "Clothes in the hamper or folded in the drawer",
      "Books back on the wall ledges, spines out",
      "Every drawer pushed all the way in"],
  notes:[
    {t:"danger", h:"Never carry mop water between the kitchen and a bathroom.", b:"Dump it, rinse the bucket, refill. Mopping a bathroom with kitchen water is worse than not mopping at all."},
    {t:"alert", h:"There is no vacuum for the stairs.", b:"Stairs get the broom and the dustpan brush, worked from the top step down. Same idea, same order, no vacuum."},
    {t:"danger", h:"Nobody carries the vacuum up or down the stairs.", b:"Pushing it around on a flat floor is fine. Carrying it between floors is not. Ask a grown-up to move it."}
  ]},

{ id:"fri", name:"Friday", zone:"🍳 KITCHEN", room:"Kitchen · 3 Counters + The Island", emoji:"🍳",
  rule:"THE EASY DAY · WIPE DOWN, PICK UP, SWEEP, THEN TOTE DUMP",
  dish:{am:{e:"top rack", m:"bottom rack"}, pm:{e:"bottom rack", m:"top rack"}},
  e:["Wipe the door handle and light switch. Microfiber and the all-purpose spray",
     "Clear the kitchen table to bare wood, then wipe it",
     "Wipe all three counters, top to bottom, one direction",
     "Wipe the island, the top and the edges"],
  m:["Everything that is not kitchen stuff leaves the kitchen",
     "Spot-wipe the cabinet handles and any hand marks",
     "Empty the kitchen trash, new bag in, wipe the can if it is sticky",
     "Sweep the kitchen floor, the corners and under the table and the island"],
  e2t:"Tote Dump support crew",
  e2:["Run the 15 minute timer and the music",
      "Walk the LIVES SOMEWHERE ELSE pile to its real spots",
      "Take the GOES bag out to the car today"],
  m2t:"💜 M ZONE C + 🎲 TOTE DUMP",
  m2:["Stuffie basket at or under the top edge",
      "Barbie shelf reset, all three Dreamhouse floors cleared",
      "Books back on both wall ledges, spines out",
      "Corner tidied up, closet baskets back, backpack hung",
      "Dump the whole tote out on the bed",
      "Three piles: lives here, lives elsewhere, goes",
      "Refill and close the lid. Lid will not close? One more thing goes",
      "Swap a few things with the Rotation Tote in the closet",
      "GOES bag leaves the house today"],
  notes:[
    {t:"alert", h:"No stove, no convection oven, no sink.", b:"Those are not kitchen jobs yet. Counters, the island, the table, the trash, and the floor. That is it."}
  ],
  bonuses:[
    {id:"b1", pts:50, kid:"team", label:"🎲 Tote Dump done, sorted, and refilled"},
    {id:"b2", pts:15, kid:"team", label:"⏱️ Beat the 15 minute timer"},
    {id:"b4", pts:25, kid:"team", label:"🔒 Every lid in the room closes"},
    {id:"b5", pts:50, kid:"m", label:"🔥 Five Door Test passes in a row this week"}
  ]}
];

const TOTES = ["Under-bed tote 1","Under-bed tote 2","Under-bed tote 3","The stuffed animal basket",
"The pink tower by the door","The pink tower by the Barbie shelf","The Barbie doll cube",
"The four bins under the dresser","The desk lower shelf bins","The closet floor baskets"];

/* Weekend, used by monthly.html */
const WEEKEND = [
  "Laundry: sort it, run it, fold it, put it away",
  "Garbage out to the curb",
  "Recycling out to the curb"
];

/* The monthly work, split across the Sundays of each month so no single
   Sunday is a slog. The page works out which Sunday of the month today is. */
const SUNDAY_BLOCKS = [
  { n:1, title:"Bedroom deep pass",
    items:[
      "<b>Pull and Vacuum</b> under M's bed: all three totes out, vacuum, wipe the lids, slide them back",
      "The five <b>Sleep Squad</b> stuffies through the wash",
      "Wash both doormats with soap and water, <b>both sides</b>",
      "Open the <b>Maybe Box</b> and decide on anything that has been in there 4 weeks"
    ]},
  { n:2, title:"Edges and vents",
    items:[
      "Baseboards in the living room and the hallway",
      "Floor vents and registers, every room"
    ]},
  { n:3, title:"Fronts and sills",
    items:[
      "Cabinet fronts in the kitchen, <b>top cabinets and bottom cabinets</b>",
      "Windowsills, every room"
    ]},
  { n:4, title:"Cans",
    items:[
      "Wipe out the kitchen trash can itself, not just a new bag",
      "Wipe out <b>both bathroom</b> trash cans"
    ]},
  { n:5, title:"Catch-up Sunday",
    items:[
      "Nothing new. Finish anything from the first four Sundays that got missed",
      "If nothing was missed, this Sunday is off"
    ]}
];
