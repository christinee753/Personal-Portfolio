
// =========================
// LIGHT AND DARK MODE
// =========================

const themeToggle = document.getElementById("theme-toggle");

// Check for a previously selected theme
const savedTheme = localStorage.getItem("theme");

// Apply the saved theme when the page loads
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
} else {
    document.body.classList.remove("light-mode");
}

// Change the theme when the button is clicked
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("light-mode");

    // Save the selected theme
    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
});
