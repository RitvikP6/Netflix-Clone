// Smooth Scrolling for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Carousel Functionality
let scrollAmount = 0;
const movieContainer = document.querySelector(".movies");
function scrollMovies(direction) {
    if (direction === "right") scrollAmount += 200;
    else scrollAmount -= 200;
    movieContainer.scrollLeft = scrollAmount;
}
