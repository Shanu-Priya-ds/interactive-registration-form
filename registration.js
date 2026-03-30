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

//event handler for form submit
formElement.addEventListener('submit', handleFormSubmit);

/** Add Event listeners to the input field when a key is pressed for showing instant validation*/
usernameElement.addEventListener('keyup', ()=>{
  checkValidity(usernameElement, usernameErrorElement);
});

emailElement.addEventListener('keyup', ()=>{
    checkValidity(emailElement, emailErrorElement);
});

passwordElement.addEventListener('keyup',()=>{
     checkValidity(passwordElement, passwordErrorElement);
});

confirmPasswordelement.addEventListener('keyup',()=>{
  
    //check for html constraint validity
    checkValidity(confirmPasswordelement, confirmPasswordErrorElement);

    //set custom validity
    customPasswordValidation();

    //confirmPasswordelement.reportValidity();//to update the tooltip with the custom message

});

function customPasswordValidation(){
    //check if the value is same as password 
    if(passwordElement.value!==confirmPasswordelement.value){
        confirmPasswordErrorElement.innerText = "Password mismatch. Please enter the same password.";
        confirmPasswordelement.setCustomValidity("Password mismatch. Please enter the same password.");
    }else if(passwordElement.value!=""){
        confirmPasswordelement.setCustomValidity("");
        confirmPasswordErrorElement.innerText = "" ;
    }
}

//handles form submit. Validate if the input fields are valid
//if valid, set the username in the localstorage
function handleFormSubmit(e){
    console.log(e);
    //prevent page refresh on form submit, that is a default behaviour of html form
    e.preventDefault();

    const input = document.querySelector('input');
    console.log(input.checkValidity());

    if(input.checkValidity()){  
        //no need of this validity c
        alert("Form submitted successfully.");
        localStorage.setItem("userName", e.target[0].value);//set the username in localstorage 
        //reset the form
        e.target.reset();
    }else{ //form validation failed, just print console log the error message.
      // form submission event won't be triggered if all the fields are marked as required.So, this block is unreachable with current html code.
        console.log(input.validationMessage);
    }

}
/**
 * generic message to set the validation message to the span
 * @element is an input type element
 * @errorElement is a span element
 */
function checkValidity(element, errorElement){
    if(element.checkValidity){
        errorElement.innerText = element.validationMessage;
    }else{
        errorElement.innerText = "";
    }
}