// Portfolio projects shown on index.html and detail.html
// Each object: id, title, category, description, image, plus my own fields
// (alt, year, role, status, tools, lead, challenge, solution, more, keyPoints, faq)
// Exported so main.js can import it (both files load as modules)
export const projects = [
  {
    id: "ig-tracker",
    title: "Instagram Growth Tracker",
    category: "Web Development",
    description: "Tracks my Instagram stats over time so I can actually see what changed week to week.",
    image: "images/ig-tracker.svg",
    alt: "Bar chart rising from left to right on a navy background",
    year: 2026,
    role: "Developer and Designer",
    status: "Complete",
    tools: ["Node.js", "Express", "SQLite", "HTML", "CSS"],
    lead: "A dashboard project designed to organize social media statistics and present account growth in a simple and understandable way.",
    challenge: "Instagram only really shows you numbers for right now. I wanted to see how followers and engagement moved over time without screenshotting everything.",
    solution: "It saves snapshots of the account into a SQLite database. A small Express server reads them back and the dashboard shows the current numbers next to older ones.",
    more: "I kept the layout pretty bare on purpose. The numbers I check most sit at the top and the history is underneath, so comparing two dates takes a few seconds instead of opening a spreadsheet.",
    keyPoints: [
      "Snapshots saved locally in SQLite",
      "Express API feeding the dashboard",
      "Most-checked numbers up top"
    ],
    faq: [
      { q: "Why SQLite instead of a hosted database?", a: "It runs on my laptop with zero setup and it is plenty fast for one person." },
      { q: "Is it public?", a: "No, it is just for me, so there is no live link." }
    ]
  },
  {
    id: "averis",
    title: "Averis Compliance Website",
    category: "Business",
    description: "Site for my compliance business. I help Amazon sellers figure out why their documents got rejected.",
    image: "images/averis.svg",
    alt: "Document with a check mark inside a shield shape",
    year: 2026,
    role: "Founder, Designer and Developer",
    status: "Live",
    tools: ["React", "Vite", "Vercel"],
    lead: "Averis Compliance is a small business I run that reviews product compliance documents for Amazon FBA sellers. This is its website.",
    challenge: "Most sellers have no idea why Amazon rejected their certificate or test report, and compliance stuff is boring to read about. The site needed to explain it quickly without sounding like a big consulting firm.",
    solution: "I built it in React with Vite and hosted it on Vercel with my own domain. Every service has one fixed price so nobody has to ask for a quote, and the main button is a free first look.",
    more: "It covers things like FCC, CE, CPC, UN38.3 and SDS documents. A lot of my traffic comes from seller subreddits, and people there ignore anything that reads like an ad, so I kept the wording casual.",
    keyPoints: [
      "Four fixed-price services",
      "Live at averiscompliance.com",
      "Free first look to get people started"
    ],
    faq: [
      { q: "Who does the reviews?", a: "Me. Averis is just me, and the site is upfront about that." },
      { q: "Why React for a mostly static site?", a: "Reusing components like the pricing cards saved me a lot of copy-pasting." }
    ]
  },
  {
    id: "jarvis",
    title: "Jarvis Voice Assistant",
    category: "Web Development",
    description: "My own voice assistant. I say its name, ask for something, and it handles my calendar and email.",
    image: "images/jarvis.svg",
    alt: "Sound wave lines inside a circle",
    year: 2026,
    role: "Developer",
    status: "In progress",
    tools: ["Python", "Claude API", "Porcupine", "Deepgram", "Google Calendar API"],
    lead: "A voice assistant running on my Windows laptop. It wakes up when I say \"Jarvis\", talks back, and is hooked up to Gmail and Google Calendar.",
    challenge: "Siri and Google Assistant are slow and can not really do much with my own stuff. The one thing I needed was \"add this to my calendar on this day\" working every single time.",
    solution: "Porcupine listens for the wake word, Deepgram turns my voice into text live, and the Claude API figures out what I want. Then it calls the Google APIs to add the event or check my email.",
    more: "The first version recorded my whole sentence and then sent it off, which felt laggy. Switching to live streaming speech recognition cut most of that wait.",
    keyPoints: [
      "Wake word with Porcupine",
      "Live transcription with Deepgram",
      "Adds calendar events by voice"
    ],
    faq: [
      { q: "Does it cost money to run?", a: "A couple bucks a month in API costs." },
      { q: "Can it call my phone?", a: "Not yet. I wanted it to call me about important emails but put that on hold." }
    ]
  },
  {
    id: "gripscore",
    title: "GripScore Store Concept",
    category: "UX Design",
    description: "A fitness brand idea where your grip strength becomes a score you track, like steps.",
    image: "images/gripscore.svg",
    alt: "Circular gauge with a needle pointing to a high reading",
    year: 2026,
    role: "Brand and Web Designer",
    status: "In progress",
    tools: ["HTML", "CSS", "JavaScript", "Shopify"],
    lead: "GripScore is a brand I am working on around a digital hand grip tester. The idea is to sell grip strength as a number you track, not just a gadget.",
    challenge: "Grip testers are everywhere and cheap. If I just sold the device I would be competing with a hundred identical listings.",
    solution: "I mocked up a dark store with the same green as the device screen. The pages talk about the score first and the hardware second.",
    more: "Someone pointed out that the hardware is not the interesting part, the data is. So the next step is a percentile calculator where you can see how your score compares to people your age.",
    keyPoints: [
      "Name and look picked",
      "Store mockup built",
      "Percentile calculator is next"
    ],
    faq: [
      { q: "Is the store live?", a: "Not yet, it is on pause while I deal with school." },
      { q: "Why a dark theme?", a: "It matches the device screen and makes the number pop." }
    ]
  },
  {
    id: "ticketmaster-ia",
    title: "Ticketmaster.ca IA Redesign",
    category: "UX Design",
    description: "Group project where we picked apart how Ticketmaster.ca is organized and redesigned it.",
    image: "images/ticketmaster-ia.svg",
    alt: "Site map tree with one parent box connected to several child boxes",
    year: 2026,
    role: "UX Researcher (group project)",
    status: "Complete",
    tools: ["Figma", "Site mapping", "Usability analysis"],
    lead: "For CCT380 my group looked at how Ticketmaster.ca organizes everything and pitched a cleaner structure.",
    challenge: "The menus mix event types, venues and promos together, so you never really know where a specific show will be.",
    solution: "We mapped out the current site, flagged the spots where categories overlapped, and came up with a simpler structure with clearer labels.",
    more: "It was done in two parts. Part one was documenting how the site works now, part two was the redesign, where we had to back up every change with something we found in part one.",
    keyPoints: [
      "Mapped the whole current site",
      "Found where categories overlap",
      "Pitched a simpler navigation"
    ],
    faq: [
      { q: "Was this a solo project?", a: "No, it was a group project for CCT380." },
      { q: "What was the hardest part?", a: "Agreeing on category names that a normal person would understand." }
    ]
  },
  {
    id: "campus-cafe",
    title: "Campus Cafe Menu",
    category: "Web Development",
    description: "CCT360 lab: a cafe menu built with Bootstrap 6 where the items come from a JavaScript array.",
    image: "images/campus-cafe.svg",
    alt: "Coffee cup with steam lines",
    year: 2026,
    role: "Developer",
    status: "Complete",
    tools: ["Bootstrap 6", "JavaScript", "GitHub Pages"],
    lead: "A menu page for a campus cafe I made for CCT360 Labs 7 and 8.",
    challenge: "The lab wanted the menu items in a JavaScript array instead of typed into the HTML.",
    solution: "The items are in data.js and main.js builds the cards with map and join. It also has save buttons, a dark mode toggle and a search box.",
    more: "Honestly this lab was a warm-up for this project. Same idea: cards come from data, and one click listener on the container handles every button.",
    keyPoints: [
      "Cards built from an array",
      "Dark mode and saving",
      "Live on GitHub Pages"
    ],
    faq: [
      { q: "Where can I see it?", a: "raminairat.github.io/cct360-lab7-8" },
      { q: "What did I learn?", a: "Event delegation, and keeping the data out of the HTML." }
    ]
  },
  {
    id: "beyblade-inventory",
    title: "Resale Inventory System",
    category: "Data",
    description: "The spreadsheet I use to run my Beyblade reselling side hustle on eBay.",
    image: "images/beyblade-inventory.svg",
    alt: "Spreadsheet grid with three highlighted columns",
    year: 2026,
    role: "Owner and Analyst",
    status: "Ongoing",
    tools: ["Google Sheets", "eBay"],
    lead: "I buy Takara Tomy Beyblade Burst tops in the UAE and resell them on eBay Canada. This is how I keep track of it all.",
    challenge: "Stock only comes over every few months when family travels, so before each trip I need to know what I have left, what I paid and what actually sold.",
    solution: "It is a Google Sheet with three tabs: Inventory, Purchases and Sales. Buying or selling something updates the stock count, so I can see my margin on each item and what to restock.",
    more: "Looking at the numbers, the problem was never demand. It was getting enough stock. So now I am looking at buying from distributors directly and at other products that are easy to find in the UAE but rare here.",
    keyPoints: [
      "Three tabs: Inventory, Purchases, Sales",
      "Margin per item",
      "Showed supply is the real bottleneck"
    ],
    faq: [
      { q: "Why not use eBay's own tools?", a: "eBay only knows what sold. The sheet also knows what I paid and what is still sitting at home." },
      { q: "What is next?", a: "Branching out into other stuff I can get easily in the UAE." }
    ]
  },
  {
    id: "epr-audit",
    title: "EPR Fee Audit Venture",
    category: "Business",
    description: "A business I am starting: checking brands' packaging fee reports for overpayments.",
    image: "images/epr-audit.svg",
    alt: "Packaging box with a recycling arrow loop",
    year: 2026,
    role: "Founder and Analyst",
    status: "In progress",
    tools: ["Market research", "Google Sheets"],
    lead: "Some US states now charge brands Extended Producer Responsibility (EPR) fees on their packaging. I am building a service that double-checks those reports, starting with California.",
    challenge: "These fees can be big, and how you report your packaging changes what you pay. Not many people are independently checking the math.",
    solution: "Review a brand's filed report, find anything they overpaid, help them get it back as a credit, and then check it again every year.",
    more: "After Averis I wanted to be more careful, so I poked holes in this plan before starting and set a rule to drop it if the first conversations went nowhere. Instead of cold messaging CFOs, I am going through referral partners and one free pilot review.",
    keyPoints: [
      "Starting with California",
      "Will drop it if early talks go nowhere",
      "One free pilot review under NDA"
    ],
    faq: [
      { q: "Who is the customer?", a: "Consumer brands paying a lot in EPR fees in places like California, Oregon and Colorado." },
      { q: "How is it different from Averis?", a: "Averis was all one-off jobs. This one is built around repeat yearly work." }
    ]
  },
  {
    id: "safe-to-spend",
    title: "Safe To Spend App Concept",
    category: "UX Design",
    description: "A budgeting app idea that only shows one number: how much you can spend today.",
    image: "images/safe-to-spend.svg",
    alt: "Phone outline showing one large number in the middle",
    year: 2026,
    role: "Product Designer",
    status: "Concept",
    tools: ["Product concept", "User flows"],
    lead: "An app idea for people like me who give up on budgeting apps. It only answers one question: how much can I spend today?",
    challenge: "Every budgeting app I tried had way too many charts and categories, and I stopped opening them after a week.",
    solution: "The home screen is one number for the day, worked out from your income, your fixed bills and whatever you are saving for.",
    more: "I compared this against another app idea I had, and the other one actually came out ahead because its audience was more specific. Good lesson in not falling for an idea just because it sounds cool.",
    keyPoints: [
      "One number on the home screen",
      "Works off bills and savings goals",
      "Stacked up against a second idea"
    ],
    faq: [
      { q: "Will it be built?", a: "Not right now, it was more of a design exercise." },
      { q: "What was the main lesson?", a: "Making something simple is harder than it looks." }
    ]
  }
];
