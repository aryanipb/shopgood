export function Hero() {
  return (
    <section className="hero-panel">
      <div className="hero-copy">
        <p className="eyebrow">MVP launch foundation</p>
        <h2>Professional ecommerce architecture, built to scale.</h2>
        <p className="hero-text">
          ShopGood starts with a real 3-tier design: React frontend server, Node.js
          backend server, and MongoDB database server. This first milestone focuses
          on a clean storefront foundation with dynamic featured products.
        </p>
        <div className="hero-actions">
          <a className="primary-action" href="#catalog">
            Explore Catalog
          </a>
          <a className="secondary-action" href="#architecture">
            View Architecture
          </a>
        </div>
      </div>
      <div className="hero-stats" id="architecture">
        <div>
          <strong>3</strong>
          <span>server layers</span>
        </div>
        <div>
          <strong>REST</strong>
          <span>API-first backend</span>
        </div>
        <div>
          <strong>Free</strong>
          <span>open-source stack</span>
        </div>
      </div>
    </section>
  );
}

