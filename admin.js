// ==========================================================================
// CoffeeBilash Executive Admin Portal — Full Website Control Engine
// ==========================================================================

(function () {
  const CMS_KEY = "coffeebilash_admin_cms_v1";
  const ORDERS_KEY = "coffeebilash_orders_v1";
  const AUTH_SESSION_KEY = "coffeebilash_admin_session_v1";
  const PASS_KEY = "coffeebilash_admin_pass_v1";
  const NEWSLETTER_KEY = "coffeebilash_newsletter_v1";
  const MESSAGES_KEY = "coffeeShopMessages";
  const USERS_KEY = "coffeebilash_users_v1";
  const COUNTDOWN_KEY = "coffeebilash_offer_end_v1";

  const DEFAULT_PRODUCTS = [
    {
      slug: "espresso",
      name: "Espresso",
      cat: "Drinks",
      badge: "House Roast",
      price: 220,
      img: "images/spotlight-velvet-espresso.jpg",
      altImg: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Single-origin double shot with golden crema",
      desc: "A bold, syrupy double shot pulled at 9 bars from our medium-dark single-origin Arabica roast, finished with a rich hazelnut crema.",
      ingredients: "100% Single-Origin Arabica Beans, Filtered Soft Water",
      portion: "Double Shot (60 ml) • Served Hot",
      pairing: "Croissant or Chocolate Chip Cookie",
      available: true
    },
    {
      slug: "latte",
      name: "Latte",
      cat: "Drinks",
      badge: "Best Seller",
      price: 320,
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Silky steamed milk over velvety espresso",
      desc: "Double-shot house espresso folded into silky micro-foamed milk, naturally sweet and topped with hand-poured latte art.",
      ingredients: "Double Espresso, Steamed Whole Milk (Oat/Almond optional)",
      portion: "Regular Cup (240 ml) • Hot",
      pairing: "Butter Croissant or Blueberry Muffin",
      available: true
    },
    {
      slug: "cappuccino",
      name: "Cappuccino",
      cat: "Drinks",
      badge: "Classic",
      price: 300,
      img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Rich espresso under thick microfoam & cocoa",
      desc: "Equal harmony of bold espresso, steamed milk, and thick cloud-like microfoam finished with a light dusting of Belgian cocoa.",
      ingredients: "Double Espresso, Steamed Milk, Thick Microfoam, Cocoa Dust",
      portion: "Classic Ceramic Cup (180 ml)",
      pairing: "Cinnamon Roll or Scone",
      available: true
    },
    {
      slug: "hot-chocolate",
      name: "Hot Chocolate",
      cat: "Drinks",
      badge: "Belgian Cocoa",
      price: 310,
      img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Velvety melted dark chocolate & warm milk",
      desc: "70% Belgian dark chocolate melted directly into velvety steamed milk with a hint of Madagascar vanilla—decadent, glossy, and comforting.",
      ingredients: "70% Belgian Dark Couverture, Whole Milk, Madagascar Vanilla",
      portion: "Large Mug (260 ml) • Hot",
      pairing: "Croissant or Chocolate Chip Cookie",
      available: true
    },
    {
      slug: "iced-coffee",
      name: "Iced Coffee",
      cat: "Drinks",
      badge: "Iced Classic",
      price: 290,
      img: "images/spotlight-slow-cold-brew.jpg",
      altImg: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=85",
      shortDesc: "18-hour slow-steeped cold brew over ice",
      desc: "18-hour slow-steeped cold brew poured over crystal ice with a splash of chilled cream for a crisp, naturally sweet finish.",
      ingredients: "18-Hour Cold Brew Concentrate, Crystal Ice, Chilled Cream",
      portion: "Tall Glass (320 ml) • Iced",
      pairing: "Danish Pastry or Blueberry Muffin",
      available: true
    },
    {
      slug: "chai-latte",
      name: "Chai Latte",
      cat: "Drinks",
      badge: "Spiced Blend",
      price: 280,
      img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Aromatic cardamom, cinnamon & steamed milk",
      desc: "Whole-leaf Sylheti black tea simmered with crushed green cardamom, Ceylon cinnamon, ginger, and creamy steamed milk.",
      ingredients: "Sylheti Black Tea, Green Cardamom, Ceylon Cinnamon, Ginger, Milk",
      portion: "Warm Cup (240 ml)",
      pairing: "Scone or Cinnamon Roll",
      available: true
    },
    {
      slug: "croissant",
      name: "Croissant",
      cat: "Pastries",
      badge: "6AM Fresh",
      price: 240,
      img: "images/spotlight-butter-croissant.jpg",
      altImg: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=800&q=85",
      shortDesc: "27 flaky layers of cultured French butter",
      desc: "Hand-laminated 27-layer pastry made with cultured French butter, baked at 6 AM daily for a shattering golden crust and honeycomb crumb.",
      ingredients: "French Cultured Butter, Unbleached Pastry Flour, Sea Salt, Milk",
      portion: "1 Large Freshly Baked Croissant (~95 g)",
      pairing: "Latte or Espresso",
      available: true
    },
    {
      slug: "blueberry-muffin",
      name: "Blueberry Muffin",
      cat: "Pastries",
      badge: "House Favorite",
      price: 260,
      img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Wild blueberries & crunchy cinnamon streusel",
      desc: "Tender buttermilk crumb packed with bursting wild blueberries and crowned with a crunchy brown-sugar cinnamon streusel.",
      ingredients: "Wild Blueberries, Buttermilk, Farm Eggs, Cinnamon Streusel",
      portion: "1 Bakery Muffin (~125 g)",
      pairing: "Iced Coffee or Latte",
      available: true
    },
    {
      slug: "cinnamon-roll",
      name: "Cinnamon Roll",
      cat: "Pastries",
      badge: "Warm Glaze",
      price: 280,
      img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Swirled Ceylon cinnamon with cream glaze",
      desc: "Pillow-soft brioche dough spiraled with fragrant Ceylon cinnamon brown sugar and draped in warm vanilla cream cheese glaze.",
      ingredients: "Brioche Dough, Ceylon Cinnamon, Brown Sugar, Cream Cheese Glaze",
      portion: "1 Warm Spiral Roll (~140 g)",
      pairing: "Cappuccino or Chai Latte",
      available: true
    },
    {
      slug: "chocolate-chip-cookie",
      name: "Chocolate Chip Cookie",
      cat: "Pastries",
      badge: "Chef's Pick",
      price: 190,
      img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Crisp edges, molten dark chocolate chunks",
      desc: "Golden caramelized edges giving way to a chewy brown-butter center studded with molten 64% dark chocolate chunks and flaky sea salt.",
      ingredients: "Browned Butter, 64% Dark Chocolate Chunks, Muscovado Sugar, Sea Salt",
      portion: "1 Thick Bakery Cookie (~105 g)",
      pairing: "Espresso or Hot Chocolate",
      available: true
    },
    {
      slug: "scone",
      name: "Scone",
      cat: "Pastries",
      badge: "Tea Pairing",
      price: 220,
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Golden tender crumb baked fresh every morning",
      desc: "Classic golden cream scone with a lightly crisp crust and tender, buttery crumb, baked fresh each morning for tea and coffee pairings.",
      ingredients: "Heavy Cream, Cultured Butter, Organic Flour, Raw Cane Sugar",
      portion: "1 Classic Scone (~100 g)",
      pairing: "Chai Latte or Cappuccino",
      available: true
    },
    {
      slug: "danish-pastry",
      name: "Danish Pastry",
      cat: "Pastries",
      badge: "Seasonal",
      price: 270,
      img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=85",
      altImg: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=800&q=85",
      shortDesc: "Flaky laminated pastry with berry compote",
      desc: "Crisp, flaky laminated pastry pocket filled with velvety vanilla custard and tangy house-simmered mixed berry compote.",
      ingredients: "Laminated Butter Dough, Vanilla Bean Custard, Mixed Berry Compote",
      portion: "1 Artisan Danish (~115 g)",
      pairing: "Iced Coffee or Latte",
      available: true
    }
  ];

  const DEFAULT_OFFERS = [
    { id: 1, title: "Salted Caramel Velvet Latte", badge: "40% OFF", price: 210, oldPrice: 350, img: "images/spotlight-velvet-espresso.jpg", visible: true },
    { id: 2, title: "18-Hour Nitro Cold Brew", badge: "25% OFF", price: 240, oldPrice: 320, img: "images/spotlight-slow-cold-brew.jpg", visible: true },
    { id: 3, title: "Croissant & Cappuccino Duo", badge: "30% OFF", price: 315, oldPrice: 450, img: "images/spotlight-butter-croissant.jpg", visible: true },
    { id: 4, title: "Blueberry Muffin & Roll Box", badge: "20% OFF", price: 280, oldPrice: 350, img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=900&q=85", visible: true },
    { id: 5, title: "Grand Morning Tasting Platter", badge: "35% OFF", price: 520, oldPrice: 800, img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85", visible: true },
    { id: 6, title: "Belgian Hot Cocoa & Cookie", badge: "25% OFF", price: 360, oldPrice: 480, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=900&q=85", visible: true }
  ];

  const DEFAULT_BRANCHES = [
    { id: "gulshan", name: "Gulshan-2 Branch", address: "House 42, Road 113, Gulshan-2, Dhaka 1212", phone: "+880 1711-000101", hours: "Sun–Thu: 7:30 AM – 11:00 PM" },
    { id: "mirpur", name: "Mirpur-11 Branch", address: "Plot 18, Avenue 3, Mirpur-11, Dhaka 1216", phone: "+880 1711-000102", hours: "Sun–Thu: 8:00 AM – 10:30 PM" },
    { id: "bashundhara", name: "Bashundhara R/A Branch", address: "Block C, Road 6, Bashundhara R/A, Dhaka 1229", phone: "+880 1711-000103", hours: "Sun–Thu: 7:30 AM – 11:30 PM" },
    { id: "uttara", name: "Uttara Sector 11 Branch", address: "House 15, Gareeb-e-Newaz Ave, Sector 11, Uttara, Dhaka 1230", phone: "+880 1711-000104", hours: "Sun–Thu: 8:00 AM – 11:00 PM" }
  ];

  function createDefaultCMS() {
    return {
      storeStatus: "open",
      announcement: { enabled: false, text: "Fresh 6 AM Croissants & 25% Off Morning Latte — Order Now!" },
      theme: { primary: "#8B4513", primaryDark: "#6F370F" },
      homepage: {
        eyebrow: "Artisan Coffee • Dhaka",
        title: "Freshly Roasted Coffee & Warm Pastries Every Morning",
        subtitle: "Single-origin beans roasted in small batches, paired with buttery croissants baked before sunrise.",
        ctaPrimary: "Explore Menu",
        ctaSecondary: "Special Offers",
        cupKicker: "WHAT'S IN YOUR CUP?",
        cupHeading: "100% Single-Origin & Scratch-Baked Goodness",
        cupDesc: "No artificial syrups, no shortcuts—just ethically sourced Arabica beans, Madagascar vanilla, Ceylon cinnamon, and cultured French butter.",
        collageKicker: "COFFEEBILASH",
        collageYear: "— 2026 —",
        footerTagline: "Small-batch roasted coffee & scratch-baked pastries in the heart of our neighborhood.",
        footerCopy: "© 2026 CoffeeBilash. All rights reserved."
      },
      offerTimerLabel: "Offer Ends In",
      products: JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)),
      offers: JSON.parse(JSON.stringify(DEFAULT_OFFERS)),
      contact: {
        phone: "01821296056",
        email: "hmhameem84@gmail.com",
        address: "House 42, Road 113, Gulshan-2, Dhaka 1212",
        hours: "Daily 7:30 AM – 11:00 PM (Varies by branch)",
        facebook: "https://www.facebook.com/share/1KoNDwNBEK/",
        whatsapp: "01963118484",
        instagram: "https://www.instagram.com/"
      },
      branches: JSON.parse(JSON.stringify(DEFAULT_BRANCHES))
    };
  }

  function loadCMS() {
    try {
      const raw = localStorage.getItem(CMS_KEY);
      if (!raw) return createDefaultCMS();
      const parsed = JSON.parse(raw);
      const def = createDefaultCMS();
      return {
        ...def,
        ...parsed,
        announcement: { ...def.announcement, ...(parsed.announcement || {}) },
        theme: { ...def.theme, ...(parsed.theme || {}) },
        homepage: { ...def.homepage, ...(parsed.homepage || {}) },
        contact: { ...def.contact, ...(parsed.contact || {}) },
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : def.products,
        offers: Array.isArray(parsed.offers) && parsed.offers.length ? parsed.offers : def.offers,
        branches: Array.isArray(parsed.branches) && parsed.branches.length ? parsed.branches : def.branches
      };
    } catch {
      return createDefaultCMS();
    }
  }

  let cms = loadCMS();

  function saveCMS(msg = "Changes saved & published to website!") {
    try {
      localStorage.setItem(CMS_KEY, JSON.stringify(cms));
    } catch {}
    showToast(msg);
    refreshCounts();
  }

  function readJSON(key, fallback) {
    try {
      const val = JSON.parse(localStorage.getItem(key) || "null");
      return val === null ? fallback : val;
    } catch {
      return fallback;
    }
  }

  function showToast(msg) {
    const el = document.getElementById("adm-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ---------- Auth Gate ----------
  const gateEl = document.getElementById("cb-admin-gate");
  const appEl = document.getElementById("cb-admin-app");
  const loginForm = document.getElementById("adm-login-form");
  const gateError = document.getElementById("adm-gate-error");

  function getPasscode() {
    try {
      return localStorage.getItem(PASS_KEY) || "CoffeeBilash2026";
    } catch {
      return "CoffeeBilash2026";
    }
  }

  function setLoggedIn(isAuth) {
    try {
      if (isAuth) sessionStorage.setItem(AUTH_SESSION_KEY, "1");
      else sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {}
    gateEl.hidden = isAuth;
    appEl.hidden = !isAuth;
    if (isAuth) initDashboardUI();
  }

  document.getElementById("adm-fill-demo")?.addEventListener("click", () => {
    document.getElementById("adm-login-email").value = "admin@coffeebilash.com";
    document.getElementById("adm-login-pass").value = getPasscode();
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = (document.getElementById("adm-login-email").value || "").trim().toLowerCase();
    const pass = document.getElementById("adm-login-pass").value || "";
    if (email === "admin@coffeebilash.com" && pass === getPasscode()) {
      gateError.hidden = true;
      setLoggedIn(true);
    } else {
      gateError.textContent = "Invalid admin email or passcode.";
      gateError.hidden = false;
    }
  });

  document.getElementById("adm-logout-btn")?.addEventListener("click", () => setLoggedIn(false));

  // ---------- Navigation Tabs & Mobile Drawer ----------
  const sidebar = document.getElementById("adm-sidebar");
  const sideBackdrop = document.getElementById("adm-side-backdrop");
  const pageTitleEl = document.getElementById("adm-page-title");

  function closeSidebar() {
    sidebar?.classList.remove("open");
    sideBackdrop?.classList.remove("open");
  }

  document.getElementById("adm-menu-toggle")?.addEventListener("click", () => {
    sidebar?.classList.toggle("open");
    sideBackdrop?.classList.toggle("open");
  });
  sideBackdrop?.addEventListener("click", closeSidebar);

  function switchTab(tabId) {
    document.querySelectorAll(".adm-nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabId);
      if (b.dataset.tab === tabId && pageTitleEl) {
        pageTitleEl.textContent = b.querySelector(".adm-nav-left")?.textContent?.trim() || "Dashboard";
      }
    });
    document.querySelectorAll(".adm-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `panel-${tabId}`);
    });
    closeSidebar();
  }

  document.querySelectorAll(".adm-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.jumpTab));
  });

  // ---------- Gather Reviews Across All Products ----------
  function getAllProductReviews() {
    const all = [];
    cms.products.forEach((p) => {
      const list = readJSON(`coffeebilash_reviews_${p.slug}`, []);
      if (Array.isArray(list)) {
        list.forEach((r, idx) => {
          all.push({ slug: p.slug, productName: p.name, index: idx, ...r });
        });
      }
    });
    return all;
  }

  // ---------- KPI & Nav Counts ----------
  function refreshCounts() {
    const orders = readJSON(ORDERS_KEY, []);
    const reviews = getAllProductReviews();
    const msgs = readJSON(MESSAGES_KEY, []);
    const subs = readJSON(NEWSLETTER_KEY, []);
    const members = readJSON(USERS_KEY, []);
    const activeOffers = cms.offers.filter((o) => o.visible !== false).length;
    const revenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setText("nav-count-products", cms.products.length);
    setText("nav-count-offers", activeOffers);
    setText("nav-count-orders", orders.length);
    setText("nav-count-reviews", reviews.length);
    setText("nav-count-inbox", msgs.length + subs.length);

    setText("kpi-products", cms.products.length);
    setText("kpi-orders", orders.length);
    setText("kpi-revenue", `Total Revenue: \u09F3${Math.round(revenue)}`);
    setText("kpi-offers", activeOffers);
    setText("kpi-reviews", reviews.length);
    setText("kpi-inbox", msgs.length + subs.length);
    setText("kpi-members", `${members.length} Registered Members`);

    const badge = document.getElementById("adm-live-badge");
    if (badge) {
      badge.textContent = cms.storeStatus === "open" ? "Site Live • Open" : cms.storeStatus === "busy" ? "Busy Hour" : "Closed Today";
    }
  }

  // ---------- 1. Overview ----------
  function renderOverview() {
    document.getElementById("ov-store-status").value = cms.storeStatus || "open";
    document.getElementById("ov-announce-enabled").value = cms.announcement.enabled ? "on" : "off";
    document.getElementById("ov-announce-text").value = cms.announcement.text || "";

    const container = document.getElementById("ov-recent-orders");
    const orders = readJSON(ORDERS_KEY, []);
    container.innerHTML = "";
    if (!orders.length) {
      const empty = document.createElement("div");
      empty.className = "adm-empty";
      empty.textContent = "No orders placed yet. Orders from the website Order Tray will appear here live.";
      container.appendChild(empty);
      return;
    }
    orders.slice(0, 4).forEach((ord) => {
      const row = document.createElement("div");
      row.className = "adm-list-item";
      const left = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = `${ord.id} • \u09F3${Math.round(ord.total || 0)}`;
      const sub = document.createElement("div");
      sub.style.cssText = "font-size:0.8rem; color:var(--adm-muted); margin-top:0.2rem;";
      sub.textContent = (ord.items || []).map((i) => `${i.name} x${i.qty}`).join(", ");
      left.appendChild(title);
      left.appendChild(sub);

      const badge = document.createElement("span");
      badge.className = `adm-badge ${ord.status === "Completed" ? "adm-badge-ok" : ord.status === "Cancelled" ? "adm-badge-off" : "adm-badge-warn"}`;
      badge.textContent = ord.status || "Pending";

      row.appendChild(left);
      row.appendChild(badge);
      container.appendChild(row);
    });
  }

  document.getElementById("ov-save-quick")?.addEventListener("click", () => {
    cms.storeStatus = document.getElementById("ov-store-status").value;
    cms.announcement.enabled = document.getElementById("ov-announce-enabled").value === "on";
    cms.announcement.text = document.getElementById("ov-announce-text").value.trim();
    saveCMS("Quick controls published!");
  });

  // ---------- 2. Homepage & Hero ----------
  function renderHomepageForm() {
    const h = cms.homepage;
    document.getElementById("hp-eyebrow").value = h.eyebrow || "";
    document.getElementById("hp-title").value = h.title || "";
    document.getElementById("hp-subtitle").value = h.subtitle || "";
    document.getElementById("hp-cta-primary").value = h.ctaPrimary || "";
    document.getElementById("hp-cta-secondary").value = h.ctaSecondary || "";
    document.getElementById("hp-cup-kicker").value = h.cupKicker || "";
    document.getElementById("hp-cup-heading").value = h.cupHeading || "";
    document.getElementById("hp-cup-desc").value = h.cupDesc || "";
    document.getElementById("hp-collage-kicker").value = h.collageKicker || "";
    document.getElementById("hp-collage-year").value = h.collageYear || "";
    document.getElementById("hp-footer-tagline").value = h.footerTagline || "";
    document.getElementById("hp-footer-copy").value = h.footerCopy || "";
  }

  document.getElementById("adm-homepage-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    cms.homepage = {
      eyebrow: document.getElementById("hp-eyebrow").value.trim(),
      title: document.getElementById("hp-title").value.trim(),
      subtitle: document.getElementById("hp-subtitle").value.trim(),
      ctaPrimary: document.getElementById("hp-cta-primary").value.trim(),
      ctaSecondary: document.getElementById("hp-cta-secondary").value.trim(),
      cupKicker: document.getElementById("hp-cup-kicker").value.trim(),
      cupHeading: document.getElementById("hp-cup-heading").value.trim(),
      cupDesc: document.getElementById("hp-cup-desc").value.trim(),
      collageKicker: document.getElementById("hp-collage-kicker").value.trim(),
      collageYear: document.getElementById("hp-collage-year").value.trim(),
      footerTagline: document.getElementById("hp-footer-tagline").value.trim(),
      footerCopy: document.getElementById("hp-footer-copy").value.trim()
    };
    saveCMS("Homepage & Hero content updated!");
  });

  // ---------- 3. Menu & Products ----------
  const prodBody = document.getElementById("prod-table-body");
  const prodSearch = document.getElementById("prod-search");
  const prodCatFilter = document.getElementById("prod-cat-filter");

  function renderProductsTable() {
    if (!prodBody) return;
    const q = (prodSearch?.value || "").trim().toLowerCase();
    const cat = prodCatFilter?.value || "all";
    const filtered = cms.products.filter((p) => {
      const matchCat = cat === "all" || p.cat === cat;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.badge.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    prodBody.innerHTML = "";
    filtered.forEach((p) => {
      const tr = document.createElement("tr");

      const tdProd = document.createElement("td");
      const wrap = document.createElement("div");
      wrap.className = "adm-prod-cell";
      const img = document.createElement("img");
      img.src = p.img;
      img.alt = p.name;
      const info = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = p.name;
      const small = document.createElement("div");
      small.style.cssText = "font-size:0.76rem; color:var(--adm-muted);";
      small.textContent = p.shortDesc;
      info.appendChild(strong);
      info.appendChild(small);
      wrap.appendChild(img);
      wrap.appendChild(info);
      tdProd.appendChild(wrap);

      const tdCat = document.createElement("td");
      tdCat.textContent = p.cat;

      const tdBadge = document.createElement("td");
      tdBadge.textContent = p.badge;

      const tdPrice = document.createElement("td");
      tdPrice.style.fontWeight = "700";
      tdPrice.textContent = `\u09F3${p.price}`;

      const tdStatus = document.createElement("td");
      const statusBadge = document.createElement("span");
      statusBadge.className = `adm-badge ${p.available !== false ? "adm-badge-ok" : "adm-badge-off"}`;
      statusBadge.textContent = p.available !== false ? "Available" : "Sold Out";
      tdStatus.appendChild(statusBadge);

      const tdActions = document.createElement("td");
      const actWrap = document.createElement("div");
      actWrap.style.cssText = "display:flex; gap:0.4rem; flex-wrap:wrap;";

      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "adm-btn adm-btn-outline adm-btn-sm";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => openProductModal(p));

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "adm-btn adm-btn-outline adm-btn-sm";
      toggleBtn.textContent = p.available !== false ? "Mark Sold Out" : "Mark Available";
      toggleBtn.addEventListener("click", () => {
        p.available = p.available === false;
        saveCMS(`${p.name} marked ${p.available ? "Available" : "Sold Out"}!`);
        renderProductsTable();
      });

      const viewLink = document.createElement("a");
      viewLink.href = `product.html?item=${encodeURIComponent(p.slug)}`;
      viewLink.target = "_blank";
      viewLink.className = "adm-btn adm-btn-outline adm-btn-sm";
      viewLink.textContent = "View";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "adm-btn adm-btn-danger adm-btn-sm";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", () => {
        cms.products = cms.products.filter((item) => item.slug !== p.slug);
        saveCMS(`${p.name} removed from menu.`);
        renderProductsTable();
      });

      actWrap.appendChild(editBtn);
      actWrap.appendChild(toggleBtn);
      actWrap.appendChild(viewLink);
      actWrap.appendChild(delBtn);
      tdActions.appendChild(actWrap);

      tr.appendChild(tdProd);
      tr.appendChild(tdCat);
      tr.appendChild(tdBadge);
      tr.appendChild(tdPrice);
      tr.appendChild(tdStatus);
      tr.appendChild(tdActions);
      prodBody.appendChild(tr);
    });
  }

  prodSearch?.addEventListener("input", renderProductsTable);
  prodCatFilter?.addEventListener("change", renderProductsTable);

  // Product Modal
  const modalBackdrop = document.getElementById("prod-modal-backdrop");
  const modalForm = document.getElementById("prod-modal-form");

  function openProductModal(product) {
    document.getElementById("prod-modal-title").textContent = product ? `Edit ${product.name}` : "Add New Product";
    document.getElementById("pm-slug").value = product ? product.slug : "";
    document.getElementById("pm-name").value = product ? product.name : "";
    document.getElementById("pm-cat").value = product ? product.cat : "Drinks";
    document.getElementById("pm-badge").value = product ? product.badge : "House Special";
    document.getElementById("pm-price").value = product ? product.price : 250;
    document.getElementById("pm-img").value = product ? product.img : "images/spotlight-velvet-espresso.jpg";
    document.getElementById("pm-alt-img").value = product ? (product.altImg || "") : "";
    document.getElementById("pm-short").value = product ? product.shortDesc : "";
    document.getElementById("pm-desc").value = product ? product.desc : "";
    document.getElementById("pm-ingredients").value = product ? (product.ingredients || "") : "";
    document.getElementById("pm-portion").value = product ? (product.portion || "") : "";
    document.getElementById("pm-pairing").value = product ? (product.pairing || "") : "";
    document.getElementById("pm-available").value = product && product.available === false ? "false" : "true";
    modalBackdrop.hidden = false;
  }

  function closeProductModal() {
    modalBackdrop.hidden = true;
  }

  document.getElementById("prod-add-btn")?.addEventListener("click", () => openProductModal(null));
  document.getElementById("prod-modal-close")?.addEventListener("click", closeProductModal);
  document.getElementById("pm-cancel")?.addEventListener("click", closeProductModal);

  modalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const existingSlug = document.getElementById("pm-slug").value.trim();
    const name = document.getElementById("pm-name").value.trim();
    const slug = existingSlug || name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `item-${Date.now()}`;
    const nextItem = {
      slug,
      name,
      cat: document.getElementById("pm-cat").value,
      badge: document.getElementById("pm-badge").value.trim() || "Featured",
      price: Number(document.getElementById("pm-price").value) || 200,
      img: document.getElementById("pm-img").value.trim(),
      altImg: document.getElementById("pm-alt-img").value.trim() || document.getElementById("pm-img").value.trim(),
      shortDesc: document.getElementById("pm-short").value.trim(),
      desc: document.getElementById("pm-desc").value.trim(),
      ingredients: document.getElementById("pm-ingredients").value.trim(),
      portion: document.getElementById("pm-portion").value.trim(),
      pairing: document.getElementById("pm-pairing").value.trim(),
      available: document.getElementById("pm-available").value === "true"
    };

    const idx = cms.products.findIndex((p) => p.slug === slug);
    if (idx >= 0) cms.products[idx] = nextItem;
    else cms.products.unshift(nextItem);

    closeProductModal();
    saveCMS(`${name} saved!`);
    renderProductsTable();
    renderReviewProductFilter();
  });

  // ---------- 4. Special Offers ----------
  function renderOffersEditor() {
    document.getElementById("off-timer-label").value = cms.offerTimerLabel || "Offer Ends In";
    const grid = document.getElementById("off-cards-editor");
    grid.innerHTML = "";
    cms.offers.forEach((off, idx) => {
      const card = document.createElement("div");
      card.className = "adm-list-item";
      card.style.flexDirection = "column";
      card.style.alignItems = "stretch";

      const head = document.createElement("strong");
      head.textContent = `Deal #${idx + 1}`;
      card.appendChild(head);

      const fields = [
        { label: "Title", key: "title", type: "text", val: off.title },
        { label: "Discount Badge", key: "badge", type: "text", val: off.badge },
        { label: "Offer Price (\u09F3)", key: "price", type: "number", val: off.price },
        { label: "Old Price (\u09F3)", key: "oldPrice", type: "number", val: off.oldPrice },
        { label: "Image URL", key: "img", type: "text", val: off.img }
      ];

      fields.forEach((f) => {
        const wrap = document.createElement("div");
        wrap.className = "adm-field";
        wrap.style.marginBottom = "0.55rem";
        const lbl = document.createElement("label");
        lbl.textContent = f.label;
        const inp = document.createElement("input");
        inp.type = f.type;
        inp.value = f.val;
        inp.dataset.offerIdx = String(idx);
        inp.dataset.offerKey = f.key;
        wrap.appendChild(lbl);
        wrap.appendChild(inp);
        card.appendChild(wrap);
      });

      const visWrap = document.createElement("label");
      visWrap.style.cssText = "display:inline-flex; align-items:center; gap:0.45rem; font-size:0.84rem; font-weight:600; cursor:pointer;";
      const chk = document.createElement("input");
      chk.type = "checkbox";
      chk.checked = off.visible !== false;
      chk.dataset.offerIdx = String(idx);
      chk.dataset.offerKey = "visible";
      visWrap.appendChild(chk);
      visWrap.appendChild(document.createTextNode("Show on Website"));
      card.appendChild(visWrap);

      grid.appendChild(card);
    });
  }

  document.getElementById("off-reset-timer")?.addEventListener("click", () => {
    const hrs = Math.max(1, Number(document.getElementById("off-timer-hours").value || 14));
    const end = Date.now() + hrs * 3600 * 1000;
    try { localStorage.setItem(COUNTDOWN_KEY, String(end)); } catch {}
    cms.offerTimerLabel = document.getElementById("off-timer-label").value.trim() || "Offer Ends In";
    saveCMS(`Countdown reset to ${hrs} hours!`);
  });

  document.getElementById("off-save-all")?.addEventListener("click", () => {
    cms.offerTimerLabel = document.getElementById("off-timer-label").value.trim() || "Offer Ends In";
    document.querySelectorAll("#off-cards-editor [data-offer-idx]").forEach((el) => {
      const idx = Number(el.dataset.offerIdx);
      const key = el.dataset.offerKey;
      if (!cms.offers[idx]) return;
      if (key === "visible") cms.offers[idx].visible = el.checked;
      else if (key === "price" || key === "oldPrice") cms.offers[idx][key] = Number(el.value) || 0;
      else cms.offers[idx][key] = el.value.trim();
    });
    saveCMS("All 6 Special Offers saved!");
  });

  // ---------- 5. Orders ----------
  function renderOrders() {
    const list = document.getElementById("ord-list");
    const orders = readJSON(ORDERS_KEY, []);
    list.innerHTML = "";
    if (!orders.length) {
      const empty = document.createElement("div");
      empty.className = "adm-empty";
      empty.textContent = "No orders yet. Click '+ Add Walk-In Order' or place an order from the website's Order Tray.";
      list.appendChild(empty);
      return;
    }
    orders.forEach((ord, idx) => {
      const item = document.createElement("div");
      item.className = "adm-list-item";

      const left = document.createElement("div");
      const h = document.createElement("strong");
      h.textContent = `${ord.id} — \u09F3${Math.round(ord.total || 0)}`;
      const itemsText = document.createElement("div");
      itemsText.style.cssText = "font-size:0.84rem; margin-top:0.25rem;";
      itemsText.textContent = (ord.items || []).map((i) => `${i.name} × ${i.qty} (\u09F3${Math.round(i.price * i.qty)})`).join(" • ");
      const time = document.createElement("div");
      time.style.cssText = "font-size:0.75rem; color:var(--adm-muted); margin-top:0.2rem;";
      time.textContent = new Date(ord.createdAt || Date.now()).toLocaleString();
      left.appendChild(h);
      left.appendChild(itemsText);
      left.appendChild(time);

      const right = document.createElement("div");
      right.style.cssText = "display:flex; gap:0.5rem; align-items:center;";
      const sel = document.createElement("select");
      sel.style.cssText = "padding:0.4rem 0.65rem; border-radius:9px; border:1.5px solid var(--adm-border); font-size:0.82rem; font-weight:600;";
      ["Pending", "Preparing", "Ready", "Completed", "Cancelled"].forEach((st) => {
        const opt = document.createElement("option");
        opt.value = st;
        opt.textContent = st;
        if ((ord.status || "Pending") === st) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.addEventListener("change", () => {
        orders[idx].status = sel.value;
        try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
        showToast(`Order ${ord.id} marked ${sel.value}`);
        refreshCounts();
        renderOverview();
      });

      const del = document.createElement("button");
      del.type = "button";
      del.className = "adm-btn adm-btn-danger adm-btn-sm";
      del.textContent = "Remove";
      del.addEventListener("click", () => {
        orders.splice(idx, 1);
        try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
        renderOrders();
        refreshCounts();
        renderOverview();
      });

      right.appendChild(sel);
      right.appendChild(del);
      item.appendChild(left);
      item.appendChild(right);
      list.appendChild(item);
    });
  }

  document.getElementById("ord-add-sample")?.addEventListener("click", () => {
    const orders = readJSON(ORDERS_KEY, []);
    const newOrder = {
      id: `CB-${String(Math.floor(1000 + Math.random() * 9000))}`,
      items: [
        { id: "latte", name: "Latte", price: 320, qty: 1 },
        { id: "croissant", name: "Croissant", price: 240, qty: 1 }
      ],
      total: 560,
      status: "Pending",
      createdAt: new Date().toISOString()
    };
    orders.unshift(newOrder);
    try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
    showToast(`Walk-in order ${newOrder.id} created!`);
    renderOrders();
    refreshCounts();
    renderOverview();
  });

  document.getElementById("ord-clear-done")?.addEventListener("click", () => {
    const orders = readJSON(ORDERS_KEY, []).filter((o) => o.status !== "Completed" && o.status !== "Cancelled");
    try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
    showToast("Completed & cancelled orders cleared.");
    renderOrders();
    refreshCounts();
    renderOverview();
  });

  // ---------- 6. Reviews Moderation ----------
  const revFilter = document.getElementById("rev-prod-filter");

  function renderReviewProductFilter() {
    if (!revFilter) return;
    const prev = revFilter.value;
    revFilter.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "All Products";
    revFilter.appendChild(allOpt);
    cms.products.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.slug;
      opt.textContent = p.name;
      revFilter.appendChild(opt);
    });
    revFilter.value = prev || "all";
  }

  function renderReviews() {
    const list = document.getElementById("rev-list");
    const filterSlug = revFilter?.value || "all";
    const all = getAllProductReviews().filter((r) => filterSlug === "all" || r.slug === filterSlug);
    list.innerHTML = "";
    if (!all.length) {
      const empty = document.createElement("div");
      empty.className = "adm-empty";
      empty.textContent = "No user-submitted reviews found yet. Reviews submitted on product.html will appear here.";
      list.appendChild(empty);
      return;
    }
    all.forEach((rev) => {
      const row = document.createElement("div");
      row.className = "adm-list-item";

      const left = document.createElement("div");
      const top = document.createElement("strong");
      top.textContent = `${rev.name} • ${rev.productName} (${"\u2605".repeat(Number(rev.stars || 5))})`;
      const text = document.createElement("p");
      text.style.cssText = "margin:0.28rem 0 0; font-size:0.86rem; color:var(--adm-muted);";
      text.textContent = rev.text;
      left.appendChild(top);
      left.appendChild(text);

      const del = document.createElement("button");
      del.type = "button";
      del.className = "adm-btn adm-btn-danger adm-btn-sm";
      del.textContent = "Delete";
      del.addEventListener("click", () => {
        const key = `coffeebilash_reviews_${rev.slug}`;
        const arr = readJSON(key, []);
        arr.splice(rev.index, 1);
        try { localStorage.setItem(key, JSON.stringify(arr)); } catch {}
        showToast("Review deleted.");
        renderReviews();
        refreshCounts();
      });

      row.appendChild(left);
      row.appendChild(del);
      list.appendChild(row);
    });
  }

  revFilter?.addEventListener("change", renderReviews);

  // ---------- 7. Branches & Contact ----------
  function renderBranchesForm() {
    const c = cms.contact;
    document.getElementById("ct-phone").value = c.phone || "";
    document.getElementById("ct-email").value = c.email || "";
    document.getElementById("ct-address").value = c.address || "";
    document.getElementById("ct-hours").value = c.hours || "";
    document.getElementById("soc-fb").value = c.facebook || "";
    document.getElementById("soc-wa").value = c.whatsapp || "";
    document.getElementById("soc-ig").value = c.instagram || "";

    const grid = document.getElementById("br-editor-grid");
    grid.innerHTML = "";
    cms.branches.forEach((b, idx) => {
      const card = document.createElement("div");
      card.className = "adm-list-item";
      card.style.flexDirection = "column";
      card.style.alignItems = "stretch";
      const h = document.createElement("strong");
      h.textContent = b.name;
      card.appendChild(h);

      [
        { label: "Branch Name", key: "name", val: b.name },
        { label: "Address", key: "address", val: b.address },
        { label: "Phone", key: "phone", val: b.phone },
        { label: "Hours", key: "hours", val: b.hours }
      ].forEach((f) => {
        const wrap = document.createElement("div");
        wrap.className = "adm-field";
        wrap.style.marginBottom = "0.5rem";
        const lbl = document.createElement("label");
        lbl.textContent = f.label;
        const inp = document.createElement("input");
        inp.type = "text";
        inp.value = f.val;
        inp.dataset.brIdx = String(idx);
        inp.dataset.brKey = f.key;
        wrap.appendChild(lbl);
        wrap.appendChild(inp);
        card.appendChild(wrap);
      });
      grid.appendChild(card);
    });
  }

  document.getElementById("adm-contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    cms.contact = {
      phone: document.getElementById("ct-phone").value.trim(),
      email: document.getElementById("ct-email").value.trim(),
      address: document.getElementById("ct-address").value.trim(),
      hours: document.getElementById("ct-hours").value.trim(),
      facebook: document.getElementById("soc-fb").value.trim(),
      whatsapp: document.getElementById("soc-wa").value.trim(),
      instagram: document.getElementById("soc-ig").value.trim()
    };
    document.querySelectorAll("#br-editor-grid [data-br-idx]").forEach((inp) => {
      const idx = Number(inp.dataset.brIdx);
      const key = inp.dataset.brKey;
      if (cms.branches[idx]) cms.branches[idx][key] = inp.value.trim();
    });
    saveCMS("Contact, Social Links & Branches updated!");
  });

  // ---------- 8. Inbox & Members ----------
  function renderInbox() {
    const msgList = document.getElementById("inb-messages-list");
    const msgs = readJSON(MESSAGES_KEY, []);
    msgList.innerHTML = "";
    if (!msgs.length) {
      const e = document.createElement("div");
      e.className = "adm-empty";
      e.textContent = "No contact form messages yet.";
      msgList.appendChild(e);
    } else {
      msgs.forEach((m, idx) => {
        const item = document.createElement("div");
        item.className = "adm-list-item";
        const left = document.createElement("div");
        const title = document.createElement("strong");
        title.textContent = `${m.name || "Guest"} (${m.email || "No email"})`;
        const body = document.createElement("p");
        body.style.cssText = "margin:0.28rem 0 0; font-size:0.85rem; color:var(--adm-muted);";
        body.textContent = m.message || "";
        left.appendChild(title);
        left.appendChild(body);

        const del = document.createElement("button");
        del.type = "button";
        del.className = "adm-btn adm-btn-danger adm-btn-sm";
        del.textContent = "Delete";
        del.addEventListener("click", () => {
          msgs.splice(idx, 1);
          try { localStorage.setItem(MESSAGES_KEY, JSON.stringify(msgs)); } catch {}
          renderInbox();
          refreshCounts();
        });
        item.appendChild(left);
        item.appendChild(del);
        msgList.appendChild(item);
      });
    }

    const newsList = document.getElementById("inb-newsletter-list");
    const subs = readJSON(NEWSLETTER_KEY, []);
    newsList.innerHTML = "";
    if (!subs.length) {
      const e = document.createElement("div");
      e.className = "adm-empty";
      e.textContent = "No newsletter subscribers yet.";
      newsList.appendChild(e);
    } else {
      subs.forEach((s) => {
        const row = document.createElement("div");
        row.className = "adm-list-item";
        const strong = document.createElement("strong");
        strong.textContent = s.email || s;
        row.appendChild(strong);
        newsList.appendChild(row);
      });
    }

    const memList = document.getElementById("inb-members-list");
    const members = readJSON(USERS_KEY, []);
    memList.innerHTML = "";
    if (!members.length) {
      const e = document.createElement("div");
      e.className = "adm-empty";
      e.textContent = "No registered accounts yet.";
      memList.appendChild(e);
    } else {
      members.forEach((u) => {
        const row = document.createElement("div");
        row.className = "adm-list-item";
        const strong = document.createElement("strong");
        strong.textContent = `${u.name || "Member"} — ${u.email}`;
        row.appendChild(strong);
        memList.appendChild(row);
      });
    }
  }

  document.getElementById("inb-clear-msgs")?.addEventListener("click", () => {
    try { localStorage.setItem(MESSAGES_KEY, "[]"); } catch {}
    renderInbox();
    refreshCounts();
    showToast("All contact messages cleared.");
  });

  // ---------- 9. Theme & Settings ----------
  function renderSettings() {
    document.querySelectorAll("#set-color-swatches .adm-swatch").forEach((sw) => {
      sw.classList.toggle("active", sw.dataset.color === cms.theme.primary);
    });
  }

  document.querySelectorAll("#set-color-swatches .adm-swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      cms.theme = { primary: sw.dataset.color, primaryDark: sw.dataset.dark };
      renderSettings();
      saveCMS("Brand accent color updated!");
    });
  });

  document.getElementById("adm-pass-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("set-new-pass").value.trim();
    if (val.length < 6) return;
    try { localStorage.setItem(PASS_KEY, val); } catch {}
    e.target.reset();
    showToast("Admin passcode updated!");
  });

  document.getElementById("set-export-json")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `coffeebilash-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("CMS backup downloaded!");
  });

  document.getElementById("set-import-json")?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result || "{}"));
        if (imported && typeof imported === "object") {
          cms = { ...createDefaultCMS(), ...imported };
          saveCMS("CMS backup restored!");
          initDashboardUI();
        }
      } catch {
        showToast("Invalid JSON backup file.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("set-reset-all")?.addEventListener("click", () => {
    cms = createDefaultCMS();
    try { localStorage.removeItem(CMS_KEY); } catch {}
    initDashboardUI();
    showToast("All website overrides reset to default.");
  });

  // ---------- Init Dashboard ----------
  function initDashboardUI() {
    refreshCounts();
    renderOverview();
    renderHomepageForm();
    renderProductsTable();
    renderOffersEditor();
    renderOrders();
    renderReviewProductFilter();
    renderReviews();
    renderBranchesForm();
    renderInbox();
    renderSettings();
  }

  let isAuthed = false;
  try { isAuthed = sessionStorage.getItem(AUTH_SESSION_KEY) === "1"; } catch { isAuthed = false; }
  setLoggedIn(isAuthed);
})();
