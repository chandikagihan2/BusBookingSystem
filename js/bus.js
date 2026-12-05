function displayUserDetails() {

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (user === null) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("displayName").innerText = user.fullName;
    document.getElementById("displayUsername").innerText = user.userName;
    document.getElementById("displayEmail").innerText = user.emailId;
    document.getElementById("displayRole").innerText = user.role;
}

displayUserDetails();


// Search for bus
function loadBusSchedules() {

    let resultBox = document.getElementById("busResults");

    if (!resultBox) {
        return;
    }

    apiRequest("/GetBusSchedules", "GET")
        .then(schedules => {

            resultBox.innerHTML = "";

            if (!Array.isArray(schedules) || schedules.length === 0) {
                resultBox.innerHTML =
                    '<div class="alert alert-warning">No bus schedules found.</div>';
                return;
            }

            schedules.forEach(bus => {

                let template = document.getElementById("busCardTemplate");

                let card = template.content.cloneNode(true);

                card.querySelector(".busName").textContent = bus.busName;

                card.querySelector(".busRoute").textContent =
                    bus.fromLocationName + " - " + bus.toLocationName;

                card.querySelector(".busVehicle").textContent =
                    "Vehicle No: " + bus.busVehicleNo;

                card.querySelector(".busPrice").textContent =
                    "Price: Rs. " + bus.price;

                let bookingButton = card.querySelector(".bookingButton");

                bookingButton.textContent = "Book Your Seat";

                bookingButton.href =
                    "seatBooking.html?scheduleId=" + bus.scheduleId;

                resultBox.appendChild(card);

            });
            localStorage.setItem("lastBookingId", result.bookingId);
        })
        .catch(error => {

            resultBox.innerHTML =
                '<div class="alert alert-danger">Unable to load bus schedules.</div>';

        });
}
