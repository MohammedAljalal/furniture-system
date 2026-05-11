# Methodology Document

## 1. Purpose
The purpose of this project is to develop a fully functional, responsive, and professional e-commerce website for a furniture brand named "DreamHouse", owned by Mayada. The website showcases modern furniture, provides room design capabilities, offers exclusive deals, and allows customers to easily contact the business. The project demonstrates the use of core web technologies (HTML, CSS, JavaScript) to build a premium user experience without relying on external frameworks.

## 2. Target Users
The target audience includes:
- Homeowners looking to furnish or redecorate their homes.
- Interior designers seeking inspiration and modern furniture pieces.
- Online shoppers looking for exclusive offers on high-quality furniture.

## 3. Sitemap
The website consists of the following structure:
- **Home (`index.html`)**: The landing page featuring a hero slider, categories, and featured products.
- **Services (`services.html`)**: Details the services offered, generated dynamically, and includes a media video.
- **Products (`products.html`)**: A catalog of furniture items with filtering capabilities.
- **Room Designer (`room-designer.html`)**: An interactive drag-and-drop tool to visualize furniture layouts.
- **Offers (`offers.html`)**: Highlights current discounts and promotions with a dynamic carousel.
- **About Us (`about.html`)**: Details the company's history, mission, and operating hours.
- **Contact Us (`contact.html`)**: Provides a contact form, location map, and contact information.

## 4. Design Choices
- **Theme**: A premium, modern design with a built-in Dark/Light mode toggle.
- **Color Palette**: Amber (`#D97706` / `#F59E0B`) as the primary accent color, providing warmth and elegance, paired with deep slate colors for dark mode and crisp whites for light mode.
- **Typography**: Used Google Fonts (`Outfit` for headings and `Inter` for body text) to ensure readability and a contemporary feel.
- **Layout**: Utilized CSS Grid and Flexbox for fully responsive layouts that adapt beautifully to mobile, tablet, and desktop screens.
- **Interactions**: Smooth hover effects, scroll animations, and draggable elements enhance the user experience.

## 5. Feature List
### HTML Features
- Semantic HTML5 structure (header, nav, section, footer).
- Embedded multimedia (`iframe` for YouTube video and Google Maps).
- HTML Tables with `colspan`/`rowspan` (`about.html`).
- Ordered and Unordered Lists (`about.html`, `index.html`).
- External links opening in new tabs (`target="_blank"`) and `mailto:` links.

### CSS Features (styles.css)
- External stylesheet exclusively.
- Custom CSS variables for easy theming (Dark/Light mode).
- Advanced box-model styling, flexbox/grid alignments.
- Responsive design via `@media` queries.
- Scroll animations (`.scroll-animate`).

### JavaScript Features (script.js)
- **Interactive UI**: A Dark Mode toggle saving preferences to `localStorage`, and a mobile navigation menu.
- **Form Validation**: Custom client-side validation for the contact form with visible error messages.
- **Dynamic Content**: Generating the "Services" grid dynamically from a JavaScript array.
- **Carousels**: Custom drag-and-drop enabled carousels for products and offers.

## 6. Team Contributions
- **Mayada (Website Owner / Project Lead)**: Overall vision, content strategy, and final approval of the design.
- **Developer**: Implemented the HTML structure, crafted the CSS styling system, built the JavaScript interactive features, and ensured all technical requirements were fully met.
