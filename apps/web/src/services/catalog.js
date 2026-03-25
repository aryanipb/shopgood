const fallbackProducts = [
  {
    id: "sku-wireless-headset",
    slug: "auralux-pro-wireless-headset",
    name: "Auralux Pro Wireless Headset",
    category: "Electronics",
    brand: "Auralux",
    price: 129.99,
    originalPrice: 179.99,
    rating: 4.7,
    reviews: 1284,
    badge: "Top Rated",
    description: "Immersive wireless audio with focused noise reduction and all-day comfort."
  },
  {
    id: "sku-standing-desk",
    slug: "nordfold-standing-desk",
    name: "NordFold Standing Desk",
    category: "Home Office",
    brand: "NordFold",
    price: 349.99,
    originalPrice: 449.99,
    rating: 4.6,
    reviews: 642,
    badge: "Best Deal",
    description: "Motorized standing desk with memory presets and cable management."
  },
  {
    id: "sku-travel-backpack",
    slug: "atlas-carry-travel-backpack",
    name: "Atlas Carry Travel Backpack",
    category: "Travel",
    brand: "Atlas Carry",
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.8,
    reviews: 934,
    badge: "Popular",
    description: "Structured travel backpack with laptop sleeve and modular packing zones."
  },
  {
    id: "sku-coffee-maker",
    slug: "brewcraft-precision-coffee-maker",
    name: "BrewCraft Precision Coffee Maker",
    category: "Kitchen",
    brand: "BrewCraft",
    price: 159.99,
    originalPrice: 229.99,
    rating: 4.5,
    reviews: 518,
    badge: "Limited Offer",
    description: "Programmable coffee brewer with thermal carafe and precision temperature control."
  }
];

function filterFallbackProducts({ q = "", category = "all", sort = "featured" }) {
  let products = [...fallbackProducts];

  if (q) {
    const searchTerm = q.toLowerCase();
    products = products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
  }

  if (category !== "all") {
    products = products.filter((product) => product.category === category);
  }

  if (sort === "price-asc") {
    products.sort((left, right) => left.price - right.price);
  } else if (sort === "price-desc") {
    products.sort((left, right) => right.price - left.price);
  } else if (sort === "rating-desc") {
    products.sort((left, right) => right.rating - left.rating);
  }

  return {
    products,
    total: products.length,
    availableCategories: [...new Set(fallbackProducts.map((product) => product.category))]
  };
}

export async function fetchFeaturedProducts() {
  try {
    const response = await fetch("http://localhost:4000/api/products/featured");

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    return await response.json();
  } catch {
    return {
      products: fallbackProducts,
      source: "fallback"
    };
  }
}

export async function fetchCatalog({ q = "", category = "all", sort = "featured" }) {
  const searchParams = new URLSearchParams({ q, category, sort });

  try {
    const response = await fetch(`http://localhost:4000/api/products?${searchParams}`);

    if (!response.ok) {
      throw new Error("Failed to fetch catalog");
    }

    return await response.json();
  } catch {
    return filterFallbackProducts({ q, category, sort });
  }
}

export async function fetchProduct(productId) {
  try {
    const response = await fetch(`http://localhost:4000/api/products/${productId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }

    return await response.json();
  } catch {
    const product = fallbackProducts.find((item) => item.id === productId);

    if (!product) {
      throw new Error("Product not found");
    }

    return { product };
  }
}
