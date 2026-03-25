export function Header() {
  return (
    <header className="site-header">
      <div className="brand-lockup">
        <span className="brand-mark">SG</span>
        <div>
          <p className="eyebrow">client server commerce</p>
          <h1>ShopGood</h1>
        </div>
      </div>
      <nav className="top-nav">
        <a href="#deals">Deals</a>
        <a href="#catalog">Catalog</a>
        <a href="#why-shopgood">Why ShopGood</a>
      </nav>
    </header>
  );
}

