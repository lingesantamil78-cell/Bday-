let current = 1;

function showSlide(n) {
  document.querySelectorAll(".slide").forEach(s => s.classList.remove("active"));
  document.getElementById("slide" + n).classList.add("active");
  current = n;
}

function nextSlide() {
  if (current < 4) {
    showSlide(current + 1);
  }
}

function noClicked() {
  document.getElementById("msg").innerHTML =
    "Ayy 😭 no option allowed... you are already my best friend forever 🩷";
}