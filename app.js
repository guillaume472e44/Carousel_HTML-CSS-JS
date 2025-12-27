const catsCards = [...document.querySelectorAll(".cat_card")];
const chevronBtns = [
  document.querySelector("#left-btn"),
  document.querySelector("#right-btn"),
];

chevronBtns.forEach((btn) => btn.addEventListener("click", handleClick));

let spamLock = false;

function handleClick(e) {
  if (spamLock) {
    return;
  }
  spamLock = true;
  const side = e.target.getAttribute("data-side");
  const activeCardIndex = catsCards.findIndex((card) =>
    card.classList.contains("active")
  );

  let nextCardIndex;
  if (side === "Right") {
    nextCardIndex =
      activeCardIndex + 1 > catsCards.length - 1 ? 0 : activeCardIndex + 1;
  } else {
    nextCardIndex =
      activeCardIndex - 1 < 0 ? catsCards.length - 1 : activeCardIndex - 1;
  }

  catsCards[activeCardIndex].classList.add(`moveTo${side}Out`);
  catsCards[nextCardIndex].classList.add(`moveTo${side}In`);
  catsCards[nextCardIndex].classList.add(`active`);

  setTimeout(() => {
    catsCards[activeCardIndex].classList.toggle("active");
    catsCards[activeCardIndex].classList.remove(`moveTo${side}Out`);
    catsCards[nextCardIndex].classList.remove(`moveTo${side}In`);
    spamLock = false;
  }, 600);
}
