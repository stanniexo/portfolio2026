/*
  EDIT THIS FILE to change project titles, descriptions, image filenames and contact details.
  Image paths are relative to this folder. Keep the folder and filename structure in README.md.
*/
const CONTACT = {
  phoneDisplay: "+91 74066 89590", // replace with your number
  phoneHref: "+917406689590",       // digits only, with country code
  email: "tanisajpat@gmail.com"
};

const projects = [
  {
    slug: "outstation",
    title: "You Are Now Heading: Outstation",
    navTitle: "You Are Now Heading: Outstation",
    category: "Album rollout",
    brief: "An album rollout exploring the visual world of Outstation through cover artwork, and vinyl packaging.",
    thumbnail: "assets/outstation/00.png",
    layout: "vertical",
    images: [
      "assets/outstation/01.png",
      "assets/outstation/02.png",
      "assets/outstation/03.png",
      "assets/outstation/04.png",
      "assets/outstation/05.png",
      "assets/outstation/06.png",
      "assets/outstation/07.png",
      "assets/outstation/08.png"
    ]
  },
  
{
  slug: "a-z-album-covers",
  title: "26 Album Covers",
  navTitle: "26 Album Cover Series",
  category: "Cover art series",
  brief: "An A–Z series of album covers inspired by video games, translating the atmosphere, visual language, and worlds of games into a collection of music artwork.",
  thumbnail: "assets/a-z-album-covers/00.png",
  layout: "featured-grid",
  images: Array.from({length: 27}, (_, i) =>
    `assets/a-z-album-covers/${String(i+1).padStart(2,"0")}.png`
  )
},

  {
    slug: "bristol-forwards",
    title: "Bristol Forwards",
    navTitle: "Bristol Forwards Music Festival",
    category: "Festival identity redesign",
    brief: "A visual identity redesign for Bristol's music festival, bringing the festival's energy and programming together across a flexible set of campaign and event touchpoints.",
    thumbnail: "assets/bristol-forwards/00.png",
    layout: "vertical",
    images: [
      "assets/bristol-forwards/01.png",
      "assets/bristol-forwards/02.png",
      "assets/bristol-forwards/03.png",
      "assets/bristol-forwards/04.png",
      "assets/bristol-forwards/05.png",
      "assets/bristol-forwards/06.png",
      "assets/bristol-forwards/07.png",
      
"assets/bristol-forwards/08.png",
"assets/bristol-forwards/09.png",
"assets/bristol-forwards/10.png"

    ]
  },

  {
    slug: "sound-of-the-self",
    title: "The Sound of the Self",
    navTitle: "The Sound of the Self",
    category: "Editorial",
    brief: "An editorial exploration of music branding, identity, sound, and self-expression.",
    thumbnail: "assets/sound-of-the-self/00.png",
    layout: "vertical",
    images: [
      "assets/sound-of-the-self/01.gif",
      "assets/sound-of-the-self/02.png",
      "assets/sound-of-the-self/03.png",
      "assets/sound-of-the-self/04.png"
    ]
  },

  
{
  slug: "photography",
  title: "Photography",
  navTitle: "Photography",
  category: "Selected photographs",
  brief: "A selection of photographs exploring light, colour, texture, and oneiric moments.",
  thumbnail: "assets/photography/00.png",
  layout: "photo-grid",
  images: Array.from({length: 12}, (_, i) =>
    `assets/photography/${String(i+1).padStart(2,"0")}.png`
  )
},

  {
    slug: "lyric-videos",
    title: "Lyric Videos / Visualizers",
    navTitle: "Lyric Videos / Visualizers",
    category: "Motion design",
    brief: "A selection of short-form motion pieces and visualizers created for music.",
    thumbnail: "assets/lyric-videos/00.png",
    layout: "videos",
    
videos: [
  { src: "assets/lyric-videos/01.mp4", title: "Lyric video 01", ratio: "16 / 9" },
  { src: "assets/lyric-videos/03.mp4", title: "Lyric video 02", ratio: "16 / 9" },
  { src: "assets/lyric-videos/02.mp4", title: "Visualizer 01", ratio: "1 / 1" },
  { src: "assets/lyric-videos/04.mp4", title: "Visualizer 02", ratio: "1 / 1" }
]

  },
];

// A simple SVG fallback keeps the layout intact until you add your images.
const fallback = "assets/placeholder.svg";
const app = document.querySelector("#app");
const nav = document.querySelector("#project-nav");
const homeGrid = document.querySelector("#home-grid");

