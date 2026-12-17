window.addEventListener("click", function (event) {
  if (
    event.target.dataset.action === "plus" ||
    event.target.dataset.action === "minus"
  ) {
    const counterWrapper = event.target.closest(".counter-wrapper");
    const counter = counterWrapper.querySelector("[data-counter]");

    if (event.target.dataset.action === "plus") {
      counter.innerText = ++counter.innerText;
    }

    if (event.target.dataset.action === "minus") {
      if (+counter.innerText > 1) {
        counter.innerText = --counter.innerText;
      } else if (
        event.target.closest(".cart-wrapper") &&
        parseInt(counter.innerText, 10) === 1
      ) {
        event.target.closest(".cart-item").remove();

        const cartWrapper = document.querySelector(".cart-wrapper");
        const cartEmpty = document.querySelector(".cart-empty");
        if (cartWrapper && cartEmpty && cartWrapper.children.length === 0) {
          cartEmpty.style.display = "";
        }
      }
    }
  }
});
