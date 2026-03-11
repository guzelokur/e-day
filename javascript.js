document.addEventListener("DOMContentLoaded", () => {
  
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const cat = card.dataset.category;
        const show = filter === "all" || cat === filter;
        card.style.display = show ? "block" : "none";
      });
    });
  });

  const accButtons = document.querySelectorAll(".acc-btn");
  accButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.parentElement.querySelector(".acc-panel");
      if (!panel) return;

      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.getElementById("navbar");
  if (menuToggle && navbar) {
    menuToggle.addEventListener("click", () => navbar.classList.toggle("open"));
  }

  const header = document.getElementById("siteHeader");
  function handleHeaderShrink() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("shrink");
    else header.classList.remove("shrink");
  }
  window.addEventListener("scroll", handleHeaderShrink);
  handleHeaderShrink();

  const grid = document.querySelector(".project-grid");
  const detailsBox = document.getElementById("projectDetails");

  function openProjectDetails(card) {
    if (!detailsBox) return;

    document.querySelectorAll(".project-card").forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");

    const content = card.querySelector(".project-detail-content");
    if (!content) {
      detailsBox.innerHTML = `<p class="placeholder">No detail content found for this project.</p>`;
      return;
    }

    detailsBox.innerHTML = content.innerHTML;

    const photoGallery = document.getElementById("photography-gallery");
    const viewBtn = detailsBox.querySelector("#viewGalleryBtn");
    if (viewBtn && photoGallery) {
      viewBtn.classList.add("btn-gallery"); 
      viewBtn.addEventListener("click", () => {
        photoGallery.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    detailsBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (grid) {
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      if (!card) return;
      openProjectDetails(card);
    });

    grid.addEventListener("keydown", (e) => {
      const card = e.target.closest(".project-card");
      if (!card) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectDetails(card);
      }
    });
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxClose = document.querySelector(".lightbox-close");
  const thumbs = document.querySelectorAll(".thumb");

  if (lightbox && lightboxImg && lightboxClose && thumbs.length > 0) {
    function openLightbox(src) {
      lightboxImg.src = src;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImg.src = "";
    }

    thumbs.forEach((t) => {
      t.addEventListener("click", () => {
        const src = t.dataset.full || t.querySelector("img")?.src;
        if (src) openLightbox(src);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".project-grid");
  const detailsBox = document.getElementById("projectDetails");

  if (!grid || !detailsBox) return;

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;

    document.querySelectorAll(".project-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");

    const content = card.querySelector(".project-detail-content");
    if (!content) return;

    detailsBox.hidden = false;              
    detailsBox.innerHTML = content.innerHTML;

    detailsBox.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  detailsBox.addEventListener("click", (e) => {
    const btn = e.target.closest("#viewGalleryBtn");
    if (!btn) return;

    document.getElementById("photography-gallery")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
