/**
 * S2 CLASSES — Interactive Logic & Enquiry Integration
 * Reads editable business details from window.S2_CONFIG (js/config.js).
 */

(function () {
  "use strict";

  const config = window.S2_CONFIG || {};

  // -------------------------------------------------------------------------
  // 1. Hydrate Dynamic Config Fields (Year, Brand, Contact, IG Links)
  // -------------------------------------------------------------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (config.brand) {
    if (config.brand.instagramUrl) {
      document.querySelectorAll("[data-ig-link]").forEach((el) => {
        el.setAttribute("href", config.brand.instagramUrl);
      });
    }
    if (config.brand.instagramHandle) {
      document.querySelectorAll("[data-ig-handle]").forEach((el) => {
        el.textContent = config.brand.instagramHandle;
      });
    }
    if (config.brand.tagline) {
      document.querySelectorAll("[data-brand-tagline]").forEach((el) => {
        el.textContent = config.brand.tagline;
      });
    }
    if (config.brand.description) {
      document.querySelectorAll("[data-brand-desc]").forEach((el) => {
        el.textContent = config.brand.description;
      });
    }
  }

  const footerPhoneItem = document.getElementById("footerPhoneItem");
  if (footerPhoneItem && config.contact) {
    if (config.contact.phoneHref) {
      footerPhoneItem.innerHTML = `<a href="${escapeHtml(config.contact.phoneHref)}">Phone: ${escapeHtml(config.contact.phoneDisplay)}</a>`;
    } else {
      footerPhoneItem.innerHTML = `<span class="footer-placeholder">Phone: ${escapeHtml(config.contact.phoneDisplay)}</span>`;
    }
  }

  const footerAddressItem = document.getElementById("footerAddressItem");
  if (footerAddressItem && config.contact) {
    footerAddressItem.innerHTML = `<span class="footer-placeholder">Address: ${escapeHtml(config.contact.address)}</span>`;
  }

  // -------------------------------------------------------------------------
  // 2. Sticky Navbar & Active Navigation Link Tracking
  // -------------------------------------------------------------------------
  const navbar = document.getElementById("navbar");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  function updateNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 18) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    const scrollPos = window.scrollY + 130;
    let currentId = "home";
    for (const section of sections) {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      link.classList.toggle("active", targetId === currentId);
    });
  }

  window.addEventListener("scroll", updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  // -------------------------------------------------------------------------
  // 3. Mobile Hamburger Menu
  // -------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-link, .mobile-cta"));

  function toggleMobileMenu(forceState) {
    if (!hamburgerBtn || !mobileMenu) return;
    const isOpen =
      typeof forceState === "boolean"
        ? forceState
        : !mobileMenu.classList.contains("open");

    hamburgerBtn.classList.toggle("open", isOpen);
    mobileMenu.classList.toggle("open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => toggleMobileMenu());
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggleMobileMenu(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (
      mobileMenu &&
      mobileMenu.classList.contains("open") &&
      navbar &&
      !navbar.contains(event.target)
    ) {
      toggleMobileMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      toggleMobileMenu(false);
    }
  });

  // -------------------------------------------------------------------------
  // 4. Scroll Reveal Animations (IntersectionObserver)
  // -------------------------------------------------------------------------
  const revealItems = Array.from(document.querySelectorAll(".reveal-item"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal above-the-fold hero content immediately to prevent initial load flash
  document.querySelectorAll("#home .reveal-item").forEach((el) => {
    el.classList.add("revealed");
  });

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -10px 0px",
      }
    );

    revealItems.forEach((item, index) => {
      if (item.classList.contains("revealed")) return;
      const delay = Math.min((index % 4) * 60, 180);
      item.style.transitionDelay = `${delay}ms`;
      observer.observe(item);
    });
  } else {
    revealItems.forEach((item) => item.classList.add("revealed"));
  }

  // -------------------------------------------------------------------------
  // 5. Course Cards -> Pre-select Class in Enquiry Form & Smooth Scroll
  // -------------------------------------------------------------------------
  const studentClassSelect = document.getElementById("studentClass");
  const courseButtons = Array.from(document.querySelectorAll(".course-enquire-btn"));
  const footerCourseLinks = Array.from(document.querySelectorAll("[data-preselect-class]"));

  function preselectClassOption(selectedClass) {
    if (selectedClass && studentClassSelect) {
      studentClassSelect.value = selectedClass;
      clearFieldError(studentClassSelect, "studentClassError");
    }
  }

  courseButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      preselectClassOption(btn.getAttribute("data-class"));

      const enquirySection = document.getElementById("enquiry");
      if (enquirySection) {
        event.preventDefault();
        enquirySection.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
        setTimeout(() => {
          const nameInput = document.getElementById("studentName");
          if (nameInput) nameInput.focus({ preventScroll: true });
        }, 550);
      }
    });
  });

  footerCourseLinks.forEach((link) => {
    link.addEventListener("click", () => {
      preselectClassOption(link.getAttribute("data-preselect-class"));
    });
  });

  // -------------------------------------------------------------------------
  // 5A. Program Filter Tabs (Courses Section)
  // -------------------------------------------------------------------------
  const programTabs = Array.from(document.querySelectorAll("#programTabs .tab-pill"));
  const coursesGrid = document.getElementById("coursesGrid");
  const programCards = Array.from(document.querySelectorAll("[data-program-card]"));

  programTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-program-filter") || "all";
      programTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      programCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-program-card") === filter;
        card.classList.toggle("program-hidden", !match);
      });
      if (coursesGrid) {
        coursesGrid.classList.toggle("single-program", filter !== "all");
      }
    });
  });

  // -------------------------------------------------------------------------
  // 5B. Pure Image Topper Banner Slider (No Text Overlay)
  // -------------------------------------------------------------------------
  const heroBannerFrame = document.getElementById("heroBannerFrame");
  const heroBgSlides = document.getElementById("heroBgSlides");
  const topperDotsEl = document.getElementById("topperDots");
  const topperPrevBtn = document.getElementById("topperPrevBtn");
  const topperNextBtn = document.getElementById("topperNextBtn");

  if (config.toppers && heroBgSlides) {
    const slides = Array.isArray(config.toppers.slides) ? config.toppers.slides : [];
    let currentSlide = 0;
    let autoTimer = null;

    heroBgSlides.innerHTML = slides
      .map(
        (slide, idx) =>
          `<div class="hero-banner-slide">
            <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.imageAlt || "Topper Banner")}" loading="${idx === 0 ? "eager" : "lazy"}" />
          </div>`
      )
      .join("");

    if (topperDotsEl) {
      topperDotsEl.innerHTML = slides
        .map(
          (slide, idx) =>
            `<button type="button" class="slider-dot${idx === 0 ? " active" : ""}" data-dot-index="${idx}" aria-label="${escapeHtml(slide.imageAlt || "Slide " + (idx + 1))}"></button>`
        )
        .join("");
    }

    function goToSlide(index) {
      if (!slides.length) return;
      currentSlide = (index + slides.length) % slides.length;
      heroBgSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
      if (topperDotsEl) {
        Array.from(topperDotsEl.querySelectorAll(".slider-dot")).forEach((dot, idx) => {
          dot.classList.toggle("active", idx === currentSlide);
        });
      }
    }

    function startAutoSlide() {
      if (prefersReducedMotion || slides.length < 2) return;
      stopAutoSlide();
      autoTimer = setInterval(() => goToSlide(currentSlide + 1), 4500);
    }

    function stopAutoSlide() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (topperDotsEl) {
      topperDotsEl.addEventListener("click", (event) => {
        const dot = event.target.closest("[data-dot-index]");
        if (!dot) return;
        const idx = Number(dot.getAttribute("data-dot-index"));
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
          startAutoSlide();
        }
      });
    }

    if (topperPrevBtn) {
      topperPrevBtn.addEventListener("click", () => {
        goToSlide(currentSlide - 1);
        startAutoSlide();
      });
    }
    if (topperNextBtn) {
      topperNextBtn.addEventListener("click", () => {
        goToSlide(currentSlide + 1);
        startAutoSlide();
      });
    }

    if (heroBannerFrame) {
      heroBannerFrame.addEventListener("mouseenter", stopAutoSlide);
      heroBannerFrame.addEventListener("mouseleave", startAutoSlide);

      let touchStartX = 0;
      heroBannerFrame.addEventListener(
        "touchstart",
        (e) => {
          touchStartX = e.changedTouches[0].screenX;
        },
        { passive: true }
      );
      heroBannerFrame.addEventListener(
        "touchend",
        (e) => {
          const diff = touchStartX - e.changedTouches[0].screenX;
          if (Math.abs(diff) > 40) {
            goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
            startAutoSlide();
          }
        },
        { passive: true }
      );
    }

    goToSlide(0);
    startAutoSlide();
  }

  // -------------------------------------------------------------------------
  // 5C. Assignments & Study Notes Filterable Grid
  // -------------------------------------------------------------------------
  const resourcesGrid = document.getElementById("resourcesGrid");
  if (config.resources && resourcesGrid) {
    const hEl = document.getElementById("resourcesHeading");
    const sEl = document.getElementById("resourcesSubheading");
    if (hEl && config.resources.heading) hEl.textContent = config.resources.heading;
    if (sEl && config.resources.subheading) sEl.textContent = config.resources.subheading;

    const allResources = Array.isArray(config.resources.items) ? config.resources.items : [];
    const activeFilters = { classVal: "all", subject: "all", type: "all" };

    function renderResources() {
      const filtered = allResources.filter((item) => {
        const matchClass =
          activeFilters.classVal === "all" || item.studentClass === activeFilters.classVal;
        const matchSubject =
          activeFilters.subject === "all" || item.subject === activeFilters.subject;
        const matchType =
          activeFilters.type === "all" || item.type === activeFilters.type;
        return matchClass && matchSubject && matchType;
      });

      if (!filtered.length) {
        resourcesGrid.innerHTML = `<div class="resource-empty">No study materials match this filter combination. Try switching to "All".</div>`;
        return;
      }

      resourcesGrid.innerHTML = filtered
        .map((item) => {
          const actionHtml = `<a href="${escapeHtml(item.fileUrl || "#resources")}" download class="btn btn-primary btn-sm">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
            <span>Download</span>
          </a>`;

          return `
          <article class="resource-card">
            <div>
              <div class="resource-badges">
                <div class="resource-meta-pills">
                  <span class="resource-pill">${escapeHtml(item.classLabel)}</span>
                  <span class="resource-pill">${escapeHtml(item.subject)}</span>
                </div>
                <span class="resource-type-pill">${escapeHtml(item.type)}</span>
              </div>
              <h3>${escapeHtml(item.title)}</h3>
              <p>${escapeHtml(item.description)}</p>
            </div>
            <div class="resource-footer">
              <span class="resource-chapters">${escapeHtml(item.chapters)}</span>
              ${actionHtml}
            </div>
          </article>`;
        })
        .join("");
    }

    function wireFilterGroup(attrName, filterKey) {
      const buttons = Array.from(document.querySelectorAll(`[${attrName}]`));
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilters[filterKey] = btn.getAttribute(attrName) || "all";
          buttons.forEach((b) => b.classList.toggle("active", b === btn));
          renderResources();
        });
      });
    }

    wireFilterGroup("data-filter-class", "classVal");
    wireFilterGroup("data-filter-subject", "subject");
    wireFilterGroup("data-filter-type", "type");

    renderResources();
  }

  // -------------------------------------------------------------------------
  // 5D. What Our Alumni Say Grid
  // -------------------------------------------------------------------------
  const alumniGrid = document.getElementById("alumniGrid");
  if (config.alumni && alumniGrid) {
    const hEl = document.getElementById("alumniHeading");
    const sEl = document.getElementById("alumniSubheading");
    const dEl = document.getElementById("alumniDisclaimer");
    if (hEl && config.alumni.heading) hEl.textContent = config.alumni.heading;
    if (sEl && config.alumni.subheading) sEl.textContent = config.alumni.subheading;
    if (dEl && config.alumni.disclaimer) dEl.textContent = config.alumni.disclaimer;

    const items = Array.isArray(config.alumni.items) ? config.alumni.items : [];
    alumniGrid.innerHTML = items
      .map(
        (item) => `
      <article class="alumni-card">
        <p class="alumni-quote">“${escapeHtml(item.quote)}”</p>
        <div class="alumni-person">
          <div class="alumni-name">${escapeHtml(item.name)}</div>
          <div class="alumni-role">${escapeHtml(item.role)}</div>
        </div>
      </article>`
      )
      .join("");
  }

  // -------------------------------------------------------------------------
  // 5E. Latest Blog Section (index.html) & Full Blog Page (blog.html)
  // -------------------------------------------------------------------------
  const latestBlogsGrid = document.getElementById("latestBlogsGrid");
  const allBlogsGrid = document.getElementById("allBlogsGrid");
  const blogPosts =
    config.blogs && Array.isArray(config.blogs.items) ? config.blogs.items : [];

  function renderBlogCard(post, isHomePreview) {
    const actionHtml = isHomePreview
      ? `<a href="blog.html?post=${encodeURIComponent(post.id)}" class="blog-card-action">Read Article &rarr;</a>`
      : `<button type="button" class="blog-card-action open-blog-btn" data-blog-id="${escapeHtml(post.id)}">Read Article &rarr;</button>`;

    return `
    <article class="blog-card">
      <div class="blog-card-media">
        <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.imageAlt || post.title)}" loading="lazy" />
      </div>
      <div class="blog-card-body">
        <div>
          <div class="blog-card-meta">
            <span class="resource-pill">${escapeHtml(post.category)}</span>
            <span class="resource-type-pill">${escapeHtml(post.classTag)}</span>
            <span class="blog-read-time">${escapeHtml(post.readTime)}</span>
          </div>
          <h3>${escapeHtml(post.title)}</h3>
          <p>${escapeHtml(post.excerpt)}</p>
        </div>
        <div>${actionHtml}</div>
      </div>
    </article>`;
  }

  if (latestBlogsGrid && blogPosts.length) {
    const hEl = document.getElementById("latestBlogHeading");
    const sEl = document.getElementById("latestBlogSubheading");
    if (hEl && config.blogs.heading) hEl.textContent = config.blogs.heading;
    if (sEl && config.blogs.subheading) sEl.textContent = config.blogs.subheading;
    latestBlogsGrid.innerHTML = blogPosts
      .slice(0, 3)
      .map((post) => renderBlogCard(post, true))
      .join("");
  }

  if (allBlogsGrid && blogPosts.length) {
    const catButtons = Array.from(document.querySelectorAll("[data-blog-cat]"));
    const searchInput = document.getElementById("blogSearchInput");
    const modal = document.getElementById("blogReaderModal");
    const modalBackdrop = document.getElementById("blogModalBackdrop");
    const modalClose = document.getElementById("blogModalClose");
    const modalDone = document.getElementById("blogModalDoneBtn");

    let activeCategory = "all";
    let searchTerm = "";

    function renderAllBlogs() {
      const q = searchTerm.trim().toLowerCase();
      const filtered = blogPosts.filter((post) => {
        const matchCat = activeCategory === "all" || post.category === activeCategory;
        const matchSearch =
          !q ||
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.category.toLowerCase().includes(q) ||
          post.classTag.toLowerCase().includes(q);
        return matchCat && matchSearch;
      });

      if (!filtered.length) {
        allBlogsGrid.innerHTML = `<div class="resource-empty">No articles matched your search. Try another topic or select "All Articles".</div>`;
        return;
      }

      allBlogsGrid.innerHTML = filtered.map((post) => renderBlogCard(post, false)).join("");
    }

    function openBlogModal(postId) {
      const post = blogPosts.find((p) => p.id === postId);
      if (!post || !modal) return;
      const img = document.getElementById("modalBlogImg");
      const cat = document.getElementById("modalBlogCategory");
      const cls = document.getElementById("modalBlogClass");
      const rt = document.getElementById("modalBlogReadTime");
      const title = document.getElementById("modalBlogTitle");
      const body = document.getElementById("modalBlogBody");

      if (img) {
        img.src = post.image;
        img.alt = post.imageAlt || post.title;
      }
      if (cat) cat.textContent = post.category;
      if (cls) cls.textContent = post.classTag;
      if (rt) rt.textContent = post.readTime;
      if (title) title.textContent = post.title;
      if (body) {
        body.innerHTML = (post.content || [])
          .map((para) => `<p>${escapeHtml(para)}</p>`)
          .join("");
      }

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeBlogModal() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    catButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-blog-cat") || "all";
        catButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderAllBlogs();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value;
        renderAllBlogs();
      });
    }

    allBlogsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".open-blog-btn");
      if (!btn) return;
      openBlogModal(btn.getAttribute("data-blog-id"));
    });

    if (modalBackdrop) modalBackdrop.addEventListener("click", closeBlogModal);
    if (modalClose) modalClose.addEventListener("click", closeBlogModal);
    if (modalDone) modalDone.addEventListener("click", closeBlogModal);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeBlogModal();
    });

    renderAllBlogs();

    // Open specific post when navigated via blog.html?post=<id>
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get("post");
    if (requestedId) {
      openBlogModal(requestedId);
    }
  }

  // -------------------------------------------------------------------------
  // 6. Enquiry Form Validation, Configurable Submission & WhatsApp Integration
  // -------------------------------------------------------------------------
  const enquiryForm = document.getElementById("enquiryForm");
  const submitBtn = document.getElementById("submitBtn");
  const formFeedback = document.getElementById("formFeedback");
  const whatsappDirectBtn = document.getElementById("whatsappDirectBtn");
  const whatsappNote = document.getElementById("whatsappNote");

  const fields = {
    studentName: {
      el: document.getElementById("studentName"),
      errId: "studentNameError",
      validate: (val) => {
        if (!val.trim()) return "Please enter the student's name.";
        if (val.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    parentName: {
      el: document.getElementById("parentName"),
      errId: "parentNameError",
      validate: (val) => {
        if (!val.trim()) return "Please enter the parent or guardian name.";
        if (val.trim().length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    phoneNumber: {
      el: document.getElementById("phoneNumber"),
      errId: "phoneNumberError",
      validate: (val) => {
        const cleaned = val.replace(/[\s\-()]/g, "");
        if (!cleaned) return "Please enter a contact phone number.";
        const digitsOnly = cleaned.replace(/^\+/, "");
        if (/^(\d)\1+$/.test(digitsOnly)) {
          return "Please enter a valid contact phone number.";
        }
        // Accept 10-digit Indian mobile (6-9 start) or explicit international format (+country + 8..15 digits)
        const indianMobile = /^(\+91|91|0)?[6-9]\d{9}$/;
        const intlDigits = /^\+[1-9]\d{7,14}$/;
        if (!indianMobile.test(cleaned) && !intlDigits.test(cleaned)) {
          return "Please enter a valid 10-digit mobile number.";
        }
        return "";
      },
    },
    studentClass: {
      el: document.getElementById("studentClass"),
      errId: "studentClassError",
      validate: (val) => (!val ? "Please select Class 9th or 10th." : ""),
    },
    subjectChoice: {
      el: document.getElementById("subjectChoice"),
      errId: "subjectChoiceError",
      validate: (val) => (!val ? "Please select a subject." : ""),
    },
  };

  function clearFieldError(inputEl, errId) {
    if (!inputEl) return;
    inputEl.classList.remove("invalid");
    const errEl = document.getElementById(errId);
    if (errEl) errEl.textContent = "";
  }

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.el) return true;
    const message = field.validate(field.el.value);
    const errEl = document.getElementById(field.errId);
    if (message) {
      field.el.classList.add("invalid");
      if (errEl) errEl.textContent = message;
      return false;
    }
    clearFieldError(field.el, field.errId);
    return true;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.el) return;
    const eventName = field.el.tagName === "SELECT" ? "change" : "input";
    field.el.addEventListener(eventName, () => {
      if (field.el.classList.contains("invalid")) {
        validateField(key);
      }
    });
    field.el.addEventListener("blur", () => {
      if (field.el.value.trim() !== "") {
        validateField(key);
      }
    });
  });

  function collectFormPayload() {
    const messageEl = document.getElementById("message");
    return {
      studentName: fields.studentName.el.value.trim(),
      parentName: fields.parentName.el.value.trim(),
      phoneNumber: fields.phoneNumber.el.value.trim(),
      studentClass: fields.studentClass.el.value,
      subject: fields.subjectChoice.el.value,
      message: messageEl ? messageEl.value.trim() : "",
      source: "S2 Classes Website",
      submittedAt: new Date().toISOString(),
    };
  }

  function buildEnquirySummaryText(payload) {
    const lines = [
      "S2 Classes — Admission Enquiry",
      `Student Name: ${payload.studentName || "-"}`,
      `Parent Name: ${payload.parentName || "-"}`,
      `Phone Number: ${payload.phoneNumber || "-"}`,
      `Class: ${payload.studentClass || "-"}`,
      `Subject: ${payload.subject || "-"}`,
    ];
    if (payload.message) {
      lines.push(`Message: ${payload.message}`);
    }
    return lines.join("\n");
  }

  function buildWhatsAppUrl(payload) {
    const rawNum = (config.contact && config.contact.whatsappNumber) || "";
    const digits = rawNum.replace(/\D/g, "");
    if (!digits) return "";
    const text = encodeURIComponent(buildEnquirySummaryText(payload));
    return `https://wa.me/${digits}?text=${text}`;
  }

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle("loading", isLoading);
  }

  function showFeedback(type, htmlContent) {
    if (!formFeedback) return;
    formFeedback.hidden = false;
    formFeedback.className = `form-feedback ${type}`;
    formFeedback.innerHTML = htmlContent;
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (formFeedback) formFeedback.hidden = true;

      let allValid = true;
      Object.keys(fields).forEach((key) => {
        if (!validateField(key)) allValid = false;
      });

      if (!allValid) {
        showFeedback(
          "error",
          "<strong>Please check the highlighted fields</strong> and ensure all required details and phone number are valid."
        );
        return;
      }

      const payload = collectFormPayload();
      const endpoint =
        config.enquiryForm && typeof config.enquiryForm.endpoint === "string"
          ? config.enquiryForm.endpoint.trim()
          : "";

      // Case A: Real backend endpoint configured -> submit via fetch
      if (endpoint) {
        setLoading(true);
        try {
          const response = await fetch(endpoint, {
            method: config.enquiryForm.method || "POST",
            headers: config.enquiryForm.headers || {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(payload),
          });

          if (!response.ok) {
            throw new Error(`Server returned status ${response.status}`);
          }

          showFeedback(
            "success",
            `<strong>Enquiry submitted successfully!</strong> Thank you, ${escapeHtml(payload.parentName)}. We have received the enquiry for ${escapeHtml(payload.studentName)} (Class ${escapeHtml(payload.studentClass)} — ${escapeHtml(payload.subject)}).`
          );
          enquiryForm.reset();
        } catch (err) {
          showFeedback(
            "error",
            `<strong>Submission failed:</strong> Could not reach the enquiry server (${escapeHtml(err.message)}). Please try again or use WhatsApp / Instagram to connect with S2 Classes.`
          );
        } finally {
          setLoading(false);
        }
        return;
      }

      // Case B: Endpoint not yet configured -> Honest status + direct handoff actions (NO fake success)
      const waUrl = buildWhatsAppUrl(payload);
      const emailAddr = (config.contact && config.contact.email) || "";
      const mailtoHref = emailAddr
        ? `mailto:${encodeURIComponent(emailAddr)}?subject=${encodeURIComponent(
            `S2 Classes Enquiry - Class ${payload.studentClass} (${payload.studentName})`
          )}&body=${encodeURIComponent(buildEnquirySummaryText(payload))}`
        : "";

      const actionButtons = [];
      if (waUrl) {
        actionButtons.push(
          `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="feedback-btn">Send via WhatsApp ↗</a>`
        );
      }
      if (mailtoHref) {
        actionButtons.push(
          `<a href="${mailtoHref}" class="feedback-btn">Send via Email ↗</a>`
        );
      }
      actionButtons.push(
        `<button type="button" class="feedback-btn" id="copyEnquiryBtn">Copy Enquiry Details</button>`
      );
      actionButtons.push(
        `<a href="${escapeHtml(
          (config.brand && config.brand.instagramUrl) || "https://www.instagram.com/s2classes/"
        )}" target="_blank" rel="noopener noreferrer" class="feedback-btn">Message on Instagram ↗</a>`
      );

      showFeedback(
        "info",
        `<strong>Enquiry details validated.</strong> Online form server integration is not configured yet in <code>js/config.js</code>, so this form has not been transmitted automatically.<div class="feedback-actions">${actionButtons.join("")}</div>`
      );

      const copyBtn = document.getElementById("copyEnquiryBtn");
      if (copyBtn) {
        copyBtn.addEventListener("click", async () => {
          const summary = buildEnquirySummaryText(payload);
          try {
            await navigator.clipboard.writeText(summary);
            copyBtn.textContent = "Copied!";
            setTimeout(() => {
              copyBtn.textContent = "Copy Enquiry Details";
            }, 2200);
          } catch {
            copyBtn.textContent = "Copy unavailable";
          }
        });
      }
    });
  }

  // WhatsApp direct button handler
  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener("click", () => {
      const payload = collectFormPayload();
      const waUrl = buildWhatsAppUrl(payload);
      if (waUrl) {
        if (whatsappNote) whatsappNote.textContent = "";
        window.open(waUrl, "_blank", "noopener,noreferrer");
      } else if (whatsappNote) {
        whatsappNote.textContent =
          "WhatsApp number is not configured yet — update `contact.whatsappNumber` in js/config.js to enable direct WhatsApp chat.";
      }
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
