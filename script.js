const openBtn = document.getElementById('openBtn');
const closeBtn = document.getElementById('closeBtn');
const indexPage = document.getElementById('indexPage');
const cardOverlay = document.getElementById('cardOverlay');
const bgMusic = document.getElementById('bgMusic');

openBtn.addEventListener('click', () => {
    indexPage.style.display = 'none';
    cardOverlay.style.display = 'flex';
    // Play music on user interaction for autoplay compatibility
    if (bgMusic.paused) {
        bgMusic.play();
    }
});

closeBtn.addEventListener('click', () => {
    cardOverlay.style.display = 'none';
    indexPage.style.display = 'flex';
});
