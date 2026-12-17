function toggleCartStatus() {
  const cartWrapper = document.querySelector(".cart-wrapper");
  const cartEmptyBadge = document.querySelector("[data-cart-empty]");
  const orderFormBox = document.querySelector("#order-form-box");

  if (!cartWrapper) return;

  if (cartWrapper.children.length > 0) {
    if (cartEmptyBadge) {
      cartEmptyBadge.classList.add("none");
    }
    if (orderFormBox) {
      orderFormBox.classList.remove("none");
    }
  } else {
    if (cartEmptyBadge) {
      cartEmptyBadge.classList.remove("none");
    }
    if (orderFormBox) {
      orderFormBox.classList.add("none");
    }
  }
}
