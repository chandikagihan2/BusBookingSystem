function loadBusLocations() {

    apiRequest("/GetBusLocations", "GET")
        .then(locations => {

            let fromLocation = document.getElementById("fromLocation");
            let toLocation = document.getElementById("toLocation");

            locations.forEach(location => {

                let option = document.createElement("option");

                option.value = location.locationId;
                option.textContent = location.locationName;

                fromLocation.appendChild(option);

                let option2 = document.createElement("option");

                option2.value = location.locationId;
                option2.textContent = location.locationName;

                toLocation.appendChild(option2);
            });
        });
}

loadBusLocations();