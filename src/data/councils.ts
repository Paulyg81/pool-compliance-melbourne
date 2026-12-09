// Melbourne councils with a council hub page at /councils/[slug]/.
// `name` must match the `council` field used in src/content/locations/*.md,
// which is how suburb pages are grouped under their council.
// Keep intros to general, accurate statements: no fees, statistics or
// council-specific procedures that haven't been checked against the council's own site.

export type Council = {
  slug: string;
  name: string;
  short: string;
  area: string;
  intro: string[];
};

export const COUNCILS: Council[] = [
  {
    slug: "banyule",
    name: "Banyule City Council",
    short: "Banyule",
    area: "north-east Melbourne",
    intro: [
      "Banyule takes in leafy north-eastern suburbs such as Greensborough, Montmorency, Heidelberg and Ivanhoe, much of it following the Plenty River and the Yarra. Established brick homes on mid-century blocks sit beside newer rebuilds, so pool barriers here range from decades-old timber and mesh fencing to recent frameless glass.",
      "Mature gardens are a defining feature of the municipality, and that matters for compliance: hedges, shrubs and overhanging branches that were small when a barrier was certified can grow into the non-climbable zone over the four years between inspections.",
    ],
  },
  {
    slug: "bayside",
    name: "Bayside City Council",
    short: "Bayside",
    area: "Melbourne's bayside south-east",
    intro: [
      "Bayside runs along Port Phillip Bay from Brighton through Hampton, Sandringham, Black Rock and Beaumaris. It has plenty of private pools, from heritage homes with older in-ground pools to modern rebuilds with frameless glass barriers.",
      "Coastal conditions are the local twist. Salt air wears hinges, latches and self-closing mechanisms faster than inland, and sloping cliff-top blocks often use retaining walls and decking as part of the barrier line, which inspectors look at closely.",
    ],
  },
  {
    slug: "boroondara",
    name: "Boroondara City Council",
    short: "Boroondara",
    area: "Melbourne's inner east",
    intro: [
      "Boroondara covers established inner-eastern suburbs including Kew, Balwyn, Camberwell and Hawthorn. Large period homes, heritage overlays and architect-designed rebuilds mean barrier designs here are often more elaborate than the suburban average, mixing masonry walls, glass and timber.",
      "Where different materials meet, and where a house wall with windows or doors forms part of the barrier, are the points inspectors check most carefully. Mature gardens and heritage fencing are the other common sources of issues.",
    ],
  },
  {
    slug: "brimbank",
    name: "Brimbank City Council",
    short: "Brimbank",
    area: "Melbourne's west",
    intro: [
      "Brimbank covers western suburbs such as Keilor, Sunshine, St Albans and Deer Park, with a mix of larger older properties along the Maribyrnong River corridor and standard suburban blocks.",
      "On bigger properties, barriers often run longer with several gates, and every gate needs to self-close and self-latch to the same standard as the main pool gate. On older homes, ageing gate hardware is the usual issue.",
    ],
  },
  {
    slug: "cardinia",
    name: "Cardinia Shire Council",
    short: "Cardinia",
    area: "Melbourne's outer south-east growth corridor",
    intro: [
      "Cardinia Shire includes the fast-growing Pakenham and Officer area on Melbourne's south-eastern edge, along with semi-rural towns further out. Much of the housing is recent, and many pools went in alongside a new home build.",
      "That brings a familiar pattern: temporary or builder-supplied fencing that was never replaced with a permanent compliant barrier, and new landscaping built against the fence line.",
    ],
  },
  {
    slug: "casey",
    name: "City of Casey",
    short: "Casey",
    area: "Melbourne's south-east",
    intro: [
      "Casey is one of Melbourne's most populous municipalities, covering Berwick, Narre Warren, Cranbourne and the surrounding growth suburbs. Housing ranges from established 1980s and 1990s estates to brand-new house-and-land packages.",
      "Above-ground pools and new-build pools are both common here. Fixed ladders on above-ground pools, temporary construction fencing still in place, and garden beds built against the barrier are the issues owners most often need to fix.",
    ],
  },
  {
    slug: "frankston",
    name: "Frankston City Council",
    short: "Frankston",
    area: "Melbourne's south-east, on the bay",
    intro: [
      "Frankston City stretches from the bayside streets of Frankston and Seaford to newer inland estates such as Carrum Downs and Langwarrin, so the age of local pools varies widely.",
      "Older coastal pools are more likely to have barriers built to a superseded standard and hardware worn by salt air. Newer inland pools more often have builder-installed fencing that needs checking against the current standard.",
    ],
  },
  {
    slug: "glen-eira",
    name: "Glen Eira City Council",
    short: "Glen Eira",
    area: "Melbourne's inner south-east",
    intro: [
      "Glen Eira covers Caulfield, Bentleigh, Elsternwick, Carnegie and surrounding suburbs. Older weatherboard and brick homes sit beside townhouse and unit developments, so pools range from original backyard installations to compact plunge pools.",
      "On older properties, warped timber pickets, low masonry walls and worn gate hardware are typical. On smaller redeveloped lots, keeping the non-climbable zone clear is the harder part.",
    ],
  },
  {
    slug: "hume",
    name: "Hume City Council",
    short: "Hume",
    area: "Melbourne's north",
    intro: [
      "Hume covers Melbourne's northern suburbs from Sunbury and Craigieburn to Broadmeadows and Greenvale, mixing older semi-rural properties with large newer estates.",
      "Larger blocks often have longer fence runs with several gates, while newer estates bring the usual builder-fencing and landscaping questions.",
    ],
  },
  {
    slug: "kingston",
    name: "Kingston City Council",
    short: "Kingston",
    area: "Melbourne's south-east, on the bay",
    intro: [
      "Kingston runs along the bay from Mentone and Mordialloc to Chelsea and Carrum, and inland through Cheltenham, Dingley Village and Clarinda. Most housing is established suburban stock with a growing share of townhouse redevelopment.",
      "Original barriers on older homes, and tight non-climbable zones on smaller redeveloped lots, are the common themes. Bayside streets add salt-air wear on gate hardware.",
    ],
  },
  {
    slug: "knox",
    name: "Knox City Council",
    short: "Knox",
    area: "Melbourne's outer east",
    intro: [
      "Knox covers Rowville, Ferntree Gully, Boronia, Wantirna and Scoresby, at the foot of the Dandenong Ranges. Much of the area was developed in the 1970s to 1990s, so many pools and barriers are now decades old.",
      "Wear is the main theme: timber that has moved, posts shifted by roots or sloping ground, and gate hinges and latches that no longer close reliably.",
    ],
  },
  {
    slug: "manningham",
    name: "Manningham City Council",
    short: "Manningham",
    area: "Melbourne's north-east",
    intro: [
      "Manningham covers Doncaster, Templestowe, Bulleen and Warrandyte, from busy suburban streets to large semi-rural blocks along the Yarra. Knockdown-rebuilds have brought many frameless glass and aluminium barriers.",
      "On rebuilds, gate hardware on glass gates is the usual issue. On larger blocks, secondary gates near sheds, driveways and paddocks need the same standard as the main pool gate.",
    ],
  },
  {
    slug: "maroondah",
    name: "Maroondah City Council",
    short: "Maroondah",
    area: "Melbourne's east",
    intro: [
      "Maroondah covers Ringwood, Croydon and surrounding eastern suburbs, where original family homes on larger blocks sit alongside newer medium-density development.",
      "Older barriers built to a since-tightened standard are common on established properties, while compact new lots make it hard to keep the non-climbable zone clear.",
    ],
  },
  {
    slug: "monash",
    name: "Monash City Council",
    short: "Monash",
    area: "Melbourne's south-east",
    intro: [
      "Monash takes in Glen Waverley, Mount Waverley, Wheelers Hill and Mulgrave. Many homes date from the 1960s to 1980s and have been extended or renovated since, often more than once.",
      "Renovation is the main source of new problems: decking, paving or planter boxes built against a previously compliant barrier can reduce its effective height or create a foothold.",
    ],
  },
  {
    slug: "moonee-valley",
    name: "Moonee Valley City Council",
    short: "Moonee Valley",
    area: "Melbourne's inner north-west",
    intro: [
      "Moonee Valley covers Essendon, Moonee Ponds, Ascot Vale and Strathmore. Older homes on narrower blocks mean pools often sit close to boundary fences.",
      "A boundary fence can work as part of a pool barrier, but only if it meets the pool barrier standard on the pool side. That is the question inspectors most often need to settle here.",
    ],
  },
  {
    slug: "mornington-peninsula",
    name: "Mornington Peninsula Shire",
    short: "Mornington Peninsula",
    area: "the Mornington Peninsula",
    intro: [
      "Mornington Peninsula Shire covers Mornington, Mount Eliza, Rosebud, Sorrento and the rest of the Peninsula. Holiday homes are common, and many have since become permanent residences.",
      "Barriers on holiday properties may have had little everyday use for years, so hinge and latch problems can surface once a house is lived in full time. Coastal gardens and salt air add to the wear.",
    ],
  },
  {
    slug: "nillumbik",
    name: "Nillumbik Shire Council",
    short: "Nillumbik",
    area: "Melbourne's semi-rural north-east",
    intro: [
      "Nillumbik covers Eltham, Diamond Creek, Research and the green-wedge townships beyond. Bushy, sloping blocks and owner-built mud-brick and timber homes give the area its character.",
      "Slope and vegetation drive most barrier issues here: retaining walls and steps near the fence line, gates on sloping paths that don't swing shut, and native plantings growing into the non-climbable zone.",
    ],
  },
  {
    slug: "whitehorse",
    name: "Whitehorse City Council",
    short: "Whitehorse",
    area: "Melbourne's east",
    intro: [
      "Whitehorse covers Box Hill, Blackburn, Mitcham, Vermont and Nunawading. Leafy established streets, especially around Blackburn's bushland reserves, sit beside steady unit and townhouse development.",
      "Mature trees and gardens near the barrier, and original gate hardware on older pools, are the usual issues.",
    ],
  },
  {
    slug: "wyndham",
    name: "Wyndham City Council",
    short: "Wyndham",
    area: "Melbourne's west",
    intro: [
      "Wyndham covers Werribee, Hoppers Crossing, Point Cook, Tarneit and Truganina, one of the fastest-growing areas in Victoria. Many pools were built with house-and-land packages.",
      "Builder-supplied fencing that was never checked against the barrier standard, side gates that don't self-close, and plunge pools on compact blocks are the common themes.",
    ],
  },
  {
    slug: "yarra-ranges",
    name: "Yarra Ranges Council",
    short: "Yarra Ranges",
    area: "Melbourne's outer east",
    intro: [
      "Yarra Ranges stretches from Croydon's outer streets and Lilydale to the Dandenong Ranges and the Yarra Valley. Blocks are often large, sloping and heavily vegetated.",
      "Terrain is the recurring factor: retaining walls that fall short on the pool side, split-level transitions in the barrier, and gates on inclines that don't self-close.",
    ],
  },
];

export const councilByName = (name: string) => COUNCILS.find((c) => c.name === name);
