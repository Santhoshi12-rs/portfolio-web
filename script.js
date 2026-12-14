/**
 * Santhoshi Sampathu — Portfolio Interactions
 * Handles theme switching, project filtering, case study modal,
 * clipboard email copy, mailto form composition, and scroll reveals.
 */

const PROJECT_DETAILS = {
  agrivoice: {
    category: "WEB DEVELOPMENT • FLAGSHIP PROJECT",
    title: "AgriVoice — Multilingual Farmer Support Platform",
    description:
      "A multilingual web platform built specifically for farmers, enabling seamless communication through voice, image, and text inputs with downloadable guidance in regional languages.",
    goal:
      "Remove language and literacy barriers in agricultural technology so farmers can get clear, actionable suggestions and retain them offline in their own regional language.",
    features: [
      "Inbuilt voice messaging so farmers can ask questions naturally without typing.",
      "Image upload and text input support for sharing field or crop queries.",
      "Contextual suggestions tailored to user queries across supported languages.",
      "Downloadable output as PDF or plain Text (.txt) formatted in the user's regional language.",
    ],
    tags: [
      "Web Development",
      "Voice Messaging",
      "Image Upload",
      "Multilingual UX",
      "PDF & Text Export",
    ],
  },
  "mail-automation": {
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Dynamic Mail Automation",
    description:
      "An AI-assisted email automation workflow built to reduce manual drafting overhead while keeping messages relevant and tailored to context.",
    goal:
      "Accelerate routine communication workflows by dynamically adapting email content rather than relying on rigid, static templates.",
    features: [
      "Dynamic content generation tailored to recipient and prompt context.",
      "Streamlined workflow for preparing structured, ready-to-send emails.",
      "Consistent tone and formatting across automated dispatches.",
    ],
    tags: ["Artificial Intelligence", "Email Automation", "Productivity", "Dynamic Workflows"],
  },
  "expense-tracker": {
    category: "ARTIFICIAL INTELLIGENCE",
    title: "AI Expense Tracker",
    description:
      "A smart personal finance and expense tracking solution designed to make logging and reviewing spending effortless and insightful.",
    goal:
      "Help individuals gain clear visibility into daily expenses and spending habits using AI-supported categorization and tracking.",
    features: [
      "Structured expense logging with intuitive category organization.",
      "AI-assisted tracking to surface clearer spending patterns.",
      "Clean, distraction-free interface built for everyday usability.",
    ],
    tags: ["Artificial Intelligence", "Expense Management", "Data Organization", "Web UI"],
  },
  "mind-maze": {
    category: "ARTIFICIAL INTELLIGENCE • INTERACTIVE",
    title: "AI Mind Maze Game",
    description:
      "An interactive puzzle and maze game powered by AI logic, blending strategic problem-solving with engaging gameplay.",
    goal:
      "Demonstrate practical application of AI logic and algorithmic thinking inside an interactive user experience.",
    features: [
      "AI-driven game mechanics and challenge progression.",
      "Interactive maze navigation requiring strategic decision-making.",
      "Responsive controls focused on smooth player engagement.",
    ],
    tags: ["Artificial Intelligence", "Game Logic", "Problem Solving", "Interactive Design"],
  },
};

(function initPortfolio() {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const printBtn = document.getElementById("print-btn");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1. Theme Management
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  // 2. Print / Save PDF
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // 3. Mobile Navigation Drawer
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // 4. Toast Notification Helper
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // 5. Copy Email Buttons
  document.querySelectorAll("[data-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email");
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch {
        // Fallback when clipboard permissions are restricted
        showToast(`Email: ${email}`);
      }
    });
  });

  // 6. Project Filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll("[data-category]");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle("active", isActive);
        other.setAttribute("aria-selected", String(isActive));
      });

      projectItems.forEach((item) => {
        const category = item.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // 7. Project Case Study Modal
  const modal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-description");
  const modalGoal = document.getElementById("modal-goal");
  const modalFeatures = document.getElementById("modal-features");
  const modalTags = document.getElementById("modal-tags");
  let lastFocusedEl = null;

  function openProjectModal(projectKey) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;
    modalGoal.textContent = data.goal;

    modalFeatures.innerHTML = "";
    data.features.forEach((feat) => {
      const li = document.createElement("li");
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tech-tag";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  // 8. Contact Form -> Mailto Builder
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !subject || !message) {
        formFeedback.textContent = "Please complete your name, topic, and message.";
        return;
      }

      const fullSubject = `[Portfolio Inquiry] ${subject}`;
      const fullBody = `Hi Santhoshi,\n\n${message}\n\nBest regards,\n${name}`;
      const mailtoUrl = `mailto:santhoshisampath6@gmail.com?subject=${encodeURIComponent(
        fullSubject
      )}&body=${encodeURIComponent(fullBody)}`;

      formFeedback.textContent = "Opening your default email client...";
      window.location.href = mailtoUrl;
    });
  }

  // 9. Scroll Reveal & Active Navigation Link Highlighting
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
