function apiRequest(endpoint, method = "GET", data = null) {

    const options = {
        method: method,
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        }
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    return fetch(api.freeprojectapi.com/api/BusBooking + endpoint, options)
        .then(response => response.json());
}