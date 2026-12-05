
let selectedSeats = [];


// Seat Booking Page
if (document.getElementById("passengerForm")) {

    let ticketPrice = Number(document.getElementById("ticketPrice").innerText);

    document.querySelectorAll(".seat:not(.booked)").forEach(seat => {

        seat.addEventListener("click", function () {

            let seatNo = this.innerText;

            if (selectedSeats.includes(seatNo)) {
                selectedSeats = selectedSeats.filter(number => number !== seatNo);
                this.classList.remove("selected");
            } else {
                selectedSeats.push(seatNo);
                this.classList.add("selected");
            }

            document.getElementById("selectedSeats").innerText =
                selectedSeats.length > 0 ? selectedSeats.join(", ") : "None";

            let total = selectedSeats.length * ticketPrice;

            document.getElementById("totalPrice").innerText =
                "Rs. " + total.toLocaleString();

        });

    });


    let loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

    let urlParams = new URLSearchParams(window.location.search);
    let scheduleId = Number(urlParams.get("scheduleId"));


    document.getElementById("passengerForm").addEventListener("submit", function (event) {

        event.preventDefault();

        if (selectedSeats.length === 0) {
            document.getElementById("bookingMessage").innerHTML =
                '<p class="text-danger">Please select at least one seat.</p>';
            return;
        }

        let passengerName = document.getElementById("passengerName").value;
        let age = Number(document.getElementById("passengerAge").value);
        let gender = document.getElementById("passengerGender").value;

        let bookingPassengers = [];

        selectedSeats.forEach(seatNo => {

            bookingPassengers.push({
                passengerId: 0,
                bookingId: 0,
                passengerName: passengerName,
                age: age,
                gender: gender,
                seatNo: Number(seatNo)
            });

        });

        let bookingData = {
            bookingId: 0,
            custId: loggedInUser.userId,
            bookingDate: new Date().toISOString(),
            scheduleId: scheduleId,
            busBookingPassengers: bookingPassengers
        };

        apiRequest("/PostBusBooking", "POST", bookingData)
            .then(result => {

                localStorage.setItem("lastBookingId", result.bookingId);

                document.getElementById("bookingMessage").innerHTML =
                    '<div class="alert alert-success">Booking Successful!</div>';

                selectedSeats.forEach(seatNo => {

                    document.querySelectorAll(".seat").forEach(seat => {

                        if (seat.innerText === seatNo) {
                            seat.classList.remove("selected");
                            seat.classList.add("booked");
                            seat.disabled = true;
                        }

                    });

                });

                selectedSeats = [];

                document.getElementById("selectedSeats").innerText = "None";
                document.getElementById("totalPrice").innerText = "Rs. 0";

                document.getElementById("passengerForm").reset();

            })
            .catch(error => {

                document.getElementById("bookingMessage").innerHTML =
                    '<div class="alert alert-danger">Booking Failed. Please try again.</div>';

                console.log(error);

            });

    });

}


// My Bookings Page
function loadMyBookings() {

    let bookingBox = document.getElementById("myBookingsList");

    if (!bookingBox) {
        return;
    }

    let bookingId = localStorage.getItem("lastBookingId");

    if (!bookingId) {
        bookingBox.innerHTML =
            '<div class="alert alert-warning">No bookings found.</div>';
        return;
    }

    apiRequest("/GetBusBooking?id=" + bookingId, "GET")
        .then(booking => {

            bookingBox.innerHTML = `
                <div class="card booking-list-card">
                    <div class="card-body">

                        <div class="d-flex justify-content-between">
                            <h5 class="fw-bold">Booking Details</h5>
                            <span class="badge bg-success">Confirmed</span>
                        </div>

                        <hr>

                        <p>Booking ID: <strong>${booking.bookingId}</strong></p>

                        <p>Customer ID: <strong>${booking.custId}</strong></p>

                        <p>Schedule ID: <strong>${booking.scheduleId}</strong></p>

                        <p>Booking Date:
                            <strong>${new Date(booking.bookingDate).toLocaleString()}</strong>
                        </p>

                    </div>
                </div>
            `;

        })
        .catch(error => {

            bookingBox.innerHTML =
                '<div class="alert alert-danger">Unable to load booking details.</div>';

            console.log(error);

        });

}
