# midterm-engineering-college-<yourID>

**Project:** Engineering College — Static multi-page website  
**Author:** Musharraf Amadbekov  
**Course:** Web & Internet Basics — Midterm

---

## Project overview
A brochure-style, responsive, and accessible static website for *Engineering College*. Built with HTML5, CSS3, Bootstrap 5 and vanilla JavaScript (ES6). The site models an institution information architecture (Home, Programs, Admissions, Student Life, Contact, Registration) for prospective students.

---

## Page map
- `index.html` — Home (hero, featured programs, quick facts)  
- `about.html` — Programs (detailed blocks & comparison table)  
- `admissions.html` — Admissions process and tuition/fees table  
- `student-life.html` — Campus snapshots, clubs, FAQs (interactive)  
- `contact.html` — Contact page with basic form + anti-spam  
- `registration.html` — Advanced registration form with validation  

All pages share a fixed top navigation bar.

---

## Features implemented (highlights)
- **Responsive, mobile-first layout** using Bootstrap 5 and a custom spacing/type scale.
- **Fixed top navigation** with collapse on small screens and visible focus states.
- **Registration form (advanced)**:
  - Required fields: Full Name, Email, Phone, Program select, Study Mode (radio), Intake (date), Password + Confirm Password, Agreement checkbox.
  - Client-side validation with inline error messages and success confirmation state.
  - Proper labels and keyboard accessibility.
- **Contact form (basic)**:
  - Fields: Name, Email, Subject, Message.
  - Anti-spam measures: honeypot and a simple math question.
  - Clear success/failure feedback.
- **Accessibility & UX**:
  - Semantic HTML, ARIA attributes for important widgets, alt text for images, visible focus styles, logical heading hierarchy.
- **Two extra JavaScript interactions**:
  1. Program search/filter on the Home page (live filtering of program cards).
  2. FAQ accordion toggles on Student Life page (progressive enhancement-friendly).
- **Design considerations**:
  - Consistent color system, rhythm, card-based program layouts, legible typography and line lengths, hover/focus states.
- **Optimized assets**:
  - Vector logo (SVG) included. Web-friendly images used via picsum.photos as placeholders (download and optimize if replacing).

---

## Known limitations
- Images are placeholder images from Picsum for demonstration; replace with optimized institutional images for final delivery.
- No server-side processing — contact and registration forms only simulate submissions with client-side confirmation. For real applications, integrate a backend or third-party form processor.
- No PDF export of submitted forms is implemented.

---

## Attribution / credits
- Placeholder images: `https://picsum.photos/` (public image placeholders). Replace with licensed assets for production.
- Framework: Bootstrap 5 (CDN).
- Logo: original simple SVG included.

---

## Live URL
*(Add your deployed GitHub Pages URL here after deployment — e.g., `https://<username>.github.io/midterm-engineering-college-<yourID>/`)*

---

## How to navigate the site (for reviewers)
Open `index.html` or the live URL. Use the top navigation to move between pages. Key areas to review:
- Home (`index.html`) — hero + program filter.
- Registration (`registration.html`) — test validation behavior (invalid vs valid).
- Contact (`contact.html`) — test anti-spam and submission feedback.
- Student Life (`student-life.html`) — try the FAQ toggles.

---

If you need any edits, additional pages (Faculty, Careers), or replacement images suitable for attribution, I can prepare those files next.
