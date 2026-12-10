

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

const xValues = ["Travel luggage", "Packing cubes", "Luggage scales", "Packing cubesi", "Eye masks"];
const yValues = [205, 400, 300, 454, 500];
const barColors = ["blue", "darkgreen", "yellow", "gray", "purple"];


const ctx = document.getElementById('TopProducts');

new Chart(ctx, {
  type: "bar",
  data: {
    labels: xValues,

    datasets: [{
      backgroundColor: barColors,
      borderColor: "white",
      borderWidth: 1,
      bordercolor: "barColors",
      data: yValues

    }],
  },
  options: {
    plugins: {
      legend: { display: false },
      title: {
        display: true,

        color: "#fffbfb",
        font: {
          size: 18,
          weight: "bold"
        }
      }
    },
    scales: {
      y: {
        ticks: {
          color: "black",
          weight: "bold",
          fontfamily: "ADLaM Display",
        }
      },
      x: {
        ticks: {
          color: "black",
          weight: "bold",
          fontfamily: "ADLaM Display",
        }
      }
    }
  }

});


/*Purchase and Sales Order- LINE*/

const PurchaseOrders = ["Luggage", "Packing cubes", "Travel toiletry bags", "Packing cubesi", "Eye masks", "Travel neck pillows","Luggage trackers"];
const PurchaseOrderamount = [600, 500, 500, 689, 800, 900, 700];
const salesOrders = ["Luggage", "Packing cubes", "Travel toiletry bags", "Packing cubesi", "Eye masks", "Travel neck pillows","Luggage trackers"];
const salesOrderamount = [ 500, 300, 480, 387, 800, 320, 660];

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
      backgroundColor: "#4c00ff",
      borderColor: "#510feb",
      borderWidth: 3
    },
    {
      label: "Sales Orders",
      data: salesOrderamount,
      fill: false,
      tension: 0.3,
      backgroundColor: "#ea0c0c",
      borderColor: "#c10808",
      borderWidth: 3
    }]
  },
  options: {
    plugins: {
      legend: {
        display: true,
        position: "top",
        labels: {
          color: "black",
          font: { size: 14, weight: "bold", family: "ADLaM Display" }
        }
      },
      title: {
        display: true,

        font: { size: 16 }
      }
    },
    scales: {
      y: {
        ticks: {
          color: "black",
          weight: "bold",
          fontfamily: "ADLaM Display",
        }
      },
      x: {
        ticks: {
          color: "black",
          weight: "bold",
          fontfamily: "ADLaM Display",
        }
      }
    }
  }
});
// Galleries and slideshows
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("products");
  let dots = document.getElementsByClassName("demo");
  let captionText = document.getElementById("caption");
  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
  captionText.innerHTML = dots[slideIndex - 1].alt;
}

