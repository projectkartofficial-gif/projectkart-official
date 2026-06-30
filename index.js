/* ==========================================
   STATE & DATA DEFINITIONS
   ========================================== */

// Projects Catalog Array
const projectsCatalog = [
  {
    id: 1,
    title: "Continuous Blood Pressure Monitoring vs. Traditional Care",
    category: "HEALTHCARE AI / IoT",
    description: "An AI and IoT-powered hypertension management system that continuously monitors blood pressure in real time, compares outcomes with traditional clinical monitoring, and provides predictive analytics for early risk detection and personalized healthcare.",
    features: [
      "✔ Continuous real-time blood pressure monitoring",
    "✔ AI-powered hypertension risk prediction",
    "✔ IoT wearable device integration",
    "✔ Traditional vs. continuous monitoring comparison",
    "✔ Interactive patient health dashboard",
    "✔ Automated emergency alerts & notifications",
    "✔ Secure cloud-based health records",
    "✔ Downloadable PDF/CSV health reports",      
    ],
    technologies: ["Python", "Flask", "IoT Sensors", "TensorFlow", "MongoDB","IoT Sensors","React"],
    image: "images\\Projects\\Monitor.png",
    priceInr: "Contact for Pricing",
    gradientFrom: "#06b6d4",
    gradientTo: "#3b82f6",
    youtubeUrl: "https://youtu.be/2Z1sfqu1VFE"
  },
  {
    id: 2,
    title: "AI Kitchen Gas Leak & Fire Detection System",
    category: "AI + IoT SAFETY SYSTEM",
    description: "An AI-powered smart kitchen safety system that continuously monitors gas leaks, flames, and temperature using MQ-2, flame, and temperature sensors. Through multi-sensor fusion and machine learning anomaly detection, the system accurately identifies hazardous conditions, minimizes false alarms, and delivers instant emergency alerts to help prevent fire accidents and ensure a safer home environment.",
    features: [
      "✔ Real-time gas leak detection (MQ-2 Sensor)",

"✔ Intelligent flame detection and monitoring",

"✔ Continuous temperature surveillance",

"✔ AI-powered anomaly detection",

"✔ Multi-sensor data fusion for higher accuracy",

"✔ Instant buzzer, SMS & mobile notifications",

"✔ Cloud-based monitoring dashboard",

"✔ Emergency response and safety alerts",
    ],
    technologies: ["Arduino", "ESP32", "Firebase", "Python", "Flame Sensor","MQ-2 Gas Sensor","Temperature Sensor","TensorFlow"],
    image: "images\\Projects\\gasleack.png",
    priceInr: "Contact for Pricing",
    gradientFrom: "#22c55e",
    gradientTo: "#10b981",
    youtubeUrl: "https://youtu.be/vY5CeCvuCwM"
  },
  {
    id: 3,
    title: "AI-Based Voice Assistant Support System for Memory-Impaired Individuals",
    category: "HEALTHCARE AI / ASSISTIVE TECHNOLOGY",
    description: "An AI-powered voice companion designed to assist individuals with memory impairment by providing intelligent voice reminders, medication alerts, daily routine assistance, and emergency support. Using natural language processing, speech recognition, and machine learning, the system delivers personalized interactions that promote independence, improve safety, and enhance quality of life.",
    features: [
      "✔ AI-powered conversational voice assistant",

"✔ Personalized medication & appointment reminders",

"✔ Daily routine scheduling and guidance",

"✔ Voice-controlled emergency assistance",

"✔ Natural language understanding (NLP)",

"✔ Caregiver notifications & remote monitoring",

"✔ Speech-to-text and text-to-speech support",

"✔ Secure cloud-based patient profiles"
    ],
    technologies: ["Python", "TensorFlow", "SpeechRecognition", "Firebase", "Tailwind"],
    image: "images\\Projects\\neuro voice.png",
    priceInr: "Contact for Pricing",
    gradientFrom: "#a855f7",
    gradientTo: "#ec4899",
    youtubeUrl: "https://youtu.be/6z7qovCPw48"
  },
  {
    id: 4,
    title: "Intelligent Microplastic Detection System",
    category: "ENVIRONMENTAL AI / WATER QUALITY",
    description: "An AI-powered water quality monitoring system that detects and analyzes microplastic contamination using UV light imaging and intelligent image processing. By combining ultraviolet fluorescence with machine learning, the system identifies microplastic particles in real time, estimates contamination levels, and generates accurate reports to support environmental monitoring and public health protection.",
    features: [
      "✔ UV light-based microplastic detection",

"✔ AI-powered image analysis and classification",

"✔ Real-time water quality monitoring",

"✔ Automatic contamination level estimation",

"✔ Interactive monitoring dashboard",

"✔ Cloud-based data logging and reporting",

"✔ Instant contamination alerts",

"✔ Downloadable PDF/CSV analysis reports"
    ],
    technologies: ["Opencv", "Python", "Tensorflow", "ESP32", "UV LED Module","Camera Module"],
    image: "images\\Projects\\microplastic.png",
    priceInr: "Contact for Pricing",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
    youtubeUrl: "https://youtu.be/sExgtSEaT9c"
  },
   {
    id: 5,
    title: "Adaptive Smart Pothole Detection",
    category: "SMART TRANSPORT / IoT & AI",
    description: "An AI and IoT-powered intelligent road monitoring system that automatically detects potholes, road cracks, and surface irregularities using smart sensors, GPS, and computer vision. The system analyzes road conditions in real time, classifies damage severity, records precise locations, and autonomously reports road hazards to municipal authorities through a cloud platform, enabling faster maintenance and safer transportation.",
    features: [
      "✔ Real-time pothole and road crack detection",

      "✔ AI-based road damage classification",

      "✔ GPS-enabled location tracking",

      "✔ Autonomous road condition reporting",

      "✔ IoT sensor-based vibration analysis",

      "✔ Cloud-based monitoring dashboard",

      "✔ Mobile alerts for road hazards",

      "✔ Historical road condition analytics"
    ],
    technologies: ["YOLOv8", "Python", "Tensorflow", "ESP32", "Accelerometer (MPU6050)","GPS Module","OpenCV","Firebase"],
    image: "images\\Projects\\car road detection.png",
    priceInr: "Contact for Pricing",
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
    youtubeUrl: "https://youtu.be/YWwpXjNRi8I"
  }
];

