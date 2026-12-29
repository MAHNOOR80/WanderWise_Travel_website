/* ==========================================================================
   WanderWise Travels - Main JavaScript File
   Features:
   1. Sticky header shadow on scroll
   2. Responsive mobile navigation menu toggle
   3. Package category filtering (All, Domestic, International, Religious)
   4. URL query parameter support (?category=... and ?package=...)
   5. Package details modal dialog on packages.html
   6. Contact form validation with demonstration-only success notice
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* ---------- 1. Header Scroll Effect ---------- */
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 20) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });
  }

  /* ---------- 2. Mobile Navigation Toggle ---------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a navigation link is clicked on mobile
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 3. Package Category Filtering (packages.html) ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const packageCards = document.querySelectorAll(".package-card[data-category]");
  const countLabel = document.getElementById("package-count");

  function applyFilter(selectedCategory) {
    let visibleCount = 0;

    packageCards.forEach(function (card) {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.classList.remove("hidden");
        visibleCount++;
      } else {
        card.classList.add("hidden");
      }
    });

    // Highlight active filter button
    filterButtons.forEach(function (btn) {
      const btnCategory = btn.getAttribute("data-filter");
      btn.classList.toggle("active", btnCategory === selectedCategory);
    });

    // Update live package count text
    if (countLabel) {
      const labelWord = visibleCount === 1 ? "package" : "packages";
      countLabel.textContent = "Showing " + visibleCount + " " + labelWord;
    }
  }

  if (filterButtons.length > 0 && packageCards.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const category = button.getAttribute("data-filter");
        applyFilter(category);
      });
    });

    // Allow linking directly to a category via URL, e.g. packages.html?category=domestic
    const urlParams = new URLSearchParams(window.location.search);
    const initialCategory = (urlParams.get("category") || "all").toLowerCase();
    const validCategories = ["all", "domestic", "international", "religious"];

    if (validCategories.includes(initialCategory)) {
      applyFilter(initialCategory);
    } else {
      applyFilter("all");
    }
  }

  /* ---------- 4. Package Details Modal (packages.html) ---------- */
  const modal = document.getElementById("package-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalSecondaryClose = document.getElementById("modal-close-secondary");
  const detailButtons = document.querySelectorAll(".view-details-btn");

  const packageDetailsData = {
    "Hunza Valley Adventure": {
      category: "Domestic",
      price: "PKR 45,000",
      duration: "5 Days / 4 Nights (Sample)",
      image: "images/hunza.jpg",
      summary:
        "Explore the serene peaks of the Karakoram, turquoise waters of Attabad Lake, and historic forts of Karimabad in a guided small-group northern tour.",
      highlights: [
        "Round-trip AC transport from Islamabad (illustrative)",
        "4 nights hotel accommodation on twin/triple sharing basis",
        "Daily breakfast and welcome dinner",
        "Visits to Attabad Lake, Baltit Fort, Passu Cones & Eagle's Nest",
        "Dedicated tour guide throughout the journey"
      ]
    },
    "Skardu Explorer": {
      category: "Domestic",
      price: "PKR 55,000",
      duration: "6 Days / 5 Nights (Sample)",
      image: "images/skardu.jpg",
      summary:
        "Experience towering granite peaks, alpine lakes, and cold desert dunes in Gilgit-Baltistan's breathtaking Skardu Valley.",
      highlights: [
        "Guided visits to Upper Kachura Lake & Shangrila Resort area",
        "Shigar Fort and Katpana Cold Desert excursion",
        "Deosai Plains viewpoint (seasonal access, weather permitting)",
        "Comfortable hotel stays with daily breakfast",
        "Experienced driver & road transport included (sample)"
      ]
    },
    "Swat Valley Escape": {
      category: "Domestic",
      price: "PKR 30,000",
      duration: "3 Days / 2 Nights (Sample)",
      image: "images/swat.jpg",
      summary:
        "A refreshing short break across lush green hills, rushing rivers, and peaceful mountain towns ideal for students and weekend travelers.",
      highlights: [
        "Mingora, Malam Jabba & Bahrain sightseeing tour",
        "2 nights stay in a family-friendly valley hotel",
        "Daily breakfast included",
        "Chairlift / sightseeing leisure time (tickets optional)",
        "Round-trip road transport from pickup point (sample)"
      ]
    },
    "Murree Family Tour": {
      category: "Domestic",
      price: "PKR 25,000",
      duration: "2 Days / 1 Night (Sample)",
      image: "images/murree.jpg",
      summary:
        "A relaxing pine-forest hillside getaway tailored for families seeking pleasant weather, scenic viewpoints, and easy travel.",
      highlights: [
        "1 night stay at a hill-view family hotel (illustrative)",
        "Visits to Mall Road, Patriata & Kashmir Point",
        "Daily breakfast and evening tea",
        "Private or group AC transport option",
        "Child-friendly relaxed itinerary pacing"
      ]
    },
    "Naran Kaghan Getaway": {
      category: "Domestic",
      price: "PKR 35,000",
      duration: "4 Days / 3 Nights (Sample)",
      image: "images/naran.jpg",
      summary:
        "Discover emerald alpine lakes, cool pine forests, and dramatic mountain passes along the iconic Kaghan Valley corridor.",
      highlights: [
        "Jeep excursion to Lake Saif-ul-Malook (illustrative)",
        "Visits to Kunhar River, Lulusar Lake & Babusar Top (seasonal)",
        "3 nights hotel accommodation with breakfast",
        "Guided photography stops along the route",
        "Group transport and tour coordinator support"
      ]
    },
    "Dubai Explorer": {
      category: "International",
      price: "PKR 180,000",
      duration: "5 Days / 4 Nights (Sample)",
      image: "images/dubai.jpg",
      summary:
        "A vibrant international city break combining futuristic architecture, Arabian desert adventures, and world-class shopping districts.",
      highlights: [
        "Return economy airfare placeholder (subject to availability)",
        "4 nights in a 4-star city hotel with daily breakfast",
        "Desert safari experience with BBQ dinner (illustrative)",
        "Dubai city tour featuring Downtown & Marina views",
        "Airport pick-up and drop-off transfers"
      ]
    },
    "Turkey Discovery": {
      category: "International",
      price: "PKR 250,000",
      duration: "7 Days / 6 Nights (Sample)",
      image: "images/turkey.jpg",
      summary:
        "Journey across Istanbul's historic crossroads and Cappadocia's fairy-tale valleys for an unforgettable blend of culture and scenery.",
      highlights: [
        "Guided Istanbul Old City & Bosphorus cruise overview",
        "Cappadocia valley viewpoints (balloon ride optional)",
        "6 nights hotel stays with daily breakfast",
        "Inter-city domestic transfer arrangement (illustrative)",
        "Assistance with travel documentation & planning"
      ]
    },
    "Maldives Luxury Escape": {
      category: "International",
      price: "PKR 320,000",
      duration: "5 Days / 4 Nights (Sample)",
      image: "images/maldives.jpg",
      summary:
        "Unwind beside crystal-clear turquoise lagoons, coral reefs, and sunset beaches on a serene island resort getaway.",
      highlights: [
        "4 nights beachfront or overwater resort stay (illustrative)",
        "Round-trip airport speedboat transfer",
        "Daily breakfast and select resort meal plan",
        "Snorkeling & lagoon leisure access",
        "Dedicated booking & itinerary coordination"
      ]
    },
    "Makkah Umrah Package": {
      category: "Religious",
      price: "PKR 280,000",
      duration: "7 Days / 6 Nights (Sample)",
      image: "images/makkah.jpg",
      summary:
        "A thoughtfully organized Umrah journey focused on peace of mind, comfortable hotel proximity, and attentive pilgrim guidance.",
      highlights: [
        "Illustrative return flight & Umrah visa assistance",
        "6 nights hotel stay near Masjid al-Haram (sample tier)",
        "Guided ziyarat tour of historical sites in Makkah",
        "Ground transport between airport and hotel",
        "Dedicated group leader for spiritual & logistics support"
      ]
    },
    "Madinah Spiritual Journey": {
      category: "Religious",
      price: "PKR 260,000",
      duration: "7 Days / 6 Nights (Sample)",
      image: "images/madinah.jpg",
      summary:
        "A tranquil, well-paced spiritual visit centered around Al-Masjid an-Nabawi with respectful guidance and serene accommodations.",
      highlights: [
        "Illustrative return flight & visa processing guidance",
        "6 nights hotel accommodation near Al-Masjid an-Nabawi",
        "Guided ziyarat of Masjid Quba, Uhud & sacred landmarks",
        "Comfortable air-conditioned ground transfers",
        "Supportive itinerary tailored for families and elders"
      ]
    }
  };

  function openPackageModal(packageName) {
    if (!modal) return;
    const data = packageDetailsData[packageName];
    if (!data) return;

    const modalImg = document.getElementById("modal-img");
    modalImg.src = data.image;
    modalImg.alt = packageName + " destination photo";
    modalImg.style.objectPosition = packageName === "Makkah Umrah Package" ? "center 62%" : "center";
    document.getElementById("modal-title").textContent = packageName;
    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-duration").textContent = data.duration;
    document.getElementById("modal-price").textContent = data.price;
    document.getElementById("modal-summary").textContent = data.summary;

    const highlightsEl = document.getElementById("modal-highlights");
    highlightsEl.innerHTML = "";
    data.highlights.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      highlightsEl.appendChild(li);
    });

    const bookBtn = document.getElementById("modal-book-btn");
    bookBtn.href = "contact.html?package=" + encodeURIComponent(packageName);

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closePackageModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  detailButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const name = btn.getAttribute("data-package");
      openPackageModal(name);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePackageModal);
  if (modalSecondaryClose) modalSecondaryClose.addEventListener("click", closePackageModal);
  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closePackageModal();
      }
    });
  }

  // Close modal with Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) {
      closePackageModal();
    }
  });

  /* ---------- 5. Pre-select Package on contact.html ---------- */
  const packageSelect = document.getElementById("package");
  if (packageSelect) {
    const params = new URLSearchParams(window.location.search);
    const requestedPackage = params.get("package");
    if (requestedPackage) {
      for (let i = 0; i < packageSelect.options.length; i++) {
        if (packageSelect.options[i].value === requestedPackage) {
          packageSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  /* ---------- 6. Contact Form Validation (contact.html) ---------- */
  const contactForm = document.getElementById("contact-form");
  const successBox = document.getElementById("form-success");

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const group = input ? input.closest(".form-group") : null;
    const errorSpan = document.getElementById(inputId + "-error");

    if (group && errorSpan) {
      if (message) {
        group.classList.add("has-error");
        errorSpan.textContent = message;
      } else {
        group.classList.remove("has-error");
        errorSpan.textContent = "";
      }
    }
  }

  if (contactForm) {
    // Clear individual field error while typing/selecting
    ["fullName", "email", "phone", "package", "message"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", function () {
          setFieldError(id, "");
        });
        el.addEventListener("change", function () {
          setFieldError(id, "");
        });
      }
    });

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent actual page reload / server request
      if (successBox) successBox.classList.remove("show");

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const selectedPackage = document.getElementById("package").value;
      const message = document.getElementById("message").value.trim();

      let isValid = true;

      // Name validation
      if (fullName.length < 3) {
        setFieldError("fullName", "Please enter your full name (at least 3 characters).");
        isValid = false;
      } else {
        setFieldError("fullName", "");
      }

      // Email format validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        setFieldError("email", "Please enter a valid email address (e.g., name@example.com).");
        isValid = false;
      } else {
        setFieldError("email", "");
      }

      // Phone validation (digits, spaces, +, -, min 10 digits)
      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 10 || digitsOnly.length > 15) {
        setFieldError("phone", "Please enter a valid phone number (10 to 15 digits).");
        isValid = false;
      } else {
        setFieldError("phone", "");
      }

      // Package selection validation
      if (!selectedPackage) {
        setFieldError("package", "Please select a travel package or inquiry type.");
        isValid = false;
      } else {
        setFieldError("package", "");
      }

      // Message validation
      if (message.length < 10) {
        setFieldError("message", "Please enter a short message (at least 10 characters).");
        isValid = false;
      } else {
        setFieldError("message", "");
      }

      // If all fields are valid, show demonstration confirmation message
      if (isValid && successBox) {
        successBox.innerHTML =
          "<strong>Thank you, " +
          escapeHtml(fullName) +
          "!</strong> Your demo inquiry for <strong>" +
          escapeHtml(selectedPackage) +
          "</strong> has passed validation successfully.<br>" +
          "<small>Academic Demo Notice: This website runs locally with HTML, CSS, and JavaScript. " +
          "No data has been sent to a real company server.</small>";
        successBox.classList.add("show");
        contactForm.reset();
        successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // Helper function to safely escape text before inserting into HTML
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
});
