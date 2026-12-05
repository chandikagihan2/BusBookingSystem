function handleLogin(event) {
    event.preventDefault();

    let identifier = document.getElementById("loginIdentifier").value;
    let password = document.getElementById("loginPassword").value;

    let loginData = {
        userName: identifier,
        password: password
    };

    if (identifier.includes("@")) {
        loginData = {
            emailId: identifier,
            password: password
        };
    }

    apiRequest("/login", "POST", loginData)
        .then(result => {

            if (result.result === true) {

                let user = result.data;

                localStorage.setItem("loggedInUser", JSON.stringify(user));

                let role = user.role.toLowerCase();

                if (role === "passenger" || role === "customer") {
                    window.location.href = "dashboard.html";
                }
                else if (role === "vendor") {
                    window.location.href = "vendor-dashboard.html";
                }
                else if (role === "admin") {
                    window.location.href = "admin.html";
                }
                else {
                    document.getElementById("authStatus").innerHTML =
                        "Unknown user role";
                }

            }
            else {
                document.getElementById("authStatus").innerHTML =
                    '<p class="text-danger mt-3">Invalid Username or Password</p>';
            }

        })
        .catch(error => {
            document.getElementById("authStatus").innerHTML =
                '<p class="text-danger mt-3">Login Failed. Please try again.</p>';

            console.log(error);
        });
}


// create account

function handleRegister(event) {
    event.preventDefault();

    let userData = {
        userId: 0,
        userName: document.getElementById("regUserName").value,
        emailId: document.getElementById("regEmail").value,
        fullName: document.getElementById("regFullName").value,
        role: document.getElementById("regRole").value,
        createdDate: new Date().toISOString(),
        password: document.getElementById("regPassword").value,
        projectName: "BUSES_C.COM",
        refreshToken: "",
        refreshTokenExpiryTime: new Date().toISOString()
    };

    apiRequest("/AddNewUser", "POST", userData)
        .then(result => {

            if (result.result === true) {
                document.getElementById("authStatus").innerHTML =
                    '<p class="text-success mt-3">Account Created Successfully! Please Login.</p>';
            }
            else {
                document.getElementById("authStatus").innerHTML =
                    '<p class="text-danger mt-3">Registration Failed.</p>';
            }

        })
        .catch(error => {
            console.log(error);
            document.getElementById("authStatus").innerHTML =
                '<p class="text-danger mt-3">Something went wrong.</p>';
        });
}

// logout 

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}