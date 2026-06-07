# js-project-01-registerationform
In this project created a form using HTML and CSS. Added Validation using JavaScript
# Registration Form with Real-Time Validation

## Project Overview

This project is a simple Registration Form developed using HTML, CSS, and JavaScript. The main objective of this project is to implement real-time form validation using JavaScript event handlers and conditional statements. The form validates user inputs as they type and provides immediate feedback to improve the user experience.

## Features

### Name Validation
- Ensures that the Name field is not left empty.
- Displays an error message if the field is empty.
- Changes the input border color to red when invalid.
- Changes the input border color to green when valid.

### Email Validation
- Checks whether the email contains both "@" and "." characters.
- Displays an error message for invalid email formats.
- Highlights the input field with a red border when invalid.
- Highlights the input field with a green border when valid.

### Password Validation
- Validates that the password contains at least 6 characters.
- Displays an error message if the password length is less than 6 characters.
- Shows a green border when the password meets the required length.
- Shows a red border when the password is invalid.

### Dynamic Submit Button Control
- The Register button is disabled when the page loads.
- The button remains disabled until all validation conditions are satisfied.
- The button becomes enabled only when:
  - Name field is not empty.
  - Email contains both "@" and ".".
  - Password contains at least 6 characters.
- Button appearance changes dynamically:
  - Reduced opacity and "not-allowed" cursor when disabled.
  - Full opacity and pointer cursor when enabled.

## Technologies Used

- HTML5
- CSS3
- JavaScript (DOM Manipulation)
- Event Handlers
- Conditional Statements

## JavaScript Concepts Implemented

### DOM Manipulation
Used `getElementById()` to access and manipulate HTML elements.

### Event Handling
Implemented `keyup` event listeners to perform real-time validation while the user types.

### Conditional Statements
Used `if-else` statements to validate form fields and control button behavior.

### Dynamic Styling
Updated border colors, error messages, button opacity, and cursor styles based on validation results.

## Learning Outcomes

Through this project, I gained hands-on experience in:

- Form validation using JavaScript.
- Working with DOM elements.
- Handling user input events.
- Dynamically updating UI elements.
- Enabling and disabling buttons based on validation rules.
- Improving user experience through real-time feedback.

## Future Enhancements

- Add regular expression (Regex) validation for email addresses.
- Implement password strength indicators.
- Add form submission success messages.
- Store user information using Local Storage.
- Improve UI design using Tailwind CSS.
