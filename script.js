document.addEventListener("DOMContentLoaded", () => {
  // --- DOM Elements ---
  const filterButtons = document.querySelectorAll(".btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeBtn = document.querySelector(".close-btn");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  let currentIndex = 0;
  let visibleItems = Array.from(galleryItems);

  // --- 1. Category Filtering ---
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector(".btn.active").classList.remove("active");
      button.classList.add("active");

      const filterValue = button.getAttribute("data-filter");
      visibleItems = [];

      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");

        if (filterValue === "all" || filterValue === itemCategory) {
          item.classList.remove("hide");
          visibleItems.push(item);
        } else {
          item.classList.add("hide");
        }
      });
    });
  });

  // --- 2. Lightbox Functions ---
  function openLightbox(index) {
    currentIndex = index;
    const selectedItem = visibleItems[currentIndex];
    const img = selectedItem.querySelector("img");
    const caption = selectedItem.querySelector(".overlay .title").textContent;

    lightboxImg.src = img.src;
    lightboxCaption.textContent = caption;

    // Update Counter (e.g., "Image 2 of 6")
    lightboxCounter.textContent = `Image ${currentIndex + 1} of ${visibleItems.length}`;

    lightbox.classList.add("active");
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    openLightbox(currentIndex);
  }

  function showPrev() {
    currentIndex =
      (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    openLightbox(currentIndex);
  }

  // --- 3. Event Listeners ---

  // Open lightbox on image click
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const index = visibleItems.indexOf(item);
      if (index !== -1) {
        openLightbox(index);
      }
    });
  });

  // Controls
  closeBtn.addEventListener("click", closeLightbox);
  nextBtn.addEventListener("click", showNext);
  prevBtn.addEventListener("click", showPrev);

  // Close when clicking outside the image content
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });
});
