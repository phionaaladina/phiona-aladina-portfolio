/*
 * SITE CONTENT: edit this file to update the website.
 *
 * Images live in /public/img. To add or replace a photo, drop the file
 * there and update its path below. Keep photos under ~300 KB if you can.
 *
 * Anything set to null (or an empty list) is hidden until you fill it in.
 */

const img = (file) => `${process.env.PUBLIC_URL}/img/${file}`;

export const site = {
  name: "Phiona Aladina",
  brand: "Aladina",
  title: "Full Stack Developer & Tech Educator",
  theme: "Tech. Life. Growth.",
  signature: "Where we begin need not determine where we end up.",
  resume: `${process.env.PUBLIC_URL}/aladina_resume.pdf`,
  email: "phionaaladina@gmail.com",
  phone: "+256 773 874 765",
  phoneHref: "tel:+256773874765",
  location: "Kampala, Uganda",
};

// Set any url to null to hide that link everywhere on the site.
export const socials = [
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/phionaaladina" },
  { id: "github", label: "GitHub", url: "https://github.com/phionaaladina" },
  { id: "instagram", label: "Instagram", url: "https://instagram.com/Its_Aladina" },
  { id: "youtube", label: "YouTube", url: "https://www.youtube.com/channel/UCAzqZP6oRDRgInhLlQH3gog" },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  portrait: img("portrait.jpg"),
  portraitAlt: "Portrait of Phiona Aladina smiling, wearing a tan top against a soft grey background",
};

// Core technologies, listed under the hero buttons
export const coreTech = ["React", "Next.js", "TypeScript", "Django", "Laravel", "MySQL"];

export const about = {
  photo: { src: img("build.jpg"), alt: "Phiona Aladina smiling while working on a laptop at a desk" },
  photoSmall: { src: img("gallery-class.jpg"), alt: "Phiona Aladina teaching a class at a projected screen" },
  text: [
    "I'm a full stack developer in Kampala, Uganda. I build websites, online stores and the admin dashboards that run them.",
    "I work with React and Next.js on the front end, and Django and Laravel on the back end. I take projects from first idea to live site.",
  ],
  // Shown as cards on the hero photo. Keep these true: count the projects below
  facts: [
    { value: "5", label: "Live projects" },
    { value: "4", label: "Admin dashboards" },
  ],
};

// Personal story. Not on the page now; add <Journey /> in App.js to bring it back.
export const journey = {
  photo: img("journey.jpg"),
  photoAlt: "Phiona Aladina standing outdoors in a mustard top, smiling with one hand on her hip",
  chapters: [
    { n: "01", title: "The Dream", text: "I wanted to be a doctor. Money got in the way." },
    { n: "02", title: "The Hustle", text: "Cleaner, beautician, nanny, while supporting my four siblings." },
    { n: "03", title: "The Discovery", text: "Tech opened a door. I learned, taught and studied Computer Science." },
    { n: "04", title: "The Growth", text: "I trained young women and built learning programmes." },
    { n: "05", title: "The Now", text: "I build full stack web apps and teach tech." },
  ],
};

export const services = [
  { verb: "Build", icon: "code", title: "Full Stack Development", tags: ["Web apps", "APIs", "E-commerce"], cta: { label: "See projects", target: "work" } },
  { verb: "Teach", icon: "teach", title: "Digital Skills Training", tags: ["Digital literacy", "Coding", "AI tools"], cta: { label: "See impact", target: "impact" } },
  { verb: "Empower", icon: "empower", title: "Mentorship & Innovation", tags: ["Mentorship", "Workshops", "Makerspaces"], cta: { label: "Work with me", target: "contact" } },
];

/*
 * TECH STACK
 * Only list tools you have used in a real project and can talk about
 * in an interview.
 */
