// ==================== GLOBAL STATE ====================

let projectsData = [];
const projectPanel = document.getElementById("project-panel");
const panelDetails = document.getElementById("panel-details");
const projectsGrid = document.getElementById("projects-grid");

// filter state (determined by the page)
let currentFilter = null;
// simple svg placeholder as data URI for cards without media
const placeholderImage = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjNDQ0Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiNjY2MiIGZvbnQtc2l6ZT0iMjQiPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==";

// ==================== INITIALIZATION ====================

document.addEventListener("DOMContentLoaded", async () => {
  // determine if this page wants to filter the list
  currentFilter = document.body.dataset.filter || "all";

  await loadProjects();
  renderProjectCards();

  // if we're on a filtered page, show a helpful notification
  if (currentFilter && currentFilter !== "all") {
    let msg = "";
    if (currentFilter === "roblox") msg = "🎮 Showing Roblox projects";
    else if (currentFilter === "gameweb") msg = "🎯 Showing game/web development projects";
    showNotification(msg, 4000);
  }

  // Add scroll listener for notification
  let hasScrolled = false;
  window.addEventListener("scroll", () => {
    if (!hasScrolled && window.scrollY > 300) {
      hasScrolled = true;
      showNotification("📂 Scroll through my projects!", 4000);
    }
  });
  
  // Project click notification
  const projectsGrid = document.getElementById("projects-grid");
  if (projectsGrid) {
    projectsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      if (card) {
        setTimeout(() => {
          showNotification("✨ Cool project, right?", 3000);
        }, 400);
      }
    });
  }

  // handle back-link clicks in case inline handler is missing
  document.querySelectorAll('.back-link').forEach(el => el.addEventListener('click', triggerPageOut));

  // arrow button scrolls to projects and also scrolls on hover
  const arrow = document.getElementById('down-arrow');
  if (arrow) {
    arrow.addEventListener('click', scrollToProjects);
    arrow.addEventListener('mouseenter', () => scrollToProjects());
  }
});


// ==================== LOAD PROJECTS FROM JSON ====================

async function loadProjects() {
  try {
    const response = await fetch("projects.json");
    if (!response.ok) throw new Error("Failed to load projects");
    const data = await response.json();
    projectsData = data.projects;
  } catch (error) {
    console.error("Error loading projects:", error);
    projectsData = [];
  }
}

// ==================== RENDER PROJECT CARDS ====================

function renderProjectCards() {
  projectsGrid.innerHTML = "";

  // apply filtering if requested
  const visibleProjects = projectsData.filter((project) => {
    if (!currentFilter || currentFilter === "all") return true;
    if (currentFilter === "roblox") {
      return project.tags && project.tags.some(t => t.toLowerCase() === "roblox");
    }
    if (currentFilter === "gameweb") {
      return project.tags && project.tags.some(t => /game|web/i.test(t));
    }
    return true;
  });

  if (visibleProjects.length === 0) {
    projectsGrid.innerHTML = '<p class="no-projects">No projects found for this category.</p>';
    return;
  }

  visibleProjects.forEach((project) => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.onclick = () => openProjectPanel(project);

    let thumbnail = "";
    if (project.media && project.media.length > 0) {
      // Prefer images over videos for thumbnails
      const firstImage = project.media.find(m => m.type === "image");
      if (firstImage) {
        const src = firstImage.src;
        thumbnail = `<img class="project-card-thumbnail" src="${src}" alt="${project.title}">`;
      }
    }

    // fall back to placeholder if no thumbnail found
    if (!thumbnail) {
      thumbnail = `<img class="project-card-thumbnail" src="${placeholderImage}" alt="No image available">`;
    }

    card.innerHTML = `
      ${thumbnail}
      <div class="project-card-content">
        ${
          project.status
            ? `<span class="project-status status-${project.status.replace(/\s+/g, "-")}">
                 ${project.status.split(" ").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" ")}
               </span>`
            : ""
        }
        <h3>${project.title}</h3>
        <p>${project.shortDescription}</p>
      </div>
    `;

    projectsGrid.appendChild(card);
  });

  // ✅ SAFE autoplay init for card videos
  setTimeout(() => {
    const vids = projectsGrid.querySelectorAll(".project-card-thumbnail video");
    vids.forEach(v => {
      v.muted = true;
      v.playsInline = true;
      v.play().catch(() => {});
    });
  }, 0);
}

// ==================== OPEN PROJECT PANEL ====================

