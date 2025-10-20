function moveCarousel(sectionId, direction) {
    const carousel = document.querySelector(`#${sectionId} .carousel-inner`);
    const items = carousel.querySelectorAll('.carousel-item');
    let activeIndex = [...items].findIndex(item => item.classList.contains('active'));

    items[activeIndex].classList.remove('active');
    activeIndex += direction;

    if (activeIndex < 0) {
        activeIndex = items.length - 1;
    } else if (activeIndex >= items.length) {
        activeIndex = 0;
    }

    items[activeIndex].classList.add('active');
    carousel.style.transform = `translateX(-${activeIndex * 100}%)`;
}
