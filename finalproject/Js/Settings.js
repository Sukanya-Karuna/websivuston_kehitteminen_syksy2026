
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


const menuItems = document.querySelectorAll(".settings-menu .menu-item");

const settingsPanel = document.getElementById("settingsPanel");

const settingsData = {
    
};

menuItems.forEach(item => {

    item.addEventListener("click", function() {

        menuItems.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const page = this.dataset.page;

        settingsPanel.innerHTML = settingsData[page] || `
            <h2>${page}</h2>
            <p>Settings information is not available yet.</p>
        `;

    });

});

