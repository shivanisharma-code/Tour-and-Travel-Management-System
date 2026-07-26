const bookingTable = document.getElementById("bookingTable");

async function loadBookings() {

    try {

        const response = await fetch("http://localhost:5000/api/bookings");

        const bookings = await response.json();

        bookingTable.innerHTML = "";

        bookings.forEach((booking) => {

            bookingTable.innerHTML += `
                <tr>
                    <td>${booking.name}</td>
                    <td>${booking.packageName}</td>
                    <td>${booking.travelDate}</td>
                    <td>${booking.travelers}</td>
                    <td>₹${(booking.travelers * 24999).toLocaleString("en-IN")}</td>
                    <td>
                        <span class="status-active">Pending</span>
                    </td>
                    <td>
                        <button class="delete-btn">Delete</button>
                    </td>
                </tr>
            `;

        });

    }

    catch (error) {

        console.error(error);

    }

}

loadBookings();