// ==========================================================================
// CoffeeBilash & Bakery — Interactive Features
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  applyAdminCmsOverrides();
  initMobileMenu();
  initContactForm();
  initLiveStatus();
  initMenuFeatures();
  initGalleryLightbox();
  init3DTilt();
  initScrollReveal();
  initHeaderExtras();
  initLanguageSwitcher();
  initStickyScrollHeader();
  initBranchMap();
  initContactBranches();
  initAuthPage();
  initSharedOfferCountdown();
  initGalleryHoverVideos();
  initProductDetailPage();
});

/**
 * Feature 1: Mobile Hamburger Menu (< 768px)
 * Smoothly shows/hides the navigation links on click.
 */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById("hamburger-btn") || document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links") || document.getElementById("main-nav") || document.querySelector(".header-nav-bar");

  if (!hamburgerBtn || !navLinks) return;

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.classList.toggle("is-active", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu when a navigation link is clicked
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("is-active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Close mobile menu on Escape or tap outside header
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("is-active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("click", (event) => {
    if (navLinks.classList.contains("open") && !event.target.closest(".site-header")) {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("is-active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Feature 2: Contact Form Alert (contact.html)
 * Prevents actual submission and page reload, then shows the required alert.
 */
function initContactForm() {
  const contactForm = document.getElementById("contact-form");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Save a sanitized summary locally for client-side persistence
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    try {
      const savedMessages = JSON.parse(localStorage.getItem("coffeeShopMessages") || "[]");
      savedMessages.push({
        name: nameInput ? nameInput.value.trim() : "",
        email: emailInput ? emailInput.value.trim() : "",
        subject: subjectInput ? subjectInput.value.trim() : "",
        message: messageInput ? messageInput.value.trim() : "",
        submittedAt: new Date().toISOString()
      });
      localStorage.setItem("coffeeShopMessages", JSON.stringify(savedMessages));
    } catch {
      // Ignore storage errors in restricted browser contexts
    }

    alert("Thank you! Your message has been sent.");
    contactForm.reset();
  });
}

/**
 * Home Page: Live Open / Closed Status Indicator
 * Mon–Fri: 7am–8pm, Sat–Sun: 8am–6pm
 */
function initLiveStatus() {
  const statusPill = document.getElementById("live-status");
  const statusText = document.getElementById("live-status-text");
  if (!statusPill || !statusText) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sun, 6 = Sat
  const hour = now.getHours();
  const isWeekend = day === 0 || day === 6;

  const openHour = isWeekend ? 8 : 7;
  const closeHour = isWeekend ? 18 : 20;
  const isOpen = hour >= openHour && hour < closeHour;

  statusPill.classList.toggle("is-open", isOpen);
  statusPill.classList.toggle("is-closed", !isOpen);
  statusText.textContent = isOpen ? "Open Now" : "Currently Closed";
}

/**
 * Menu Page: Category Filter & Favorite Items (localStorage)
 */
function initMenuFeatures() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const categories = document.querySelectorAll(".menu-category");

  if (filterButtons.length > 0 && categories.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        categories.forEach((cat) => {
          const matches = selected === "all" || cat.dataset.category === selected;
          cat.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }

  const favButtons = document.querySelectorAll(".fav-btn");
  if (favButtons.length === 0) return;

  let favorites = [];
  try {
    favorites = JSON.parse(localStorage.getItem("coffeeShopFavorites") || "[]");
  } catch {
    favorites = [];
  }

  const updateFavButton = (button, isFav) => {
    button.classList.toggle("is-fav", isFav);
    button.textContent = isFav ? "♥ Favorited" : "♡ Favorite";
  };

  favButtons.forEach((button) => {
    const itemName = button.dataset.item;
    if (!itemName) return;

    updateFavButton(button, favorites.includes(itemName));

    button.addEventListener("click", () => {
      const idx = favorites.indexOf(itemName);
      if (idx === -1) {
        favorites.push(itemName);
      } else {
        favorites.splice(idx, 1);
      }
      try {
        localStorage.setItem("coffeeShopFavorites", JSON.stringify(favorites));
      } catch {
        // Ignore storage errors
      }
      updateFavButton(button, favorites.includes(itemName));
    });
  });
}

/**
 * Gallery Page: Lightbox Image Preview
 */
function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (!lightbox || !lightboxImg || !lightboxCaption || galleryItems.length === 0) return;

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightboxImg.src = "";
    lightboxImg.alt = "";
    lightboxCaption.textContent = "";
    document.body.style.overflow = "";
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector(".gallery-caption");
      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption ? caption.textContent : img.alt;
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

/**
 * Interactive 3D Card Tilt & Warm Specular Sheen
 * Gives cards tactile physical depth on pointer movement.
 */
function init3DTilt() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none)").matches;
  if (prefersReducedMotion || isTouchDevice) return;

  const cards = document.querySelectorAll(".tilt-card");
  if (cards.length === 0) return;

  cards.forEach((card) => {
    const maxTilt = card.classList.contains("hero-cup-card") ? 10 : 7;

    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${percentX}%`);
      card.style.setProperty("--mouse-y", `${percentY}%`);

      const rotateY = ((x / rect.width) - 0.5) * (maxTilt * 2);
      const rotateX = ((0.5 - (y / rect.height))) * (maxTilt * 2);

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

/**
 * Smooth Scroll Reveal for Sections & Cards
 */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (revealItems.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/**
 * Header Search, Account Modal & "More" Dropdown Menu (All Pages)
 */
function initHeaderExtras() {
  const moreWrap = document.getElementById("cb-more-wrap");
  const moreBtn = document.getElementById("cb-more-toggle");
  const searchBtn = document.getElementById("cb-search-btn");
  const accountBtn = document.getElementById("cb-account-btn");
  const headerCartBtn = document.getElementById("cb-header-cart-btn");
  const headerCartBadge = document.getElementById("cb-header-cart-count");
  const wishlistBtn = document.getElementById("cb-wishlist-btn");
  const wishlistBadge = document.getElementById("cb-wishlist-count");

  // Build Right-Side Narrow Slide-In "More" Panel
  let moreBackdrop = null;
  let moreDrawer = null;
  let cartBadge = null;

  function syncNavCartBadge() {
    let count = 0;
    try {
      const tray = JSON.parse(localStorage.getItem("coffeebilash_preview_tray_v1") || "{}");
      count = Object.values(tray).reduce((sum, item) => sum + (item.qty || 0), 0);
    } catch {
      count = 0;
    }
    if (cartBadge) cartBadge.textContent = String(count);
    if (headerCartBadge) {
      headerCartBadge.textContent = String(count);
      headerCartBadge.style.display = count > 0 ? "inline-grid" : "none";
    }

    if (wishlistBadge) {
      try {
        const favs = JSON.parse(localStorage.getItem("coffeeShopFavorites") || "[]");
        wishlistBadge.textContent = String(Array.isArray(favs) ? favs.length : 0);
      } catch {
        wishlistBadge.textContent = "0";
      }
    }
  }

  // Header Cart Button
  if (headerCartBtn) {
    headerCartBtn.addEventListener("click", (e) => {
      const orderDrawer = document.getElementById("order-drawer");
      const trayFab = document.getElementById("tray-fab");
      if (orderDrawer && trayFab) {
        e.preventDefault();
        trayFab.click();
      }
    });
  }

  // Header Wish List Button + Modal
  if (wishlistBtn) {
    const wlBackdrop = document.createElement("div");
    wlBackdrop.id = "cb-wishlist-modal";
    wlBackdrop.className = "cb-modal-backdrop";
    wlBackdrop.setAttribute("aria-hidden", "true");
    wlBackdrop.innerHTML = `
      <div class="cb-modal" role="dialog" aria-label="Your Wish List">
        <div class="cb-modal-head">
          <h3>Your Wish List</h3>
          <button type="button" class="cb-modal-close" aria-label="Close Wish List">&times;</button>
        </div>
        <div class="cb-modal-body" id="cb-wishlist-body"></div>
      </div>
    `;
    document.body.appendChild(wlBackdrop);

    const wlBody = wlBackdrop.querySelector("#cb-wishlist-body");
    const wlClose = wlBackdrop.querySelector(".cb-modal-close");

    function renderWishlist() {
      let favs = [];
      try { favs = JSON.parse(localStorage.getItem("coffeeShopFavorites") || "[]"); } catch { favs = []; }
      if (!Array.isArray(favs) || favs.length === 0) {
        wlBody.innerHTML = `
          <p style="color:var(--color-text-muted); text-align:center; padding:1rem 0;">
            Your Wish List is empty. Tap &ldquo;Favorite&rdquo; on any item in our <a href="menu.html" style="color:var(--color-primary); font-weight:700; text-decoration:underline;">Menu</a> to save it here!
          </p>
        `;
        return;
      }
      wlBody.innerHTML = `
        <div class="cb-search-results">
          ${favs.map((name) => `
            <div class="cb-search-row">
              <strong>${name}</strong>
              <button type="button" data-remove-fav="${name}" style="border:0; background:transparent; color:var(--color-primary); font-weight:700; cursor:pointer;">Remove</button>
            </div>
          `).join("")}
        </div>
      `;
    }

    wlBody.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-remove-fav]");
      if (!btn) return;
      const target = btn.dataset.removeFav;
      try {
        const favs = JSON.parse(localStorage.getItem("coffeeShopFavorites") || "[]").filter((x) => x !== target);
        localStorage.setItem("coffeeShopFavorites", JSON.stringify(favs));
      } catch {}
      renderWishlist();
      syncNavCartBadge();
    });

    wishlistBtn.addEventListener("click", () => {
      renderWishlist();
      wlBackdrop.classList.add("open");
      wlBackdrop.setAttribute("aria-hidden", "false");
    });
    wlClose.addEventListener("click", () => {
      wlBackdrop.classList.remove("open");
      wlBackdrop.setAttribute("aria-hidden", "true");
    });
    wlBackdrop.addEventListener("click", (e) => {
      if (e.target === wlBackdrop) {
        wlBackdrop.classList.remove("open");
        wlBackdrop.setAttribute("aria-hidden", "true");
      }
    });
  }

  function openMoreDrawer() {
    if (!moreBackdrop || !moreDrawer) return;
    syncNavCartBadge();
    moreBackdrop.classList.add("open");
    moreDrawer.classList.add("open");
    moreDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (moreBtn) moreBtn.setAttribute("aria-expanded", "true");
  }

  function closeMoreDrawer() {
    if (!moreBackdrop || !moreDrawer) return;
    moreBackdrop.classList.remove("open");
    moreDrawer.classList.remove("open");
    moreDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (moreBtn) moreBtn.setAttribute("aria-expanded", "false");
  }

  if (moreBtn) {
    moreBackdrop = document.createElement("div");
    moreBackdrop.id = "cb-more-backdrop";
    moreBackdrop.className = "cb-more-backdrop";

    moreDrawer = document.createElement("aside");
    moreDrawer.id = "cb-more-drawer";
    moreDrawer.className = "cb-more-drawer";
    moreDrawer.setAttribute("aria-label", "More Navigation");
    moreDrawer.setAttribute("aria-hidden", "true");
    moreDrawer.setAttribute("data-lenis-prevent", "");
    moreDrawer.innerHTML = `
      <div class="cb-more-head">
        <div class="cb-more-brand">
          <img src="images/cb-monogram.png" alt="CB">
          <span>Explore More</span>
        </div>
        <button type="button" id="cb-more-close" class="cb-more-close" aria-label="Close panel">&times;</button>
      </div>
      <nav class="cb-more-list" data-lenis-prevent aria-label="More Links">
        <a href="about.html" class="cb-more-link">
          <span class="cb-more-link-left">
            <span><strong>About Us</strong><small>Who we are &amp; our craft</small></span>
          </span>
          <span>&rarr;</span>
        </a>
        <a href="about.html#our-story" class="cb-more-link">
          <span class="cb-more-link-left">
            <span><strong>Our Story</strong><small>From small-batch beans to daily bakes</small></span>
          </span>
          <span>&rarr;</span>
        </a>
        <a href="branches.html" class="cb-more-link">
          <span class="cb-more-link-left">
            <span><strong>Our Branches</strong><small>Neighborhood cafés &amp; directions</small></span>
          </span>
          <span>&rarr;</span>
        </a>
        <a href="contact.html" class="cb-more-link">
          <span class="cb-more-link-left">
            <span><strong>Contact</strong><small>Get in touch &amp; visit us</small></span>
          </span>
          <span>&rarr;</span>
        </a>
      </nav>
      <div class="cb-more-foot">
        <div><strong>Open Daily:</strong> Mon–Fri 7AM–8PM &bull; Sat–Sun 8AM–6PM</div>
        <div>Freshly roasted &amp; baked at 6:00 AM</div>
      </div>
    `;

    document.body.appendChild(moreBackdrop);
    document.body.appendChild(moreDrawer);

    syncNavCartBadge();
    window.addEventListener("storage", syncNavCartBadge);
    document.addEventListener("click", () => setTimeout(syncNavCartBadge, 50));

    moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openMoreDrawer();
    });
    moreDrawer.querySelector("#cb-more-close").addEventListener("click", closeMoreDrawer);
    moreBackdrop.addEventListener("click", closeMoreDrawer);
  }

  // Quick Menu Search Modal
  if (searchBtn) {
    const items = [
      { name: "Signature Velvet Latte", cat: "Drinks", price: "৳320", href: "index.html#signature-menu" },
      { name: "Butter Croissant", cat: "Pastries", price: "৳240", href: "index.html#signature-menu" },
      { name: "18-Hour Iced Coffee", cat: "Drinks", price: "৳290", href: "index.html#signature-menu" },
      { name: "Blueberry Muffin", cat: "Pastries", price: "৳260", href: "index.html#signature-menu" },
      { name: "Cappuccino", cat: "Drinks", price: "৳300", href: "index.html#signature-menu" },
      { name: "Cinnamon Roll", cat: "Pastries", price: "৳280", href: "index.html#signature-menu" },
      { name: "Espresso", cat: "Drinks", price: "৳220", href: "menu.html" },
      { name: "Hot Chocolate", cat: "Drinks", price: "৳310", href: "menu.html" },
      { name: "Chai Latte", cat: "Drinks", price: "৳280", href: "menu.html" }
    ];

    const backdrop = document.createElement("div");
    backdrop.id = "cb-search-modal";
    backdrop.className = "cb-modal-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML = `
      <div class="cb-modal" role="dialog" aria-label="Search CoffeeBilash Menu">
        <div class="cb-modal-head">
          <h3>Search Coffee &amp; Pastries</h3>
          <button type="button" class="cb-modal-close" aria-label="Close Search">&times;</button>
        </div>
        <div class="cb-modal-body">
          <input type="search" class="cb-search-input" placeholder="Type latte, croissant, cold brew..." aria-label="Search menu items">
          <div class="cb-search-results"></div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const input = backdrop.querySelector(".cb-search-input");
    const results = backdrop.querySelector(".cb-search-results");
    const closeBtn = backdrop.querySelector(".cb-modal-close");

    function renderSearch(q) {
      const term = q.trim().toLowerCase();
      const matched = items.filter((i) => !term || i.name.toLowerCase().includes(term) || i.cat.toLowerCase().includes(term));
      if (matched.length === 0) {
        results.innerHTML = '<p style="color:var(--color-text-muted); text-align:center; padding:1rem 0;">No items found. Try "Latte" or "Croissant".</p>';
        return;
      }
      results.innerHTML = matched.map((i) => `
        <a href="${i.href}" class="cb-search-row">
          <div>
            <strong>${i.name}</strong>
            <div style="font-size:0.78rem; color:var(--color-text-muted);">${i.cat}</div>
          </div>
          <span>${i.price}</span>
        </a>
      `).join("");
    }

    function openSearch() {
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
      renderSearch("");
      setTimeout(() => input.focus(), 50);
    }
    function closeSearch() {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
    }

    searchBtn.addEventListener("click", openSearch);
    closeBtn.addEventListener("click", closeSearch);
    backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeSearch(); });
    input.addEventListener("input", () => renderSearch(input.value));
    results.addEventListener("click", closeSearch);
  }

  // Account Link Fallback (if button is used anywhere)
  if (accountBtn && accountBtn.tagName === "BUTTON") {
    accountBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (moreWrap) moreWrap.classList.remove("open");
      closeMoreDrawer();
      document.querySelectorAll(".cb-modal-backdrop.open").forEach((m) => {
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
      });
    }
  });
}

