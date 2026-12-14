
/* ========================================
   MINAXI CAKE HOUSE - WEBSITE SETTINGS
======================================== */

const SITE_PHONE = "918780701107";
const SITE_PHONE_DISPLAY = "+91 87807 01107";

const SITE_ADDRESS =
  "2213/1 Bauani Pole, Raipur Chakla, Near Dwarkadhish Temple, Ahmedabad, Gujarat - 380001";

const SITE_INSTAGRAM = "https://www.instagram.com/minaxishah95248/";
const SITE_INSTAGRAM_ID = "@minaxishah95248";

const SITE_FOUNDERS = "Krrish & Sujal";

const SITE_ORDER_NOTICE = "Please Order One Day Before";

const REVIEWS_SUPABASE_URL = "https://esekftumalxuivblsnpw.supabase.co";
const REVIEWS_SUPABASE_ANON_KEY = "sb_publishable_5f7tWCoVAccKTtUvizxn5g_lJH7Of9L";


/* ========================================
   GLOBAL BRAND STYLING
======================================== */

const brandFont = document.createElement("link");
brandFont.rel = "stylesheet";
brandFont.href =
  "https://fonts.googleapis.com/css2?family=Allura&display=swap";

document.head.appendChild(brandFont);

const brandStyle = document.createElement("style");

brandStyle.textContent = `
  .order-notice-bar {
    width: 100%;
    padding: 11px 15px;
    box-sizing: border-box;
    text-align: center;
    background: #402b26;
    color: #fff7ed;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
  }

  .founder-signature {
    font-family: 'Allura', cursive;
    font-size: 32px;
    color: #bd8583;
    font-weight: 400;
    line-height: 1.3;
  }

  .founder-caption {
    font-size: 10px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: #b5a49c;
  }

  .footer-instagram {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: #bd8583;
    text-decoration: none;
    margin-top: 12px;
    font-size: 13px;
    transition: 0.3s;
  }

  .footer-instagram:hover {
    color: #ffffff;
  }

  .footer-founders {
    margin-top: 22px;
  }

  .js-phone {
    text-decoration: none;
  }

  @media(max-width: 600px) {
    .order-notice-bar {
      font-size: 9px;
      letter-spacing: 1.3px;
    }
  }
`;

document.head.appendChild(brandStyle);


/* ========================================
   GLOBAL ORDER ANNOUNCEMENT
======================================== */

const orderNotice = document.createElement("div");

orderNotice.className = "order-notice-bar";
orderNotice.textContent = "♡ " + SITE_ORDER_NOTICE + " ♡";

document.body.prepend(orderNotice);


/* ========================================
   WEBSITE NAVIGATION
======================================== */

const navItems = [
  ["Home", "index.html"],
  ["About Us", "about.html"],
  ["Our Cakes", "cakes.html"],
  ["Gallery", "gallery.html"],
  ["Blog", "blog.html"],
  ["Contact", "contact.html"],
  ["FAQs", "faq.html"]
];

const current =
  location.pathname.split("/").pop() || "index.html";

const header = document.getElementById("site-header");

if (header) {
  header.innerHTML = `
    <header class="site-header">

      <a class="brand" href="index.html">
        <img src="./minaxi-logo-small.png" alt="Minaxi Cake House">
        <span>
          <strong>Minaxi Cake House</strong>
          <small>BAKED WITH LOVE</small>
        </span>
      </a>

      <button class="menu-toggle"
        aria-label="Toggle navigation"
        aria-expanded="false">
        ☰
      </button>

      <nav class="nav">
        ${navItems.map(([label, url]) => `
          <a href="${url}"
             class="${current === url ? "active" : ""}">
            ${label}
          </a>
        `).join("")}

        <a class="nav-cta" href="custom-orders.html">
          Order a cake ↗
        </a>
      </nav>

    </header>
  `;

  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".nav");

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");

    const isOpen = nav.classList.contains("open");

    toggle.setAttribute("aria-expanded", isOpen);
    toggle.textContent = isOpen ? "×" : "☰";
  });
}


