const modal = document.getElementById("nara-half-modal");
const openBtn = document.getElementById("nara-half-btn");
const closeBtn = modal.querySelector(".modal-close");

openBtn.addEventListener("click", function () {
  modal.showModal();
});

closeBtn.addEventListener("click", function () {
  modal.close();
});