function openProjectPanel(project) {
  panelDetails.innerHTML = `
    <h2>${project.title}</h2>
    ${project.status ? `<span class="panel-status status-${project.status.replace(/\s+/g,'-')}">${project.status.split(' ').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' ')}</span>` : ''}
    <p class="panel-subtitle">${project.shortDescription}</p>

    ${
      project.links && project.links.length > 0
        ? `
      <div class="panel-links">
        ${project.links
          .map((link) => {
            const cls = link.label === "Website Demo" ? "link-button link-demo" : "link-button";
            return `<a href="${link.url}" target="${link.target}" class="${cls}">${link.label}</a>`;
          })
          .join("")}
      </div>
    `
        : ""
    }

    <div class="panel-section">
      <h3>Overview</h3>
      <p>${project.description}</p>
    </div>

    ${
      project.tags
        ? `
      <div class="panel-section">
        <h3>Technologies</h3>
        <div class="tech-tags">
          ${project.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join("")}
        </div>
      </div>
    `
        : ""
    }

    ${
      project.media && project.media.length > 0
        ? `
      <div class="panel-section">
        <h3>Gallery</h3>
        <div class="media-gallery">
          ${project.media
            .map((media) => {
              if (media.type === "video") {
                return `
              <div class="media-item">
                <video class="panel-video" autoplay loop muted playsinline disablepictureinpicture controlslist="nofullscreen nodownload noremoteplayback" oncontextmenu="return false">
                  <source src="${media.src}" type="video/mp4">
                </video>
              </div>
            `;
              } else {
                return `
              <div class="media-item">
                <img src="${media.src}" alt="Project media" loading="lazy">
              </div>
            `;
              }
            })
            .join("")}
        </div>
      </div>
    `
        : ""
    }
  `;

  projectPanel.classList.add("open");

  // Make gallery videos non-interactive: prevent pausing, fullscreen, and context menu
setTimeout(() => {
  const panelVideos = projectPanel.querySelectorAll(".panel-video");

  panelVideos.forEach((v) => {
    try {
      v.muted = true;
      v.playsInline = true;
      v.controls = false;
      v.disablePictureInPicture = true;
      v.style.pointerEvents = "none";

      // ✅ play ONCE, safely
      v.play().catch(() => {});

      v.addEventListener("dblclick", (e) => e.preventDefault());
      v.addEventListener("contextmenu", (e) => e.preventDefault());
    } catch (err) {}
  });
    // If the project includes a demo password, append masked password reveal UI
    if (project.demoPassword) {
      const panelLinks = projectPanel.querySelector(".panel-links");
      if (panelLinks) {
        const pwDiv = document.createElement("div");
        pwDiv.className = "demo-password";
        pwDiv.innerHTML = `Password: <span class="demo-password-value">•••••</span> <button class="reveal-password">Show</button>`;
        panelLinks.appendChild(pwDiv);

        const btn = pwDiv.querySelector(".reveal-password");
        btn.addEventListener("click", () => {
          const val = pwDiv.querySelector(".demo-password-value");
          const revealed = btn.dataset.revealed === "true";
          if (revealed) {
            val.textContent = "•••••";
            btn.textContent = "Show";
            btn.dataset.revealed = "false";
          } else {
            val.textContent = project.demoPassword;
            btn.textContent = "Hide";
            btn.dataset.revealed = "true";
          }
        });
      }
    }
  }, 0);

  document.body.style.overflow = "hidden";
}

// ==================== CLOSE PROJECT PANEL ====================

function closeProjectPanel() {
  projectPanel.classList.add("closing");

  setTimeout(() => {
    projectPanel.classList.remove("open", "closing");
    document.body.style.overflow = "auto";
  }, 300);
}

// ==================== SMOOTH SCROLL ====================

function scrollToProjects() {
  const projectsSection = document.getElementById("projects-section");
  projectsSection.scrollIntoView({ behavior: "smooth" });
}

// ==================== CLOSE PANEL ON ESC KEY ====================

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && projectPanel.classList.contains("open")) {
    closeProjectPanel();
  }
});

// ==================== CLOSE PANEL ON OUTSIDE CLICK ====================

document.addEventListener("click", (e) => {
  if (
    projectPanel.classList.contains("open") &&
    e.target.classList.contains("panel-overlay")
  ) {
    closeProjectPanel();
  }
});

// ==================== CLOSE NOTIFICATION ====================

