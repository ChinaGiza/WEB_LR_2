# MineHost website

Responsive seven-page website based on the supplied MineHost HTML/CSS and the Lab 2 design-system rules.

Pages: index (home), plans (tariff catalog), server (tariff details), cores (features), contacts, blog, and post (article).

Each of the seven pages has its own HTML file, page stylesheet in css/, and page script in js/. Shared design tokens are in css/tokens.css; shared components, layout and responsive rules are in css/site.css. The UI Kit is documented in docs/ui-kit.html.

The site includes a saved light/dark theme, responsive mobile menu, tariff and core filters, blog search, copy-IP and share actions, FAQ accordion, scroll progress and reveal animations. It uses semantic page landmarks, a skip link, visible keyboard focus, reduced-motion support, and minimum 44 px controls on mobile. Main reference widths are 1440 px (12 columns), 768 px (8 columns), and 375 px (4 columns); also check 320 px for overflow.

The validated contact form opens the visitor's mail app; connect it to a backend to receive requests directly. The UI Kit is a documentation page and is not counted among the seven public site pages.

Run locally from this folder with: python -m http.server 8000
Then open http://localhost:8000/index.html
