export interface Product {
  id: number;
  name: string;
  brand: string;
  score: number;
  scoreLabel: string;
  image: string;
  imageBg: string;
  analysis: string;
  tags: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: "Fig and Olive Crackers, Fig and Olive",
    brand: "Lesley Stowe",
    score: 46,
    scoreLabel: "Avoid",
    image: "/images/products/fig-olive-crackers.png",
    imageBg: "#8B7355",
    analysis:
      "This product's low score mainly comes from the processed sugars, like honey and brown sugar, which can impact your family's health when consumed frequently, especially for kids who are still developing. Additionally, there are several additives that aren't ideal for your goal of avoiding processed foods, making this a choice to consider more carefully.",
    tags: ["Processed Sugars", "Additives", "Low Score"],
  },
  {
    id: 2,
    name: "Organic Green Pea Penne Pasta",
    brand: "Tolerant Foods",
    score: 88,
    scoreLabel: "Great",
    image: "/images/products/green-pea-pasta.png",
    imageBg: "#4A7C59",
    analysis:
      "This is an excellent choice for your family! Made with a single organic ingredient — green pea flour — this pasta is packed with plant-based protein and fiber. No artificial additives, preservatives, or seed oils. A genuinely clean product that supports your goal of wholesome, minimally processed foods.",
    tags: ["Organic", "High Protein", "Single Ingredient"],
  },
  {
    id: 3,
    name: "Classic Marinara Sauce",
    brand: "Rao's Homemade",
    score: 72,
    scoreLabel: "Good",
    image: "/images/products/marinara-sauce.png",
    imageBg: "#C44536",
    analysis:
      "A solid choice overall. Made with Italian whole peeled tomatoes, olive oil, and fresh ingredients. The relatively simple ingredient list is a positive sign. Minor deductions for naturally occurring sugars from tomatoes and the sodium content, but no artificial preservatives or added sugars detected.",
    tags: ["No Added Sugar", "Natural", "Simple Ingredients"],
  },
  {
    id: 4,
    name: "Chocolate Hazelnut Spread",
    brand: "Nutella",
    score: 28,
    scoreLabel: "Avoid",
    image: "/images/products/chocolate-spread.png",
    imageBg: "#5C3D2E",
    analysis:
      "This product scores very low due to its high sugar content — sugar is the first ingredient, making up over 50% of the product. It also contains palm oil and artificial vanillin. For families looking to reduce processed sugars and questionable oils, this product should be avoided or consumed very sparingly.",
    tags: ["High Sugar", "Palm Oil", "Artificial Flavoring"],
  },
  {
    id: 5,
    name: "Wild Caught Alaskan Salmon",
    brand: "Wild Planet",
    score: 94,
    scoreLabel: "Excellent",
    image: "/images/products/wild-salmon.png",
    imageBg: "#2E6B8A",
    analysis:
      "Outstanding choice! This wild-caught salmon contains just one ingredient — salmon. No added oils, water, or fillers. Rich in omega-3 fatty acids and high-quality protein. Sustainably sourced with full traceability. One of the cleanest canned protein options available for your family.",
    tags: ["Wild Caught", "Omega-3", "Single Ingredient"],
  },
];