export const stack = [
  // Names must match a logo in components/TechLogo.js
  { title: "Front end", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { title: "Back end", items: ["Python", "Django", "PHP", "Laravel", "Flask"] },
  { title: "Data and deploy", items: ["MySQL", "Git", "GitHub Actions", "Linux", "cPanel"] },
];

/* HOW I WORK: the software development life cycle, in short */
export const workflow = ["Plan", "Design", "Build", "Secure", "Test", "Launch"];

/* SECURITY: every item here is used in at least one project below */
export const security = [
  "Secure logins (JWT)",
  "Email sign-in codes",
  "Roles and permissions",
  "Form spam limits",
  "Activity logs",
  "Account lockout",
];

/*
 * PROJECTS
 * Shown in this order, one wide banner each.
 * color      — banner colour; keep it dark enough for white text.
 * highlights — 2 or 3 short features you built.
 * github     — only for public repositories; null hides the button.
 */
export const projects = [
  {
    id: "aventra",
    color: "#0E6F78",
    name: "Aventra International Agency",
    category: "Website + admin dashboard (CMS)",
    image: img("project-aventra.jpg"),
    imageAlt: "Screenshot of the Aventra International Agency homepage",
    highlights: ["Enquiry forms saved to a database", "Admin dashboard and CMS", "100+ automated tests"],
    tech: ["Laravel", "PHP", "Filament", "Tailwind CSS", "MySQL"],
    live: "https://aventraug.com/",
    github: "https://github.com/phionaaladina/aventra-website",
  },
  {
    id: "unihub",
    color: "#26377F",
    name: "UniHub Solutions Uganda",
    category: "Website + admin dashboard (CMS)",
    image: img("project-unihub.jpg"),
    imageAlt: "Screenshot of the UniHub Solutions Uganda homepage",
    highlights: ["Booking form with email alerts", "Admin dashboard and CMS", "Staff roles and automated tests"],
    tech: ["Laravel", "PHP", "Filament", "Tailwind CSS", "MySQL"],
    live: "https://unihubug.com/",
    github: "https://github.com/phionaaladina/unihub-solutions-updated-site",
  },
  {
    id: "mamagym",
    color: "#9A3D62",
    name: "MamaGym Wear 256",
    category: "E-commerce + admin dashboard",
    image: img("project-mamagym.jpg"),
    imageAlt: "Screenshot of the MamaGym Wear 256 online store homepage",
    highlights: ["Shop, cart and checkout", "Admin dashboard for orders, sales and reports", "Stock and transfers across branches"],
    tech: ["Next.js", "TypeScript", "Django REST", "MySQL"],
    live: "https://mamagymwear256.com/",
    github: null,
  },
  {
    id: "miya",
    color: "#5A4BA8",
    name: "MIYA Initiative",
    category: "Front end",
    image: img("project-miya.jpg"),
    imageAlt: "Screenshot of the MIYA Initiative website homepage",
    highlights: ["Responsive programme and event pages", "Contact and newsletter forms"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "https://miyainitiative.com/",
    github: null,
  },
  {
    id: "dunamis",
    color: "#B4500F",
    name: "Dunamis Fellowship",
    category: "Website + admin dashboard (CMS)",
    image: img("project-dunamis.jpg"),
    imageAlt: "Screenshot of the Dunamis Fellowship homepage",
    highlights: ["CMS for sermons, events, blog and gallery", "Admin dashboard with staff permissions", "Automatic deploys with GitHub Actions"],
    tech: ["Next.js", "TypeScript", "Django REST", "MySQL"],
    live: "https://dunamisfa.org/",
    github: null,
  },
];

/* EXPERIENCE: keep in step with your CV */
export const experiencePhotos = {
  main: { src: img("gallery-graduation.jpg"), alt: "A large group of women in orange sashes celebrating at a Women in Technology Uganda graduation" },
  small: { src: img("gallery-support.jpg"), alt: "Phiona Aladina helping a learner at a computer in a lab" },
};

export const experience = [
  { when: "2025 – Now", title: "Project Instructor & Mentor", where: "Women in Technology Uganda" },
  { when: "2020 – 2024", title: "Programs Assistant", where: "Women in Technology Uganda" },
  { when: "2023 – 2024", title: "Lead Tech Trainer", where: "Izere Academy" },
  { when: "2024 – 2026", title: "Diploma in Computer Science", where: "Women's Institute of Technology and Innovation" },
];

/*
 * IMPACT STATISTICS
 * Only publish figures you can back up from your records.
 */
export const stats = [
  { value: 800, suffix: "+", label: "Learners trained" },
  { value: 6, suffix: "+", label: "Years teaching tech" },
];

// The first 5 photos form the photo grid; the rest open in the viewer.
export const gallery = [
  { src: img("gallery-class.jpg"), alt: "Phiona Aladina standing at the front of a classroom, pointing to a projected screen while learners at laptops follow along", caption: "Leading a class" },
  { src: img("gallery-graduation.jpg"), alt: "A large group of women in orange sashes celebrating together in front of a Women in Technology Uganda banner, one holding a certificate", caption: "Graduation day" },
  { src: img("gallery-hive.jpg"), alt: "Phiona Aladina leaning over a table to guide young learners working on laptops, with a lesson on a large screen behind them", caption: "Young learners" },
  { src: img("gallery-support.jpg"), alt: "Phiona Aladina smiling as she helps a learner at a computer in a lab", caption: "One-on-one support" },
  { src: img("gallery-repair.jpg"), alt: "A person carefully working on the inside of an opened laptop with pliers, with laptop parts laid out on the table", caption: "Hands-on hardware" },
  { src: img("gallery-learner.jpg"), alt: "A learner typing a document in Microsoft Word at a desktop computer in a training lab", caption: "Practice time" },
  { src: img("gallery-community.jpg"), alt: "A smiling group of young people taking a selfie together outdoors on a lawn", caption: "Community" },
  { src: img("gallery-repair-2.jpg"), alt: "A young woman using a screwdriver to work on an opened laptop at a desk", caption: "Taking things apart" },
];

/*
 * TESTIMONIALS (shared with permission)
 * highlight — one sentence from the learner's own words, shown on the card.
 * quote     — their full words, shown when "Read more" is clicked.
 * context   — programme name, only if confirmed. Hidden while null.
 * The first 3 are always shown; the rest appear under "More stories".
 */
export const testimonials = [
  {
    name: "Anita",
    context: null,
    highlight: "Now I feel I can actually do the work, not just talk about it.",
    quote: "Before the training, I could use basic tools, but I didn't feel very confident. The practical lessons and encouragement boosted my confidence. Now I feel I can actually do the work, not just talk about it.",
  },
  {
    name: "Gloria",
    context: null,
    highlight: "I particularly appreciate the patience, commitment and practical teaching approach.",
    quote: "Through the sessions, I gained skills in spreadsheets, data entry and Canva. The experience was amazing and enriching. I particularly appreciate the patience, commitment and practical teaching approach.",
  },
  { name: "Victoria", highlight: "Your training was a game changer for me.", quote: "Before the training, I had no computer skills. I couldn’t even open or close a computer. I can now use Microsoft Word, Excel and PowerPoint. I can even teach my fellows some of the things I learned. What stood out was how practical and encouraging the training was. You explained and repeated everything to make sure we understood. Your training was a game changer for me. You made me believe in myself." },
  { name: "Joan", highlight: "It was the best thing that happened to me.", quote: "I didn’t have confidence or knowledge of basic ICT. Having Aladina as my trainer, today I can use a computer so well. I learned Word, PowerPoint and Excel, and these skills are helping me build my healing brand and organization. I joined while recovering from a serious illness and dealing with brain fog. She was very patient and considerate of my learning pace. It was the best thing that happened to me, and I’m so grateful for her help." },
  { name: "Ritah", highlight: "You are patient enough to move with the slowest student until they understand what you are teaching.", quote: "I had very little knowledge and was not confident at all. Starting from Basic Computing, I gained skills in professional email writing, Word, Excel and PowerPoint. I can now confidently write emails when applying for jobs and organize and successfully present PowerPoint presentations. You are patient enough to move with the slowest student until they understand what you are teaching." },
  { name: "Ruth", highlight: "She encouraged me to try things by myself.", quote: "Before the training, my confidence was low. I could use WhatsApp and my phone for basic things, but I was afraid of computers and digital tools for my business. I learned Google Forms, Google Docs, WhatsApp for Business and how to search for information and prices online. I now use these skills in Ruth Data Services and my bakery to serve customers and promote my cakes online. The trainer was patient, explained things simply, and gave practical examples. She encouraged me to try things by myself and made me feel free to ask questions." },
  { name: "Maureen", highlight: "I love how practical your teaching is.", quote: "Before the training, I only used basic digital tools and had limited confidence trying new ones. I learned to use advanced tools and now apply them in my work to complete tasks faster and more efficiently. I love how practical your teaching is. You make sure none of us misses anything, share resources and links, and remind us to join meetings. I’m glad we’re still learning with you as our facilitator." },
  { name: "Rhoda", highlight: "I can now prepare well-formatted work reports.", quote: "Before the training, I had basic digital knowledge but lacked confidence, especially in Microsoft Excel. I learned Excel, document formatting and editing, and professional email writing. I can now prepare well-formatted work reports, and my communication and presentation confidence have improved. Phiona is a good trainer with the ability to transfer knowledge. I particularly appreciate her patience, energy and ability to make sure everyone understands what is being taught." },
  { name: "Sophia", highlight: "You were approachable, kind and helpful.", quote: "Before the training, I really didn’t know much about computers. After the training, I became more confident, improved my typing speed and learned how to use a mouse. I also learned Microsoft Excel, which I previously knew nothing about. You were approachable, kind and helpful." },
  { name: "Aurelia", highlight: "I gained computer skills and can now teach my friends.", quote: "My knowledge was minimal before the training. I gained computer skills and can now teach my friends. You were patient with us." },
  { name: "Sandra", highlight: "I learned PowerPoint, which helps me a lot with presentations at work.", quote: "I was not good at using the keyboard with both hands. I learned PowerPoint, which helps me a lot with presentations at work. It was a lively experience for me." },
  { name: null, attribution: "Training participant", highlight: "You gave quality time to those of us who knew absolutely nothing.", quote: "I totally lacked knowledge about digital technology. I have now learned how to analyse students’ marks. You gave quality time to those of us who knew absolutely nothing." },
];

export const insights = {
  categories: [
    { title: "Life", text: "Lessons from the journey", tone: "orange" },
    { title: "Growth", text: "Confidence and becoming", tone: "gray" },
    { title: "Tech", text: "Code, AI and digital skills", tone: "blue" },
  ],
  /*
   * Featured posts: add real LinkedIn posts, articles or videos here, e.g.
   * { type: "LinkedIn post", category: "Tech", title: "…", url: "https://…" }
   * The list is hidden while empty.
   */
  posts: [],
};

/*
 * FORMS
 * Both forms post to Web3Forms, which emails each submission to you.
 * Manage the key at https://web3forms.com
 */
export const forms = {
  web3formsKey: "6ab40fdb-2ef6-41fe-b022-d867a4200617",
  endpoint: "https://api.web3forms.com/submit",
};