/**
 * EN / BN Language Switcher (Default: English; uses Bornomala font in BN)
 */
function initLanguageSwitcher() {
  const toggleWrap = document.getElementById("cb-lang-toggle");
  if (!toggleWrap) return;

  const bnMap = {
    "Search coffee, pastries...": "কফি, পেস্ট্রি খুঁজুন...",
    "Cart": "কার্ট",
    "Wish List": "উইশ লিস্ট",
    "Sign Up": "সাইন আপ",
    "More": "আরও",
    "Home": "হোম",
    "Gallery": "গ্যালারি",
    "Menu": "মেনু",
    "Special Offer": "স্পেশাল অফার",
    "About": "আমাদের সম্পর্কে",
    "Contact": "যোগাযোগ",
    "Explore More": "আরও দেখুন",
    "About Us": "আমাদের সম্পর্কে",
    "Who we are & our craft": "আমাদের পরিচয় ও কারিগরি",
    "Our Story": "আমাদের গল্প",
    "From small-batch beans to daily bakes": "তাজা রোস্টেড বিন থেকে প্রতিদিনের বেকিং",
    "Our Branches": "আমাদের শাখাসমূহ",
    "Neighborhood cafés & directions": "নিকটস্থ ক্যাফে ও লোকেশন",
    "Get in touch & visit us": "যোগাযোগ করুন ও আমাদের ক্যাফেতে আসুন",
    "Artisanal Roastery & Bakery": "আর্টিসানাল রোস্টারি ও বেকারি",
    "Welcome to CoffeeBilash": "কফিবিলাশে স্বাগতম",
    "Start your morning with small-batch, freshly roasted coffee and warm, flaky pastries baked from scratch every single day in the heart of our neighborhood.": "প্রতিদিন সকালে পাড়ার প্রাণকেন্দ্রে তাজা রোস্টেড কফি এবং ওভেন থেকে সদ্য নামানো গরম পেস্ট্রির সাথে শুরু করুন আপনার দিন।",
    "Explore Menu": "মেনু দেখুন",
    "Scroll Story ↓": "গল্প দেখুন ↓",
    "Our Craft Philosophy": "আমাদের তৈরির দর্শন",
    "Fresh Aroma, Poured for Pure Joy.": "সতেজ সুবাস আর ভালোবাসায় ভরা প্রতিটি কাপ।",
    "What’s in CoffeeBilash": "কফিবিলাশে কী থাকছে",
    "What's in CoffeeBilash": "কফিবিলাশে কী থাকছে",
    "Velvet Espresso Craft": "ভেলভেট এসপ্রেসো ক্রাফট",
    "Flaky 27-Layer Pastries": "মুচমুচে ২৭-স্তরের পেস্ট্রি",
    "18-Hour Slow Cold Brew": "১৮ ঘণ্টার স্লো কোল্ড ব্রিউ",
    "Espresso Craft": "এসপ্রেসো ক্রাফট",
    "Artisan Bakery": "আর্টিসান বেকারি",
    "Cold Extraction": "কোল্ড এক্সট্র্যাকশন",
    "Velvet Espresso, Perfected.": "খাঁটি ভেলভেট এসপ্রেসো।",
    "Golden Flaky Croissants.": "সোনালী মুচমুচে ক্রোয়াসাঁ।",
    "Slow-Steeped Cold Brew.": "স্নিগ্ধ কোল্ড ব্রিউ।",
    "Taste Espresso": "এসপ্রেসো দেখুন",
    "Explore Bakery": "বেকারি দেখুন",
    "Cool Down": "কোল্ড ব্রিউ দেখুন",
    "Curated Cravings": "বিশেষ আয়োজন",
    "Happiness in Every Sip & Bite": "প্রতি চুমুক ও কামড়ে আনন্দ",
    "Tap any category card below to jump straight to our freshly prepared favorites.": "নিচের যেকোনো ক্যাটাগরি কার্ডে ক্লিক করে সরাসরি পছন্দের আইটেমে চলে যান।",
    "Hot Espresso": "হট এসপ্রেসো",
    "Iced Brews": "আইসড ব্রিউ",
    "Pastries": "পেস্ট্রি",
    "Muffins & Cinnamon Rolls": "মাফিন ও সিনামন রোল",
    "Morning Pairings": "সকালের জুটি",
    "What's in Your Cup?": "আপনার কাপে কী থাকছে?",
    "100% Single-Origin & Scratch-Baked Goodness": "১০০% সিঙ্গেল-অরিজিন ও সদ্য বেক করা স্বাদ",
    "Dhaka's Artisan Roastery • Since 2018": "ঢাকার আর্টিসান রোস্টারি • ২০১৮ সাল থেকে",
    "Every Cup Holds a Quiet Dhaka Story": "প্রতিটি কাপেই লুকিয়ে আছে ঢাকার এক অনন্য গল্প",
    "From a single pour-over counter in Gulshan to Dhaka's favorite evening adda—discover the beans, the bakers, and the warmth behind CoffeeBilash.": "গুলশানের ছোট একটি পোর-ওভার কাউন্টার থেকে ঢাকার প্রিয় বিকেলের আড্ডায়—জানুন কফিবিলাশের বিনস, কারিগর আর আন্তরিকতার পেছনের গল্প।",
    "100% Single-Origin": "১০০% সিঙ্গেল-অরিজিন",
    "4 Dhaka Lounges": "ঢাকায় ৪টি লাউঞ্জ",
    "Know Our Story": "আমাদের গল্প জানুন",
    "COFFEEBILASH": "কফিবিলাশ",
    "CRAFT & STORY": "ক্রাফট ও গল্প",
    "Single-origin roasts": "সিঙ্গেল-অরিজিন রোস্ট",
    "Velvet cold brew": "ভেলভেট কোল্ড ব্রিউ",
    "6am butter bakes": "ভোরের বাটার পেস্ট্রি",
    "Signature Favorites": "সিগনেচার ফেভারিটস",
    "Handcrafted espresso and warm oven-fresh pastries—filter by craving and add to your Order Tray.": "হাতে তৈরি এসপ্রেসো ও গরম পেস্ট্রি—পছন্দমতো বেছে নিয়ে অর্ডার ট্রেতে যোগ করুন।",
    "All": "সবগুলো",
    "Drinks": "পানীয়",
    "Pastries": "পেস্ট্রি",
    "All Items": "সব আইটেম",
    "+ Add to Tray": "+ ট্রেতে যোগ করুন",
    "Your Order Tray": "আপনার অর্ডার ট্রে",
    "Total": "মোট",
    "Confirm Pickup Order": "পিকআপ অর্ডার কনফার্ম করুন",
    "Order Tray": "অর্ডার ট্রে",
    "Our Menu": "আমাদের মেনু",
    "Our Gallery": "আমাদের গ্যালারি",
    "Contact Us": "যোগাযোগ করুন",
    "About CoffeeBilash": "কফিবিলাশ সম্পর্কে",
    "4 Dhaka Locations": "ঢাকার ৪টি লোকেশন",
    "Find Your Nearest CoffeeBilash": "আপনার নিকটস্থ কফিবিলাশ খুঁজুন",
    "Dhaka — Gulshan Branch": "ঢাকা — গুলশান শাখা",
    "Dhaka — Mirpur Branch": "ঢাকা — মিরপুর শাখা",
    "Dhaka — Bashundhara Branch": "ঢাকা — বসুন্ধরা শাখা",
    "Dhaka — Uttara Branch": "ঢাকা — উত্তরা শাখা",
    "Address": "ঠিকানা",
    "Opening Hours": "খোলার সময়",
    "Phone": "ফোন",
    "Seating & Highlights": "বসার ব্যবস্থা ও সুবিধাসমূহ",
    "View on Map": "ম্যাপে দেখুন",
    "Get Directions →": "দিকনির্দেশনা দেখুন →",
    "Interactive Map": "ইন্টারেক্টিভ ম্যাপ",
    "Order Fresh": "অর্ডার করুন",
    "9-Bar Precision": "৯-বার প্রিসিশন",
    "Pure Velvet Espresso.": "খাঁটি ভেলভেট এসপ্রেসো।",
    "Small-batch single-origin Arabica extracted at 92°C for thick golden crema in every shot, paired with warm oven-fresh pastries.": "প্রতিটি শটে ঘন সোনালী ক্রেমা পেতে ৯২°সে তাপমাত্রায় এক্সট্র্যাক্ট করা সিঙ্গেল-অরিজিন অ্যারাবিকা ও গরম পেস্ট্রি।",
    "Hand-Poured Craft": "হাতে তৈরি কারিগরি",
    "Silky Microfoam Art.": "সিল্কি মাইক্রোফোম আর্ট।",
    "Freshly steamed milk folded gently into rich espresso—handcrafted fresh to order by our neighborhood baristas.": "তাজা এসপ্রেসোতে স্টিম করা দুধের মেলবন্ধন—আমাদের দক্ষ বারিস্তাদের হাতে প্রতিটি কাপ সদ্য তৈরি।",
    "Slow-Bloom Ritual": "স্লো-ব্লুম রিচুয়াল",
    "Aromatic Pour-Over.": "সুগন্ধি পোর-ওভার।",
    "Delicate floral and chocolate notes unlocked drop by drop through patient, hand-poured V60 brewing.": "ধীরে ধীরে হাতে ঢালা গরম পানিতে ফুটে ওঠে চকলেটি ও ফ্লোরাল কফির সূক্ষ্ম স্বাদ।",
    "Roasted Daily at 6AM": "ভোর ৬টায় তাজা রোস্ট",
    "Bold Morning Brew.": "সতেজ সকালের কফি।",
    "Full-bodied roasted beans steeped with warm Ceylon spice—built for unhurried mornings and crispy butter croissants.": "তাজা রোস্টেড বিন ও দারুচিনির উষ্ণ সুবাস—সাথে থাকছে আমাদের মুচমুচে বাটার ক্রোয়াসাঁ।",
    "Espresso Shot": "এসপ্রেসো শট",
    "Latte Art": "ল্যাটে আর্ট",
    "Pour-Over": "পোর-ওভার",
    "Morning Brew": "মর্নিং ব্রিউ",
    "Discover the people, passion, and neighborhood spirit behind every cup we pour.": "আমাদের প্রতিটি কাপ কফির পেছনের মানুষ, ভালোবাসা এবং আন্তরিক আতিথেয়তার গল্প জানুন।",
    "Since 2018": "২০১৮ সাল থেকে",
    "CoffeeBilash & Bakery began with a simple dream: to create a welcoming neighborhood corner where the aroma of freshly ground espresso meets the warmth of a traditional artisan oven.": "কফিবিলাশ ও বেকারির যাত্রা শুরু হয়েছিল একটি সহজ স্বপ্ন নিয়ে—পাড়ার মাঝে এমন একটি আন্তরিক কোণ তৈরি করা, যেখানে সদ্য গুঁড়ো করা এসপ্রেসোর সুবাস আর আর্টিসান ওভেনের উষ্ণতা একসাথে মিলেমিশে থাকে।",
    "What started as a small family-run espresso bar with a single pastry rack has grown into a beloved community gathering spot—built on early mornings, honest recipes, and genuine hospitality.": "একটি ছোট পারিবারিক এসপ্রেসো বার ও একটি পেস্ট্রি র‍্যাক নিয়ে শুরু হওয়া আমাদের এই উদ্যোগ আজ সবার প্রিয় আড্ডার ঠিকানায় পরিণত হয়েছে—ভোরের সতেজতা, খাঁটি রেসিপি আর আন্তরিক আতিথেয়তার ওপর ভিত্তি করে।",
    "What Drives Us": "আমাদের মূলমন্ত্র",
    "Our Mission": "আমাদের লক্ষ্য",
    "Two core principles guide every decision we make behind the counter.": "কাউন্টারের পেছনে আমাদের প্রতিটি কাজের পেছনে দুটি মূল নীতি কাজ করে।",
    "Commitment to Quality Ingredients": "মানসম্মত উপাদানের প্রতি অঙ্গীকার",
    "We partner directly with sustainable coffee farms and local dairy and grain producers. From organic flour to single-origin espresso beans, we never compromise on freshness or flavor.": "আমরা টেকসই কফি ফার্ম এবং স্থানীয় দুগ্ধ ও শস্য উৎপাদকদের সাথে সরাসরি কাজ করি। অর্গানিক ময়দা থেকে শুরু করে সিঙ্গেল-অরিজিন এসপ্রেসো বিন—সতেজতা ও স্বাদে আমরা কখনোই আপস করি না।",
    "Focus on Community": "সম্প্রদায় ও আড্ডার প্রতি গুরুত্ব",
    "Our café is more than a place to grab a drink—it is a living room for neighbors, students, and creators to connect, collaborate, and feel right at home.": "আমাদের ক্যাফে শুধু পানীয় নেওয়ার জায়গা নয়—এটি প্রতিবেশী, শিক্ষার্থী ও সৃজনশীল মানুষদের মিলনমেলা, যেখানে সবাই নিজের ঘরের মতোই আরাম অনুভব করে।",
    "Meet the Makers": "কারিগরদের পরিচিতি",
    "Our Team Members": "আমাদের টিম মেম্বাররা",
    "The dedicated artisans who bring CoffeeBilash to life every morning.": "নিবেদিতপ্রাণ কারিগররা, যাঁরা প্রতিদিন সকালে কফিবিলাশকে প্রাণবন্ত করে তোলেন।",
    "Jane Smith": "জেন স্মিথ",
    "Head Barista": "হেড বারিস্তা",
    "Specialty coffee roaster and latte art champion with 8 years of espresso craftsmanship.": "৮ বছরের অভিজ্ঞতাসম্পন্ন স্পেশালিটি কফি রোস্টার এবং ল্যাটে আর্ট চ্যাম্পিয়ন।",
    "John Doe": "জন ডো",
    "Master Baker": "মাস্টার বেকার",
    "Classically trained pastry chef behind our signature flaky croissants and seasonal tarts.": "আমাদের সিগনেচার মুচমুচে ক্রোয়াসাঁ ও সিজনাল টার্ট তৈরির পেছনে থাকা দক্ষ পেস্ট্রি শেফ।",
    "Sarah Johnson": "সারা জনসন",
    "Manager": "ম্যানেজার",
    "Head of Baker": "হেড অফ বেকার",
    "Md Alamin": "মোঃ আলামিন",
    "Adel Mahmud": "আদেল মাহমুদ",
    "Sohail Ahmad": "সোহাইল আহমদ",
    "Keeps every shift running smoothly while making sure every guest feels welcomed.": "প্রতিটি শিফট সুচারুভাবে পরিচালনা করেন এবং প্রতিটি অতিথির আন্তরিক সেবা নিশ্চিত করেন।",
    "Visit Us in Dhaka": "ঢাকায় আমাদের শাখাসমূহ",
    "Four neighborhood CoffeeBilash lounges across Dhaka, each crafted with its own warm atmosphere.": "ঢাকা জুড়ে চারটি কফিবিলাশ লাউঞ্জ, যার প্রতিটিই সাজানো হয়েছে নিজস্ব উষ্ণ ও আরামদায়ক পরিবেশে।",
    "House 42, Road 113, Gulshan-2, Dhaka 1212 • Sun–Thu: 7:30 AM – 11:00 PM • Fri–Sat: 8:00 AM – 11:30 PM": "বাড়ি ৪২, রোড ১১৩, গুলশান-২, ঢাকা ১২১২ • রবি–বৃহঃ: সকাল ৭:৩০ – রাত ১১:০০ • শুক্র–শনি: সকাল ৮:০০ – রাত ১১:৩০",
    "Plot 18, Avenue 3, Mirpur-11 (Near Pallabi Metro), Dhaka 1216 • Sun–Thu: 8:00 AM – 10:30 PM • Fri–Sat: 8:30 AM – 11:00 PM": "প্লট ১৮, এভিনিউ ৩, মিরপুর-১১ (পল্লবী মেট্রো সংলগ্ন), ঢাকা ১২১৬ • রবি–বৃহঃ: সকাল ৮:০০ – রাত ১০:৩০ • শুক্র–শনি: সকাল ৮:৩০ – রাত ১১:০০",
    "Block C, Road 6, Bashundhara R/A, Dhaka 1229 • Sun–Thu: 7:30 AM – 11:30 PM • Fri–Sat: 8:00 AM – 12:00 AM": "ব্লক সি, রোড ৬, বসুন্ধরা আবাসিক এলাকা, ঢাকা ১২২৯ • রবি–বৃহঃ: সকাল ৭:৩০ – রাত ১১:৩০ • শুক্র–শনি: সকাল ৮:০০ – রাত ১২:০০",
    "House 15, Gareeb-e-Newaz Avenue, Sector 11, Uttara, Dhaka 1230 • Sun–Thu: 8:00 AM – 11:00 PM • Fri–Sat: 8:00 AM – 11:30 PM": "বাড়ি ১৫, গরীব-ই-নেওয়াজ এভিনিউ, সেক্টর ১১, উত্তরা, ঢাকা ১২৩০ • রবি–বৃহঃ: সকাল ৮:০০ – রাত ১১:০০ • শুক্র–শনি: সকাল ৮:০০ – রাত ১১:৩০",
    "Have a question, catering request, or feedback? We would love to hear from you.": "কোনো প্রশ্ন, ক্যাটারিং অনুরোধ বা মতামত থাকলে আমাদের জানান—আমরা আপনার কথা শুনতে ভালোবাসি।",
    "Send Us a Message": "আমাদের বার্তা পাঠান",
    "Name": "নাম",
    "Email": "ইমেইল",
    "Subject": "বিষয়",
    "Message": "বার্তা",
    "Visit Our Shop": "আমাদের ক্যাফেতে আসুন",
    "Dhaka Branches": "ঢাকার শাখাসমূহ",
    "Flagship Address": "ফ্ল্যাগশিপ ঠিকানা",
    "House 42, Road 113, Gulshan-2, Dhaka 1212": "বাড়ি ৪২, রোড ১১৩, গুলশান-২, ঢাকা ১২১২",
    "4 Dhaka Locations": "ঢাকার ৪টি শাখা",
    "Select any branch below to view its phone number, address, and live Google Map location.": "যেকোনো শাখার ফোন নম্বর, ঠিকানা এবং লাইভ গুগল ম্যাপ লোকেশন দেখতে নিচে ক্লিক করুন।",
    "Gulshan-2 Branch": "গুলশান-২ শাখা",
    "Mirpur-11 Branch": "মিরপুর-১১ শাখা",
    "Bashundhara R/A Branch": "বসুন্ধরা আবাসিক শাখা",
    "Uttara Sector 11 Branch": "উত্তরা সেক্টর ১১ শাখা",
    "Hours": "খোলার সময়",
    "Daily 7:30 AM – 11:00 PM (Varies by branch)": "প্রতিদিন সকাল ৭:৩০ – রাত ১১:০০ (শাখাভেদে ভিন্ন হতে পারে)",
    "← Back to All Branches": "← সকল শাখায় ফিরে যান",
    "Phone Number": "ফোন নম্বর",
    "WhatsApp": "হোয়াটসঅ্যাপ",
    "Branch Location Map": "শাখার লোকেশন ম্যাপ",
    "Experience 100% single-origin Arabica espresso, hand-poured V60 brews, and freshly baked butter croissants in our serene Gulshan-2 garden café.": "আমাদের শান্ত ও মনোরম গুলশান-২ গার্ডেন ক্যাফেতে উপভোগ করুন ১০০% সিঙ্গেল-অরিজিন অ্যারাবিকা এসপ্রেসো, হ্যান্ড-পোরড V60 ব্রিউ এবং সদ্য বেক করা বাটার ক্রোয়াসাঁ।",
    "Designed for students, remote workers, and neighborhood coffee lovers steps away from Pallabi Metro, featuring quiet booths, power outlets, and signature cold brew.": "পল্লবী মেট্রো স্টেশনের পাশেই শিক্ষার্থী, রিমোট ওয়ার্কার এবং কফিপ্রেমীদের জন্য তৈরি—যেখানে আছে নিরিবিলি বুথ, পাওয়ার আউটলেট এবং সিগনেচার কোল্ড ব্রিউ।",
    "Open late into the night for university students, families, and dessert lovers with a full pastry showcase, quiet study zone, and quick takeaway counter.": "বিশ্ববিদ্যালয়ের শিক্ষার্থী, পরিবার ও ডেজার্টপ্রেমীদের জন্য গভীর রাত পর্যন্ত খোলা—সম্পূর্ণ পেস্ট্রি শোকেস, নিরিবিলি স্টাডি জোন এবং দ্রুত টেকঅ্যাওয়ে কাউন্টারসহ।",
    "Enjoy golden-hour skyline views from our open-air rooftop terrace in Uttara Sector 11, complete with family seating, parking, and freshly baked pastries.": "উত্তরা সেক্টর ১১-এর খোলা রুফটপ টেরেস থেকে উপভোগ করুন গোধূলির আকাশ, ফ্যামিলি সিটিং, পার্কিং সুবিধা এবং সদ্য বেক করা পেস্ট্রি।",
    "Limited-Time Special Offers": "সীমিত সময়ের স্পেশাল অফার",
    "Freshly Brewed Deals & Combos": "সদ্য তৈরি বিশেষ অফার ও কম্বো",
    "Handpicked CoffeeBilash favorites at exclusive discounts before the timer runs out.": "সময় শেষ হওয়ার আগেই উপভোগ করুন কফিবিলাশের বাছাইকৃত জনপ্রিয় আইটেমে বিশেষ ছাড়।",
    "Offer Ends In": "অফার শেষ হতে বাকি",
    "Salted Caramel Velvet Latte": "সল্টেড ক্যারামেল ভেলভেট ল্যাটে",
    "18-Hour Nitro Cold Brew": "১৮-ঘণ্টার নাইট্রো কোল্ড ব্রিউ",
    "Croissant & Cappuccino Duo": "ক্রোয়াসাঁ ও ক্যাপুচিনো ডুও",
    "Blueberry Muffin & Roll Box": "ব্লুবেরি মাফিন ও রোল বক্স",
    "Grand Morning Tasting Platter": "গ্র্যান্ড মর্নিং টেস্টিং প্ল্যাটার",
    "40% OFF": "৪০% ছাড়",
    "25% OFF": "২৫% ছাড়",
    "30% OFF": "৩০% ছাড়",
    "20% OFF": "২০% ছাড়",
    "35% OFF": "৩৫% ছাড়",
    "Member Account": "সদস্য অ্যাকাউন্ট",
    "Log in with Google or create your CoffeeBilash account to earn Brew Points and unlock special offers.": "গুগল দিয়ে লগ ইন করুন অথবা নতুন অ্যাকাউন্ট তৈরি করে ব্রিউ পয়েন্ট ও বিশেষ অফার উপভোগ করুন।",
    "Log In": "লগ ইন",
    "Create Account": "অ্যাকাউন্ট তৈরি করুন",
    "Continue with Google": "গুগল দিয়ে চালিয়ে যান",
    "or continue with email": "অথবা ইমেইল দিয়ে চালিয়ে যান",
    "Full Name": "পুরো নাম",
    "Password": "পাসওয়ার্ড",
    "Confirm Password": "পাসওয়ার্ড নিশ্চিত করুন",
    "Don't have an account?": "অ্যাকাউন্ট নেই?",
    "Already have an account?": "ইতিমধ্যে অ্যাকাউন্ট আছে?",
    "Explore Menu": "মেনু দেখুন",
    "Sign Out": "সাইন আউট",
    "Special Offers": "স্পেশাল অফার",
    "Deals & Combos": "বিশেষ ডিলস ও কম্বো",
    "Exclusive CoffeeBilash discounts and freshly brewed combos available for a limited time.": "সীমিত সময়ের জন্য কফিবিলাশের বিশেষ ছাড় এবং সদ্য তৈরি কম্বো অফারসমূহ।",
    "CoffeeBilash Espresso Bar": "কফিবিলাশ এসপ্রেসো বার",
    "French Butter Croissant": "ফ্রেঞ্চ বাটার ক্রোয়াসাঁ",
    "Artisan Rosetta Latte": "আর্টিসান রোজেটা ল্যাটে",
    "Iced Caramel Macchiato": "আইসড ক্যারামেল মাকিয়াটো",
    "Ceremonial Matcha Latte": "সেরিমোনিয়াল মাচা ল্যাটে",
    "Belgian Dark Mocha": "বেলজিয়ান ডার্ক মোকা",
    "Wild Blueberry Muffin": "ওয়াইল্ড ব্লুবেরি মাফিন",
    "Cinnamon Swirl & Brioche": "সিনামন সুইরল ও ব্রিওশ",
    "Baked Berry Cheesecake": "বেকড বেরি চিজকেক",
    "Fudge Walnut Brownie": "ফাজ ওয়ালনাট ব্রাউনি",
    "View Our Menu": "আমাদের মেনু দেখুন",
    "Espresso": "এসপ্রেসো",
    "Latte": "ল্যাটে",
    "Cappuccino": "ক্যাপুচিনো",
    "Hot Chocolate": "হট চকলেট",
    "Iced Coffee": "আইসড কফি",
    "Chai Latte": "চাই ল্যাটে",
    "Croissant": "ক্রোয়াসাঁ",
    "Blueberry Muffin": "ব্লুবেরি মাফিন",
    "Cinnamon Roll": "সিনামন রোল",
    "Chocolate Chip Cookie": "চকলেট চিপ কুকি",
    "Scone": "স্কোন",
    "Danish Pastry": "ড্যানিশ পেস্ট্রি",
    "House Roast": "হাউস রোস্ট",
    "Best Seller": "বেস্ট সেলার",
    "Classic": "ক্লাসিক",
    "Belgian Cocoa": "বেলজিয়ান কোকো",
    "Iced Classic": "আইসড ক্লাসিক",
    "Spiced Blend": "স্পাইসড ব্লেন্ড",
    "6AM Fresh": "ভোর ৬টার ফ্রেশ",
    "House Favorite": "সবার প্রিয়",
    "Warm Glaze": "উষ্ণ গ্লেজ",
    "Chef's Pick": "শেফের পছন্দ",
    "Tea Pairing": "চায়ের সাথে জুটি",
    "Seasonal": "সিজনাল",
    "← Back to Menu": "← মেনুতে ফিরে যান",
    "Ingredients & Craft": "উপকরণ ও তৈরি পদ্ধতি",
    "Serving & Portion": "পরিবেশন ও পরিমাণ",
    "Best Paired With": "সেরা জুটি",
    "+ Add to Order Tray": "+ অর্ডার ট্রে-তে যোগ করুন",
    "Ratings & Guest Feedback": "রেটিং ও অতিথিদের মতামত",
    "Share Your Feedback": "আপনার মতামত দিন",
    "Your Rating": "আপনার রেটিং",
    "Your Name": "আপনার নাম",
    "Your Review": "আপনার রিভিউ",
    "Submit Feedback": "মতামত জমা দিন",
    "You May Also Love": "আপনার আরও পছন্দ হতে পারে",
    "View More": "আরও দেখুন"
  };

  function applyLanguage(lang) {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    try { localStorage.setItem("coffeebilash_lang", lang); } catch {}

    toggleWrap.querySelectorAll(".header-lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    const selectors = [
      ".nav-search-label",
      ".header-action-label",
      ".header-nav-list a",
      ".cb-more-head span",
      ".cb-more-link strong",
      ".cb-more-link small",
      ".hero-eyebrow",
      "#hero-title",
      "#hero-subtitle",
      ".cb-pill-cta span:first-child",
      ".hero-btn-secondary",
      ".hero-reel-name",
      ".cb-chapter-kicker",
      ".cb-ring-section h2",
      ".cb-chapter-panel h2",
      ".cb-stage-tag",
      ".cb-mobile-tag",
      ".cb-stage-meta strong",
      ".cb-stage-note",
      ".cb-bento-section .section-header h2",
      ".cb-bento-section .section-header p",
      ".cb-bento-content h3",
      ".cb-parallax-title h2",
      ".cb-parallax-title p",
      ".cb-story-pill",
      ".cb-collage-brand-kicker",
      ".cb-collage-title",
      ".cb-collage-note span",
      ".sig-section .section-header h2",
      ".sig-section .section-header p",
      ".sig-filter-btn",
      ".sig-add-btn",
      ".tray-header h3",
      ".tray-total-row span:first-child",
      "#tray-confirm",
      "#tray-fab span:first-child",
      ".page-banner h1",
      ".page-banner p",
      ".section-eyebrow",
      ".section-header h2",
      ".section-header p",
      ".story-text h2",
      ".story-text p",
      ".mission-card h3",
      ".mission-card p",
      ".team-card h3",
      ".team-role",
      ".team-bio",
      ".contact-card h2",
      ".form-group label",
      ".info-label",
      ".info-value",
      ".cb-contact-branch-name",
      "#cb-active-branch-title",
      ".branch-title",
      ".branch-detail-label",
      ".branch-map-btn",
      ".branch-dir-link",
      "#branch-map-title",
      ".cb-branch-back-link",
      ".cb-branch-page-title",
      ".cb-branch-detail-desc",
      ".cb-branch-map-heading",
      "#cb-offer-timer-text",
      ".cb-offer-badge span",
      ".cb-auth-tab",
      ".cb-google-btn-text",
      ".cb-auth-divider-text",
      ".cb-auth-submit",
      ".cb-auth-note-label",
      ".cb-auth-note-label-login",
      ".cb-auth-inline-link",
      ".cb-auth-signout-btn",
      ".cb-offer-page-bar h3",
      ".gallery-caption",
      ".cb-gallery-menu-btn-text",
      ".menu-card h3",
      ".menu-badge",
      ".filter-btn",
      ".category-title",
      ".cb-product-cat",
      ".cb-prod-spec .info-label",
      ".cb-prod-tray-btn",
      ".cb-reviews-head h2",
      ".cb-review-form-card h3",
      ".cb-related-section h2"
    ];

    document.querySelectorAll(selectors.join(",")).forEach((el) => {
      if (el.id === "cb-kinetic-brand" || el.querySelector("#cb-kinetic-brand")) return;
      if (el.classList.contains("info-value") && el.querySelector("a[href^='tel:'], a[href^='mailto:'], a[href^='https://wa.me']")) return;
      if (el.classList.contains("info-value") && el.querySelector("a[href='branches.html']")) {
        if (!el.dataset.cbEnHtml) el.dataset.cbEnHtml = el.innerHTML;
        if (lang === "bn") {
          el.innerHTML = 'গুলশান-২ &bull; মিরপুর-১১ &bull; বসুন্ধরা আবাসিক এলাকা &bull; উত্তরা সেক্টর ১১ (<a href="branches.html" style="color:var(--color-primary); font-weight:700;">সকল ৪টি শাখা দেখুন</a>)';
        } else {
          el.innerHTML = el.dataset.cbEnHtml;
        }
        return;
      }
      const current = el.textContent.trim().replace(/\s+/g, " ");
      if (!el.dataset.cbEn && current) {
        el.dataset.cbEn = current;
      }
      const enText = el.dataset.cbEn;
      if (!enText) return;
      if (lang === "bn" && bnMap[enText]) {
        el.textContent = bnMap[enText];
      } else if (lang === "en") {
        el.textContent = enText;
      }
    });
  }

  toggleWrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".header-lang-btn");
    if (!btn) return;
    applyLanguage(btn.dataset.lang || "en");
  });

  let savedLang = "en";
  try { savedLang = localStorage.getItem("coffeebilash_lang") || "en"; } catch { savedLang = "en"; }
  applyLanguage(savedLang === "bn" ? "bn" : "en");
}

