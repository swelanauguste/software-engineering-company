# kingship website

Static HTML/CSS website for https://kingship.info/, served from this repository. No build step or JavaScript is required.

## Preview

Run `python3 -m http.server 8000` from the repository and visit http://localhost:8000.

## Kingship Analytics

The optional script in `analytics.js` loads the Kingship tracker on https://kingship.info and https://www.kingship.info only. Local previews send no analytics. In [Kingship Analytics](https://analytics.kingship.info/), check that each origin serving the site is registered and active under Websites. No API key is needed.

The tracker counts page loads and respects Do Not Track and Global Privacy Control. Custom events include `invoices_click`, `driving_theory_click`, `contact_click` (links to the contact section), `email_click`, `phone_click` and `enquiry_attempt`. The last event records a validated submission attempt without field values. FormSubmit handles delivery separately.

After publishing, open the site and select a project link. Check for successful requests to `https://analytics.kingship.info/collect/` and confirm the page view and click in the dashboard.

## Enquiry form setup

The contact form posts to FormSubmit and is configured to deliver enquiries to `kingship.lc@gmail.com`. All three visible fields are required. FormSubmit provides its verification and submission-status pages; email and telephone links remain available if submission fails.

Before making the form available to customers:

1. Serve the site over HTTP(S), submit a test enquiry yourself, and complete FormSubmit's verification.
2. Open the activation email sent to `kingship.lc@gmail.com` and confirm the receiving address. Check spam if needed.
3. Submit a second test enquiry and verify the email arrives with name, email and project description, and that Reply goes to the submitted email address.
4. Check the form on a phone and desktop, including an empty form and an invalid email address.

The form integration has been configured in source; inbox activation and end-to-end delivery have not been verified. Keep FormSubmit's default CAPTCHA enabled. Do not add private credentials to the page.

FormSubmit documentation: https://formsubmit.co/

## Content to complete

The Completed projects section links to Invoices and Driving Theory, supplied by the owner as completed work. Descriptions are intentionally brief because the linked applications could not be inspected during this update.

The Solutions section contains explicitly labeled illustrative use cases, not client case studies. Replace or supplement them with approved real project descriptions, screenshots and substantiated results when available. The About section introduces founder and technical lead Swelan R. Auguste using the supplied professional biography, with LinkedIn and GitHub links. A real founder photo can be added when provided; the current image depicts software code. Education entries with unconfirmed completion status have been omitted. No client endorsements, results, credentials, response times or project prices have been invented.

## Publishing

The existing `CNAME` points to `kingship.info`. Publish through the repository's existing GitHub Pages workflow. `robots.txt` and `sitemap.xml` use the same canonical domain. Local edits do not change the live website until published.