/* ========================================
   WEBSITE FOOTER
======================================== */

const footer = document.getElementById("site-footer");

if (footer) {
  footer.innerHTML = `
    <footer class="site-footer">

      <div class="footer-top">

        <div class="footer-brand">

          <strong>Minaxi Cake House</strong>

          <p>
            Where every cake tells a sweet story.
            Handcrafted sweetness for your happiest moments.
          </p>

          <div class="footer-founders">

            <div class="founder-caption">
              PROUDLY CREATED BY
            </div>

            <div class="founder-signature">
              ${SITE_FOUNDERS}
            </div>

            <div class="founder-caption">
              FOUNDERS OF MINAXI CAKE HOUSE
            </div>

          </div>

        </div>

        <div>
          <h4>EXPLORE</h4>

          <div class="footer-links">
            <a href="about.html">Our story</a>
            <a href="cakes.html">Our cakes</a>
            <a href="birthday-cake-ahmedabad.html">Birthday cakes</a>
            <a href="photo-cake-ahmedabad.html">Photo cakes</a>
            <a href="eggless-cake-shop-ahmedabad.html">Eggless cakes</a>
            <a href="fresh-cake-shop-ahmedabad.html">Fresh cakes</a>
            <a href="gallery.html">Cake gallery</a>
            <a href="blog.html">Blog</a>
            <a href="faq.html">FAQs</a>
            <a href="contact.html">Contact us</a>
          </div>
        </div>

        <div class="footer-contact">

          <h4>GET IN TOUCH</h4>

          <p>
            <a href="https://wa.me/${SITE_PHONE}"
               target="_blank"
               rel="noopener">
              ${SITE_PHONE_DISPLAY}
            </a>
          </p>

          <p>${SITE_ADDRESS}</p>

          <a href="https://wa.me/${SITE_PHONE}"
             target="_blank"
             rel="noopener">
            WhatsApp us ↗
          </a>

          <a class="footer-instagram"
             href="${SITE_INSTAGRAM}"
             target="_blank"
             rel="noopener">
            Instagram: ${SITE_INSTAGRAM_ID} ↗
          </a>

        </div>

      </div>

      <div class="footer-bottom">

        <span>
          © ${new Date().getFullYear()} Minaxi Cake House.
          All rights reserved.
        </span>

        <span>Made with ♡ and a little sugar.</span>

      </div>

    </footer>
  `;
}


/* ========================================
   DISPLAY CONTACT DETAILS
======================================== */

document.querySelectorAll(".js-phone").forEach(el => {

  el.textContent = SITE_PHONE_DISPLAY;

  if (el.tagName === "A") {
    el.href = `https://wa.me/${SITE_PHONE}`;
    el.target = "_blank";
    el.rel = "noopener";
  }

});

document.querySelectorAll(".js-address").forEach(el => {
  el.textContent = SITE_ADDRESS;
});


/* ========================================
   WHATSAPP HELPER
======================================== */

function openWhatsApp(message) {

  const url =
    "https://wa.me/" +
    SITE_PHONE +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank");

}


/* ========================================
   CUSTOM CAKE ORDER FORM
======================================== */

const orderForm = document.getElementById("order-form");

if (orderForm) {

  orderForm.addEventListener("submit", function(e) {

    e.preventDefault();

    if (!orderForm.reportValidity()) return;

    const data = new FormData(orderForm);

    const fields = [
      ["name", "Name"],
      ["phone", "Contact number"],
      ["date", "Celebration date"],
      ["occasion", "Occasion"],
      ["servings", "Number of servings"],
      ["flavour", "Preferred flavour"],
      ["theme", "Theme / design"],
      ["budget", "Approximate budget"],
      ["inspiration", "Inspiration"]
    ];

    let message =
      "Hello Minaxi Cake House!\n\n" +
      "I would like to place a custom cake order.\n\n";

    fields.forEach(([key, label]) => {

      const value = (data.get(key) || "")
        .toString()
        .trim();

      if (value) {
        message += label + ": " + value + "\n";
      }

    });

    message += "\nThank you!";

    openWhatsApp(message);

  });

}


