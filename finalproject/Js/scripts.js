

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

if (menuIcon) {
    menuIcon.addEventListener("click", openSidebar);
}

if (closeIcon) {
    closeIcon.addEventListener("click", closeSidebar);
}


/*Top 5 Products- Barchart*/

const xValues = ["winter shoes", "Inspiration for decoration", "Joulukalenterit", "Joulukoti", "New Arrivals in Bags"];
const yValues = [205, 400, 300, 454, 300];
const barColors = ["white", "green", "blue", "orange", "brown"];

const ctx = document.getElementById('TopProducts');

new Chart(ctx, {
    type: "bar",
    data: {
        labels: xValues,
        datasets: [{
            backgroundColor: barColors,
            data: yValues
        }]
    },
    options: {
        plugins: {
            legend: { display: false },
            title: {
                display: true,

                color: "#ffffff",
                font: {
                    size: 18,
                    weight: "bold"
                }
            }

        }
    }
});

/*Purchase and Sales Order- LINE*/

const PurchaseOrders = ["suitcase L","Loptops","Women blazer","children winter boot","winter jacket","Tablets","joystick","Dishwasher","Christmas tree","heated blanket","Milk 1L"];
const PurchaseOrderamount = [700,500,800,199,987,549,580,251,214,1400,795];
const salesOrders = ["suitcase L","Loptops","Women blazer","children winter boot","winter jacket","Tablets","joystick","Dishwasher","Christmas tree","heated blanket","Milk 1L"];
const salesOrderamount = [100,500,80,19,987,549,50,251,21,1050,79];

const ctx2 = document.getElementById('PurchaseandSalesOrder');

new Chart(ctx2, {
  type: "line",
  data: {
        labels: PurchaseOrders,
    datasets: [{
            label: "Purchase Orders",
            data: PurchaseOrderamount,
            fill: false,
            tension: 0.3,
            backgroundColor: "#8b5cf6",
            borderColor: "#8b5cf6",
            borderWidth: 3
    },
    {label: "Sales Orders",
                data: salesOrderamount,
                fill: false,
                tension: 0.3,
                backgroundColor: "#10b981",
                borderColor: "#10b981",
                borderWidth: 3}
]
  },
  options: {
    plugins: {
      legend: {display:false},
      title: {
        display: true,
        text: "Purchase Orders",
        font: {size:16}
      }
    }
  }
});

/*pie*/

const ExpiringProducts = ["Milk 1L", "Meet", "Fish", "Cheese", "Juise"];
const ExpiringProductsQTY = [55, 49, 44, 24, 15];
const expiryColors = [
  "#8f0788",
  "#00aba9",
  "#2b5797",
  "#e8c3b9",
  "#1e7145"
];

const ctx3 = document.getElementById('expirytable');

new Chart(ctx3, {
  type: "pie",
  data: {
    labels: ExpiringProducts,
    datasets: [{
      backgroundColor: expiryColors,
      data: ExpiringProductsQTY
    }]
  },
  options: {
    plugins: {
      legend: {display:true},
      title: {
        display: true,
        color: "blue",
        font: {size:16}
      }
    }
  }
});