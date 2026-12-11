export default function LastProductCard({ product }) {
  if (!product) {
    return (
      <section className="panel-card">
        <h3>Último Producto Cargado</h3>
        <p className="muted">No hay productos cargados todavía.</p>
      </section>
    );
  }

  return (
    <section className="panel-card">
      <h3>Último Producto Cargado</h3>
      <div className="last-product">
        {product.imageUrl && (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="last-product-img"
          />
        )}
        <div>
          <h4>{product.name}</h4>
          <p className="muted">{product.description}</p>
          <div className="badges-row">
            <span className="badge">
              Categoría: {product.categories?.[0] || 'Sin categoría'}
            </span>
            <span className="badge badge-green">
              Stock: {product.stock ?? 1} un.
            </span>
            {product.price !== undefined && (
              <span className="badge badge-gold">
                $ {Number(product.price).toLocaleString('es-AR')}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
