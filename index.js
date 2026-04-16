let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  const slides = document.querySelectorAll(".slide");
  const wrapper = document.querySelector(".slide-wrapper");

  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  
  // Calculate the new position for the wrapper
  const newTransformValue = -(slideIndex - 1) * 100 + "%";
  wrapper.style.transform = `translateX(${newTransformValue})`;
}
