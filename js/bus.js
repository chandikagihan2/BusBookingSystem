function getAllUsers(){
    apiRequest("/GetAllUsers", "GET ")
    .then(data => {
        console.log(data);
    });
}
getAllUsers();