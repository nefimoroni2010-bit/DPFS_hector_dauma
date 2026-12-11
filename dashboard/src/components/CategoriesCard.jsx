export default function CategoriesCard({ countByCategory }) {
  const entries = Object.entries(countByCategory || {});

  return (
    <section className="panel-card">
      <h3>Categorías de Productos</h3>
      {entries.length === 0 ? (
        <p className="muted">Sin categorías registradas.</p>
      ) : (
        <div className="categories-grid">
          {entries.map(([categoryName, count]) => (
            <div key={categoryName} className="category-pill">
              <span>{categoryName}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
