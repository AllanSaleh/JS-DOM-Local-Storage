const form = document.querySelector("#my-form");

const email = document.getElementById("email");
const password = document.getElementById("password");
const username = document.getElementById("username");
const profilePicture = document.getElementById("profilePicture");
const bio = document.getElementById("bio");

form.addEventListener("submit", (event)=> {
    event.preventDefault();

    const user = {
        email: email.value,
        username: username.value,
        password: password.value,
        profilePicture: profilePicture.value,
        bio: bio.value,
    }

    localStorage.setItem('user', JSON.stringify(user));

    window.location.href = "profile.html"; //redirect the user to the profile page
})