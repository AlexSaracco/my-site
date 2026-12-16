# The Team Portfolio

ITC 240 Web Fluency, Fall 2026
Students: Alex Saracco and Caden Sieger  |  UMB emails: a.saracco001@umb.edu, caden.sieger001@umb.edu

## About this project

A one-page portfolio for Alex Saracco and Caden Sieger. It is for recruiters and employers. It shows who we are, four of our class projects, our skills and our experience, plus a contact form.

## Live site

Not published

## Features

- **Dark mode toggle (click):** The button switches the page between light and dark colors. The button text changes to show the other mode.
- **Projects built from an array (none, runs when the page loads):** The project cards are not in the HTML. JavaScript builds them from a list of projects in `script.js`.
- **Category filter buttons (click):** Each button shows only the projects in its category. "All" shows everything. The selected button is highlighted.
- **Contact form validation and live counter (submit and input):** The form checks the name, email and message. Each mistake shows a red message under the field. If there are no mistakes, the form is replaced by a thank-you message. A counter shows how many characters are typed, out of 200.
- **Technical Skills button on project cards (click):** The button swaps the card's description for the skills used in that project. Clicking again brings the description back.

## How to run it

1. Download and unzip the project folder.
2. Keep `index.html`, `styles.css`, `script.js` and the `images` folder in the same folder.
3. Open `index.html` in Google Chrome.

## Files

- `index.html`: page structure and content.
- `styles.css`: colors, layout, dark mode and phone layout.
- `script.js`: dark mode, project cards, filters, Technical Skills buttons and form checks.
- `images/`: profile photos and project screenshots.
- `README.md`: this file.

## What I learned

### Alex Saracco

I speak Hungarian and English, and I started learning JavaScript this year. JavaScript does not change colors itself. It adds or removes classes, and the CSS does the rest. That is how our dark mode works. I learned to build elements with `createElement` and add them with `appendChild`, so our project cards come from a list, not from the HTML. Every feature follows the same steps: find the element, listen for an event, change the page. A variable made with `let` inside a loop is new for every card, so the cards do not affect each other.

## A problem I solved

### Alex Saracco

When we combined Caden's HTML with my JavaScript, it did not work at first. We had written our parts separately and used different names for the ids. My code used `getElementById("theme-button")`, while the button in the HTML was named `darkModeButton`, so the code could not find it. We agreed on one naming style, lowercase with dashes like `dark-mode-button`, and used the same names in both files. Then every feature worked.

## Who did what

- **Alex Saracco:** Wrote the JavaScript (`script.js`), picked the four projects, took the project screenshots, and added his own content and photo.
- **Caden Sieger:** Built the HTML (`index.html`): the sections, the table and the contact form. Wrote his own About section and experience rows.

## Credits

- Images: The project images are screenshots of our own class projects. The profile photos are our own.
- AI tools: We used Claude (Anthropic) to plan the site, draft the starter code based on our class slides, and test it. Caden wrote the HTML structure, and we added our own content, photos and class projects. We used Claude to merge our work, fix problems, and explain the code line by line.
- Class materials: Our ITC 240 lecture slides.
