// Tailwind configuration
tailwind.config = {
  theme: {
    extend: {
      colors: {
        charcoal: "#222831",
        "almost-white": "#EEEEEE",
        "accent-yellow": "#FFD369",
        "muted-navy": "#393E46",
      },
    },
  },
};

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});



// Add hover effect for cards
const cards = document.querySelectorAll(".card-hover");
cards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});
