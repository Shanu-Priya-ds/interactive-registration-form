let formElement = document.getElementById("registrationForm");
let usernameElement = document.getElementById("username");
let emailElement = document.getElementById("email");
let passwordElement = document.getElementById("password");
let confirmPasswordelement = document.getElementById("confirmPassword");
let usernameErrorElement = document.getElementById("usernameError");
let emailErrorElement = document.getElementById("emailError");
let passwordErrorElement = document.getElementById("passwordError");
let confirmPasswordErrorElement = document.getElementById("confirmPasswordError");


window.onload=()=>{
    let userName = localStorage.getItem("username");
    if(userName && userName!=""){
        usernameElement.value = userName;
    }
}
console.log(usernameElement);

formElement.addEventListener('submit', handleFormSubmit);


usernameElement.addEventListener('blur', ()=>{
  checkValidity(usernameElement, usernameErrorElement);
});

emailElement.addEventListener('blur', ()=>{
    checkValidity(emailElement, emailErrorElement);
});

passwordElement.addEventListener('blur', ()=>{
    checkValidity(passwordElement, passwordErrorElement);
})

confirmPasswordelement.addEventListener('blur',()=>{
    //check if the value is same as password 
    if(passwordElement.value!==confirmPasswordelement.value){
        confirmPasswordErrorElement.innerText = "Password mimatch. Please enter the same password."
    }
});

function handleFormSubmit(e){
    e.preventDefault();
}

function checkValidity(element, errorElement){
    if(element.checkValidity){
        errorElement.innerText = element.validationMessage;
    }else{
        errorElement.innerText = "";
    }
}