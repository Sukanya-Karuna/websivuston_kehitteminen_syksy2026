// SIDEBAR TOGGLE

document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sidebar");
    const menuIcon = document.querySelector(".menu-icon");
    const closeIcon = document.querySelector(".sidebar-title > span");

    function openSidebar() {
        if (sidebar) {
            sidebar.classList.add("sidebar-responsive");
        }
    }

    function closeSidebar() {
        if (sidebar) {
            sidebar.classList.remove("sidebar-responsive");
        }
    }

    if (menuIcon) {
        menuIcon.addEventListener("click", openSidebar);
    }

    if (closeIcon) {
        closeIcon.addEventListener("click", closeSidebar);
    }

});