
// Mobile Navigation Menu

const menuToggle = document.getElementById("menu-toggle");
const closeMenu = document.getElementById("close-menu");
const mobileMenu = document.getElementById("mobile-menu");

function openMenu() {
    mobileMenu.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
    mobileMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

menuToggle.addEventListener("click", openMenu);
closeMenu.addEventListener("click", closeMobileMenu);

// Close menu after selecting a navigation link

document.querySelectorAll(".mobile-menu-content a").forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});

// Close menu using Escape key

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMobileMenu();
    }
});
