

// SIDEBAR TOGGLE


var sidebarOpen = false;

var sidebar = document.getElementById("sidebar");

function openSidebar() {
    if (!sidebarOpen && sidebar) {
        sidebar.classList.add("sidebar-responsive");
        sidebarOpen = true;
    }
}

function closeSidebar() {
    if (sidebarOpen && sidebar) {
        sidebar.classList.remove("sidebar-responsive");
        sidebarOpen = false;
    }
}


/*SIDEBAR BUTTON EVENTS*/


var menuIcon = document.querySelector(".menu-icon");
var closeIcon = document.querySelector(".sidebar-title > span");



if (closeIcon) {
    closeIcon.addEventListener("click", closeSidebar);
}


if (menuIcon) {
    menuIcon.addEventListener("click", openSidebar);
}   