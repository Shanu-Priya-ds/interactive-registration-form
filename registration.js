let formElement = document.getElementById("registrationForm");

formElement.addEventListener('submit', handleFormSubmit);

function handleFormSubmit(e){
    e.preventDefault();
}