document.querySelector("#phone-link").textContent = CONTACT.phoneDisplay;
document.querySelector("#phone-link").href = `tel:${CONTACT.phoneHref}`;
document.querySelector("#email-link").textContent = CONTACT.email;
document.querySelector("#email-link").href = `mailto:${CONTACT.email}`;

function imageElement(src, alt, className = "") {
  const img = document.createElement("img");
  img.src = src;
  img.alt = alt || "";
  img.className = className;
  img.loading = "lazy";
  img.onerror = () => { img.onerror = null; img.src = fallback; };
  return img;
}

function buildNav(active = "") {
  nav.innerHTML = "";
  projects.forEach(project => {
    const a = document.createElement("a");
    a.href = `#/${project.slug}`;
    a.textContent = project.navTitle;
    if (active === project.slug) a.classList.add("active");
    nav.appendChild(a);
  });
}

function renderHome() {
  buildNav();
  app.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "home-grid page-transition";
  projects.forEach(project => {
    const a = document.createElement("a");
    a.className = "home-card";
    a.href = `#/${project.slug}`;
    a.appendChild(imageElement(project.thumbnail, project.title));
    const title = document.createElement("span");
    title.className = "card-title";
    title.textContent = project.title;
    a.appendChild(title);
    grid.appendChild(a);
  });
  app.appendChild(grid);
  window.scrollTo({top: 0, behavior: "smooth"});
}

function renderProject(project) {
  buildNav(project.slug);
  app.innerHTML = "";
  const wrapper = document.createElement("div");
  wrapper.className = "page-transition";
  const head = document.createElement("header");
  head.className = "page-head";
  head.innerHTML = `<a class="back-link" href="#/">← All work</a>
    <div class="project-kicker">${project.category}</div>
    <h1>${project.title}</h1>
    <p class="project-brief">${project.brief}</p>`;
  wrapper.appendChild(head);

  const gallery = document.createElement("section");
  gallery.className = `gallery ${project.layout}`;
  if (project.layout === "videos") {
    project.videos.forEach(video => {
      const item = document.createElement("div");
      item.className = "video-item";
      const el = document.createElement("video");
      el.src = video.src;
      el.controls = true;
      el.preload = "metadata";
      el.playsInline = true;
      el.style.aspectRatio = video.ratio;
      el.onerror = () => { el.replaceWith(Object.assign(document.createElement("div"), {className:"empty-note", textContent:`Add ${video.src}` })); };
      item.appendChild(el);
      const caption = document.createElement("div");
      caption.className = "video-caption";
      caption.textContent = video.title;
      item.appendChild(caption);
      gallery.appendChild(item);
    });
  
} else if (project.layout === "featured-grid") {
  project.images.forEach((src, i) => {
    const img = imageElement(src, `${project.title}, image ${i+1}`);
    img.className = i === 0 ? "featured-image" : "grid-image";
    gallery.appendChild(img);
  });
} else {
  project.images.forEach((src, i) => {
    const img = imageElement(src, `${project.title}, image ${i+1}`);
    gallery.appendChild(img);
  });
}

  wrapper.appendChild(gallery);
  app.appendChild(wrapper);
  window.scrollTo({top: 0, behavior: "smooth"});
}

