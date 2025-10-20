let slideIndex = 1;
showSlides(slideIndex);


function plusSlides(n) {
  showSlides(slideIndex += n);
}

function showSlides(n) {
  let i;
  const slides = document.getElementsByClassName("slide");


  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }


  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }


  slides[slideIndex - 1].style.display = "block";
}

let autoplayInterval = setInterval(function() {
  console.log('Autoplay triggered');
  plusSlides(1);
}, 5000);

const slidesContainer = document.querySelector('.slides');
slidesContainer.addEventListener('mouseover', function() {
  clearInterval(autoplayInterval);
});

slidesContainer.addEventListener('mouseout', function() {
  autoplayInterval = setInterval(function() {
    plusSlides(1);
  }, 5000);
});

const galleryContainer = document.querySelector('.gallery-container');
const galleryList = document.querySelector('.gallery-list');
const galleryModal = document.querySelector('.gallery-modal');

const modalImage = document.querySelector('.gallery-modal img');
const modalCaption = document.querySelector('.gallery-modal-caption');
const modalClose = document.querySelector('.gallery-modal-close');

function showModal(index) {
  galleryModal.style.display = 'flex'
}
