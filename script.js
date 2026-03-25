document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        alert("Scrolling to section...");
    });
});