// 1. Live Crete clock (Europe/Athens handles winter EET & summer EEST automatically)
const clockEl = document.getElementById("crete-clock");

function updateClock() {
  if (!clockEl) return;
  const now = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Athens",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

  clockEl.textContent = now;
}

updateClock();
setInterval(updateClock, 1000);

// 2. One-click email copy button
const copyBtn = document.getElementById("copy-email-btn");
const EMAIL = "singh.notsing11@gmail.com";

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = "COPIED ✓";
    } catch {
      // Fallback if clipboard permission is blocked on local files
      copyBtn.textContent = EMAIL;
    }

    setTimeout(() => {
      copyBtn.textContent = "COPY EMAIL";
    }, 1800);
  });
}

// 3. Slide-over Case Study Drawer powered by data.js
const drawer = document.getElementById("case-drawer");
const drawerClose = document.getElementById("drawer-close");
const drawerKicker = document.getElementById("drawer-kicker");
const drawerTitle = document.getElementById("drawer-title");
const drawerSummary = document.getElementById("drawer-summary");
const drawerStats = document.getElementById("drawer-stats");
const drawerSections = document.getElementById("drawer-sections");
const drawerLinks = document.getElementById("drawer-links");

function openCaseStudy(id) {
  const item = PROJECTS[id];
  if (!item || !drawer) return;

  drawerKicker.textContent = item.kicker;
  drawerTitle.textContent = item.title;
  drawerSummary.textContent = item.summary;

  // Build stats safely with createElement + textContent
  drawerStats.replaceChildren(
    ...item.stats.map((stat) => {
      const box = document.createElement("div");
      box.className = "stat-item";

      const val = document.createElement("span");
      val.className = "stat-val";
      val.textContent = stat.value;

      const label = document.createElement("span");
      label.className = "mono-label muted";
      label.textContent = stat.label;

      box.append(val, label);
      return box;
    })
  );

  // Build narrative sections
  drawerSections.replaceChildren(
    ...item.sections.map((sec) => {
      const block = document.createElement("section");
      block.className = "drawer-section";

      const h3 = document.createElement("h3");
      h3.textContent = sec.heading;

      const p = document.createElement("p");
      p.className = "card-desc";
      p.textContent = sec.body;

      block.append(h3, p);
      return block;
    })
  );

  // Build links (only shown when links exist)
  drawerLinks.replaceChildren(
    ...item.links.map((link) => {
      const a = document.createElement("a");
      a.className = "action-btn";
      a.href = link.href;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = link.label;
      return a;
    })
  );

  drawer.showModal();
}

// Open when clicking anywhere on a project card or its button
document.querySelectorAll("[data-project]").forEach((el) => {
  el.addEventListener("click", (e) => {
    // Avoid firing twice if a nested button inside the card was clicked
    if (el.tagName === "ARTICLE" && e.target.closest("button, a")) return;
    openCaseStudy(el.dataset.project);
  });
});

if (drawerClose && drawer) {
  drawerClose.addEventListener("click", () => drawer.close());

  // Click on dimmed backdrop outside .drawer-inner closes the drawer
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) drawer.close();
  });
}