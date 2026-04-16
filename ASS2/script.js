document.getElementById("regForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = {
        id: document.getElementById("id").value,
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
        city: document.getElementById("city").value,
        contact: document.getElementById("contact").value
    };

    // Get existing users
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Push new user
    users.push(user);

    // Save to localStorage
    localStorage.setItem("users", JSON.stringify(users));

    // AJAX POST (simulated)
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "https://jsonplaceholder.typicode.com/posts", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function() {
        if (xhr.status === 201) {
            alert("User Registered Successfully!");
            document.getElementById("regForm").reset();
        }
    };

    xhr.send(JSON.stringify(user));
});