# Consulting company website

React site built with Vite and React Router.

    npm install
    npm run dev      # work on it at http://localhost:5173
    npm run build    # production files go to dist/

## Make it yours

1. `src/data/site.js`: company name, email, phone, address and contact form endpoint.
2. `src/data/projects.js`: replace the three sample projects, then set `isSample` to `false`.
3. `src/data/services.js`: all 19 services, the building stages and the "What is going on" list. Menus, pages and footer update from this file.
4. `src/pages/Approach.jsx`: check the steps and promises match how you really work.
5. Colours and type are at the top of `src/styles.css`. The logo is in `src/components/Layout.jsx`, and the browser icon is `public/favicon.svg`.

The contact form sends nothing until `formEndpoint` is set. Any service that accepts a form POST works, such as Formspree.

## Put it online

Upload to Vercel or Netlify. Redirect rules for page links are included for both (`vercel.json`, `public/_redirects`).
On another host, send unknown paths to `index.html`.