/* ========================================
   CONTACT US INQUIRY FORM
======================================== */

const contactForm =
  document.getElementById("contact-inquiry-form");

if (contactForm) {

  contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);

    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const inquiry = (data.get("inquiry") || "").toString().trim();
    const message = (data.get("message") || "").toString().trim();

    const whatsappMessage =
`Hello Minaxi Cake House!

I would like to make an enquiry.

Customer Name: ${name}
Customer Phone: ${phone}
Inquiry Type: ${inquiry}

Message:
${message}

Thank you!`;

    openWhatsApp(whatsappMessage);

  });

}


/* ========================================
   DIRECT WHATSAPP BUTTONS
======================================== */

document.querySelectorAll(".js-whatsapp").forEach(button => {

  button.addEventListener("click", function(e) {

    e.preventDefault();

    openWhatsApp(
      "Hello Minaxi Cake House! I would like to know more about your cakes."
    );

  });

});


/* ========================================
   INSTAGRAM BUTTONS
======================================== */

document.querySelectorAll(".js-instagram").forEach(button => {

  button.href = SITE_INSTAGRAM;
  button.target = "_blank";
  button.rel = "noopener";

});


/* ========================================
   OUR CAKES CATEGORY FILTER
======================================== */

const filterButtons = document.querySelectorAll(".filter");
const cakeCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(filterButton => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", isActive.toString());
    });

    cakeCards.forEach(card => {
      card.hidden =
        selectedFilter !== "all" &&
        card.dataset.category !== selectedFilter;
    });

  });

});


/* ========================================
   HOMEPAGE CUSTOMER REVIEWS
======================================== */

const reviewSection = document.getElementById("customer-reviews");

