const items = document.querySelectorAll('.item');

function animateItems() {
    items.forEach((item, index) => {
        item.classList.remove('move1','move2','move3','move4','move5','move6');
        item.classList.add('move' + (index + 1));
    });
}

animateItems();

setInterval(() => {
    const carousel = document.getElementById('carousel');
    carousel.appendChild(carousel.firstElementChild);
    animateItems();
}, 2500);