/**
 * Sticky Header on Every Page: Hide on Scroll Down, Reveal on Scroll Up
 */
function initStickyScrollHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const headerTop = header.querySelector(".header-top");
  function syncHeaderTopHeight() {
    if (headerTop) {
      header.style.setProperty("--cb-header-top-h", headerTop.offsetHeight + "px");
    }
  }
  syncHeaderTopHeight();
  window.addEventListener("resize", syncHeaderTopHeight);

  let lastY = window.scrollY || window.pageYOffset || 0;
  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const currentY = window.scrollY || window.pageYOffset || 0;
      const navBar = document.querySelector(".header-nav-bar");
      const mobileOpen = navBar && navBar.classList.contains("open");
      const overlayOpen = Boolean(document.querySelector(".cb-more-drawer.open, .tray-drawer.open, .cb-modal-backdrop.open"));

      if (mobileOpen || overlayOpen || currentY <= 110) {
        header.classList.remove("is-hidden");
      } else if (currentY - lastY > 6) {
        header.classList.add("is-hidden");
      } else if (lastY - currentY > 6) {
        header.classList.remove("is-hidden");
      }

      lastY = Math.max(0, currentY);
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
}

/**
 * Branches Page: Interactive Dhaka Branch Map Switcher
 */
function initBranchMap() {
  const mapButtons = document.querySelectorAll(".branch-map-btn");
  const mapIframe = document.getElementById("branch-map-iframe");
  const mapTitle = document.getElementById("branch-map-title");
  const mapPanel = document.getElementById("branch-map-panel");
  if (mapButtons.length === 0 || !mapIframe) return;

  mapButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const query = btn.dataset.mapQuery;
      const title = btn.dataset.mapTitle;
      if (!query) return;

      document.querySelectorAll(".branch-card").forEach((c) => c.classList.remove("is-selected"));
      const card = btn.closest(".branch-card");
      if (card) card.classList.add("is-selected");

      mapIframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      if (mapTitle && title) {
        mapTitle.dataset.cbEn = title;
        const isBn = document.documentElement.lang === "bn";
        const cardTitle = card ? card.querySelector(".branch-title") : null;
        mapTitle.textContent = isBn && cardTitle ? cardTitle.textContent : title;
      }
      if (mapPanel) {
        mapPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
}

function initContactBranches() {
  const contactBranchBtns = document.querySelectorAll(".cb-branch-detail-btn[data-branch-key]");
  if (!contactBranchBtns.length) return;

  const branchData = {
    gulshan: {
      title: "Gulshan-2 Branch",
      titleBn: "গুলশান-২ শাখা",
      address: "House 42, Road 113, Gulshan-2, Dhaka 1212",
      addressBn: "বাড়ি ৪২, রোড ১১৩, গুলশান-২, ঢাকা ১২১২",
      phone: "+880 1711-000101",
      tel: "+8801711000101",
      hours: "Sun–Thu: 7:30 AM – 11:00 PM • Fri–Sat: 8:00 AM – 11:30 PM",
      hoursBn: "রবি–বৃহঃ: সকাল ৭:৩০ – রাত ১১:০০ • শুক্র–শনি: সকাল ৮:০০ – রাত ১১:৩০",
      query: "Gulshan 2 Dhaka 1212"
    },
    mirpur: {
      title: "Mirpur-11 Branch",
      titleBn: "মিরপুর-১১ শাখা",
      address: "Plot 18, Avenue 3, Mirpur-11 (Near Pallabi Metro), Dhaka 1216",
      addressBn: "প্লট ১৮, এভিনিউ ৩, মিরপুর-১১ (পল্লবী মেট্রো সংলগ্ন), ঢাকা ১২১৬",
      phone: "+880 1711-000102",
      tel: "+8801711000102",
      hours: "Sun–Thu: 8:00 AM – 10:30 PM • Fri–Sat: 8:30 AM – 11:00 PM",
      hoursBn: "রবি–বৃহঃ: সকাল ৮:০০ – রাত ১০:৩০ • শুক্র–শনি: সকাল ৮:৩০ – রাত ১১:০০",
      query: "Mirpur 11 Dhaka 1216"
    },
    bashundhara: {
      title: "Bashundhara R/A Branch",
      titleBn: "বসুন্ধরা আবাসিক শাখা",
      address: "Block C, Road 6, Bashundhara R/A, Dhaka 1229",
      addressBn: "ব্লক সি, রোড ৬, বসুন্ধরা আবাসিক এলাকা, ঢাকা ১২২৯",
      phone: "+880 1711-000103",
      tel: "+8801711000103",
      hours: "Sun–Thu: 7:30 AM – 11:30 PM • Fri–Sat: 8:00 AM – 12:00 AM",
      hoursBn: "রবি–বৃহঃ: সকাল ৭:৩০ – রাত ১১:৩০ • শুক্র–শনি: সকাল ৮:০০ – রাত ১২:০০",
      query: "Bashundhara Residential Area Dhaka 1229"
    },
    uttara: {
      title: "Uttara Sector 11 Branch",
      titleBn: "উত্তরা সেক্টর ১১ শাখা",
      address: "House 15, Gareeb-e-Newaz Avenue, Sector 11, Uttara, Dhaka 1230",
      addressBn: "বাড়ি ১৫, গরীব-ই-নেওয়াজ এভিনিউ, সেক্টর ১১, উত্তরা, ঢাকা ১২৩০",
      phone: "+880 1711-000104",
      tel: "+8801711000104",
      hours: "Sun–Thu: 8:00 AM – 11:00 PM • Fri–Sat: 8:00 AM – 11:30 PM",
      hoursBn: "রবি–বৃহঃ: সকাল ৮:০০ – রাত ১১:০০ • শুক্র–শনি: সকাল ৮:০০ – রাত ১১:৩০",
      query: "Sector 11 Uttara Dhaka 1230"
    }
  };

  const titleEl = document.getElementById("cb-modal-branch-title");
  const addrEl = document.getElementById("cb-modal-branch-address");
  const phoneEl = document.getElementById("cb-modal-branch-phone");
  const hoursEl = document.getElementById("cb-modal-branch-hours");
  const dirEl = document.getElementById("cb-modal-branch-dir");
  const mapEl = document.getElementById("cb-modal-branch-map");
  const modalBackdrop = document.getElementById("cb-branch-modal-backdrop");
  const modalClose = document.getElementById("cb-branch-modal-close");

  function closeBranchModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modalClose) modalClose.addEventListener("click", closeBranchModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeBranchModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop && modalBackdrop.classList.contains("is-open")) {
      closeBranchModal();
    }
  });

  contactBranchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = branchData[btn.dataset.branchKey];
      if (!info) return;
      contactBranchBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const isBn = document.documentElement.lang === "bn";
      if (titleEl) {
        titleEl.dataset.cbEn = info.title;
        titleEl.textContent = isBn ? info.titleBn : info.title;
      }
      if (addrEl) {
        addrEl.dataset.cbEn = info.address;
        addrEl.textContent = isBn ? info.addressBn : info.address;
      }
      if (phoneEl) {
        phoneEl.textContent = info.phone;
        phoneEl.href = `tel:${info.tel}`;
      }
      if (hoursEl) {
        hoursEl.dataset.cbEn = info.hours;
        hoursEl.textContent = isBn ? info.hoursBn : info.hours;
      }
      if (dirEl) dirEl.href = `https://maps.google.com/?q=${encodeURIComponent(info.query)}`;
      if (mapEl) mapEl.src = `https://maps.google.com/maps?q=${encodeURIComponent(info.query)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      if (modalBackdrop) {
        modalBackdrop.classList.add("is-open");
        modalBackdrop.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }
    });
  });
}

function initAuthPage() {
  const guestView = document.getElementById("cb-auth-guest-view");
  const memberView = document.getElementById("cb-auth-member-view");
  if (!guestView || !memberView) return;

  const tabLogin = document.getElementById("cb-tab-login");
  const tabSignup = document.getElementById("cb-tab-signup");
  const loginForm = document.getElementById("cb-auth-login-form");
  const signupForm = document.getElementById("cb-auth-signup-form");
  const switchToSignup = document.getElementById("cb-switch-to-signup");
  const switchToLogin = document.getElementById("cb-switch-to-login");
  const googleBtn = document.getElementById("cb-google-login-btn");
  const statusEl = document.getElementById("cb-auth-status");
  const signOutBtn = document.getElementById("cb-auth-signout-btn");

  const MEMBER_KEY = "coffeebilash_member";
  const USERS_KEY = "coffeebilash_users";

  function showStatus(msg, isSuccess = false) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-success", isSuccess);
    statusEl.hidden = false;
  }

  function clearStatus() {
    if (!statusEl) return;
    statusEl.hidden = true;
    statusEl.textContent = "";
    statusEl.classList.remove("is-success");
  }

  function setTab(mode) {
    clearStatus();
    const isSignup = mode === "signup";
    tabLogin.classList.toggle("active", !isSignup);
    tabSignup.classList.toggle("active", isSignup);
    tabLogin.setAttribute("aria-selected", String(!isSignup));
    tabSignup.setAttribute("aria-selected", String(isSignup));
    loginForm.hidden = isSignup;
    signupForm.hidden = !isSignup;
  }

  function renderAuthState() {
    let member = null;
    try { member = JSON.parse(localStorage.getItem(MEMBER_KEY) || "null"); } catch { member = null; }
    if (member && member.email) {
      guestView.hidden = true;
      memberView.hidden = false;
      const name = member.name || "Coffee Lover";
      const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0].toUpperCase())
        .join("") || "CB";
      document.getElementById("cb-member-avatar").textContent = initials;
      document.getElementById("cb-member-name").textContent = name;
      document.getElementById("cb-member-email").textContent = member.email;
      document.getElementById("cb-member-provider").textContent =
        member.provider === "google" ? "Signed in with Google" : "CoffeeBilash Member";
    } else {
      guestView.hidden = false;
      memberView.hidden = true;
    }
  }

  tabLogin.addEventListener("click", () => setTab("login"));
  tabSignup.addEventListener("click", () => setTab("signup"));
  if (switchToSignup) switchToSignup.addEventListener("click", () => setTab("signup"));
  if (switchToLogin) switchToLogin.addEventListener("click", () => setTab("login"));

  if (googleBtn) {
    googleBtn.addEventListener("click", () => {
      const user = {
        name: "CoffeeBilash Google Guest",
        email: "google.member@coffeebilash.com",
        provider: "google"
      };
      try { localStorage.setItem(MEMBER_KEY, JSON.stringify(user)); } catch {}
      renderAuthState();
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearStatus();
      const name = document.getElementById("cb-signup-name").value.trim();
      const email = document.getElementById("cb-signup-email").value.trim().toLowerCase();
      const phone = document.getElementById("cb-signup-phone").value.trim();
      const pass = document.getElementById("cb-signup-password").value;
      const confirm = document.getElementById("cb-signup-confirm").value;

      if (pass !== confirm) {
        showStatus("Passwords do not match. Please re-enter.");
        return;
      }

      let users = [];
      try { users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { users = []; }
      if (!Array.isArray(users)) users = [];

      const exists = users.some((u) => u.email === email);
      if (exists) {
        showStatus("An account with this email already exists. Please log in.");
        return;
      }

      users.push({ name, email, phone, pass });
      try {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        localStorage.setItem(MEMBER_KEY, JSON.stringify({ name, email, provider: "email" }));
      } catch {}
      signupForm.reset();
      renderAuthState();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      clearStatus();
      const email = document.getElementById("cb-login-email").value.trim().toLowerCase();
      const pass = document.getElementById("cb-login-password").value;

      let users = [];
      try { users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); } catch { users = []; }
      const found = Array.isArray(users) ? users.find((u) => u.email === email) : null;

      if (found && found.pass !== pass) {
        showStatus("Incorrect password for this account.");
        return;
      }

      const name = found ? found.name : email.split("@")[0];
      try { localStorage.setItem(MEMBER_KEY, JSON.stringify({ name, email, provider: "email" })); } catch {}
      loginForm.reset();
      renderAuthState();
    });
  }

  if (signOutBtn) {
    signOutBtn.addEventListener("click", () => {
      try { localStorage.removeItem(MEMBER_KEY); } catch {}
      renderAuthState();
    });
  }

  renderAuthState();
}

function initSharedOfferCountdown() {
  const hoursEl = document.getElementById("cb-cd-hours");
  const minsEl = document.getElementById("cb-cd-mins");
  const secsEl = document.getElementById("cb-cd-secs");
  if (!hoursEl || !minsEl || !secsEl || hoursEl.dataset.cbTimerActive === "1") return;
  hoursEl.dataset.cbTimerActive = "1";

  const DURATION_MS = (14 * 3600 + 35 * 60 + 40) * 1000;
  const STORAGE_KEY = "coffeebilash_offer_end";
  let endTime = 0;
  try { endTime = Number(localStorage.getItem(STORAGE_KEY) || 0); } catch { endTime = 0; }
  if (!endTime || endTime <= Date.now()) {
    endTime = Date.now() + DURATION_MS;
    try { localStorage.setItem(STORAGE_KEY, String(endTime)); } catch {}
  }

  function tick() {
    let diff = endTime - Date.now();
    if (diff <= 0) {
      endTime = Date.now() + DURATION_MS;
      diff = DURATION_MS;
      try { localStorage.setItem(STORAGE_KEY, String(endTime)); } catch {}
    }
    const totalSec = Math.floor(diff / 1000);
    hoursEl.textContent = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    minsEl.textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    secsEl.textContent = String(totalSec % 60).padStart(2, "0");
  }
  tick();
  setInterval(tick, 1000);
}

function initGalleryHoverVideos() {
  const items = document.querySelectorAll(".gallery-item");
  if (!items.length) return;

  items.forEach((item) => {
    const video = item.querySelector(".gallery-hover-video");
    if (!video) return;

    function startPreview() {
      if (!video.getAttribute("src") && video.dataset.src) {
        video.setAttribute("src", video.dataset.src);
      }
      item.classList.add("is-video-playing");
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }

    function stopPreview() {
      item.classList.remove("is-video-playing");
      video.pause();
    }

    item.addEventListener("mouseenter", startPreview);
    item.addEventListener("mouseleave", stopPreview);
    item.addEventListener("focusin", startPreview);
    item.addEventListener("focusout", stopPreview);
  });
}

function initProductDetailPage() {
  const titleEl = document.getElementById("cb-prod-title");
  if (!titleEl) return;

  const PRODUCTS = {
    espresso: {
      slug: "espresso",
      name: "Espresso",
      cat: "Drinks",
      badge: "House Roast",
      price: 220,
      img: "images/spotlight-velvet-espresso.jpg",
      altImg: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=85",
      desc: "A bold, syrupy double shot pulled at 9 bars from our medium-dark single-origin Arabica roast, finished with a rich hazelnut crema.",
      ingredients: "100% Single-Origin Arabica Beans, Filtered Soft Water",
      portion: "Double Shot (60 ml) • Served Hot",
      pairing: "Croissant or Chocolate Chip Cookie",
      reviews: [
        { name: "Tanvir Hasan", stars: 5, text: "Thick golden crema and zero bitterness. Easily the cleanest espresso shot in Dhaka." },
        { name: "Nadia Karim", stars: 5, text: "Rich dark chocolate notes right from the first sip. My daily morning ritual." }
      ]
    },
    latte: {
      slug: "latte",
      name: "Latte",
      cat: "Drinks",
      badge: "Best Seller",
      price: 320,
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=85",
      desc: "Double-shot house espresso folded into silky micro-foamed milk, naturally sweet and topped with hand-poured latte art.",
      ingredients: "Double Espresso, Steamed Whole Milk (Oat/Almond optional)",
      portion: "Regular Cup (240 ml) • Hot",
      pairing: "Butter Croissant or Blueberry Muffin",
      reviews: [
        { name: "Farhan Ahmed", stars: 5, text: "Velvety texture and balanced espresso strength. Never watery or overly sweet." },
        { name: "Samira Rahman", stars: 5, text: "Smooth, creamy, and stays warm till the last drop. Best paired with a warm croissant." }
      ]
    },
    cappuccino: {
      slug: "cappuccino",
      name: "Cappuccino",
      cat: "Drinks",
      badge: "Classic",
      price: 300,
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85",
      desc: "Equal harmony of bold espresso, steamed milk, and thick cloud-like microfoam finished with a light dusting of Belgian cocoa.",
      ingredients: "Double Espresso, Steamed Milk, Thick Microfoam, Cocoa Dust",
      portion: "Classic Ceramic Cup (180 ml)",
      pairing: "Cinnamon Roll or Scone",
      reviews: [
        { name: "Rafiq Islam", stars: 5, text: "Proper Italian ratio—dense foam and strong coffee punch underneath." },
        { name: "Meher Afroze", stars: 4, text: "Love the subtle cocoa aroma on top of the foam. Great afternoon pick-me-up." }
      ]
    },
    "hot-chocolate": {
      slug: "hot-chocolate",
      name: "Hot Chocolate",
      cat: "Drinks",
      badge: "Belgian Cocoa",
      price: 310,
      img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=85",
      desc: "70% Belgian dark chocolate melted directly into velvety steamed milk with a hint of Madagascar vanilla—decadent, glossy, and comforting.",
      ingredients: "70% Belgian Dark Couverture, Whole Milk, Madagascar Vanilla",
      portion: "Large Mug (260 ml) • Hot",
      pairing: "Croissant or Chocolate Chip Cookie",
      reviews: [
        { name: "Zarin Tasnim", stars: 5, text: "Real melted chocolate instead of powder—you can taste the difference immediately!" },
        { name: "Aryan Chowdhury", stars: 5, text: "Rich without being cloying. Absolute comfort on a rainy Dhaka evening." }
      ]
    },
    "iced-coffee": {
      slug: "iced-coffee",
      name: "Iced Coffee",
      cat: "Drinks",
      badge: "Iced Classic",
      price: 290,
      img: "images/spotlight-slow-cold-brew.jpg",
      altImg: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=85",
      desc: "18-hour slow-steeped cold brew poured over crystal ice with a splash of chilled cream for a crisp, naturally sweet finish.",
      ingredients: "18-Hour Cold Brew Concentrate, Crystal Ice, Chilled Cream",
      portion: "Tall Glass (320 ml) • Iced",
      pairing: "Danish Pastry or Blueberry Muffin",
      reviews: [
        { name: "Nabil Hossain", stars: 5, text: "Super smooth and refreshing with zero sourness. Beats regular iced americano easily." },
        { name: "Tasfia Noor", stars: 5, text: "Strong caffeine kick and super clean taste, ideal for warm afternoons." }
      ]
    },
    "chai-latte": {
      slug: "chai-latte",
      name: "Chai Latte",
      cat: "Drinks",
      badge: "Spiced Blend",
      price: 280,
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=85",
      desc: "Whole-leaf Sylheti black tea simmered with crushed green cardamom, Ceylon cinnamon, ginger, and creamy steamed milk.",
      ingredients: "Sylheti Black Tea, Green Cardamom, Ceylon Cinnamon, Ginger, Milk",
      portion: "Warm Cup (240 ml)",
      pairing: "Scone or Cinnamon Roll",
      reviews: [
        { name: "Anika Tabassum", stars: 5, text: "Fragrant whole spices and creamy foam—feels cozy and refined at the same time." },
        { name: "Imran Kabir", stars: 4, text: "Great balance of cardamom and tea body without overpowering sweetness." }
      ]
    },
    croissant: {
      slug: "croissant",
      name: "Croissant",
      cat: "Pastries",
      badge: "6AM Fresh",
      price: 240,
      img: "images/spotlight-butter-croissant.jpg",
      altImg: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=85",
      desc: "Hand-laminated 27-layer pastry made with cultured French butter, baked at 6 AM daily for a shattering golden crust and honeycomb crumb.",
      ingredients: "French Cultured Butter, Unbleached Pastry Flour, Sea Salt, Milk",
      portion: "1 Large Freshly Baked Croissant (~95 g)",
      pairing: "Latte or Espresso",
      reviews: [
        { name: "Sadia Islam", stars: 5, text: "Real honeycomb layers inside and crisp flaky crust outside. Best croissant in town." },
        { name: "Tariq Mahmud", stars: 5, text: "Warm, buttery, and light—melts in your mouth with a morning latte." }
      ]
    },
    "blueberry-muffin": {
      slug: "blueberry-muffin",
      name: "Blueberry Muffin",
      cat: "Pastries",
      badge: "House Favorite",
      price: 260,
      img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=800&q=85",
      desc: "Tender buttermilk crumb packed with bursting wild blueberries and crowned with a crunchy brown-sugar cinnamon streusel.",
      ingredients: "Wild Blueberries, Buttermilk, Farm Eggs, Cinnamon Streusel",
      portion: "1 Bakery Muffin (~125 g)",
      pairing: "Iced Coffee or Latte",
      reviews: [
        { name: "Maliha Chowdhury", stars: 5, text: "Loaded with juicy blueberries and that crunchy cinnamon top is addictive!" },
        { name: "Shafiqul Alam", stars: 4, text: "Soft, moist, and not overly sugary. Goes wonderfully with cold brew." }
      ]
    },
    "cinnamon-roll": {
      slug: "cinnamon-roll",
      name: "Cinnamon Roll",
      cat: "Pastries",
      badge: "Warm Glaze",
      price: 280,
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=85",
      desc: "Pillow-soft brioche dough spiraled with fragrant Ceylon cinnamon brown sugar and draped in warm vanilla cream cheese glaze.",
      ingredients: "Brioche Dough, Ceylon Cinnamon, Brown Sugar, Cream Cheese Glaze",
      portion: "1 Warm Spiral Roll (~140 g)",
      pairing: "Cappuccino or Chai Latte",
      reviews: [
        { name: "Raisa Nawar", stars: 5, text: "So fluffy and aromatic! The cream cheese glaze ties everything together." },
        { name: "Kazi Fahim", stars: 5, text: "Best served warm alongside a hot cappuccino." }
      ]
    },
    "chocolate-chip-cookie": {
      slug: "chocolate-chip-cookie",
      name: "Chocolate Chip Cookie",
      cat: "Pastries",
      badge: "Chef's Pick",
      price: 190,
      img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85",
      desc: "Golden caramelized edges giving way to a chewy brown-butter center studded with molten 64% dark chocolate chunks and flaky sea salt.",
      ingredients: "Browned Butter, 64% Dark Chocolate Chunks, Muscovado Sugar, Sea Salt",
      portion: "1 Thick Bakery Cookie (~105 g)",
      pairing: "Espresso or Hot Chocolate",
      reviews: [
        { name: "Jannat Ara", stars: 5, text: "Crisp outside, gooey chocolate pools inside. That pinch of sea salt makes it perfect." },
        { name: "Rehan Siddiqui", stars: 5, text: "Hands down my favorite snack to grab with an iced coffee." }
      ]
    },
    scone: {
      slug: "scone",
      name: "Scone",
      cat: "Pastries",
      badge: "Tea Pairing",
      price: 220,
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
      desc: "Classic golden cream scone with a lightly crisp crust and tender, buttery crumb, baked fresh each morning for tea and coffee pairings.",
      ingredients: "Heavy Cream, Cultured Butter, Organic Flour, Raw Cane Sugar",
      portion: "1 Classic Scone (~100 g)",
      pairing: "Chai Latte or Cappuccino",
      reviews: [
        { name: "Nusrat Jahan", stars: 5, text: "Delicate, crumbly without being dry, and pairs wonderfully with Chai Latte." },
        { name: "Sabbir Ahmed", stars: 4, text: "Simple, comforting, and clearly baked with real butter." }
      ]
    },
    "danish-pastry": {
      slug: "danish-pastry",
      name: "Danish Pastry",
      cat: "Pastries",
      badge: "Seasonal",
      price: 270,
      img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=85",
      desc: "Crisp, flaky laminated pastry pocket filled with velvety vanilla custard and tangy house-simmered mixed berry compote.",
      ingredients: "Laminated Butter Dough, Vanilla Bean Custard, Mixed Berry Compote",
      portion: "1 Artisan Danish (~115 g)",
      pairing: "Iced Coffee or Latte",
      reviews: [
        { name: "Lamia Haque", stars: 5, text: "Tart berries and smooth custard inside crisp pastry—balanced and delicious." },
        { name: "Ovi Rahman", stars: 5, text: "Looks like a work of art and tastes even better fresh from the morning tray." }
      ]
    }
  };

  let cmsProducts = null;
  try {
    const rawCms = JSON.parse(localStorage.getItem("coffeebilash_admin_cms_v1") || "null");
    if (rawCms && Array.isArray(rawCms.products)) cmsProducts = rawCms.products;
  } catch { cmsProducts = null; }

  if (cmsProducts) {
    cmsProducts.forEach((cp) => {
      if (!cp || !cp.slug) return;
      const existing = PRODUCTS[cp.slug];
      PRODUCTS[cp.slug] = {
        ...(existing || {}),
        ...cp,
        reviews: (existing && existing.reviews) ? existing.reviews : [
          { name: "CoffeeBilash Guest", stars: 5, text: "Freshly crafted and delicious!" }
        ]
      };
    });
  }

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("item") || "latte";
  const product = PRODUCTS[slug] || PRODUCTS.latte;

  document.title = `${product.name} | CoffeeBilash`;

  const mainImg = document.getElementById("cb-prod-main-img");
  const thumb1Btn = document.getElementById("cb-prod-thumb-1");
  const thumb2Btn = document.getElementById("cb-prod-thumb-2");
  const thumb1Img = document.getElementById("cb-prod-thumb-img-1");
  const thumb2Img = document.getElementById("cb-prod-thumb-img-2");
  const badgeEl = document.getElementById("cb-prod-badge");
  const catEl = document.getElementById("cb-prod-cat");
  const priceEl = document.getElementById("cb-prod-price");
  const descEl = document.getElementById("cb-prod-desc");
  const ingEl = document.getElementById("cb-prod-ingredients");
  const portEl = document.getElementById("cb-prod-portion");
  const pairEl = document.getElementById("cb-prod-pairing");
  const favBtn = document.getElementById("cb-prod-fav-btn");
  const addTrayBtn = document.getElementById("cb-prod-add-tray");
  const actionMsg = document.getElementById("cb-prod-action-msg");

  if (mainImg) {
    mainImg.src = product.img;
    mainImg.alt = product.name;
  }
  if (thumb1Img) thumb1Img.src = product.img;
  if (thumb2Img) thumb2Img.src = product.altImg;
  if (badgeEl) badgeEl.textContent = product.badge;
  if (catEl) catEl.textContent = product.cat;
  titleEl.textContent = product.name;
  if (priceEl) priceEl.textContent = `\u09F3${product.price}`;
  if (descEl) descEl.textContent = product.desc;
  if (ingEl) ingEl.textContent = product.ingredients;
  if (portEl) portEl.textContent = product.portion;
  if (pairEl) pairEl.textContent = product.pairing;
  if (favBtn) favBtn.dataset.item = product.name;

  if (thumb1Btn && thumb2Btn && mainImg) {
    thumb1Btn.addEventListener("click", () => {
      mainImg.src = product.img;
      thumb1Btn.classList.add("active");
      thumb2Btn.classList.remove("active");
    });
    thumb2Btn.addEventListener("click", () => {
      mainImg.src = product.altImg;
      thumb2Btn.classList.add("active");
      thumb1Btn.classList.remove("active");
    });
  }

  if (addTrayBtn) {
    addTrayBtn.addEventListener("click", () => {
      const STORAGE_KEY = "coffeebilash_preview_tray_v1";
      let tray = {};
      try { tray = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { tray = {}; }
      if (!tray[product.slug]) {
        tray[product.slug] = { id: product.slug, name: product.name, price: product.price, qty: 0 };
      }
      tray[product.slug].qty += 1;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tray)); } catch {}
      if (actionMsg) {
        actionMsg.textContent = `${product.name} added to your Order Tray (Qty: ${tray[product.slug].qty}).`;
        actionMsg.hidden = false;
      }
    });
  }

  // Reviews (persisted in localStorage safely via textContent)
  const REVIEWS_KEY = `coffeebilash_reviews_${product.slug}`;
  let userReviews = [];
  try {
    const saved = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "[]");
    if (Array.isArray(saved)) userReviews = saved;
  } catch { userReviews = []; }

  const reviewsList = document.getElementById("cb-reviews-list");
  const avgEl = document.getElementById("cb-prod-rating-avg");
  const countEl = document.getElementById("cb-prod-rating-count");
  const bigScoreEl = document.getElementById("cb-reviews-big-score");

  function renderReviews() {
    const allReviews = [...userReviews, ...product.reviews];
    const total = allReviews.reduce((s, r) => s + Number(r.stars || 5), 0);
    const avg = allReviews.length ? (total / allReviews.length).toFixed(1) : "5.0";
    if (avgEl) avgEl.textContent = avg;
    if (bigScoreEl) bigScoreEl.textContent = avg;
    if (countEl) countEl.textContent = `(${allReviews.length} reviews)`;
    if (!reviewsList) return;

    reviewsList.innerHTML = "";
    allReviews.forEach((rev) => {
      const card = document.createElement("div");
      card.className = "cb-review-item";

      const top = document.createElement("div");
      top.className = "cb-review-item-top";

      const author = document.createElement("span");
      author.className = "cb-review-author";
      author.textContent = rev.name;

      const stars = document.createElement("span");
      stars.className = "cb-review-stars";
      const n = Math.max(1, Math.min(5, Number(rev.stars || 5)));
      stars.textContent = "\u2605".repeat(n) + "\u2606".repeat(5 - n);

      top.appendChild(author);
      top.appendChild(stars);

      const body = document.createElement("p");
      body.className = "cb-review-text";
      body.textContent = rev.text;

      card.appendChild(top);
      card.appendChild(body);
      reviewsList.appendChild(card);
    });
  }

  let selectedStars = 5;
  const starPicker = document.getElementById("cb-star-picker");
  if (starPicker) {
    const starBtns = starPicker.querySelectorAll(".cb-star-btn");
    starBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedStars = Number(btn.dataset.stars || 5);
        starBtns.forEach((b) => {
          b.classList.toggle("active", Number(b.dataset.stars) <= selectedStars);
        });
      });
    });
  }

  const reviewForm = document.getElementById("cb-review-form");
  if (reviewForm) {
    reviewForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("cb-rev-name");
      const commentInput = document.getElementById("cb-rev-comment");
      const name = (nameInput?.value || "").trim();
      const text = (commentInput?.value || "").trim();
      if (!name || !text) return;
      userReviews.unshift({ name, stars: selectedStars, text });
      try { localStorage.setItem(REVIEWS_KEY, JSON.stringify(userReviews)); } catch {}
      reviewForm.reset();
      selectedStars = 5;
      if (starPicker) {
        starPicker.querySelectorAll(".cb-star-btn").forEach((b) => b.classList.add("active"));
      }
      renderReviews();
    });
  }

  renderReviews();

  // Related Products (3 from same category or complementary)
  const relatedGrid = document.getElementById("cb-related-grid");
  if (relatedGrid) {
    const others = Object.values(PRODUCTS).filter((p) => p.slug !== product.slug);
    const sameCat = others.filter((p) => p.cat === product.cat);
    const diffCat = others.filter((p) => p.cat !== product.cat);
    const picks = [...sameCat.slice(0, 2), ...diffCat.slice(0, 1)].slice(0, 3);
    relatedGrid.innerHTML = "";
    picks.forEach((item) => {
      const link = document.createElement("a");
      link.className = "cb-related-card";
      link.href = `product.html?item=${encodeURIComponent(item.slug)}`;

      const img = document.createElement("img");
      img.src = item.img;
      img.alt = item.name;
      img.loading = "lazy";

      const body = document.createElement("div");
      body.className = "cb-related-card-body";

      const h3 = document.createElement("h3");
      h3.textContent = item.name;

      const price = document.createElement("span");
      price.textContent = `\u09F3${item.price}`;

      body.appendChild(h3);
      body.appendChild(price);
      link.appendChild(img);
      link.appendChild(body);
      relatedGrid.appendChild(link);
    });
  }
}

function applyAdminCmsOverrides() {
  let cms = null;
  try {
    cms = JSON.parse(localStorage.getItem("coffeebilash_admin_cms_v1") || "null");
  } catch { cms = null; }
  if (!cms || typeof cms !== "object") return;

  if (cms.theme?.primary) {
    document.documentElement.style.setProperty("--color-primary", cms.theme.primary);
    if (cms.theme.primaryDark) {
      document.documentElement.style.setProperty("--color-primary-dark", cms.theme.primaryDark);
    }
  }

  if (cms.announcement?.enabled && cms.announcement.text) {
    if (!document.getElementById("cb-admin-announce-bar")) {
      const bar = document.createElement("div");
      bar.id = "cb-admin-announce-bar";
      bar.style.cssText = "background:#8B4513;color:#FFF8DC;text-align:center;padding:0.45rem 1rem;font-size:0.82rem;font-weight:700;letter-spacing:0.02em;position:relative;z-index:60;";
      bar.textContent = cms.announcement.text;
      document.body.prepend(bar);
    }
  }

  const hp = cms.homepage || {};
  const setTxt = (sel, val) => {
    if (!val) return;
    const el = document.querySelector(sel);
    if (el) el.textContent = val;
  };
  setTxt(".hero-eyebrow", hp.eyebrow);
  setTxt("#hero-title", hp.title);
  setTxt("#hero-subtitle", hp.subtitle);
  setTxt(".hero-actions .btn-primary", hp.ctaPrimary);
  setTxt(".hero-actions .hero-btn-secondary", hp.ctaSecondary);
  setTxt(".cb-chapter-kicker", hp.cupKicker);
  setTxt(".cb-ring-section h2", hp.cupHeading);
  setTxt(".cb-chapter-story", hp.cupDesc);
  setTxt(".cb-collage-brand-kicker", hp.collageKicker);
  setTxt(".cb-collage-year", hp.collageYear);
  setTxt(".cb-footer-tagline", hp.footerTagline);
  if (hp.footerCopy) {
    document.querySelectorAll(".footer-copy").forEach((el) => { el.textContent = hp.footerCopy; });
  }

  if (cms.offerTimerLabel) {
    setTxt("#cb-offer-timer-text", cms.offerTimerLabel);
  }

  if (Array.isArray(cms.offers)) {
    cms.offers.forEach((off) => {
      const card = document.querySelector(`.cb-bento-${off.id}`);
      if (!card) return;
      card.style.display = off.visible === false ? "none" : "";
      const h3 = card.querySelector("h3");
      const now = card.querySelector(".cb-offer-now");
      const old = card.querySelector(".cb-offer-old");
      const badge = card.querySelector(".cb-offer-badge span");
      const img = card.querySelector(".cb-img-primary");
      if (h3 && off.title) h3.textContent = off.title;
      if (now && off.price) now.textContent = `\u09F3${off.price}`;
      if (old && off.oldPrice) old.textContent = `\u09F3${off.oldPrice}`;
      if (badge && off.badge) badge.textContent = off.badge;
      if (img && off.img) img.src = off.img;
    });
  }

  if (Array.isArray(cms.products)) {
    const prodMap = new Map(cms.products.map((p) => [p.slug, p]));
    document.querySelectorAll("a.menu-card-link").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const m = href.match(/item=([^&]+)/);
      if (!m) return;
      const p = prodMap.get(m[1]);
      const article = link.closest(".menu-card");
      if (!p) {
        if (article) article.style.display = "none";
        return;
      }
      const h3 = link.querySelector("h3");
      const price = link.querySelector(".menu-price");
      const badge = link.querySelector(".menu-badge");
      const desc = link.querySelector(".menu-desc");
      const img = link.querySelector(".cb-img-primary");
      if (h3) h3.textContent = p.name;
      if (price) price.textContent = `\u09F3${p.price}`;
      if (badge) badge.textContent = p.available === false ? "Sold Out" : p.badge;
      if (desc) desc.textContent = p.shortDesc;
      if (img && p.img) img.src = p.img;
      if (article) article.style.opacity = p.available === false ? "0.62" : "";
    });

    document.querySelectorAll(".sig-card").forEach((card) => {
      const link = card.querySelector("a.sig-card-link");
      const btn = card.querySelector(".sig-add-btn");
      const slug = btn?.dataset?.id || (link?.getAttribute("href") || "").match(/item=([^&]+)/)?.[1];
      const p = slug ? prodMap.get(slug) : null;
      if (!p) return;
      const h3 = card.querySelector("h3");
      const price = card.querySelector(".sig-price");
      const img = card.querySelector(".cb-img-primary");
      if (h3) h3.textContent = p.name;
      if (price) price.textContent = `\u09F3${p.price}`;
      if (img && p.img) img.src = p.img;
      if (btn) {
        btn.dataset.name = p.name;
        btn.dataset.price = String(p.price);
        btn.disabled = p.available === false;
        if (p.available === false) btn.textContent = "Sold Out";
      }
    });
  }

  const ct = cms.contact || {};
  if (ct.phone) {
    document.querySelectorAll(".contact-card a[href^='tel:']").forEach((a) => {
      a.href = `tel:+88${ct.phone.replace(/\D/g, "")}`;
      a.textContent = ct.phone;
    });
  }
  if (ct.email) {
    document.querySelectorAll(".contact-card a[href^='mailto:']").forEach((a) => {
      a.href = `mailto:${ct.email}`;
      a.textContent = ct.email;
    });
  }
  if (ct.facebook) {
    document.querySelectorAll(".social-link[aria-label='Facebook']").forEach((a) => { a.href = ct.facebook; });
  }
  if (ct.whatsapp) {
    const waDigits = ct.whatsapp.replace(/\D/g, "");
    const waFormatted = waDigits.startsWith("88") ? waDigits : `88${waDigits}`;
    document.querySelectorAll(".social-link[aria-label='WhatsApp'], .cb-inline-wa-link").forEach((a) => {
      a.href = `https://wa.me/${waFormatted}`;
    });
  }
  if (ct.instagram) {
    document.querySelectorAll(".social-link[aria-label='Instagram']").forEach((a) => { a.href = ct.instagram; });
  }
}
