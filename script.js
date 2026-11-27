const bookCards = Array.from(document.querySelectorAll(".book-card"));
const searchInput = document.querySelector("#book-search");
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

let selectedCategory = "All";
let cartItems = 0;

function filterBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleBooks = 0;

  bookCards.forEach((card) => {
    const matchesTitle = card.dataset.title.toLowerCase().includes(searchTerm);
    const matchesCategory =
      selectedCategory === "All" || card.dataset.category === selectedCategory;
    const isVisible = matchesTitle && matchesCategory;

    card.hidden = !isVisible;
    if (isVisible) visibleBooks += 1;
  });

  resultsCount.textContent = `Showing ${visibleBooks} ${
    visibleBooks === 1 ? "book" : "books"
  }`;
  emptyState.hidden = visibleBooks !== 0;
}

searchInput.addEventListener("input", filterBooks);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.category;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    filterBooks();
  });
});

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = String(cartItems);
    cartLink.setAttribute(
      "aria-label",
      `Shopping cart, ${cartItems} ${cartItems === 1 ? "item" : "items"}`,
    );
    button.innerHTML = 'Added <span aria-hidden="true">✓</span>';
    button.setAttribute("aria-label", `${button.closest(".book-card").dataset.title} added to cart`);
    window.setTimeout(() => {
      button.innerHTML = 'Add to cart <span aria-hidden="true">+</span>';
      button.setAttribute(
        "aria-label",
        `Add ${button.closest(".book-card").dataset.title} to cart`,
      );
    }, 1400);
  });
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const name = new FormData(contactForm).get("name").trim();
  formFeedback.textContent = `Thanks, ${name}! Your message is ready. This demo form doesn't send email yet.`;
  contactForm.reset();
});

filterBooks();
