// =====================================================================
// script.js
// This file makes the page interactive. It has 5 features (FR1 to FR5).
// Every feature follows the same 3 steps from the Events lecture:
//   Step 1: FIND the element on the page   (getElementById / querySelector)
//   Step 2: LISTEN for an event            (addEventListener)
//   Step 3: CHANGE the page                (textContent / classList)
// =====================================================================


// =====================================================================
// FR1: Dark mode toggle
// Event: click
// What it does: switches the whole page between light and dark colors,
// and changes the button text between "Dark mode" and "Light mode".
// =====================================================================

// Step 1: find the button that has id="dark-mode-button" in the HTML.
// const = this name will always point to the same button.
const darkModeButton = document.getElementById("dark-mode-button");

// A true/false variable that remembers which mode we are in.
// The page starts in light mode, so dark mode is false.
// let = this value will change later.
let darkModeOn = false;

// Step 2: listen for a click on the button.
// The function inside runs every time the button is clicked.
darkModeButton.addEventListener("click", function () {
  // Step 3: change the page.

  // classList.toggle (required by the handout):
  // if <body> does NOT have the class "dark", add it.
  // if <body> already HAS the class "dark", remove it.
  // The dark colors themselves are in styles.css (the body.dark rules).
  document.body.classList.toggle("dark");

  // Flip the true/false value with ! (the NOT operator).
  // !false is true, and !true is false.
  darkModeOn = !darkModeOn;

  // Update the button text so it offers the OTHER mode.
  if (darkModeOn === true) {
    // We are now dark, so the button offers light mode.
    darkModeButton.textContent = "Light mode";
  } else {
    // We are now light, so the button offers dark mode.
    darkModeButton.textContent = "Dark mode";
  }
});


// =====================================================================
// FR2: Projects built from an array
// Event: none (runs once when the page loads)
// What it does: takes the list of projects below and builds one card
// for each project. No card is written in the HTML. JavaScript makes them all.
// =====================================================================

// An array (a list, inside [ ]) of objects (each one inside { }).
// Each object is ONE project and has the same 5 properties:
//   title       = the name of the project
//   description = 1 or 2 sentences about it
//   category    = Web, Business, Backend, Data or Design
//   image       = the path to its picture in the images folder
//   skills      = another array: the technical skills used
// To add a card: add an object. To remove a card: delete an object.
const projects = [
  {
    title: "My Café",
    description: "A café page with a menu, hours and location, built to practice CSS selectors, specificity and the box model.",
    category: "Design",
    image: "images/my-cafe.png",
    skills: ["HTML", "CSS class and id selectors", "CSS specificity", "Box model"]
  },
  {
    title: "Harbor Books",
    description: "A bookstore homepage whose four cards sit in one row on a laptop and wrap onto new lines on a phone.",
    category: "Design",
    image: "images/harbor-books.png",
    skills: ["HTML", "CSS Flexbox", "flex-wrap and gap", "Media queries"]
  },
  {
    title: "Study Planner",
    description: "A study planner that turns a list of tasks into a page and crosses out the ones that are already done.",
    category: "Data",
    image: "images/study-planner.png",
    skills: ["JavaScript arrays and objects", "map, filter and forEach", "Arrow functions", "createElement"]
  },
  {
    title: "Campus Events Board",
    description: "A campus events page with category filters, a Details button on each card and a checked suggestion form.",
    category: "Web",
    image: "images/campus-events.png",
    skills: ["JavaScript", "addEventListener", "dataset and filter", "Form validation"]
  },
  {
    title: "Harbor Books",
    description: "A bookstore homepage whose four cards sit in one row on a laptop and wrap onto new lines on a phone.",
    category: "Design",
    image: "images/harbor-books.png",
    skills: ["HTML", "CSS Flexbox", "flex-wrap and gap", "Media queries"]
  },
];

// Find the empty box in the HTML where the cards will go.
const projectContainer = document.getElementById("project-container");

