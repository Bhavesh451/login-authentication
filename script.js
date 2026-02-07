function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    console.log(username, password); // debugging

    if (username === "admin" && password === "1234") {
        document.getElementById("result").innerText = "Login Successful";
    } 
    else {
        document.getElementById("result").innerText = "Invalid Username or Password";
    }

}
