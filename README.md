# FAQ Help Centre Website

A responsive, multi-page **Frequently Asked Questions** website built with plain HTML, CSS and JavaScript. Visitors can browse questions by category, search by keyword, expand answers, see popular questions, and submit a new question through a validated form. No frameworks, build tools or backend are needed.

> Project 23: Frequently Asked Questions Website (web development project)

<!-- Add a screenshot after you push: ![Home page](screenshots/home.png) -->

## Features

- **Home page** that explains the purpose of the help centre, with a search box, category cards and recently updated answers
- **FAQ page** listing every question, with 4 categories, category filter buttons and live keyword search
- **Expandable answers** (accordion), each with its own answer, category tag and "Last updated" date
- **Popular questions page** showing the 5 most-viewed questions
- **Topics page** grouping questions by visitor type (New Visitors, Students, Parents & Guardians)
- **Contact page** with support details and a **"Submit a new question"** form
- **Form validation** for the required name, category and question (at least 10 characters), plus a valid email format, with a confirmation message after a valid submission
- **Navigation menu on every page**, with the current page highlighted and a "Back to Help Centre home" link on every inner page
- **Responsive layout** for phones, tablets and desktops (mobile-first, with a hamburger menu on small screens)
- **Footer** naming the organisation responsible for the information
- Accessible markup: labelled form fields, `aria-expanded` on accordions, keyboard focus styles

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, Flexbox, Grid, media queries) |
| Behaviour | Vanilla JavaScript (ES6) |
| Storage | Browser `localStorage` (for submitted questions) |

## Project Structure

```
faq-website/
├── index.html      # Home page
├── faq.html        # All FAQs: category filter + search + accordion
├── popular.html    # Most popular questions
├── topics.html     # Questions grouped by visitor type
├── contact.html    # Contact details + submit-a-question form
├── style.css       # All styling and responsive rules
├── data.js         # All content: organisation name, categories, FAQs, contact info
└── main.js         # Shared header/footer + logic for every page
```

### How it works

- Every page has `<body data-page="...">`. `main.js` reads that value, builds the shared header, navigation and footer, then runs the code for that page.
- All content lives in `data.js`, so the FAQ, popular and topics pages all update when you edit one place.
- `data.js` must load **before** `main.js` in each HTML file.

## Getting Started

You need only a web browser.

**Option 1: open the file**
1. Clone or download this repository.
2. Double-click `index.html`.

**Option 2: run a local server** (recommended)

```bash
# Python
python3 -m http.server 3000

# or Node.js
npx serve .
```

Then open `http://localhost:3000`. In VS Code you can also use the **Live Server** extension.

## Customising the Content

Open `data.js` and edit:

```js
const ORG_NAME = "Riverside Community Library";   // shown in the header and footer

const FAQS = [
  {
    id: 11,                          // unique number
    category: "Membership",          // must exactly match a name in CATEGORIES
    audience: "Students",            // must exactly match a name in AUDIENCES
    views: 120,                      // used to rank the Popular page
    updated: "2026-12-01",           // YYYY-MM-DD, in quotes
    q: "Your question?",
    a: "Your answer."
  },
  // ...
];
```

- To add a category, add it to `CATEGORIES`. Cards, filter buttons and the form dropdown update automatically.
- To change the theme colours, edit the variables at the top of `style.css` (`--primary`, `--pink`, `--accent`, `--grad`).
- Update `CONTACT` for your own email, phone, hours and address.

## Requirements Coverage

| Requirement | Where |
|---|---|
| Home page explaining the purpose | `index.html` |
| FAQ listing, 4+ categories, separate answer for each question | `faq.html`, `data.js` |
| Expand/collapse answers | `createFaqItem()` in `main.js` |
| Category selection | Filter buttons in `initFaq()` |
| Keyword search | Search box in `initFaq()` |
| Popular questions page | `popular.html` |
| Contact/support page and contact details | `contact.html` |
| Question form, validation, confirmation message | `initContact()` in `main.js` |
| Navigation menu, home link on every page | `renderLayout()` in `main.js` |
| Responsive layout | Media queries in `style.css` |
| "Last updated" dates | Shown on every answer and on the home page |
| Questions grouped by visitor type | `topics.html` |
| Footer naming the organisation | `renderLayout()` in `main.js` |

## Known Limitations and Future Improvements

- Submitted questions are saved only in the visitor's own browser (`localStorage`). They are not sent anywhere. To receive them, add a backend such as a Node.js/Express endpoint (`POST /api/questions`) with a database, then replace the `localStorage` lines in `main.js` with a `fetch()` call.
- Questions are edited by hand in `data.js`. An admin page or a CMS could manage them.
- Possible additions: highlighting matched search keywords, "Was this helpful?" voting, dark mode, multi-language support.

## Deploying on GitHub Pages

1. Push the files to a GitHub repository, with `index.html` at the top level.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Your site will be live at `https://<your-username>.github.io/<repository-name>/`.

## License

This project is released under the [MIT License](LICENSE). Add a `LICENSE` file to the repository, or replace this section with the licence you prefer.
