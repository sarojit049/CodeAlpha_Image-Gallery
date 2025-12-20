let images = document.querySelectorAll(".gallery img");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightboxImg");
let currentIndex = 0;

// Open image
function openImg(img){
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
     visibleImages = [...images].filter(i => i.style.display !== "none");
    currentIndex=[...images].indexOf(img);
}

// Close image
function closeImg(){
    lightbox.style.display = "none";
}
// Next and Previous image
function nextImg(){
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
}
function prevImg(){
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
}
// Filter images by category
function filterImages(category, btn){
  document.querySelectorAll(".filter-btn")
    .forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  images.forEach(img => {
    img.style.display =
      category === "all" || img.dataset.category === category
      ? "block"
      : "none";
  });
}

// Dark Mode
function toggleDarkMode(){
  document.body.classList.toggle("dark");
  const btn = document.querySelector(".dark-toggle");
  btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}
// Event listeners keyboard navigation and click outside image to close
document.addEventListener("keydown", e => {
  if(lightbox.style.display === "flex"){
    if(e.key === "Escape") closeImg();
    if(e.key === "ArrowRight") nextImg();
    if(e.key === "ArrowLeft") prevImg();
  }
});
lightbox.addEventListener("click", e => {
  if(e.target === lightbox){
    closeImg();
  }
});