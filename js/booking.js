// Temporary package data
const selectedPackage = {
    name: "Bali Escape",
    duration: "5 Days",
    price: 24999
};

document.getElementById("packageName").textContent =
selectedPackage.name;

document.getElementById("packageDuration").textContent =
selectedPackage.duration;

document.getElementById("packagePrice").textContent =
"₹" + selectedPackage.price.toLocaleString("en-IN");

const pricePerPerson = selectedPackage.price;
const bookingForm = document.getElementById("bookingForm");

const travelersInput = document.getElementById("travelers");
const travelerCount = document.getElementById("travelerCount");
const totalPrice = document.getElementById("totalPrice");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const travelDateInput = document.getElementById("travelDate");
const messageInput = document.getElementById("message");


// Live Price Calculation
travelersInput.addEventListener("input", () => {

    let travelers = parseInt(travelersInput.value);

    if (travelers < 1 || isNaN(travelers)) {
        travelers = 1;
        travelersInput.value = 1;
    }

    travelerCount.textContent = travelers;

    totalPrice.textContent =
        "₹" + (travelers * pricePerPerson).toLocaleString("en-IN");

});

// Form Validation
bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const travelDate = travelDateInput.value;
    const travelers = parseInt(travelersInput.value);
    const message = messageInput.value.trim();

    if(name===""){
        alert("Please enter your name.");
        return;
    }

    if(!email.includes("@")){
        alert("Please enter a valid email.");
        return;
    }

    if(phone.length!==10 || isNaN(phone)){
        alert("Enter a valid 10-digit phone number.");
        return;
    }

    if(travelDate===""){
        alert("Please select a travel date.");
        return;
    }

    const today = new Date().toISOString().split("T")[0];

    if(travelDate < today){
        alert("Travel date cannot be in the past.");
        return;
    }

    const booking = {

    packageName: "Bali Escape",

    name,

    email,

    travelDate,

    travelers

};

fetch("http://localhost:5000/api/bookings", {

    method: "POST",

    headers: {
        "Content-Type": "application/json"
    },

    body: JSON.stringify(booking)

})

.then(res => res.json())

.then(data => {

    alert(data.message);

    window.location.href = "booking-success.html";

})

.catch(err => {

    console.error(err);

    alert("Booking failed!");

});
});