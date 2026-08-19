/* =====================================================
   RENT A RIDE - JAVASCRIPT
===================================================== */


/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.getElementById("navMenu");

    nav.classList.toggle("show");

}


/* ================= SCROLL TO CARS ================= */

function scrollToCars() {

    document.getElementById("cars").scrollIntoView({
        behavior: "smooth"
    });

}


/* ================= CONTACT ================= */

function showContact() {

    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });

}


/* ================= DATE SETUP ================= */

const today = new Date();

const todayString =
    today.toISOString().split("T")[0];


const pickupDate =
    document.getElementById("pickupDate");

const dropoffDate =
    document.getElementById("dropoffDate");

const bookingPickup =
    document.getElementById("bookingPickup");

const bookingDropoff =
    document.getElementById("bookingDropoff");


pickupDate.min = todayString;
dropoffDate.min = todayString;

bookingPickup.min = todayString;
bookingDropoff.min = todayString;


/* ================= SEARCH DATE ================= */

pickupDate.addEventListener("change", function () {

    dropoffDate.min = this.value;

});


/* ================= SEARCH CARS ================= */

function searchCars() {

    const searchDate =
        document.getElementById("pickupDate").value;

    const returnDate =
        document.getElementById("dropoffDate").value;

    if (!searchDate || !returnDate) {

        alert("Please select both pickup and drop-off dates.");

        return;
    }

    if (new Date(returnDate) < new Date(searchDate)) {

        alert("Drop-off date cannot be before pickup date.");

        return;
    }

    scrollToCars();

}


/* ================= CAR FILTER ================= */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const carCards =
    document.querySelectorAll(".car-card");

const carSearch =
    document.getElementById("carSearch");

const noResults =
    document.getElementById("noResults");


let currentFilter = "all";


filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        currentFilter =
            this.getAttribute("data-filter");

        filterCars();

    });

});


/* ================= SEARCH CAR NAME ================= */

carSearch.addEventListener("input", function () {

    filterCars();

});


/* ================= FILTER FUNCTION ================= */

function filterCars() {

    const searchText =
        carSearch.value.toLowerCase().trim();

    let visibleCars = 0;


    carCards.forEach(card => {

        const category =
            card.getAttribute("data-category");

        const name =
            card.getAttribute("data-name").toLowerCase();


        const categoryMatch =
            currentFilter === "all" ||
            category === currentFilter;


        const searchMatch =
            name.includes(searchText);


        if (categoryMatch && searchMatch) {

            card.style.display = "block";

            visibleCars++;

        } else {

            card.style.display = "none";

        }

    });


    if (visibleCars === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

}


/* =====================================================
   BOOKING
===================================================== */

let selectedCarName = "";
let selectedCarPrice = 0;


/* ================= OPEN BOOKING ================= */

function openBooking(carName, price) {

    selectedCarName = carName;
    selectedCarPrice = price;


    document.getElementById("selectedCar").textContent =
        carName;

    document.getElementById("summaryCar").textContent =
        carName;

    document.getElementById("summaryPrice").textContent =
        formatINR(price);


    document.getElementById("summaryDays").textContent =
        "1";

    document.getElementById("summaryTotal").textContent =
        formatINR(price);


    const location =
        document.getElementById("location").value;

    document.getElementById("bookingLocation").value =
        location;


    const pickup =
        document.getElementById("pickupDate").value;

    const dropoff =
        document.getElementById("dropoffDate").value;


    if (pickup) {

        bookingPickup.value = pickup;

    }

    if (dropoff) {

        bookingDropoff.value = dropoff;

    }


    document.getElementById("bookingModal")
        .classList.add("show");

}


/* ================= CLOSE BOOKING ================= */

function closeBooking() {

    document.getElementById("bookingModal")
        .classList.remove("show");

}


/* ================= CALCULATE DAYS ================= */

function calculateDays() {

    const pickup =
        bookingPickup.value;

    const dropoff =
        bookingDropoff.value;


    if (!pickup || !dropoff) {

        document.getElementById("summaryDays").textContent =
            "1";

        document.getElementById("summaryTotal").textContent =
            formatINR(selectedCarPrice);

        return;

    }


    const start =
        new Date(pickup);

    const end =
        new Date(dropoff);


    if (end < start) {

        document.getElementById("summaryDays").textContent =
            "0";

        document.getElementById("summaryTotal").textContent =
            "₹0";

        return;

    }


    const difference =
        end.getTime() - start.getTime();


    let days =
        Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );


    if (days < 1) {

        days = 1;

    }


    const total =
        days * selectedCarPrice;


    document.getElementById("summaryDays").textContent =
        days;

    document.getElementById("summaryTotal").textContent =
        formatINR(total);

}


