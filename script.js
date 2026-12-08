"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const revealTargets = document.querySelectorAll(
  ".intro-grid, .domain-card, .project-card, .stack-layout, .manifesto, .contact-inner, .terminal-window, .github-panel"
);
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

// A deliberately small, local-only command shell: it never executes system commands.
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-input");
const terminalOutput = document.querySelector("#terminal-output");
const terminalClear = document.querySelector("#terminal-clear");
const commands = {
  help: "Available commands: about, domains, projects, stack, github, contact, clear. This is a portfolio interface, not a system shell.",
  about: "GHOSTLORD VOID — independent builder exploring AI systems, developer automation, and defensive security.",
  domains: "01 / AI systems & agent workflows\n02 / Defensive security & authorized research\n03 / Developer automation & async tooling",
  projects: "Featured builds:\n• VenomForge — github.com/GhostLORD-Void/VenomForge\n• APEX Cyber Intelligence — github.com/GhostLORD-Void/apex-cyber-intelligence\n• Async CrawlForge — github.com/GhostLORD-Void/async-crawlforge\n• OMNIRECON NEXUS X — github.com/GhostLORD-Void/OMNIRECON-NEXUS-X\n• Mahakaal Digital — github.com/GhostLORD-Void/mahakaal-digital\n• AI Agent Connectors — github.com/GhostLORD-Void/ai-agent-connectors-plugins",
  stack: "Python · JavaScript · AI / LLMs · MCP · REST APIs · Linux · CLI tools · Async systems · Defensive security",
  github: "Opening the public GitHub profile: https://github.com/GhostLORD-Void",
  contact: "For collaboration, open a project conversation: https://github.com/GhostLORD-Void/GhostLORD-Void/issues/new/choose",
  whoami: "visitor@void — curious mind, potential collaborator."
};

function writeTerminalLine(text, className = "") {
  if (!terminalOutput) return;
  const line = document.createElement("p");
  if (className) line.className = className;
  line.textContent = text;
  terminalOutput.appendChild(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function runTerminalCommand(rawCommand) {
  const command = rawCommand.trim().toLowerCase();
  if (!command) return;
  writeTerminalLine(`visitor@void ~ $ ${rawCommand.trim()}`, "terminal-command");
  if (command === "clear") {
    terminalOutput.replaceChildren();
    return;
  }
  if (commands[command]) {
    writeTerminalLine(commands[command], "terminal-result");
    if (command === "github") window.open("https://github.com/GhostLORD-Void", "_blank", "noopener,noreferrer");
    if (command === "contact") window.open("https://github.com/GhostLORD-Void/GhostLORD-Void/issues/new/choose", "_blank", "noopener,noreferrer");
    return;
  }
  writeTerminalLine(`Command not found: ${command}. Type "help" to see available commands.`, "terminal-error");
}

if (terminalForm && terminalInput && terminalOutput) {
  terminalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runTerminalCommand(terminalInput.value);
    terminalInput.value = "";
    terminalInput.focus();
  });
  document.querySelectorAll("[data-command]").forEach((button) => {
    button.addEventListener("click", () => {
      const command = button.dataset.command;
      runTerminalCommand(command);
      terminalInput.value = "";
      terminalInput.focus();
    });
  });
  terminalClear?.addEventListener("click", () => terminalOutput.replaceChildren());
}

// Public GitHub REST API: no token or private data is requested.
async function loadGitHubProfile() {
  const status = document.querySelector("#github-status");
  const repoCount = document.querySelector("#github-repos");
  const followers = document.querySelector("#github-followers");
  const following = document.querySelector("#github-following");
  const repoList = document.querySelector("#github-repo-list");
  const base = "https://api.github.com";
  const headers = { Accept: "application/vnd.github+json" };

  try {
    const [profileResponse, reposResponse] = await Promise.all([
      fetch(`${base}/users/GhostLORD-Void`, { headers }),
      fetch(`${base}/users/GhostLORD-Void/repos?sort=updated&per_page=4&type=owner`, { headers })
    ]);
    if (!profileResponse.ok || !reposResponse.ok) throw new Error("GitHub API is temporarily unavailable.");
    const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
    repoCount.textContent = profile.public_repos ?? "—";
    followers.textContent = profile.followers ?? "—";
    following.textContent = profile.following ?? "—";
    status.textContent = "Public profile data synced";
    repoList.replaceChildren();

    if (!Array.isArray(repos) || repos.length === 0) {
      const empty = document.createElement("li");
      empty.textContent = "No public repositories returned right now.";
      repoList.appendChild(empty);
      return;
    }
    repos.forEach((repo) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const description = document.createElement("span");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = repo.name;
      description.textContent = repo.description || "Open repository";
      item.append(link, description);
      repoList.appendChild(item);
    });
  } catch (error) {
    status.textContent = "Live stats unavailable — profile link is still active.";
    if (repoList) {
      repoList.replaceChildren();
      const item = document.createElement("li");
      item.textContent = "Could not load repository data. Visit the GitHub profile to explore projects.";
      repoList.appendChild(item);
    }
  }
}

loadGitHubProfile();
