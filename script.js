function toggleTheme() {
    document.body.classList.toggle("light-mode");
}
const elements = document.querySelectorAll(".animate");

function revealOnScroll() {
    elements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();
function openCert(img) {
    document.getElementById("certModal").style.display = "flex";
    document.getElementById("certImg").src = img;
}

function closeCert() {
    document.getElementById("certModal").style.display = "none";
}
function openGallery() {
    document.getElementById("galleryModal").style.display = "flex";
}

function closeGallery() {
    document.getElementById("galleryModal").style.display = "none";
}