function renderAbout() {
  buildNav();
  app.innerHTML = `<section class="about-content page-transition">
    <a class="back-link" href="#/">← All work</a>
    <div class="blurb-main">
        Hi! I'm Tanisha, a Mumbai-based designer, photographer, and strategist with a borderline unhealthy obsession with music, pop culture, and everything surrounding it.

I like making things, trying things, and occasionally getting in way over my head just to see if I can pull something off. I'm not particularly interested in sticking to one discipline or doing things a certain way just because that's how they're done. I like getting my hands dirty and finding the best way to bring an idea to life, even if- ESPECIALLY if- that means learning entirely new skills along the way. 
    </div>

    <div class="switch-container">
        <div class="tabs-nav">
            <button class="tab-btn active" type="button" data-tab="softwares">Softwares</button>
            <button class="tab-btn" type="button" data-tab="experience">Experience</button>
            <button class="tab-btn" type="button" data-tab="education">Education</button>
            <button class="tab-btn" type="button" data-tab="languages">Languages</button>
        </div>

        <div id="softwares" class="tab-content active">
            <div class="software-grid">
                <div class="soft-item"><div class="soft-icon">Ae</div><div class="soft-label">After Effects</div></div>
                <div class="soft-item"><div class="soft-icon">Pr</div><div class="soft-label">Premiere Pro</div></div>
                <div class="soft-item"><div class="soft-icon">Ai</div><div class="soft-label">Illustrator</div></div>
                <div class="soft-item"><div class="soft-icon">Ps</div><div class="soft-label">Photoshop</div></div>
                <div class="soft-item"><div class="soft-icon">Fi</div><div class="soft-label">Figma</div></div>
                <div class="soft-item"><div class="soft-icon">Id</div><div class="soft-label">InDesign</div></div>
                <div class="soft-item"><div class="soft-icon">Lr</div><div class="soft-label">Lightroom</div></div>
                <div class="soft-item"><div class="soft-icon">Ma</div><div class="soft-label">Maya</div></div>
                <div class="soft-item"><div class="soft-icon">Ca</div><div class="soft-label">Canva</div></div>
                <div class="soft-item"><div class="soft-icon">Pc</div><div class="soft-label">Procreate</div></div>
            </div>
        </div>

       <div id="experience" class="tab-content">
    <div class="exp-item">
        <div class="exp-role">Design Contractor</div>
        <div class="exp-company">Disconnect Madison, Wisconsin</div>
        <div class="exp-date">Apr - Jun 2026</div>
    </div>
    <div class="exp-item">
        <div class="exp-role">Content Editor</div>
        <div class="exp-company">Ecoplore</div>
        <div class="exp-date">Feb - Jun 2026</div>
    </div>
    <div class="exp-item">
        <div class="exp-role">Merch Designer</div>
        <div class="exp-company">ATLAS Skilltech University</div>
        <div class="exp-date">Sep 2025</div>
    </div>
    <div class="exp-item">
        <div class="exp-role">Design Intern</div>
        <div class="exp-company">Social Kiwi Digital</div>
        <div class="exp-date">Jun - Aug 2025</div>
    </div>
    <div class="exp-item">
        <div class="exp-role">Design Volunteer</div>
        <div class="exp-company">TRRAIN Trust</div>
        <div class="exp-date">Jan - Mar 2025</div>
    </div>
    <div class="exp-item">
        <div class="exp-role">Design Intern</div>
        <div class="exp-company">Setu Advertising</div>
        <div class="exp-date">May - Jun 2024</div>
    </div>
</div>

        <div id="education" class="tab-content">
            <div class="edu-item">
                <h3>Current - Bachelor of Design (Communication Design)</h3>
                <p>Indian School of Design and Innovation ISDI</p>
            </div>
            <div class="edu-item">
                <h3>Grade 12</h3>
                <p>The Bishop’s Co-ed School, Pune - 92%</p>
            </div>
            <div class="edu-item">
                <h3>Grade 10</h3>
                <p>Harvest International School, Bangalore - 93.2%</p>
            </div>
        </div>

        <div id="languages" class="tab-content">
            <div class="lang-item">
                <div class="lang-name"><span>English</span><span>Fluent</span></div>
                <div class="progress-bar"><div class="progress-fill" style="width: 100%"></div></div>
            </div>
            <div class="lang-item">
                <div class="lang-name"><span>Hindi</span><span>Native</span></div>
                <div class="progress-bar"><div class="progress-fill" style="width: 100%"></div></div>
            </div>
            <div class="lang-item">
                <div class="lang-name"><span>Marathi</span><span>Conversational</span></div>
                <div class="progress-bar"><div class="progress-fill" style="width: 70%"></div></div>
            </div>
             <div class="lang-item">
                <div class="lang-name"><span>Japanese</span><span>Learning</span></div>
                <div class="progress-bar"><div class="progress-fill" style="width: 25%"></div></div>
            </div>
        </div>
    </div>
  </section>`;

  // Switching tabs: Softwares, Experience, Education, Languages
  const tabs = app.querySelectorAll(".tab-btn");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.toggle("active", t === tab));
    app.querySelectorAll(".tab-content").forEach(panel =>
      panel.classList.toggle("active", panel.id === tab.dataset.tab));
  }));
  window.scrollTo({top: 0, behavior: "smooth"});
}

function route() {
  const slug = location.hash.replace(/^#\/?/, "");
  if (!slug) return renderHome();
  if (slug === "about") return renderAbout();
  const project = projects.find(item => item.slug === slug);
  if (project) return renderProject(project);
  renderHome();
}
window.addEventListener("hashchange", route);
route();