if (reviewSection) {
  const reviewSlides = reviewSection.querySelector(".review-slides");
  const reviewDots = reviewSection.querySelector(".review-dots");
  const previousReviewButton = reviewSection.querySelector("[data-review-prev]");
  const nextReviewButton = reviewSection.querySelector("[data-review-next]");
  const reviewForm = reviewSection.querySelector(".review-form");
  const reviewFeedback = reviewSection.querySelector(".review-feedback");
  const reviewStarButtons = Array.from(reviewSection.querySelectorAll(".review-star"));
  let customerReviews = [];
  let currentReviewIndex = 0;
  let selectedReviewRating = 0;

  function getReviewsEndpoint() {
    if (!REVIEWS_SUPABASE_URL || !REVIEWS_SUPABASE_ANON_KEY) {
      return null;
    }

    const projectUrl = REVIEWS_SUPABASE_URL
      .replace(/\/+$/, "")
      .replace(/\/rest\/v1$/, "");

    return `${projectUrl}/rest/v1/customer_reviews`;
  }

  function getReviewsRequestHeaders() {
    const headers = { apikey: REVIEWS_SUPABASE_ANON_KEY };

    if (REVIEWS_SUPABASE_ANON_KEY.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${REVIEWS_SUPABASE_ANON_KEY}`;
    }

    return headers;
  }

  function formatReviewDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? ""
      : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
  }

  function renderReviewSlider() {
    reviewSlides.replaceChildren();
    reviewDots.replaceChildren();

    if (!customerReviews.length) {
      const emptyState = document.createElement("p");
      emptyState.className = "review-empty";
      emptyState.textContent = "No reviews yet. Be the first to share yours!";
      reviewSlides.append(emptyState);
      previousReviewButton.hidden = true;
      nextReviewButton.hidden = true;
      return;
    }

    const review = customerReviews[currentReviewIndex];
    const slide = document.createElement("article");
    slide.className = "review-slide";

    const stars = document.createElement("div");
    stars.className = "review-card-stars";
    stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
    stars.textContent = `${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}`;

    const text = document.createElement("p");
    text.className = "review-slide-text";
    text.textContent = review.review;

    const byline = document.createElement("div");
    byline.className = "review-byline";

    const name = document.createElement("strong");
    name.textContent = review.name || "Customer";
    byline.append(name);

    const date = formatReviewDate(review.created_at);
    if (date) {
      const dateElement = document.createElement("span");
      dateElement.textContent = date;
      byline.append(dateElement);
    }

    slide.append(stars, text, byline);
    reviewSlides.append(slide);

    previousReviewButton.hidden = customerReviews.length < 2;
    nextReviewButton.hidden = customerReviews.length < 2;

    customerReviews.forEach((item, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-dot";
      dot.setAttribute("aria-label", `Show review ${index + 1}`);
      dot.setAttribute("aria-pressed", (index === currentReviewIndex).toString());
      dot.addEventListener("click", () => {
        currentReviewIndex = index;
        renderReviewSlider();
      });
      reviewDots.append(dot);
    });
  }

  async function loadCustomerReviews() {
    const endpoint = getReviewsEndpoint();
    if (!endpoint) {
      renderReviewSlider();
      return;
    }

    try {
      const response = await fetch(
        `${endpoint}?select=name,rating,review,created_at&approved=eq.true&order=created_at.desc&limit=20`,
        {
          headers: getReviewsRequestHeaders()
        }
      );

      if (!response.ok) {
        throw new Error(`Could not load reviews (${response.status}).`);
      }

      customerReviews = await response.json();
      currentReviewIndex = 0;
      renderReviewSlider();
    } catch (error) {
      reviewFeedback.textContent = error.message || "Unable to load reviews. Please try again later.";
      reviewFeedback.classList.add("review-error");
    }
  }

  function moveReview(direction) {
    currentReviewIndex =
      (currentReviewIndex + direction + customerReviews.length) % customerReviews.length;
    renderReviewSlider();
  }

  previousReviewButton.addEventListener("click", () => moveReview(-1));
  nextReviewButton.addEventListener("click", () => moveReview(1));

  reviewStarButtons.forEach(button => {
    button.addEventListener("click", () => {
      selectedReviewRating = Number(button.dataset.rating);

      reviewStarButtons.forEach(star => {
        const starRating = Number(star.dataset.rating);
        star.classList.toggle("selected", starRating <= selectedReviewRating);
        star.setAttribute("aria-pressed", (starRating === selectedReviewRating).toString());
      });
    });
  });

  reviewForm.addEventListener("submit", async event => {
    event.preventDefault();
    reviewFeedback.textContent = "";
    reviewFeedback.classList.remove("review-error");

    if (!reviewForm.reportValidity()) return;

    if (!selectedReviewRating) {
      reviewFeedback.textContent = "Please choose a star rating.";
      reviewFeedback.classList.add("review-error");
      return;
    }

    const endpoint = getReviewsEndpoint();
    if (!endpoint) {
      reviewFeedback.textContent = "Review submission is unavailable right now.";
      reviewFeedback.classList.add("review-error");
      return;
    }

    const submitButton = reviewForm.querySelector(".review-submit");
    submitButton.disabled = true;
    submitButton.textContent = "Submitting…";

    const newReview = {
      name: reviewForm.elements.name.value.trim() || null,
      rating: selectedReviewRating,
      review: reviewForm.elements.review.value.trim(),
      approved: true
    };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          ...getReviewsRequestHeaders(),
          "Content-Type": "application/json",
          Prefer: "return=minimal"
        },
        body: JSON.stringify(newReview)
      });

      if (!response.ok) {
        throw new Error(`Could not submit review (${response.status}).`);
      }

      newReview.created_at = new Date().toISOString();
      customerReviews.unshift(newReview);
      currentReviewIndex = 0;
      renderReviewSlider();
      reviewForm.reset();
      selectedReviewRating = 0;
      reviewStarButtons.forEach(star => {
        star.classList.remove("selected");
        star.setAttribute("aria-pressed", "false");
      });
      reviewFeedback.textContent = "Thank you! Your review is now on the website.";
    } catch (error) {
      reviewFeedback.textContent = error.message || "Unable to submit your review. Please try again.";
      reviewFeedback.classList.add("review-error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Submit review";
    }
  });

  renderReviewSlider();
  loadCustomerReviews();
}