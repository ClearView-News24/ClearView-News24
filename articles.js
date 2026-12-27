/* =====================================================
   CLEARVIEW NEWS24 — SETTINGS + STORIES
   This is the ONLY file you edit to add or change news.
   ===================================================== */

window.SITE = {
  name: "Clearview News24",
  facebook: "[YOUR FACEBOOK PAGE LINK]",   // e.g. https://facebook.com/yourpage
  email: "[YOUR EMAIL ADDRESS]"             // subscribe requests go here
};

/* HOW TO ADD A STORY
   1. Copy the template below, paste it at the TOP of the list.
   2. Replace every [BRACKET] with your own text.
   3. Give it a new id number and a slug with no spaces (use dashes).
   4. Images: upload the picture to the same folder and write its name.
   Categories allowed: South Africa, World, Business, Technology, Sport, Culture, Lifestyle

  {
    id: 99,
    slug: "[your-story-slug]",
    title: "[Your headline]",
    summary: "[One or two sentences that sum up the story]",
    category: "[Category]",
    coverImage: "[picture-name.jpg]",
    author: "[Your name]",
    date: "[2026-12-12]",
    featured: false,
    sample: false,
    content: [
      "[First paragraph]",
      "[Second paragraph]",
      "[Third paragraph]"
    ]
  },
*/

