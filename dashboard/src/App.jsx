import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [productsData, setProductsData] = useState({ count: 0, countByCategory: {}, products: [] });
  const [usersData, setUsersData] = useState({ count: 0, users: [] });
  const [lastProductDetail, setLastProductDetail] = useState(null);

  useEffect(() => {
    // 1. Obtener listado de productos y categorías
    fetch('http://localhost:3000/api/products')
      .then(res => res.json())
      .then(data => {
        setProductsData(data);
        if (data.products && data.products.length > 0) {
          const lastProd = data.products[data.products.length - 1];
          fetch(lastProd.detail)
            .then(res => res.json())
            .then(detailData => setLastProductDetail(detailData));
        }
      })
      .catch(err => console.error('Error cargando productos:', err));

    // 2. Obtener listado de usuarios
    fetch('http://localhost:3000/api/users')
      .then(res => res.json())
      .then(data => setUsersData(data))
      .catch(err => console.error('Error cargando usuarios:', err));
  }, []);

  const totalCategories = Object.keys(productsData.countByCategory || {}).length;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>🎮 Dashboard | Insert Coin San Isidro</h1>
        <a href="http://localhost:3000" target="_blank" rel="noreferrer" className="btn-store">
          Ir a la Tienda Web ↗
        </a>
      </header>

      {/* 3 Paneles simples con totales */}
      <section className="kpi-grid">
        <div className="kpi-card purple">
          <h3>Total de Productos</h3>
          <p className="kpi-number">{productsData.count}</p>
        </div>
        <div className="kpi-card green">
          <h3>Total de Usuarios</h3>
          <p className="kpi-number">{usersData.count}</p>
        </div>
        <div className="kpi-card yellow">
          <h3>Total de Categorías</h3>
          <p className="kpi-number">{totalCategories}</p>
        </div>
      </section>

      {/* Paneles centrales: Último producto creado + Categorías */}
      <section className="middle-grid">
        <div className="panel-box">
          <h2>🆕 Último Producto Creado</h2>
          {lastProductDetail ? (
            <div className="last-product">
              <img src={lastProductDetail.imageUrl} alt={lastProductDetail.name} />
              <div>
                <span className="badge">{lastProductDetail.categories?.[0] || 'General'}</span>
                <h3>{lastProductDetail.name}</h3>
                <p>{lastProductDetail.description}</p>
                <p className="price">$ {Number(lastProductDetail.price).toLocaleString('es-AR')}</p>
              </div>
            </div>
          ) : (
            <p className="muted">Cargando último producto...</p>
          )}
        </div>

        <div className="panel-box">
          <h2>📂 Categorías y Totales</h2>
          <div className="categories-list">
            {Object.entries(productsData.countByCategory || {}).map(([categoryName, total]) => (
              <div key={categoryName} className="category-item">
                <span>{categoryName}</span>
                <span className="badge-count">{total} prod.</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Panel con el listado completo de productos */}
      <section className="panel-box">
        <h2>📦 Listado de Productos en Base de Datos</h2>
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Descripción</th>
            </tr>
          </thead>
          <tbody>
            {(productsData.products || []).map(prod => (
              <tr key={prod.id}>
                <td>#{prod.id}</td>
                <td><strong>{prod.name}</strong></td>
                <td><span className="badge">{prod.categories?.[0] || '-'}</span></td>
                <td>{prod.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;

