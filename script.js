function showSection(name) {
    document.querySelectorAll(".page-section").forEach(sec => {
        sec.classList.remove("active");
    });

    document.getElementById(name).classList.add("active");
}
