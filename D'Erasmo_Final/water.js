function showSouthern() {
    let image = document.getElementById("southernImage");

    if (getComputedStyle(image).display === "none") {
        image.style.display = "block";
    } else {
        image.style.display = "none";
    }
}

function showNorthern() {
    let image = document.getElementById("northernImage");

    if (getComputedStyle(image).display === "none") {
        image.style.display = "block";
    } else {
        image.style.display = "none";
    }
}