// Deliverables (Certificates replacement)
const deliverablesData = [
  { id: 1, title: "IEEE Format Report", issuer: "Documentation", date: "120+ Pages", color: "#FF9900" },
  { id: 2, title: "Viva Slides Deck", issuer: "PowerPoint PPT", date: "30+ Slides", color: "#61DAFB" },
  { id: 3, title: "Project Synopsis", issuer: "Word Document", date: "12 Pages", color: "#4285F4" },
  { id: 4, title: "Source Code ZIP", issuer: "Clean Codebase", date: "Full Modules", color: "#FF4D6D" },
  { id: 5, title: "Installation Video", issuer: "Setup Manual", date: "15 min Guide", color: "#F7DF1E" },
  { id: 6, title: "Database Scripts", issuer: "SQL / NoSQL", date: "ER Schemas", color: "#1BA0D7" },
  { id: 7, title: "Viva Q&A Prep", issuer: "Interview Guide", date: "50+ Questions", color: "#3776AB" }
];

// Student Testimonials Array
const testimonialsData = [
  { name: "Shalini", role: "ECE Student @ NIT", quote: "The ESP32 Smart Agriculture project worked flawlessly. The TeamViewer setup support was extremely helpful and saved my final semester project presentation!", color: "#06b6d4" },
  { name: "Priya Patel", role: "CSE Student @ VIT", quote: "Got an A+ grade for the Blockchain Voting Portal! The 120-page IEEE report and synopses matches university project requirements perfectly.", color: "#a855f7" },
  { name: "Rahul Sharma", role: "IT Student @ SRM", quote: "The AI Plagiarism checker python project is modular and clean. The code was very well-commented, making it easy to explain to the external examiner.", color: "#f59e0b" },
  { name: "Sneha Nair", role: "Mechatronics @ Anna Univ", quote: "Awesome package drone simulator. The ROS setup instructions were very easy to follow even for a hardware beginner.", color: "#ef4444" }
];

// Orbit Deliverable nodes
const orbitDeliverables = [
  { key: "code", img: "images/or1.png", color: "#61DAFB" },
  { key: "report", img: "images/or2.png", color: "#3178C6" },
  { key: "synopsis", img: "images/or3.png", color: "#F7DF1E" },
  { key: "ppt", img: "images/or4.png", color: "#3C873A" },
  { key: "setup", img: "images/or5.png", color: "#3776AB" },
  { key: "video", img: "images/or6.png", color: "#06B6D4" },
  { key: "viva", img: "images/or7.png", color: "#47A248" },
  { key: "database", img: "images/or8.png", color: "#F05032" }
];

// Ambient Hues themes
const colorThemes = {
  default: { a: "#06b6d4", b: "#a855f7", c: "#f43f5e" },
  about: { a: "#a855f7", b: "#ec4899", c: "#3b82f6" },
  projects: { a: "#22c55e", b: "#10b981", c: "#f59e0b" },
  experience: { a: "#06b6d4", b: "#a855f7", c: "#f87171" },
  skills: { a: "#34d399", b: "#3b82f6", c: "#a78bfa" },
  contact: { a: "#ec4899", b: "#f43f5e", c: "#06b6d4" }
};

/* ==========================================
   INITIALIZATION & TERMINAL LOADER
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
  initTerminalLoader();
  initCustomCursor();
  initAmbientBackground();
  initNavbarMenu();
  initOrbitSkills();
  initTabSystem();
  initProjectsSlider();
  initExperienceReveals();
  initCertificatesSlider();
  initTestimonialsSlider();
});

// Intro log compiler screen
function initTerminalLoader() {
  const loader = document.getElementById("loader");
  const tText = document.getElementById("terminal-text");
  const glowBar = document.getElementById("glow-bar");
  
  // Matrix rain falling digits
  const rainContainer = document.getElementById("matrix-rain");
  const glyphs = "{}[]()<>=+-*/&|^~#;:.,_01";
  const numCols = 20;
  for (let i = 0; i < numCols; i++) {
    const col = document.createElement("div");
    col.className = "rain-col";
    col.style.left = `${(i / numCols) * 100}%`;
    col.style.top = "-120%";
    
    const len = 20 + Math.floor(Math.random() * 15);
    let str = "";
    for (let k = 0; k < len; k++) {
      str += Math.random() < 0.2 ? glyphs[Math.floor(Math.random() * glyphs.length)] : Math.random() < 0.5 ? "0" : "1";
      str += "\n";
    }
    col.innerText = str;
    rainContainer.appendChild(col);
  }
  
  // GSAP animation triggers
  const timeline = gsap.timeline({
    onComplete: () => {
      gsap.to(loader, {
        yPercent: -100,
        opacity: 0,
        duration: 0.85,
        ease: "power4.inOut",
        onComplete: () => {
          loader.style.display = "none";
          revealHeroSection();
        }
      });
    }
  });

  const rainCols = rainContainer.querySelectorAll(".rain-col");
  timeline.to(rainCols, {
    yPercent: 240,
    opacity: 0.8,
    duration: 2.2,
    ease: "none",
    stagger: {
      each: 0.08,
      from: "start"
    }
  }, 0.2);

  timeline.fromTo(glowBar, { scaleX: 0 }, { scaleX: 1, duration: 3.2, ease: "sine.inOut" }, 0.2);

  const typeText = (selector, text, startOffset) => {
    const el = tText.querySelector(selector);
    timeline.set(el, { textContent: "" }, startOffset);
    for (let charIndex = 0; charIndex < text.length; charIndex++) {
      timeline.to(el, {
        duration: 0.02,
        onUpdate: () => {
          el.textContent = text.slice(0, charIndex + 1);
        },
        ease: "none"
      }, startOffset + charIndex * 0.02);
    }
  };

  typeText(".l1", "git clone https://github.com/v1/project-kart.git", 0.6);
  typeText(".l2", "cd project-kart && pnpm i", 1.3);
  typeText(".l3", "pnpm start", 2.0);
  
  timeline.set(tText.querySelector(".l4"), { textContent: "⏳ indexing catalog..." }, 2.6);
  timeline.to(tText.querySelector(".l4"), { duration: 0.4, textContent: "✓ catalog indexed successfully", ease: "power1.in" }, 3.0);
  
  timeline.set(tText.querySelector(".l5"), { textContent: "✓ 4 major domains compiled · ✓ reports validated · ✓ PPT viva slides ok", opacity: 0 }, 3.2);
  timeline.to(tText.querySelector(".l5"), { opacity: 1, duration: 0.2 }, 3.2);

  timeline.set(tText.querySelector(".l6"), { textContent: "localhost:8085 — online", opacity: 0 }, 3.4);
  timeline.to(tText.querySelector(".l6"), { opacity: 1, duration: 0.2 }, 3.4);

  timeline.to(rainCols, { opacity: 0, duration: 0.4 }, 3.2);
}