// A named function that draws cards on the page.
// projectsToShow is a PARAMETER: whatever list we give it, it draws.
// We give it the full list on page load, or a smaller list when filtering.
function renderProjects(projectsToShow) {
  // Empty the box first, so old cards do not stay on the page.
  // Setting textContent to "" (empty text) removes everything inside.
  projectContainer.textContent = "";

  // A for loop: repeat once for every project in the list.
  // i starts at 0 (the first item) and goes up by 1 each round (i++).
  // The loop stops when i reaches the length of the list.
  // Example with 4 projects: i = 0, 1, 2, 3, then stop.
  for (let i = 0; i < projectsToShow.length; i++) {
    // Take the project at position i and call it "project".
    const project = projectsToShow[i];

    // ----- Build the card, one piece at a time -----
    // Pattern for every piece:
    //   1. createElement makes a new, empty element (not on the page yet)
    //   2. fill it with text or settings
    //   3. classList.add gives it a class so styles.css can style it

    // The card itself: a <div> box that holds everything else.
    const card = document.createElement("div");
    card.classList.add("project-card");

    // The picture: an <img> element.
    const image = document.createElement("img");
    // src = where the picture file is (taken from the project object).
    image.src = project.image;
    // alt = a description of the picture, for screen readers.
    // The backticks ` ` make a template literal: ${...} is replaced by the value.
    image.alt = `Preview image of the ${project.title} project`;
    // width and height are required on every image by the handout.
    image.width = 400;
    image.height = 225;

    // The category tag: a small <span> label like "Design".
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = project.category;

    // The title: an <h3> heading.
    const title = document.createElement("h3");
    title.textContent = project.title;

    // The description: a <p> paragraph.
    // We keep it in a variable because the button below changes its text.
    const description = document.createElement("p");
    description.classList.add("card-text");
    description.textContent = project.description;

    // The Technical Skills button.
    const skillsButton = document.createElement("button");
    skillsButton.classList.add("skills-button");
    // type = "button" means it is a normal button, not a form submit button.
    skillsButton.type = "button";
    skillsButton.textContent = "Technical Skills";

    // =================================================================
    // FR5: Technical Skills button on each project card
    // Event: click
    // What it does: swaps the card's description for its technical skills,
    // and the next click swaps it back.
    // =================================================================

    // A true/false variable that remembers what THIS card is showing.
    // false = showing the description, true = showing the skills.
    // It is declared inside the loop with let, so every card gets its
    // own separate copy (let stays inside its block { }).
    // That is why clicking one card never changes another card.
    let showingSkills = false;

    // Listen for a click on THIS card's button.
    skillsButton.addEventListener("click", function () {
      if (showingSkills === false) {
        // The card shows the description, so switch to the skills.
        // .join(", ") turns the skills array into one piece of text:
        // ["HTML", "CSS"] becomes "HTML, CSS".
        // + joins the two pieces of text together.
        description.textContent = "Technical Skills123: " + project.skills.join(", ");
        skillsButton.textContent = "Description";
        // Remember that this card now shows the skills.
        showingSkills = true;
      } else {
        // The card shows the skills, so switch back to the description.
        description.textContent = project.description;
        skillsButton.textContent = "Technical Skills";
        // Remember that this card now shows the description.
        showingSkills = false;
      }
    });

    // ----- Put the pieces together -----
    // appendChild puts an element INSIDE another element.
    // The order here is the order you see on the card, top to bottom.
    card.appendChild(image);
    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(skillsButton);

    // Finally, put the finished card inside the box on the page.
    // This is the moment the card appears on screen.
    projectContainer.appendChild(card);
  }
}

// Writing a function does not run it. This line RUNS it,
// once, when the page loads, with the full list of projects.
renderProjects(projects);

// Put the current year in the footer.
// new Date() = today's date and time. getFullYear() = just the year, like 2026.
// (Both required by the handout.) The year goes into <span id="footer-year">.
document.getElementById("footer-year").textContent = new Date().getFullYear();


// =====================================================================
// FR3: Category filter buttons
// Event: click
// What it does: shows only the projects in the clicked category,
// and marks the clicked button as selected (the "active" class).
// =====================================================================

// querySelectorAll finds ALL elements with the class "filter-button".
// The dot means "class", just like in CSS. The result is a list of buttons.
const filterButtons = document.querySelectorAll(".filter-button");

