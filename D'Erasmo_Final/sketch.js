function showImage() {

    let image = document.getElementById("secretImage");

    if (getComputedStyle(image).display === "none") {
image.style.display = "block";

    } 
    
    else {
image.style.display = "none";

    }
}