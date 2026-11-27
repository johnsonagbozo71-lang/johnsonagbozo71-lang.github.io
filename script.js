// Welcome message
console.log("Welcome to Johnson's Portfolio!");

// Display the current year in the footer
const footer = document.querySelector("footer p");

footer.textContent = "© " + new Date().getFullYear() +
    " JOHNSON AGBOZO BOTO. All rights reserved.";