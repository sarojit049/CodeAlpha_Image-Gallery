let images = document.querySelectorAll(".gallery img");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightboxImg");
let currentIndex = 0;

// Open image
function openImg(img){
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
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