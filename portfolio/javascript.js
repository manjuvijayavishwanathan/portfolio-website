let currentIndex = 0;

function moveGallery(direction) {

    const track = document.getElementById("galleryTrack");
    const images = track.querySelectorAll("img");

    currentIndex += direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    track.style.transform =
        "translateX(-" + (currentIndex * 100) + "%)";
}