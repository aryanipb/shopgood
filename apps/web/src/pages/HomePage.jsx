import { useEffect, useState } from "react";
import { CatalogFilters } from "../components/CatalogFilters";
import { CatalogSection } from "../components/CatalogSection";
import { CatalogShowcase } from "../components/CatalogShowcase";
import { Hero } from "../components/Hero";
import { fetchCatalog, fetchFeaturedProducts } from "../services/catalog";

export function HomePage() {
  const [featuredCatalog, setFeaturedCatalog] = useState({
    products: [],
    source: "loading"
  });
  const [catalogQuery, setCatalogQuery] = useState({
    q: "",
    category: "all",
    sort: "featured"
  });
  const [catalogResults, setCatalogResults] = useState({
    products: [],
    total: 0,
    availableCategories: []
  });

  useEffect(() => {
    let active = true;

    fetchFeaturedProducts().then((data) => {
      if (active) {
        setFeaturedCatalog(data);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    fetchCatalog(catalogQuery).then((data) => {
      if (active) {
        setCatalogResults(data);
      }
    });

    return () => {
      active = false;
    };
  }, [catalogQuery]);

  return (
    <main>
      <Hero />
      <CatalogSection
        products={featuredCatalog.products}
        source={featuredCatalog.source}
      />
      <CatalogFilters
        search={catalogQuery.q}
        category={catalogQuery.category}
        sort={catalogQuery.sort}
        availableCategories={catalogResults.availableCategories}
        onSearchChange={(value) =>
          setCatalogQuery((current) => ({
            ...current,
            q: value
          }))
        }
        onCategoryChange={(value) =>
          setCatalogQuery((current) => ({
            ...current,
            category: value
          }))
        }
        onSortChange={(value) =>
          setCatalogQuery((current) => ({
            ...current,
            sort: value
          }))
        }
      />
      <CatalogShowcase products={catalogResults.products} total={catalogResults.total} />
      <section className="info-strip" id="why-shopgood">
        <div>
          <p className="eyebrow">Current goal</p>
          <h2>Usable ecommerce MVP first.</h2>
        </div>
        <p>
          The next milestones add authentication, cart, wishlist, checkout, orders,
          and an admin dashboard on top of this baseline.
        </p>
      </section>
    </main>
  );
}
