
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


// SUPPLIER SECTIONS

function toggleSupplierSection(id) {

    var suppliers = document.getElementById(id);

    if (!suppliers) {
        console.error("Supplier section not found: " + id);
        return;
    }

    if (suppliers.style.display === "none" ||
        suppliers.style.display === "") {

        suppliers.style.display = "block";

    } else {

        suppliers.style.display = "none";

    }
}


// TOTAL SUPPLIERS

function showSuppliers() {
    toggleSupplierSection("suppliersSection");
}


// PACKING CUBE

function showPackingCubeSuppliers() {
    toggleSupplierSection("suppliersPackingCube");
}


// TOILETRY BAGS

function showToiletryBags() {
    toggleSupplierSection("ToiletryBags");
}


// LUGGAGE

function showLuggageSuppliers() {
    toggleSupplierSection("LuggageSuppliers");
}


// ADAPTER

function AdapterSuppliers() {
    toggleSupplierSection("AdapterSuppliers");
}


// PASSPORT HOLDER

function PassportholderSuppliers() {
    toggleSupplierSection("PassportholderSuppliers");
}


// NECK PILLOWS

function NeckpillowsSuppliers() {
    toggleSupplierSection("NeckpillowsSuppliers");
}


// BACKPACKS

function backpacks() {
    toggleSupplierSection("backpacks");
}


// LUGGAGE TAGS

function Luggagetags() {
    toggleSupplierSection("Luggagetags");
}


// LUGGAGE SCALES

function Luggagescales() {
    toggleSupplierSection("Luggagescales");
}


// LUGGAGE TRACKERS

function Luggagetrackers() {
    toggleSupplierSection("Luggagetrackers");
}


// EYE MASKS

function Eyemasks() {
    toggleSupplierSection("Eyemasks");
}


// PACKING ORGANIZERS

function Packingorganizers() {
    toggleSupplierSection("Packingorganizers");
}


// LUGGAGE COVER

function Luggagecover() {
    toggleSupplierSection("Luggagecover");
}
