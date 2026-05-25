const images = [
    "images/kernel.png",
    "images/crixa.png",
    "images/orbit.png"
];

const container = document.getElementById("image-container");

images.forEach(image => {
    const img = document.createElement("img");

    img.src = image;

    img.width = 340;

    img.style.borderRadius = "20px";

    img.style.marginTop = "20px";

    container.appendChild(img);
});
