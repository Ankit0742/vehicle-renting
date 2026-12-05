
let selectedCar = "";
let selectedPrice = 0;

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

function signup() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (!name || !email || !password) {
        alert("Please fill all details!");
        return;
    }

    let user = { name, email };

    localStorage.setItem("driveEaseUser", JSON.stringify(user));

    document.getElementById("userName").innerText =
        "Welcome, " + name;

    showPage("home");
}

function selectCar(car, price) {
    selectedCar = car;
    selectedPrice = price;

    document.getElementById("carName").innerText = car;
    document.getElementById("carPrice").innerText =
        "₹" + price.toLocaleString("en-IN") + " / day";

    showPage("details");
}

function confirmBooking() {
    let pickup = document.getElementById("pickup").value.trim();
    let date = document.getElementById("date").value;
    let days = Number(document.getElementById("days").value);

    if (!pickup || !date || !selectedCar || !Number.isInteger(days) || days < 1) {
        alert("Please enter valid booking details!");
        return;
    }

    if (date < new Date().toISOString().split("T")[0]) {
        alert("Please select a valid future date!");
        return;
    }

    let user = JSON.parse(localStorage.getItem("driveEaseUser"));

    let booking = {
        name: user.name,
        car: selectedCar,
        pickup: pickup,
        date: date,
        days: days,
        total: selectedPrice * days
    };

    localStorage.setItem("driveEaseBooking", JSON.stringify(booking));

    document.getElementById("summaryName").innerText =
        "Customer: " + booking.name;

    document.getElementById("summaryCar").innerText =
        "Vehicle: " + booking.car;

    document.getElementById("summaryDate").innerText =
        "Date: " + booking.date;

    document.getElementById("summaryLocation").innerText =
        "Pickup: " + booking.pickup;

    document.getElementById("summaryTotal").innerText =
        "Total: ₹" + booking.total.toLocaleString("en-IN");

    showPage("confirmation");
}
