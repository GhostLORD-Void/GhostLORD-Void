"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !open);
  });
  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }));
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(".quick-card,.about-grid,.stat-item,.project-card,.skill-list span,.blog-note,.contact");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}


// GHOSTLORD VOID / SCROLL-TO-FORGE
(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = document.createElement("div");
  progress.className = "forge-progress";
  progress.setAttribute("aria-hidden","true");
  progress.innerHTML = "<span></span>";
  document.body.appendChild(progress);
  const marker = document.createElement("div");
  marker.className = "forge-corner";
  marker.setAttribute("aria-hidden","true");
  marker.innerHTML = "<b>VOID / 00</b><span>FORGING THE FRAME</span>";
  document.body.appendChild(marker);

  const sections = [...document.querySelectorAll("main > section")];
  sections.forEach((section,index) => {
    section.dataset.forgeSection = "";
    section.dataset.forgeIndex = String(index + 1).padStart(2,"0");
  });

  if (reduced) {
    document.querySelectorAll("[data-ink]").forEach(el => el.classList.add("ink-static"));
    return;
  }

  const candidates = document.querySelectorAll(
    ".quick-card,.about-art-image,.about-copy,.value-item,.stat-item,.section-heading,.project-card"
  );
  candidates.forEach(el => { el.dataset.ink = ""; });

  let scheduled = false;
  const update = () => {
    scheduled = false;
    const maxScroll = Math.max(1,document.documentElement.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty("--page-progress",String(Math.min(1,Math.max(0,window.scrollY/maxScroll))));
    const active = Math.min(sections.length,Math.max(1,sections.filter(s => s.getBoundingClientRect().top < window.innerHeight*.58).length));
    marker.querySelector("b").textContent = "VOID / " + String(active).padStart(2,"0");
    marker.querySelector("span").textContent = "FORGING THE FRAME";
    candidates.forEach(el => {
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * .88;
      const end = window.innerHeight * .28;
      const value = Math.max(0,Math.min(1,(start - rect.top)/(start-end)));
      el.style.setProperty("--ink-hidden",((1-value)*100).toFixed(2)+"%");
      el.style.setProperty("--ink-offset",((1-value)*16).toFixed(2)+"px");
      el.style.setProperty("--ink-brightness",(0.62+value*0.38).toFixed(3));
    });
  };
  const requestUpdate = () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  };
  window.addEventListener("scroll",requestUpdate,{passive:true});
  window.addEventListener("resize",requestUpdate,{passive:true});
  update();
})();