// forEach (required by the handout) runs the function once for each button.
// Each time, "button" is the current button in the list.
filterButtons.forEach(function (button) {
  // Give this button a click listener.
  // "event" is the event object: information about the click.
  button.addEventListener("click", function (event) {
    // event.target = the button that was clicked.
    // dataset.category reads its data-category="..." attribute from the HTML.
    // Example: <button data-category="Web"> gives "Web".
    const category = event.target.dataset.category;

    // An empty variable. The if / else below decides what goes in it.
    let projectsToShow;

    if (category === "all") {
      // "All" was clicked: use the full list.
      projectsToShow = projects;
    } else {
      // Any other button: keep only the projects in that category.
      // filter tests every project with the arrow function and keeps
      // only the ones where the test is true. It makes a NEW list,
      // and the original projects list does not change.
      // The test: is this project's category the same as the clicked one?
      projectsToShow = projects.filter((project) => project.category === category);
    }

    // Draw the cards again, using the chosen list.
    renderProjects(projectsToShow);

    // Remove "active" from every filter button, one by one.
    for (let i = 0; i < filterButtons.length; i++) {
      filterButtons[i].classList.remove("active");
    }

    // Then add "active" to the button that was clicked,
    // so exactly one button looks selected.
    event.target.classList.add("active");
  });
});


// =====================================================================
// FR4: Contact form validation and live counter
// Events: submit (on the form) and input (on the message box)
// What it does: when Send is pressed, checks the name, email and message.
// Each mistake shows a red message under its field. If there are no
// mistakes, the form is replaced by a thank-you message.
// While typing, a counter shows how many characters are in the message.
// =====================================================================

// Find every element this feature uses, by its id in the HTML.
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const charCounter = document.getElementById("char-counter");
const thankYou = document.getElementById("thank-you");

// ----- The live counter -----
// The "input" event happens every time the text in the box changes
// (every key typed, deleted or pasted).
messageInput.addEventListener("input", function () {
  // .value = the text typed in the box.
  // .length = how many characters that text has.
  // A number + text gives text: 12 + "/200" becomes "12/200".
  charCounter.textContent = messageInput.value.length + "/200";
});

// ----- A named function that clears old error messages -----
// Sets each error paragraph back to empty text.
function clearErrors() {
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
}

// ----- The form check -----
// The "submit" event happens when Send is clicked (or Enter is pressed).
contactForm.addEventListener("submit", function (event) {
  // A form normally reloads the page when submitted.
  // preventDefault() stops that, so our messages stay on the screen.
  event.preventDefault();

  // Read what the visitor typed.
  // .value = the text in the field.
  // .trim() = remove spaces at the start and end, so "  " becomes "".
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Remove the error messages from the last time Send was pressed.
  clearErrors();

  // Count the mistakes. Start at 0 and add 1 for each broken rule.
  let errorCount = 0;

  // ----- Rule 1: the name is not empty -----
  if (name === "") {
    nameError.textContent = "Please enter your name.";
    // ++ adds 1 to the count.
    errorCount++;
  }

  // ----- Rule 2: the email has an @, with a dot somewhere after it -----
  // Check the email one character at a time with a for loop.
  // email[i] is the character at position i (positions start at 0).
  let foundAt = false;
  let foundDotAfterAt = false;

  for (let i = 0; i < email.length; i++) {
    if (email[i] === "@") {
      // We found the @ sign.
      foundAt = true;
    } else if (email[i] === "." && foundAt === true) {
      // We found a dot, and the @ was already found before it.
      foundDotAfterAt = true;
    }
  }

  // Example: "ana@gmail.com" -> foundAt = true, foundDotAfterAt = true -> OK
  // Example: "ana@gmail"     -> no dot after the @                    -> error
  // Example: "ana.gmail.com" -> no @ at all                           -> error
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    errorCount++;
  } else if (foundAt === false || foundDotAfterAt === false) {
    // || means OR: the email is wrong if either part is missing.
    emailError.textContent = "Please enter a valid email, like name@example.com.";
    errorCount++;
  }

  // ----- Rule 3: the message has at least 20 characters -----
  if (message.length < 20) {
    messageError.textContent = "Your message needs at least 20 characters. You have " + message.length + ".";
    errorCount++;
  }

  // ----- All rules checked: did anything fail? -----
  if (errorCount === 0) {
    // No mistakes. Hide the form by adding the "hidden" class.
    // In styles.css, .hidden { display: none; } makes it disappear.
    contactForm.classList.add("hidden");

    // Build the thank-you line with a template literal (required by the handout).
    // ${name} is replaced by the name the visitor typed.
    thankYou.textContent = `Thank you, ${name}! We will get back to you soon.`;

    // Show the thank-you line by removing its "hidden" class.
    thankYou.classList.remove("hidden");
  }
});
