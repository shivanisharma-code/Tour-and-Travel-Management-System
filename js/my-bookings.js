const bookingList = document.getElementById("bookingList");

const bookings =
JSON.parse(localStorage.getItem("bookings")) || [];

if(bookings.length===0){

bookingList.innerHTML=

`
<h2 style="text-align:center;color:#777;">
No bookings found.
</h2>
`;

}

else{

bookings.forEach(booking=>{

bookingList.innerHTML+=`

<div class="booking-card">

<h3>${booking.packageName}</h3>

<p><strong>Name:</strong> ${booking.name}</p>

<p><strong>Email:</strong> ${booking.email}</p>

<p><strong>Phone:</strong> ${booking.phone}</p>

<p><strong>Date:</strong> ${booking.travelDate}</p>

<p><strong>Travelers:</strong> ${booking.travelers}</p>

<p><strong>Total:</strong> ₹${booking.totalPrice.toLocaleString("en-IN")}</p>

<span class="status">

${booking.status}

</span>

</div>

`;

});

}