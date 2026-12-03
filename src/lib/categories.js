// Single source of truth for the portfolio categories.
// Used by the admin form, the server actions and the public Work section,
// so a category can never be spelled two different ways.

export const CATEGORIES = [
  { name: "Social Media", hint: "Posts, ads and campaigns" },
  { name: "Branding", hint: "Logos, identity, guidelines" },
  { name: "Websites", hint: "UI design and web pages" },
  { name: "Print Item", hint: "Flyers, cards, packaging" },
];

export const CATEGORY_NAMES = CATEGORIES.map((category) => category.name);