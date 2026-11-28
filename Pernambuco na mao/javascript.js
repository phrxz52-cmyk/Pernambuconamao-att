const cards = document.querySelectorAll(".card");

const permiteHover =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (permiteHover) {
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "scale(1.1)";
      card.style.boxShadow = "0 28px 84px rgba(18, 58, 80, 0.3)";
      card.style.zIndex = "1";

      cards.forEach((outroCard) => {
        outroCard.style.filter = outroCard === card ? "none" : "blur(3px)";
      });
    });

    card.addEventListener("mouseleave", () => {
      cards.forEach((outroCard) => {
        outroCard.style.transform = "scale(1)";
        outroCard.style.boxShadow = "";
        outroCard.style.zIndex = "";
        outroCard.style.filter = "";
      });
    });
  });
}