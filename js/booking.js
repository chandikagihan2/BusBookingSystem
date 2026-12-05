
let selectedSeats = [];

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

    let passengerName = document.getElementById("passengerName").value;
    let phoneNumber = document.getElementById("phoneNumber").value;
    let age = Number(document.getElementById("passengerAge").value);
    let gender = document.getElementById("passengerGender").value;

    let bookingPassengers = [];

    selectedSeats.forEach(seatNo => {

        if (selectedSeats.length === 0) {
            document.getElementById("bookingMessage").innerHTML =
                '<p class="text-danger">Please select at least one seat.</p>';
            return;
        }

        let bookingData = {
            bookingId: 0,
            custId: loggedInUser.userId,
            bookingDate: new Date().toISOString(),
            scheduleId: scheduleId,
            busBookingPassengers: bookingPassengers
        };

        apiRequest("/PostBusBooking", "POST", bookingData)
            .then(result => {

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

                document.querySelectorAll(".seat.selected").forEach(seat => {
                    seat.classList.remove("selected");
                });

                document.getElementById("selectedSeats").innerText = "None";

                document.getElementById("totalPrice").innerText = "Rs. 0";

                document.getElementById("passengerForm").reset();

            }
            )
            .catch(error => {

                document.getElementById("bookingMessage").innerHTML =
                    '<div class="alert alert-danger">Booking Failed. Please try again.</div>';

                console.log(error);

            });

        bookingPassengers.push({
            passengerId: 0,
            bookingId: 0,
            passengerName: passengerName,
            age: age,
            gender: gender,
            seatNo: Number(seatNo)
        });

    });

});