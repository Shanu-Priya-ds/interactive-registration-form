# Interative User Registration Form
   This is a single page user registration form. This form provides real-time feedback to the user and persist the data in localstorage.

## Reflection

### How did event.preventDefault() help in handling form submission?
 - This prevents the page refresh which happens whappens during the form submission. By adding this code, we can do additional validation and store data without the page refresh.

### What is the difference between using HTML5 validation attributes and JavaScript-based validation? Why might you use both?
- HTML 5 validation provides the basic validation based on the attributes we set for the input fields and it shows the validation message instantly in UI as a tooltip.
- Java-script validation provides flexibility to add custom validation(eg, comparing 'password' and 'confirm password' ) and custom error messages.
- I might use both when I need the basic default HTML validation as well the custom validaiton in same place.

#### Explain how you used localStorage to persist and retrieve the username. What are the limitations of localStorage for storing sensitive data?
 - I used `localstorage.setItem("itemName", {})to persist the data and localstorage.getItem("itemName") for retrieve the data.
 - Values stored in localstorage can be easily modified in Dev tools, so if the modified data is being sent, the DB would endup storing the incorrect data.

### Describe a challenge you faced in implementing the real-time validation and how you solved it.
- Did more research about the HTML validation and constraint API for input custom validation. Then started implementing the required validation. So did not face any challenge.

### How did you ensure that custom error messages were user-friendly and displayed at the appropriate times?
I used the `keypress` event attached to each input element, and custom-error message were appended in a sperate line next to the element. 