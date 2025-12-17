const htmlBody = document.querySelector('body');

let myUser = localStorage.getItem('user');

myUser = JSON.parse(myUser); //deserialize the JSON object into JS object

htmlBody.innerHTML = `
    <h1>Profile</h1>
    <div class="card" style="width: 18rem;">
    <img src=${myUser.profilePicture} class="card-img-top" alt="User Profile Pic">
    <div class="card-body">
        <h5 class="card-title">${myUser.username}</h5>
        <p class="card-text">${myUser.email}</p>
        <p class="card-text">${myUser.bio}</p>
    </div>
    </div>
`;
