
let firstName = document.getElementById("firstName");                        // Get the first name input element
let lastName = document.getElementById("lastName");                          // Get the last name input element
let programmingLanguage = document.getElementById("programmingLanguage");    // Get the programming language input element

let submitButton = document.getElementById("submitButton");                  // Get the submit button element

let firstNameOutput = document.getElementById("firstNameOutput");            // Get the first name output element
let lastNameOutput = document.getElementById("lastNameOutput");              // Get the last name output element
let languageOutput = document.getElementById("languageOutput");              // Get the programming language output element

submitButton.onclick = function() {                                          // When the submit button is clicked, execute the following function

    firstNameOutput.textContent = "First Name: " + firstName.value;          // Set the text content of the first name output element to display the entered first name
    lastNameOutput.textContent = "Last Name: " + lastName.value;             // Set the text content of the last name output element to display the entered last name
    languageOutput.textContent = "Favorite Programming Language: " + programmingLanguage.value;  // Set the text content of the programming language output element to display the entered programming language

};
