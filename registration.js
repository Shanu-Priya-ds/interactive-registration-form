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
    let userName = localStorage.getItem("userName");
    if(userName && userName!=""){
        usernameElement.value = userName;
    }
}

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
    //set custom validity

    //check if the value is same as password 
    if(passwordElement.value!==confirmPasswordelement.value){
        confirmPasswordErrorElement.innerText = "Password mimatch. Please enter the same password.";
        confirmPasswordelement.setCustomValidity("Password mimatch. Please enter the same password.");
    }else{
        confirmPasswordelement.setCustomValidity("");
        confirmPasswordErrorElement.innerText = "" ;
    }

    confirmPasswordelement.reportValidity();//to update the tooltip with the custom message
});

function handleFormSubmit(e){
    console.log(e);
    //prevent page refresh on form submit, that is a default behaviour of html form
    e.preventDefault();

    const input = document.querySelector('input');
    console.log(input.checkValidity());

    if(input.checkValidity()){
        alert("Form submitted successfully.");
        localStorage.setItem("userName", e.target[0].value);//set the username in localstorage 
        //reset the form
        e.target.reset();
    }else{ //form validation failed
        console.log(input.validationMessage);
    }

}
/**
 * generic message to set the validation message to the span
 * @element is an input type element
 * @errorElement is a span element
 */
function checkValidity(element, errorElement){
    if(element.checkValidity()){
        errorElement.innerText = element.validationMessage;
    }else{
        errorElement.innerText = "";
    }
}