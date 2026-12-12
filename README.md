# Adnan Al-Abbas portfolio

Use Node.js 22.12+ and npm. In the extracted portfolio folder run

```sh
npm ci
npm run dev
```

Visit the URL printed by Vite. Use an HTTP server for the JavaScript modules and SVG icons.

## Production

Run `npm run build` to regenerate dist and `npm run preview` to check it. Upload the contents of dist to a static web host. Relative paths support deployment under a subdirectory.

## Editing

- src/data.js holds the navigation, services, experience and 13 active projects. Project categories are product, website and design.
- src/components contains the section components, shared Icon and form logic. Edit the portrait introduction in Hero.jsx and the technology list in Skills.jsx.
- src/styles.css loads Tailwind v4, defines the original light and dark palette, and retains custom typography and component styling. Responsive Tailwind grids switch at 721px.
- src/App.jsx handles navigation tracking and section animations. Hero.jsx and Projects.jsx define Framer Motion effects. Reduced motion follows the device setting.
- public/assets contains the original photos, case studies, CV, local fonts and icon sprite with licenses.

## Contact and launch checks

The form sends visitor details to FormSubmit using the original email address. Verify the recipient and complete any activation requested by FormSubmit before relying on delivery. Test a real message from your deployed domain. To change the email, update Contact.jsx plus the email links in Hero.jsx and Footer.jsx. Review external links including the Retro Garage staging URL before publishing.

## Christmas greeting

The Christmas popup and sticky gift appear in December based on the visitor’s local date at page load. Change `campaign` in `src/components/Christmas.jsx` to change the month (1–12), delay (3500 milliseconds) or set enabled to false. For testing outside December, temporarily set month to the current month. Open a new private window for a fresh session.

The popup opens automatically once per session on an idle home page. Interaction cancels the timer. Use the gift to reopen it. The sticky button shrinks on small screens after the hero and hides while Contact is visible. The link scrolls to the existing contact form. Edit the inline SVG components in HolidayArt.jsx and seasonal styling in christmas.css. No additional packages are needed.