/* ================= DATE CHANGE ================= */

bookingPickup.addEventListener("change", function () {

    bookingDropoff.min = this.value;

    calculateDays();

});


bookingDropoff.addEventListener("change", function () {

    calculateDays();

});


/* =====================================================
   PAYMENT
===================================================== */

function goToPayment(event) {

    event.preventDefault();


    const pickup =
        bookingPickup.value;

    const dropoff =
        bookingDropoff.value;


    if (!pickup || !dropoff) {

        alert("Please select pickup and drop-off dates.");

        return;

    }


    if (new Date(dropoff) < new Date(pickup)) {

        alert("Drop-off date cannot be before pickup date.");

        return;

    }


    const days =
        calculateRentalDays(pickup, dropoff);


    const total =
        days * selectedCarPrice;


    document.getElementById("paymentAmount").textContent =
        formatINR(total);


    closeBooking();


    document.getElementById("paymentModal")
        .classList.add("show");

}


/* ================= RENTAL DAYS ================= */

function calculateRentalDays(startDate, endDate) {

    const start =
        new Date(startDate);

    const end =
        new Date(endDate);


    const difference =
        end.getTime() - start.getTime();


    let days =
        Math.ceil(
            difference / (1000 * 60 * 60 * 24)
        );


    if (days < 1) {

        days = 1;

    }


    return days;

}


/* ================= PAYMENT METHOD ================= */

let selectedPaymentMethod = "card";


function selectPayment(method, button) {

    selectedPaymentMethod = method;


    const buttons =
        document.querySelectorAll(".payment-method");


    buttons.forEach(btn => {

        btn.classList.remove("active");

    });


    button.classList.add("active");


    document
        .getElementById("cardPayment")
        .classList.add("hidden");


    document
        .getElementById("upiPayment")
        .classList.add("hidden");


    document
        .getElementById("cashPayment")
        .classList.add("hidden");


    if (method === "card") {

        document
            .getElementById("cardPayment")
            .classList.remove("hidden");

    }


    if (method === "upi") {

        document
            .getElementById("upiPayment")
            .classList.remove("hidden");

    }


    if (method === "cash") {

        document
            .getElementById("cashPayment")
            .classList.remove("hidden");

    }

}


/* ================= PROCESS PAYMENT ================= */

function processPayment() {

    if (selectedPaymentMethod === "card") {

        const cardName =
            document.getElementById("cardName").value.trim();

        const cardNumber =
            document.getElementById("cardNumber").value.trim();


        if (!cardName || !cardNumber) {

            alert("Please enter your card details.");

            return;

        }

    }


    if (selectedPaymentMethod === "upi") {

        const upi =
            document.getElementById("upiId").value.trim();


        if (!upi) {

            alert("Please enter your UPI ID.");

            return;

        }

    }


    /*
       IMPORTANT:

       This is a FRONT-END DEMO payment.
       It does NOT charge a real bank/card/UPI account.

       For real payments, connect a payment gateway
       such as Razorpay, Stripe or another provider.
    */


    closePayment();


    document.getElementById("toast")
        .classList.add("show");


    setTimeout(function () {

        document.getElementById("toast")
            .classList.remove("show");

    }, 5000);


    document.getElementById("bookingForm")
        .reset();


    document.getElementById("cardName").value = "";
    document.getElementById("cardNumber").value = "";
    document.getElementById("upiId").value = "";

}


/* ================= CLOSE PAYMENT ================= */

function closePayment() {

    document.getElementById("paymentModal")
        .classList.remove("show");

}


/* ================= INR FORMAT ================= */

function formatINR(amount) {

    return new Intl.NumberFormat("en-IN", {

        style: "currency",

        currency: "INR",

        maximumFractionDigits: 0

    }).format(amount);

}


/* ================= CARD NUMBER FORMAT ================= */

const cardNumberInput =
    document.getElementById("cardNumber");


cardNumberInput.addEventListener("input", function () {

    let value =
        this.value.replace(/\D/g, "");

    value =
        value.substring(0, 16);


    let formatted = "";


    for (let i = 0; i < value.length; i++) {

        if (i > 0 && i % 4 === 0) {

            formatted += " ";

        }

        formatted += value[i];

    }


    this.value = formatted;

});


/* ================= CLOSE MODAL BY CLICKING OUTSIDE ================= */

document.getElementById("bookingModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closeBooking();

        }

    });


document.getElementById("paymentModal")
    .addEventListener("click", function(event) {

        if (event.target === this) {

            closePayment();

        }

    });


/* ================= ESCAPE KEY ================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeBooking();
        closePayment();

    }

});