let notificationTimeout;

function closeNotification(id = "notification") {
  const notification = document.getElementById(id);
  if (notification) {
    notification.classList.add("closing");
    setTimeout(() => {
      notification.style.display = "none";
      notification.classList.remove("closing");
    }, 500);
  }
}

function showNotification(message, duration = 5000) {
  // Auto-close default notification after duration
  if (notificationTimeout) clearTimeout(notificationTimeout);
  
  const notification = document.getElementById("notification");
  if (notification) {
    // Update text if we're showing it again
    const span = notification.querySelector("span");
    if (span) span.textContent = message;
    
    // Reset display
    notification.style.display = "flex";
    notification.classList.remove("closing");
    
    // Auto-close after duration
    notificationTimeout = setTimeout(() => {
      closeNotification("notification");
    }, duration);
  }
}

// ==================== PAGE TRANSITION ====================

function triggerPageOut(event) {
  event.preventDefault();
  event.stopPropagation();
  
  const url = event.currentTarget.getAttribute('href');
  
  if (url) {
    document.body.style.animation = "pageOut 0.5s cubic-bezier(0.23, 1, 0.320, 1) forwards";
    setTimeout(() => {
      window.location.href = url;
    }, 500);
  }
  
  return false;
}

// ==================== MONEY PINATA ANIMATION ====================

function triggerMoneyPinata(event) {
  event.preventDefault();
  event.stopPropagation();
  
  const url = event.currentTarget.getAttribute('href') || 'hire.html';
  const moneyEmojis = ['💰', '💵', '💴', '💶', '💷'];
  
  // Create 20-30 money emojis
  const count = 20 + Math.floor(Math.random() * 11);
  for (let i = 0; i < count; i++) {
    const money = document.createElement('div');
    money.textContent = moneyEmojis[Math.floor(Math.random() * moneyEmojis.length)];
    money.style.cssText = `
      position: fixed;
      left: ${Math.random() * window.innerWidth}px;
      top: -50px;
      font-size: ${20 + Math.random() * 30}px;
      opacity: 1;
      pointer-events: none;
      z-index: 1000;
      animation: moneyFall ${2 + Math.random() * 1}s ease-in forwards;
    `;
    document.body.appendChild(money);
    
    // Remove after animation completes
    setTimeout(() => money.remove(), (2 + Math.random() * 1) * 1000);
  }
  
  // Trigger page transition after a short delay
  setTimeout(() => {
    document.body.style.animation = "pageOut 0.5s cubic-bezier(0.23, 1, 0.320, 1) forwards";
    setTimeout(() => {
      window.location.href = url;
    }, 500);
  }, 300);
  
  return false;
}

// ==================== MONEY FALL ANIMATION KEYFRAMES ====================

const style = document.createElement('style');
style.textContent = `
  @keyframes moneyFall {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
    }
    100% {
      transform: translateY(${window.innerHeight + 100}px) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ==================== INITIALIZE AUTO-CLOSE NOTIFICATION ====================

// Auto-hide welcome notification after 6 seconds on page load
setTimeout(() => {
  if (document.querySelector(".notification:not(.closing)")) {
    closeNotification("notification");
  }
}, 6000);

// Hero title: only animated gradient (no jitter handlers)

// Animated favicon: draw a moving gradient on a canvas and set it as the favicon
(function animateFavicon() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  let t = 0;
  function draw() {
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, `hsl(${(t * 30) % 360}, 85%, 60%)`);
    grad.addColorStop(1, `hsl(${(t * 30 + 140) % 360}, 75%, 55%)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // small letter to make favicon identifiable
    ctx.fillStyle = "rgba(255,255,255,0.95)";
    ctx.font = "bold 32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("B", size / 2, size / 2 + 2);

    const link = document.querySelector("link[rel~='icon']") || (() => {
      const l = document.createElement("link");
      l.rel = "icon";
      document.head.appendChild(l);
      return l;
    })();
    link.href = canvas.toDataURL("image/png");

    t += 0.03;
    requestAnimationFrame(draw);
  }
  draw();
})();

// Title animation: cycle colored dot emoji to give a gradient-like effect in the tab
(function animateTitle() {
  const colors = ["🔵","🟣","🔴","🟠","🟡","🟢"];
  const base = document.title;
  let i = 0;
  setInterval(() => {
    document.title = `${colors[i % colors.length]} ${base}`;
    i++;
  }, 600);
})();