function revealHeroSection() {
  const heroContent = document.querySelector(".hero-content");
  gsap.fromTo(heroContent, 
    { y: 24, opacity: 0 }, 
    { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
  );
  
  const heroBg = document.getElementById("hero-bg-wrapper");
  const heroGrid = document.getElementById("hero-grid-pattern");
  
  if (heroBg && heroGrid) {
    gsap.set(heroBg, { transformPerspective: 1000, transformOrigin: "50% 30%" });
    
    gsap.to(heroGrid, {
      backgroundPosition: "40px 40px, 40px 40px, 0% 0%",
      duration: 25,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    
    ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      end: "bottom top+=45%",
      scrub: 1.2,
      onUpdate: (self) => {
        const progress = self.progress;
        const rotateX = gsap.utils.mapRange(0, 1, 0, 7)(progress);
        const skewY = gsap.utils.mapRange(0, 1, 0, -2.5)(progress);
        const scale = gsap.utils.mapRange(0, 1, 1, 1.04)(progress);
        
        gsap.set(heroBg, {
          rotateX: rotateX,
          skewY: skewY,
          scale: scale
        });
      }
    });
  }
}

/* ==========================================
   CUSTOM CURSOR & BACKGROUND PARTICLES
   ========================================== */
function initCustomCursor() {
  const cursor = document.getElementById("custom-cursor");
  const dot = cursor.querySelector(".cursor-dot");
  const ring = cursor.querySelector(".cursor-ring");
  
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let lastX = 0, lastY = 0;
  
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
    
    // Spawn smoke wisps & micro-sparks on movement speed threshold
    const dist = Math.hypot(mouseX - lastX, mouseY - lastY);
    if (dist > 6) {
      if (Math.random() < 0.25) {
        spawnSmoke(mouseX, mouseY);
      } else if (Math.random() < 0.1) {
        spawnSpark(mouseX, mouseY);
      }
      lastX = mouseX;
      lastY = mouseY;
    }
  });
  
  function spawnSmoke(x, y) {
    const p = document.createElement("div");
    p.className = "cursor-smoke";
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    
    const vx = (Math.random() - 0.5) * 0.3;
    const vy = -0.4 - Math.random() * 0.5;
    let size = 2 + Math.random() * 2;
    let opacity = 0.35 + Math.random() * 0.35;
    
    cursor.appendChild(p);
    
    const animate = () => {
      x += vx;
      y += vy;
      size += 0.04;
      opacity -= 0.015;
      
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.opacity = opacity;
      
      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        p.remove();
      }
    };
    requestAnimationFrame(animate);
  }

  function spawnSpark(x, y) {
    const p = document.createElement("div");
    p.className = "cursor-spark";
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    
    const vx = (Math.random() - 0.5) * 1.2;
    const vy = -0.2 - Math.random() * 0.6;
    let opacity = 1.0;
    
    cursor.appendChild(p);
    
    const animate = () => {
      x += vx;
      y += vy;
      opacity -= 0.035;
      
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.opacity = opacity;
      
      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        p.remove();
      }
    };
    requestAnimationFrame(animate);
  }
  
  function animateRing() {
    const ease = 0.16;
    ringX += (mouseX - ringX) * ease;
    ringY += (mouseY - ringY) * ease;
    
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    
    // Dynamic angle rotation matching movement direction
    const dx = mouseX - ringX;
    const dy = mouseY - ringY;
    const angle = Math.atan2(dy, dx) * (180 / Math.PI) - 90;
    
    // Smaller offset coordinates (-6px translate left, -50px translate top)
    ring.style.transform = `translate(-6px, -50px) rotate(${angle - 45}deg)`;
    
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

function initAmbientBackground() {
  const canvas = document.getElementById("ambient-particles");
  const ctx = canvas.getContext("2d");
  
  const blobA = document.getElementById("glow-blob-a");
  const blobB = document.getElementById("glow-blob-b");
  const blobC = document.getElementById("glow-blob-c");
  
  let width = 0, height = 0;
  let dpr = window.devicePixelRatio || 1;
  const maxParticles = 85;
  const particles = [];
  
  const resizeCanvas = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    
    particles.length = 0;
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        alpha: 0.1 + Math.random() * 0.4
      });
    }
  };
  
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  
  function renderFrame() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
    
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;
      
      ctx.beginPath();
      ctx.globalAlpha = p.alpha;
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    requestAnimationFrame(renderFrame);
  }
  renderFrame();
  
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  
  window.addEventListener("mousemove", (e) => {
    targetX = (e.clientX - window.innerWidth / 2) * 0.15;
    targetY = (e.clientY - window.innerHeight / 2) * 0.15;
  });
  
  function animateBlobs() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    
    if (blobA && blobB && blobC) {
      blobA.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px))`;
      blobB.style.transform = `translate(calc(-50% - ${currentX * 0.8}px), calc(-50% - ${currentY * 0.8}px))`;
      blobC.style.transform = `translate(calc(-50% + ${currentX * 0.5}px), calc(-50% - ${currentY * 0.5}px))`;
    }
    requestAnimationFrame(animateBlobs);
  }
  animateBlobs();
  
  const sections = ["about", "projects", "experience", "project-submission"];
  const observerOptions = {
    rootMargin: "-45% 0px -50% 0px",
    threshold: [0.15, 0.4]
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        const theme = colorThemes[id] || colorThemes.default;
        
        if (blobA && blobB && blobC) {
          blobA.style.background = `radial-gradient(circle, ${theme.a}, transparent 60%)`;
          blobB.style.background = `radial-gradient(circle, ${theme.b}, transparent 60%)`;
          blobC.style.background = `radial-gradient(circle, ${theme.c}, transparent 60%)`;
        }
      }
    });
  }, observerOptions);
  
  sections.forEach(secId => {
    const secEl = document.getElementById(secId);
    if (secEl) observer.observe(secEl);
  });
}

/* ==========================================
   NAVIGATION MENU LOGIC
   ========================================== */
function initNavbarMenu() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerOverlay = document.getElementById("drawer-overlay");
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
  
  const openMenu = () => {
    mobileDrawer.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
  };
  
  const closeMenu = () => {
    mobileDrawer.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
  };
  
  menuToggle.addEventListener("click", openMenu);
  drawerClose.addEventListener("click", closeMenu);
  drawerOverlay.addEventListener("click", closeMenu);
  
  const drawerItems = mobileDrawer.querySelectorAll(".drawer-item");
  drawerItems.forEach(item => {
    item.addEventListener("click", closeMenu);
  });
  
  const navItems = navbar.querySelectorAll(".nav-item");
  const indicator = document.getElementById("nav-indicator");
  
  const updateIndicator = (activeEl) => {
    if (!activeEl) {
      indicator.style.opacity = 0;
      return;
    }
    indicator.style.opacity = 1;
    indicator.style.left = `${activeEl.offsetLeft}px`;
    indicator.style.width = `${activeEl.offsetWidth}px`;
  };
  
  const linkObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach(link => {
          if (link.getAttribute("data-section") === id) {
            link.classList.add("active");
            updateIndicator(link);
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, {
    rootMargin: "-40% 0px -50% 0px",
    threshold: 0.15
  });
  
  const navSectionIds = ["about", "projects", "experience", "project-submission"];
  navSectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) linkObserver.observe(el);
  });
  
  window.addEventListener("resize", () => {
    const activeLink = navbar.querySelector(".nav-item.active");
    updateIndicator(activeLink);
  });
}

/* ==========================================
   CIRCULAR SKILLS ORBIT
   ========================================== */
function initOrbitSkills() {
  const container = document.getElementById("orbit-nodes");
  if (!container) return;
  
  const radius = 130;
  const total = orbitDeliverables.length;
  
  orbitDeliverables.forEach((skill, index) => {
    const angle = (index / total) * 360;
    
    const node = document.createElement("div");
    node.className = "orbit-node";
    node.style.top = "50%";
    node.style.left = "50%";
    
    node.style.transform = `rotate(${angle}deg) translate(${radius}px) rotate(${-angle}deg)`;
    node.dataset.key = skill.key;
    
    const inner = document.createElement("div");
    inner.className = "orbit-node-inner";
    inner.style.color = skill.color;
    
    // Create orbiting image node
    const img = document.createElement("img");
    img.src = skill.img;
    img.alt = skill.key;
    img.style.width = "22px";
    img.style.height = "22px";
    img.style.objectFit = "contain";
    img.style.display = "block";
    img.style.pointerEvents = "none";
    
    inner.appendChild(img);
    node.appendChild(inner);
    container.appendChild(node);
  });
}

/* ==========================================
   ABOUT TAB SYSTEM
   ========================================== */
function initTabSystem() {
  const educationBtn = document.getElementById("btn-tab-education");
  const achievementsBtn = document.getElementById("btn-tab-achievements");
  const educationContent = document.getElementById("tab-education");
  const achievementsContent = document.getElementById("tab-achievements");
  const indicator = document.getElementById("tabs-indicator");
  
  educationBtn.addEventListener("click", () => {
    educationBtn.classList.add("active");
    achievementsBtn.classList.remove("active");
    
    educationContent.classList.add("active");
    achievementsContent.classList.remove("active");
    
    indicator.style.transform = "translateX(0%)";
  });
  
  achievementsBtn.addEventListener("click", () => {
    achievementsBtn.classList.add("active");
    educationBtn.classList.remove("active");
    
    achievementsContent.classList.add("active");
    educationContent.classList.remove("active");
    
    indicator.style.transform = "translateX(100%)";
  });
}

/* ==========================================
   PROJECTS SLIDER
   ========================================== */
function initProjectsSlider() {
  const slidesContainer = document.getElementById("project-slides-container");
  const dotsContainer = document.getElementById("proj-dots-container");
  const currentNum = document.getElementById("proj-current-num");
  const totalNum = document.getElementById("proj-total-num");
  const prevBtn = document.getElementById("proj-prev-btn");
  const nextBtn = document.getElementById("proj-next-btn");
  const glowLeft = document.getElementById("proj-glow-left");
  const glowRight = document.getElementById("proj-glow-right");
  
  let currentIdx = 0;
  let isSliding = false;
  
  totalNum.innerText = String(projectsCatalog.length).padStart(2, "0");
  
  projectsCatalog.forEach((proj, idx) => {
    const slide = document.createElement("div");
    slide.className = `project-slide ${idx === 0 ? 'active' : ''}`;
    slide.dataset.id = proj.id;
    slide.style.setProperty("--gradient-from", proj.gradientFrom);
    slide.style.setProperty("--gradient-to", proj.gradientTo);
    
    slide.innerHTML = `
      <div class="project-visual">
        <div class="project-visual-border"></div>
        <div class="project-img-wrapper">
          <img src="${proj.image}" alt="${proj.title}" class="project-img" />
          <div class="project-img-overlay" style="background: linear-gradient(135deg, ${proj.gradientFrom}40, ${proj.gradientTo}40);"></div>
        </div>
      </div>
      <div class="project-details">
        <div class="project-cat-badge animate-details-in" style="border-color: ${proj.gradientFrom}; background: ${proj.gradientFrom}15;">${proj.category}</div>
        <h3 class="project-title animate-details-in" style="animation-delay: 0.1s">${proj.title}</h3>
        <p class="project-description animate-details-in" style="animation-delay: 0.2s">${proj.description}</p>
        
        <div class="project-features-list-wrapper animate-details-in" style="animation-delay: 0.25s">
          <h4 class="project-features-title">Inclusions & Features</h4>
          <ul class="project-features-list">
            ${proj.features.map(f => `
              <li class="feature-item">
                <svg class="feature-tick-svg" style="color: ${proj.gradientFrom};" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span>${f}</span>
              </li>
            `).join('')}
          </ul>
        </div>
        
        <div class="project-tech-tags-wrapper animate-details-in" style="animation-delay: 0.3s">
          <h4 class="project-tech-title">Technologies Built With</h4>
          <div class="project-tech-tags">
            ${proj.technologies.map(t => `<span class="proj-tech-tag">${t}</span>`).join('')}
          </div>
        </div>
        
        <div class="project-links animate-details-in" style="animation-delay: 0.4s">
          <a href="#project-submission" class="btn-proj-live" style="background: linear-gradient(135deg, ${proj.gradientFrom}, ${proj.gradientTo});">
            <span>Buy Now: ${proj.priceInr} / ${proj.priceUsd}</span>
          </a>
          <a href="${proj.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="btn-proj-git" style="display: inline-flex; align-items: center; gap: 6px;">
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.108C19.53 3.54 12 3.54 12 3.54s-7.53 0-9.388.515A3.003 3.003 0 0 0 .502 6.163C0 8.07 0 12 0 12s0 3.93.502 5.837a3.003 3.003 0 0 0 2.11 2.108C4.47 20.46 12 20.46 12 20.46s7.53 0 9.388-.515a3.003 3.003 0 0 0 2.11-2.108C24 15.93 24 12 24 12s0-3.93-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span>Watch Demo</span>
          </a>
          <a href="#project-submission" class="btn-proj-git">
            <span>Get Synopsis</span>
          </a>
        </div>
      </div>
    `;
    slidesContainer.appendChild(slide);
    
    const dotBtn = document.createElement("button");
    dotBtn.className = `dot-btn ${idx === 0 ? 'active' : ''}`;
    dotBtn.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dotBtn.style.setProperty("--gradient-from", proj.gradientFrom);
    dotBtn.style.setProperty("--gradient-to", proj.gradientTo);
    dotsContainer.appendChild(dotBtn);
    
    dotBtn.addEventListener("click", () => {
      if (idx !== currentIdx) changeSlide(idx);
    });
  });
  
  const slides = slidesContainer.querySelectorAll(".project-slide");
  const dots = dotsContainer.querySelectorAll(".dot-btn");
  
  const changeSlide = (targetIdx) => {
    if (isSliding) return;
    isSliding = true;
    
    slides[currentIdx].classList.remove("active");
    dots[currentIdx].classList.remove("active");
    
    currentIdx = targetIdx;
    
    slides[currentIdx].classList.add("active");
    dots[currentIdx].classList.add("active");
    
    currentNum.innerText = String(currentIdx + 1).padStart(2, "0");
    
    const currentProj = projectsCatalog[currentIdx];
    glowLeft.style.background = `radial-gradient(circle, ${currentProj.gradientFrom}, transparent)`;
    glowRight.style.background = `radial-gradient(circle, ${currentProj.gradientTo}, transparent)`;
    
    // Programmatically scroll the flexbox track on mobile screens
    if (window.innerWidth <= 1024) {
      slidesContainer.scrollTo({
        left: targetIdx * slidesContainer.clientWidth,
        behavior: "smooth"
      });
    }
    
    setTimeout(() => {
      isSliding = false;
    }, 650);
  };
  
  prevBtn.addEventListener("click", () => {
    const nextIdx = (currentIdx - 1 + projectsCatalog.length) % projectsCatalog.length;
    changeSlide(nextIdx);
  });
  
  nextBtn.addEventListener("click", () => {
    const nextIdx = (currentIdx + 1) % projectsCatalog.length;
    changeSlide(nextIdx);
  });
  
  // Track swipe and cursor drag scroll positions on mobile views
  slidesContainer.addEventListener("scroll", () => {
    if (window.innerWidth > 1024) return;
    
    const index = Math.round(slidesContainer.scrollLeft / slidesContainer.clientWidth);
    if (index !== currentIdx && index >= 0 && index < projectsCatalog.length) {
      dots[currentIdx].classList.remove("active");
      currentIdx = index;
      dots[currentIdx].classList.add("active");
      currentNum.innerText = String(currentIdx + 1).padStart(2, "0");
      
      const currentProj = projectsCatalog[currentIdx];
      glowLeft.style.background = `radial-gradient(circle, ${currentProj.gradientFrom}, transparent)`;
      glowRight.style.background = `radial-gradient(circle, ${currentProj.gradientTo}, transparent)`;
    }
  });
  
  const projectSection = document.getElementById("projects");
  projectSection.addEventListener("mousemove", (e) => {
    const activeVisual = slides[currentIdx].querySelector(".project-visual");
    if (!activeVisual) return;
    
    const rect = activeVisual.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
    
    activeVisual.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    
    glowLeft.style.transform = `translate(${x * 35}px, ${y * 35}px)`;
    glowRight.style.transform = `translate(${-x * 25}px, ${-y * 25}px)`;
  });
  
  projectSection.addEventListener("mouseleave", () => {
    const activeVisual = slides[currentIdx].querySelector(".project-visual");
    if (activeVisual) activeVisual.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg)";
  });
}

/* ==========================================
   MATTER.JS DOMAINS PLAYGROUND
   ========================================== */
let physicsInitialized = false;

function triggerMatterJS() {
  if (physicsInitialized) return;
  physicsInitialized = true;
  
  const container = document.getElementById("physics-bounds");
  const scene = document.getElementById("physics-scene");
  const sparksCanvas = document.getElementById("physics-sparks");
  if (!container || !scene || !sparksCanvas) return;
  
  const sCtx = sparksCanvas.getContext("2d");
  const width = container.clientWidth;
  const height = container.clientHeight;
  
  const resizeSparks = () => {
    sparksCanvas.width = container.clientWidth;
    sparksCanvas.height = container.clientHeight;
  };
  resizeSparks();
  window.addEventListener("resize", resizeSparks);
  
  const sparks = [];
  function spawnSparks(x, y, color) {
    const count = 12 + Math.floor(Math.random() * 8);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.0 + Math.random() * 3.5;
      sparks.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.2 + Math.random() * 1.8,
        color: color || '#22d3ee',
        alpha: 1,
        decay: 0.02 + Math.random() * 0.035
      });
    }
  }
  
  const Engine = Matter.Engine,
        Runner = Matter.Runner,
        Bodies = Matter.Bodies,
        Composite = Matter.Composite,
        Mouse = Matter.Mouse,
        MouseConstraint = Matter.MouseConstraint;
        
  const engine = Engine.create({
    gravity: { x: 0, y: 0.95 }
  });
  
  const runner = Runner.create();
  Runner.run(runner, engine);
  
  const thick = 80;
  const ceiling = Bodies.rectangle(width / 2, -thick / 2, width + 100, thick, { isStatic: true, restitution: 0.4 });
  const floor = Bodies.rectangle(width / 2, height + thick / 2, width + 100, thick, { isStatic: true, restitution: 0.6 });
  const leftWall = Bodies.rectangle(-thick / 2, height / 2, thick, height * 2, { isStatic: true, restitution: 0.5 });
  const rightWall = Bodies.rectangle(width + thick / 2, height / 2, thick, height * 2, { isStatic: true, restitution: 0.5 });
  
  Composite.add(engine.world, [ceiling, floor, leftWall, rightWall]);
  
  const tiles = Array.from(scene.querySelectorAll(".ps2d-tile"));
  const bodiesMap = new Map();
  
  const tileSize = tiles[0].offsetWidth;
  let currentTileSize = tileSize;
  
  tiles.forEach((tile, index) => {
    const colCount = Math.floor(width / (tileSize + 30)) || 2;
    const col = index % colCount;
    const row = Math.floor(index / colCount);
    
    const posX = 60 + col * (tileSize + 25) + Math.random() * 20;
    const posY = -120 - row * (tileSize + 25);
    
    const body = Bodies.rectangle(posX, posY, tileSize, tileSize, {
      restitution: 0.7,
      friction: 0.08,
      frictionAir: 0.02,
      density: 0.003,
      chamfer: { radius: tileSize * 0.08 },
      label: tile.dataset.key
    });
    
    Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.15);
    
    bodiesMap.set(tile.dataset.key, body);
    Composite.add(engine.world, body);
  });
  
  const mouse = Mouse.create(container);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.06,
      render: { visible: false }
    }
  });
  Composite.add(engine.world, mouseConstraint);
  
  Matter.Events.on(mouseConstraint, 'startdrag', (event) => {
    const body = event.body;
    if (!body) return;
    const tile = tiles.find(t => t.dataset.key === body.label);
    if (tile) {
      tile.classList.add("dragging");
      const deliverableColors = {
        ml: "#61DAFB", iot: "#34D399", web3: "#F7DF1E", android: "#A855F7",
        cloud: "#38BDF8", robotics: "#F43F5E", python: "#F59E0B", security: "#EC4899"
      };
      tile.style.color = deliverableColors[body.label] || "#22d3ee";
    }
  });
  
  Matter.Events.on(mouseConstraint, 'enddrag', (event) => {
    const body = event.body;
    if (!body) return;
    const tile = tiles.find(t => t.dataset.key === body.label);
    if (tile) tile.classList.remove("dragging");
  });
  
  Matter.Events.on(engine, 'collisionStart', (event) => {
    event.pairs.forEach(pair => {
      const bodyA = pair.bodyA;
      const bodyB = pair.bodyB;
      
      if (bodyA.isStatic && bodyB.isStatic) return;
      
      if (pair.collision && pair.collision.supports && pair.collision.supports.length > 0) {
        const pt = pair.collision.supports[0];
        
        let sparkColor = '#22d3ee';
        const key = (!bodyA.isStatic && bodyA.label) ? bodyA.label : (!bodyB.isStatic && bodyB.label) ? bodyB.label : null;
        if (key) {
          const deliverableColors = {
            ml: "#61DAFB", iot: "#34D399", web3: "#F7DF1E", android: "#A855F7",
            cloud: "#38BDF8", robotics: "#F43F5E", python: "#F59E0B", security: "#EC4899"
          };
          sparkColor = deliverableColors[key] || "#22d3ee";
        }
        spawnSparks(pt.x, pt.y, sparkColor);
      }
    });
  });
  
  function updatePhysicsTick() {
    tiles.forEach(tile => {
      const body = bodiesMap.get(tile.dataset.key);
      if (!body) return;
      
      const { x, y } = body.position;
      const angle = body.angle;
      
      const px = Math.round((x - tile.offsetWidth / 2) * 100) / 100;
      const py = Math.round((y - tile.offsetHeight / 2) * 100) / 100;
      const rad = Math.round(angle * 1000) / 1000;
      
      tile.style.transform = `translate3d(${px}px, ${py}px, 0) rotate(${rad}rad)`;
    });
    
    sCtx.clearRect(0, 0, sparksCanvas.width, sparksCanvas.height);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.06;
      s.alpha -= s.decay;
      
      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      
      sCtx.beginPath();
      sCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      sCtx.fillStyle = s.color;
      sCtx.globalAlpha = s.alpha;
      sCtx.shadowBlur = 8;
      sCtx.shadowColor = s.color;
      sCtx.fill();
    }
    sCtx.shadowBlur = 0;
    
    requestAnimationFrame(updatePhysicsTick);
  }
  updatePhysicsTick();
  
  const btnReset = document.getElementById("physics-reset");
  const btnGravity = document.getElementById("physics-gravity");
  const btnChaos = document.getElementById("physics-chaos");
  
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      tiles.forEach((tile, index) => {
        const body = bodiesMap.get(tile.dataset.key);
        if (!body) return;
        
        const colCount = Math.floor(container.clientWidth / (tileSize + 30)) || 2;
        const col = index % colCount;
        const row = Math.floor(index / colCount);
        
        const posX = 60 + col * (tileSize + 25) + Math.random() * 20;
        const posY = -120 - row * (tileSize + 25);
        
        Matter.Body.setPosition(body, { x: posX, y: posY });
        Matter.Body.setVelocity(body, { x: 0, y: 0 });
        Matter.Body.setAngularVelocity(body, 0);
        Matter.Body.setAngle(body, (Math.random() - 0.5) * 0.15);
        tile.classList.remove("dragging");
      });
    });
  }
  
  let gravityState = 0;
  if (btnGravity) {
    btnGravity.addEventListener("click", () => {
      gravityState = (gravityState + 1) % 3;
      if (gravityState === 0) {
        engine.gravity.y = 0.95;
        btnGravity.innerHTML = `<span class="btn-physics-icon">🌌</span> Gravity: Normal`;
        btnGravity.classList.remove("active");
      } else if (gravityState === 1) {
        engine.gravity.y = 0;
        btnGravity.innerHTML = `<span class="btn-physics-icon">🌌</span> Gravity: Zero`;
        btnGravity.classList.add("active");
      } else {
        engine.gravity.y = -0.45;
        btnGravity.innerHTML = `<span class="btn-physics-icon">🌌</span> Gravity: Floating`;
        btnGravity.classList.add("active");
      }
      bodiesMap.forEach(body => Matter.Sleeping.set(body, false));
    });
  }
  
  if (btnChaos) {
    btnChaos.addEventListener("click", () => {
      bodiesMap.forEach(body => {
        Matter.Sleeping.set(body, false);
        const fx = (Math.random() - 0.5) * 0.08;
        const fy = -0.15 - Math.random() * 0.15;
        Matter.Body.applyForce(body, body.position, { x: fx, y: fy });
      });
    });
  }
  
  window.addEventListener("resize", () => {
    const newWidth = container.clientWidth;
    const newHeight = container.clientHeight;
    
    // 1. Re-position static walls
    Matter.Body.setPosition(ceiling, { x: newWidth / 2, y: -thick / 2 });
    Matter.Body.setPosition(floor, { x: newWidth / 2, y: newHeight + thick / 2 });
    Matter.Body.setPosition(leftWall, { x: -thick / 2, y: newHeight / 2 });
    Matter.Body.setPosition(rightWall, { x: newWidth + thick / 2, y: newHeight / 2 });
    
    // 2. Adjust dynamic body sizes and scale factor matching CSS media changes
    const newTileSize = tiles[0].offsetWidth;
    if (newTileSize !== currentTileSize && newTileSize > 0) {
      const scaleFactor = newTileSize / currentTileSize;
      bodiesMap.forEach(body => {
        Matter.Body.scale(body, scaleFactor, scaleFactor);
      });
      currentTileSize = newTileSize;
    }
    
    // 3. Clamp dynamic body coordinates so they stay within boundaries during shrink
    const pad = currentTileSize / 2 + 10;
    bodiesMap.forEach(body => {
      let bx = body.position.x;
      let by = body.position.y;
      
      if (bx > newWidth - pad) bx = newWidth - pad;
      if (bx < pad) bx = pad;
      if (by > newHeight - pad) by = newHeight - pad;
      if (by < pad) by = pad;
      
      Matter.Body.setPosition(body, { x: bx, y: by });
    });
  });
}

function initExperienceReveals() {
  const cards = document.querySelectorAll(".exp-timeline-card-wrapper");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    rootMargin: "0px 0px -10% 0px",
    threshold: 0.15
  });
  cards.forEach(card => observer.observe(card));
  
  const physicsSec = document.getElementById("skills");
  if (physicsSec) {
    const physicsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          triggerMatterJS();
          physicsObserver.disconnect();
        }
      });
    }, { threshold: 0.05 });
    physicsObserver.observe(physicsSec);
  }
}

/* ==========================================
   DELIVERABLES SLIDER
   ========================================== */
function initCertificatesSlider() {
  const track = document.getElementById("cert-track");
  const dotsContainer = document.getElementById("cert-dots-container");
  const prevBtn = document.getElementById("cert-prev-btn");
  const nextBtn = document.getElementById("cert-next-btn");
  
  if (!track) return;
  
  let cardsPerPage = 4;
  const updateCardsPerPage = () => {
    const w = window.innerWidth;
    if (w < 640) cardsPerPage = 1;
    else if (w < 1024) cardsPerPage = 2;
    else cardsPerPage = 4;
  };
  
  updateCardsPerPage();
  window.addEventListener("resize", () => {
    updateCardsPerPage();
    renderDots();
    changePage(0);
  });
  
  deliverablesData.forEach(cert => {
    const col = document.createElement("div");
    col.className = "cert-slide-col";
    col.style.setProperty("--cert-stamp-color", cert.color);
    
    col.innerHTML = `
      <div class="envelope-card">
        <div class="cert-paper">
          <div class="paper-logo" style="color: ${cert.color};">🎓</div>
          <div>
            <span class="paper-issuer">${cert.issuer}</span>
            <h4 class="paper-title">${cert.title}</h4>
          </div>
          <div class="paper-bottom">
            <span class="paper-date">${cert.date}</span>
            <a href="#project-submission" class="paper-view-btn" style="color: ${cert.color}; border-color: ${cert.color};">Details</a>
          </div>
        </div>
        
        <div class="envelope">
          <div class="envelope-flap"></div>
          <div class="envelope-pocket"></div>
          <div class="envelope-front-glow">
            <h4 class="env-title">${cert.title}</h4>
            <span class="env-meta">${cert.issuer} · ${cert.date}</span>
          </div>
          <div class="envelope-stamp">🏅</div>
        </div>
      </div>
    `;
    track.appendChild(col);
  });
  
  let currentPage = 0;
  const getPagesCount = () => Math.max(1, Math.ceil(deliverablesData.length / cardsPerPage));
  
  const renderDots = () => {
    dotsContainer.innerHTML = "";
    const totalPages = getPagesCount();
    
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement("button");
      dot.className = `cert-dot-btn ${i === currentPage ? 'active' : ''}`;
      dot.setAttribute("aria-label", `Go to page ${i + 1}`);
      dotsContainer.appendChild(dot);
      
      dot.addEventListener("click", () => changePage(i));
    }
  };
  
  const changePage = (pageNum) => {
    const totalPages = getPagesCount();
    if (pageNum < 0) pageNum = totalPages - 1;
    if (pageNum >= totalPages) pageNum = 0;
    
    currentPage = pageNum;
    const translateVal = pageNum * 100;
    track.style.transform = `translateX(-${translateVal}%)`;
    
    const dots = dotsContainer.querySelectorAll(".cert-dot-btn");
    dots.forEach((dot, idx) => {
      if (idx === currentPage) dot.classList.add("active");
      else dot.classList.remove("active");
    });
  };
  
  prevBtn.addEventListener("click", () => changePage(currentPage - 1));
  nextBtn.addEventListener("click", () => changePage(currentPage + 1));
  
  renderDots();
}

/* ==========================================
   TESTIMONIALS SLIDER
   ========================================== */
function initTestimonialsSlider() {
  const track = document.getElementById("quotes-track");
  const clientsContainer = document.getElementById("testimonial-clients");
  
  if (!track || !clientsContainer) return;
  
  testimonialsData.forEach((test, idx) => {
    const slide = document.createElement("div");
    slide.className = "quote-slide";
    slide.innerHTML = `<p class="quote-text">"${test.quote}"</p>`;
    track.appendChild(slide);
    
    const mini = document.createElement("div");
    mini.className = `client-mini-card ${idx === 0 ? 'active' : ''}`;
    mini.innerHTML = `
      <div class="client-avatar" style="background: linear-gradient(135deg, ${test.color}E6, ${test.color}80);">
        ${test.name.split(" ").map(w => w[0]).join("").toUpperCase()}
      </div>
      <div class="client-meta">
        <h4 class="client-name">${test.name}</h4>
        <span class="client-role">${test.role}</span>
      </div>
    `;
    clientsContainer.appendChild(mini);
    
    mini.addEventListener("click", () => changeQuote(idx));
  });
  
  let activeIdx = 0;
  const minis = clientsContainer.querySelectorAll(".client-mini-card");
  
  const changeQuote = (idx) => {
    activeIdx = idx;
    track.style.transform = `translateX(-${idx * 100}%)`;
    
    minis.forEach((mini, i) => {
      if (i === activeIdx) mini.classList.add("active");
      else mini.classList.remove("active");
    });
  };
  
  setInterval(() => {
    const nextIdx = (activeIdx + 1) % testimonialsData.length;
    changeQuote(nextIdx);
  }, 8000);
}

/* ==========================================
   CONTACT FORM SUBMISSION
   ========================================== */
function initContactForm() {
    const form = document.getElementById("projectForm");
    const successCard = document.getElementById("contact-success-state");
    const submitBtn = document.getElementById("btn-submit");

    if (!form) return;

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerHTML = "Submitting...";

        const formData = new FormData(form);

        const data = {
            name: formData.get("name"),
            email: formData.get("email"),
            phone: formData.get("phone"),
            college: formData.get("college"),
            department: formData.get("department"),
            projectTitle: formData.get("projectTitle"),
            projectType: formData.get("projectType"),
            domain: formData.get("domain"),
            requirements: formData.get("requirements")
        };

        try {

            const response = await fetch(
                "https://script.google.com/macros/s/AKfycbw35E6AE3mlnPSpZh-fU_HqoVWcZtFO0ATI69_guTL8fHDtlQ2RUlaVz9-iPVeSm1WwAw/exec",
                {
                    method: "POST",
                    body: JSON.stringify(data)
                }
            );

            const result = await response.json();

            if (result.success) {

    form.reset();

    successCard.classList.add("active");

    setTimeout(() => {
        successCard.classList.remove("active");
    }, 5000);

} else {

    alert(result.error);

}
        } catch (error) {

            alert(error.message);

        }

        submitBtn.disabled = false;
        submitBtn.innerHTML = '<span class="submit-text">Submit Project Request</span>';

    });
}

initContactForm();