window.ARTICLES = [
  {
    id: 12, slug: "boko-haram-kills-56-chadian-soldiers",
    title: "Boko Haram attack kills 56 Chadian soldiers near the Niger border",
    summary: "Chad's army says 145 more were wounded in one of the deadliest recent cross-border attacks by the group.",
    category: "World", coverImage: "chad-soldiers.jpg", caption: "File photo: Chadian soldiers at the Baga Sola military base in Lake Chad province. Photo: Joris Bolomey/AFP", date: "2026-12-26",
    content: [
      "Boko Haram militants killed 56 Chadian soldiers and wounded 145 others in an attack on an army patrol in the Lake Chad region, near the border with Niger, the army said in a statement late on Friday. It is one of the deadliest recent cross-border attacks by the Nigeria-based group.",
      "The army said about 200 militants were also killed, according to Al Jazeera. The official toll came a day after the army first said it had suffered casualties without giving a number. In May, another Boko Haram attack on a Chadian outpost in the same region killed 23 soldiers.",
      "Sources: Reuters, AP, AFP, Al Jazeera, BBC."
    ]
  },
  {
    id: 11, slug: "kyiv-struck-after-christmas-truce", featured: true,
    title: "Russia strikes Kyiv an hour after the Christmas truce ends",
    summary: "The 48-hour ceasefire expired late on Friday. Within about an hour, missiles hit the capital, killing one person and cutting water and power.",
    category: "World", coverImage: "kyiv-strike.jpg", caption: "File photo: firefighters at the site of a building hit in an earlier Russian attack on Kyiv. Photo: Efrem Lukatsky/AP", date: "2026-12-26",
    content: [
      "Russia fired ballistic missiles at Kyiv about an hour after a US-brokered 48-hour Christmas ceasefire expired at 11:01pm on Friday, according to Ukrainian authorities. One person was killed and more than a dozen were wounded.",
      "The strikes left large parts of the city without running water, and power was also cut. Moscow said it had targeted a power plant in Kyiv. Both sides had accused each other of thousands of violations during the truce, although President Volodymyr Zelenskyy said Russia had held back long-range missile strikes while it lasted.",
      "Reports describe the truce as the first of three pauses planned over the holidays with US backing, and the new attacks have raised doubts about a New Year ceasefire. With temperatures low, damage to water and heating systems is a serious risk for civilians.",
      "Sources: Kyiv Independent, Al Jazeera, Associated Press, AFP."
    ]
  },
  {
    id: 10, slug: "finland-shoots-down-russian-missile",
    title: "Finland says downed object was very likely a Russian cruise missile",
    summary: "President Alexander Stubb says the missile carried explosives, but he sees no sign Finland was deliberately targeted.",
    category: "World", coverImage: "technology.jpg", date: "2026-12-25",
    content: [
      "Finland's air force shot down an object over central Finland on 23 December. On Christmas Day, President Alexander Stubb said it was highly likely a Russian Kh-101 cruise missile that was carrying explosives. It is the first reported intercept of its kind in the Nordic and Baltic region during the Ukraine war.",
      "The foreign ministry summoned Russia's ambassador to demand an explanation. Stubb said there was no reason to believe the incident was a deliberate act against Finland, at least so far, and that Finland is not facing a direct military threat, though he called the incident very serious and exceptional.",
      "Separately, Finland's defence minister said a Russian military aircraft is suspected of violating Finnish airspace over the Gulf of Finland on Christmas evening, and an investigation has begun. Finnish media identified the aircraft as an An-124 cargo plane.",
      "Finland is a NATO member and shares a border of about 1,340 km with Russia. The Kremlin said it would not comment until an investigation is complete.",
      "Sources: AP, AFP, Reuters, Kyiv Independent."
    ]
  },
  {
    id: 9, slug: "boxing-day-test-centurion-day-one",
    title: "Bavuma fights alone as England bowl Proteas out for 247 at Centurion",
    summary: "England lead the series 1-0 and ended day one of the Boxing Day Test on 8 for no loss.",
    category: "Sport", coverImage: "sport.jpg", date: "2026-12-26",
    content: [
      "South Africa won the toss but were bowled out for 247 on day one of the second Test at SuperSport Park. The hosts lost four wickets in the opening session, reaching lunch on 72 for 4, with Ollie Robinson, Jofra Archer and Gus Atkinson among the wicket-takers.",
      "Captain Temba Bavuma led a fightback with 84 off 193 balls before Atkinson ended his innings. Reports say the rest of the batting fell away quickly without him. Dan Lawrence also took a wicket, that of Mulder for 16.",
      "England closed on 8 for 0. They won the first Test at the Wanderers by 218 runs and lead the three-match series 1-0, with the final Test to follow in Cape Town. If England win at Centurion, the series is theirs with a match to spare.",
      "Day two is under way today, so check live scores for the latest.",
      "Sources: Reuters, The Guardian, ANI, EWN."
    ]
  },
  {
    id: 8, slug: "clarence-munyai-dies-aged-28",
    title: "Sprinter Clarence Munyai, South Africa's 200m record holder, dies aged 28",
    summary: "His family confirmed he died on Christmas Eve. No cause of death has been given.",
    category: "Sport", coverImage: "mountain.jpg", date: "2026-12-25",
    content: [
      "Clarence Munyai, South Africa's men's 200m record holder, died on 24 December at the age of 28, his family and Athletics South Africa confirmed on Christmas Day. The family's statement did not give a cause of death.",
      "Munyai set the national record of 19.69 seconds in Pretoria in March 2018, a mark that still stands. He represented South Africa at the Olympic Games in Rio in 2016 and Tokyo in 2020 and won 200m bronze at the 2022 African Championships. He had recently switched to the Enhanced Games, according to Al Jazeera.",
      "In a statement the family called him a much-loved son and brother and said his passing leaves a great void. Athletics South Africa appealed for the family's privacy as they make funeral arrangements.",
      "Sources: TimesLIVE, eNCA, EWN, Al Jazeera."
    ]
  },
  {
    id: 7, slug: "sbahle-mpisane-found-murdered",
    title: "Police probe the murder of influencer Sbahle Mpisane in Johannesburg",
    summary: "The 33-year-old was found stabbed near an informal settlement in Brixton on Christmas Eve. A person of interest is being questioned.",
    category: "South Africa", coverImage: "capetown.jpg", date: "2026-12-24",
    content: [
      "Fitness influencer and reality TV personality Sbahle Mpisane, 33, was found dead near the Slovo Park informal settlement and a dumping site in Brixton, Johannesburg, on the morning of 24 December. She was the stepdaughter of businesswoman Shauwn Mkhize.",
      "Gauteng deputy police commissioner Major General Fred Kekana said she was stabbed with a sharp object and not shot, correcting early reports. Police say they are following leads and questioning a person of interest, but no suspect has been named and the motive is unclear. Investigators are trying to establish whether she was killed where she was found or her body was dumped there.",
      "Shauwn Mkhize has expressed deep sadness over her death. Anyone with information can contact the police.",
      "Sources: Daily Maverick, TimesLIVE, IOL, eNCA."
    ]
  },
  {
    id: 6, slug: "turffontein-wembley-shack-fire",
    title: "Families homeless after Boxing Day shack fire in Turffontein",
    summary: "Thirteen shacks were destroyed at the Wembley informal settlement. Sassa has delivered emergency aid.",
    category: "South Africa", coverImage: "fashion.jpg", date: "2026-12-26",
    content: [
      "A fire destroyed 13 shacks at the Wembley informal settlement in Turffontein, Johannesburg, in the early hours of Saturday 26 December, leaving families without homes and belongings.",
      "The South African Social Security Agency in Gauteng rushed emergency aid to the affected families. Children from the settlement attend Turffontein Primary, La Rochelle Primary and Sipho Primary schools, so help with school needs will matter in the new year.",
      "The cause of the fire has not been reported. Sassa also recently responded to a fire in Alexandra where more than 20 shacks were destroyed. Residents are urged to be careful with open flames, candles and gas during the festive season.",
      "Source: The Citizen."
    ]
  }
].map((s) => ({ author: "Clearview News24 desk", featured: false, sample: false, ...s }));
