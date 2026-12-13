// Minimal — form logic is now inside apply.html
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    var btn = document.getElementById("themeButton");
    if (document.body.classList.contains("dark-mode")) {
        if (btn) btn.textContent = "☀️";
        localStorage.setItem("smurfitTheme", "dark");
    } else {
        if (btn) btn.textContent = "🌙";
        localStorage.setItem("smurfitTheme", "light");
    }
}
document.addEventListener("DOMContentLoaded", function () {
    if (localStorage.getItem("smurfitTheme") === "dark") {
        document.body.classList.add("dark-mode");
        var tb = document.getElementById("themeButton");
        if (tb) tb.textContent = "☀️";
    }
});