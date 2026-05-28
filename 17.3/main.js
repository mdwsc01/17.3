const modal = document.getElementById("my-modal");
const openBtn = document.getElementById("open-btn");
const closeX = document.getElementById("close-x");

function openModal() {
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

openBtn.addEventListener("click", openModal);
closeX.addEventListener("click", closeModal);

window.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});
