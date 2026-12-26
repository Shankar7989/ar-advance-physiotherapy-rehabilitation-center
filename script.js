const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && !event.target.classList.contains("button")) {
      menuToggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

const year = document.querySelector("#current-year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}

const patientReviews = [];
const reviewTrack = document.querySelector("[data-review-track]");
const reviewEmptyState = document.querySelector("[data-review-empty]");

if (reviewTrack) {
  const reviews = patientReviews
    .filter((review) => typeof review.name === "string" && typeof review.text === "string" && review.name.trim() && review.text.trim())
    .slice(0, 40);

  if (reviews.length > 0) {
    const createReviewGroup = () => {
      const group = document.createElement("div");
      group.className = "review-group";
      group.setAttribute("role", "list");

      reviews.forEach((review) => {
        const card = document.createElement("article");
        card.className = "review-card";
        card.setAttribute("role", "listitem");

        const quote = document.createElement("blockquote");
        quote.textContent = review.text;

        const author = document.createElement("cite");
        author.textContent = review.name;

        card.append(quote, author);
        group.append(card);
      });

      return group;
    };

    const firstGroup = createReviewGroup();
    const secondGroup = createReviewGroup();
    secondGroup.setAttribute("aria-hidden", "true");
    reviewTrack.classList.add("has-reviews");
    reviewTrack.append(firstGroup, secondGroup);
    if (reviewEmptyState) {
      reviewEmptyState.hidden = true;
    }
  }
}
