// ------------------------------------------------------------
// data.js  -  subjects + the helper that registers topics
// Each topic file (data-math.js, data-cs.js, data-science.js)
// calls T({...}) once per topic.
// ------------------------------------------------------------
window.TOPICS = [];
window.T = function (topic) { window.TOPICS.push(topic); };

// {q} in a site URL is replaced by the topic title
window.SUBJECTS = {
  math: {
    name: "Mathematics", icon: "🧮", c1: "#f59e0b", c2: "#ef4444",
    blurb: "From arithmetic and algebra to advanced calculus and linear algebra.",
    channels: ["Khan Academy", "Professor Leonard", "The Organic Chemistry Tutor", "3Blue1Brown"],
    sites: [
      ["Khan Academy lessons", "https://www.khanacademy.org/search?page_search_query={q}"],
      ["MIT OpenCourseWare", "https://ocw.mit.edu/search/?q={q}"],
      ["Paul's Online Math Notes (worked examples)", "https://tutorial.math.lamar.edu/"],
      ["Desmos graphing calculator", "https://www.desmos.com/calculator"],
      ["Free textbooks (LibreTexts)", "https://www.google.com/search?q=site%3Alibretexts.org+{q}"]
    ]
  },
  cs: {
    name: "Computer Science", icon: "💻", c1: "#06b6d4", c2: "#6366f1",
    blurb: "Programming, web development, algorithms, databases, systems and machine learning.",
    channels: ["freeCodeCamp.org", "CS50", "Programming with Mosh", "NeetCode"],
    sites: [
      ["freeCodeCamp articles", "https://www.freecodecamp.org/news/search/?query={q}"],
      ["Official docs and tutorials", "https://www.google.com/search?q={q}+official+documentation+tutorial"],
      ["CS50 free Harvard course", "https://cs50.harvard.edu/x/"],
      ["Open-source projects on GitHub", "https://github.com/search?q={q}&type=repositories"],
      ["Practice problems (HackerRank)", "https://www.hackerrank.com/domains/tutorials/10-days-of-javascript"]
    ]
  },
  phy: {
    name: "Physics", icon: "⚛️", c1: "#3b82f6", c2: "#8b5cf6",
    blurb: "Mechanics, electricity, thermodynamics, waves and modern physics.",
    channels: ["Khan Academy", "Professor Dave Explains", "MIT OpenCourseWare", "The Organic Chemistry Tutor"],
    sites: [
      ["Khan Academy lessons", "https://www.khanacademy.org/search?page_search_query={q}"],
      ["PhET interactive simulations", "https://phet.colorado.edu/en/simulations/filter?subjects=physics&type=html,prototype"],
      ["MIT OpenCourseWare", "https://ocw.mit.edu/search/?q={q}"],
      ["HyperPhysics concept maps", "http://hyperphysics.phy-astr.gsu.edu/hbase/index.html"],
      ["Free textbooks (LibreTexts)", "https://www.google.com/search?q=site%3Alibretexts.org+{q}"]
    ]
  },
  chem: {
    name: "Chemistry", icon: "🧪", c1: "#10b981", c2: "#06b6d4",
    blurb: "General, organic, inorganic and physical chemistry.",
    channels: ["Tyler DeWitt", "Professor Dave Explains", "The Organic Chemistry Tutor", "Khan Academy"],
    sites: [
      ["Khan Academy lessons", "https://www.khanacademy.org/search?page_search_query={q}"],
      ["Free textbooks (LibreTexts)", "https://www.google.com/search?q=site%3Achem.libretexts.org+{q}"],
      ["MolView molecule viewer", "https://molview.org/"],
      ["PhET chemistry simulations", "https://phet.colorado.edu/en/simulations/filter?subjects=chemistry&type=html,prototype"],
      ["PubChem compound database", "https://pubchem.ncbi.nlm.nih.gov/"]
    ]
  },
  bio: {
    name: "Biology", icon: "🧬", c1: "#22c55e", c2: "#84cc16",
    blurb: "Cells, genetics, human body, ecology, evolution and biochemistry.",
    channels: ["Amoeba Sisters", "Ninja Nerd", "Khan Academy", "CrashCourse"],
    sites: [
      ["Khan Academy lessons", "https://www.khanacademy.org/search?page_search_query={q}"],
      ["NCBI Bookshelf (free textbooks)", "https://www.ncbi.nlm.nih.gov/books/?term={q}"],
      ["HHMI BioInteractive", "https://www.biointeractive.org/"],
      ["Nature Scitable articles", "https://www.google.com/search?q=site%3Anature.com%2Fscitable+{q}"],
      ["Free textbooks (LibreTexts)", "https://www.google.com/search?q=site%3Abio.libretexts.org+{q}"]
    ]
  },
  custom: {
    hidden: true,
    name: "Custom topic", icon: "🎓", c1: "#8b5cf6", c2: "#ec4899",
    blurb: "Your own topic.",
    channels: ["Khan Academy", "CrashCourse", "TED-Ed", "MIT OpenCourseWare"],
    sites: [
      ["Wikipedia overview", "https://en.wikipedia.org/w/index.php?search={q}"],
      ["Khan Academy lessons", "https://www.khanacademy.org/search?page_search_query={q}"],
      ["Coursera courses", "https://www.coursera.org/search?query={q}"],
      ["Free books (Open Library)", "https://openlibrary.org/search?q={q}"],
      ["Communities (Reddit)", "https://www.reddit.com/search/?q={q}+learning+resources"]
    ]
  }
};
