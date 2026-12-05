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