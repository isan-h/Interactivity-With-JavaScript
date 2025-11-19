window.onload = function () {
    const images = document.querySelectorAll(".gallery img");

    images.forEach(img => {
        img.setAttribute("tabindex", "0");

        img.addEventListener("mouseover", showPreview);
        img.addEventListener("mouseout", clearPreview);

        img.addEventListener("focus", showPreview);
        img.addEventListener("blur", clearPreview);
    });
};

function showPreview(event) {
    const preview = document.getElementById("display-area");
    const text = document.getElementById("display-text");

    preview.style.backgroundImage = `url('${event.target.src}')`;
    text.textContent = event.target.alt;
}

function clearPreview() {
    const preview = document.getElementById("display-area");
    const text = document.getElementById("display-text");

    preview.style.backgroundImage = "none";
    text.textContent = "Hover or focus an image to preview it";
}
