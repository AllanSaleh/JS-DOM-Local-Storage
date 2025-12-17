const form = document.querySelector("#my-form");

form.addEventListener("submit", (event)=> {
    event.preventDefault();

    const formFields = document.querySelectorAll(".form-control");

    const myUser = {};
    formFields.forEach(field => {
        myUser[field.id] = field.value;
    })

    localStorage.setItem('user', JSON.stringify(myUser)); //serialize the object to JSON

    window.location.href = "profile.html"; //redirect the user to the profile page
});

//Inclass assignment

//create a form with a single field to add items to a shopping list

// when you add an item to the shopping list, it gets appended to the page