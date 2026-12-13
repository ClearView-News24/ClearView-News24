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

const sampleText = (summary) => [
  "This is a sample article created to demonstrate Clearview News24. It is not verified news or a report of a real event. Replace it with your own original reporting before sharing your publication.",
  summary,
  "Every good story starts with a question. In your published article, use this space to explain what happened, where it happened, and why it matters to your readers. Include clear context and attribute information to reliable sources.",
  "Bring readers closer to the story with interviews, useful details, and perspectives from your community. Separate established facts from opinion and identify anything that has not yet been confirmed.",
  "To replace this example, open articles.js, delete the sample story and add your own using the template at the top of the file."
];

window.ARTICLES = [
  { id: 1, slug: "a-new-chapter-for-our-cities", title: "A new chapter for our cities: the people shaping what comes next", summary: "From neighbourhood projects to bold new ideas, meet the communities reimagining the future of South African cities.", category: "South Africa", coverImage: "capetown.jpg", featured: true },
  { id: 2, slug: "clean-energy-next-chapter", title: "The next chapter in South Africa’s clean energy story", summary: "A closer look at the ideas, people and possibilities behind a greener future.", category: "Business", coverImage: "solar.jpg" },
  { id: 3, slug: "african-creativity-global-stage", title: "African creativity takes centre stage", summary: "A new generation of designers is telling stories that reach far beyond the runway.", category: "Culture", coverImage: "fashion.jpg" },
  { id: 4, slug: "small-business-big-ideas", title: "Small businesses, big ideas: a fresh perspective on local enterprise", summary: "The entrepreneurs bringing new energy to the places we call home.", category: "Business", coverImage: "waterfront.jpg" },
  { id: 5, slug: "technology-community", title: "How technology can bring communities closer together", summary: "Beyond the screen, there is a world of possibility for local innovation.", category: "Technology", coverImage: "technology.jpg" },
  { id: 6, slug: "next-generation-sport", title: "Meet the next generation finding their stride", summary: "The passion and persistence behind a new wave of sporting talent.", category: "Sport", coverImage: "sport.jpg" },
  { id: 7, slug: "a-slower-weekend", title: "The art of a slower weekend", summary: "Wide-open spaces, familiar places and a little more time for yourself.", category: "Lifestyle", coverImage: "mountain.jpg" },
  { id: 8, slug: "world-connected", title: "A connected world starts with a local conversation", summary: "Looking at global questions through the lens of everyday life.", category: "World", coverImage: "capetown.jpg" }
].map((s) => ({
  author: "Clearview News24 editorial desk",
  date: "2026-12-08",
  featured: false,
  sample: true,
  content: sampleText(s.summary),
  ...s
}));
