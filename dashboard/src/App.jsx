import { useEffect, useState } from 'react';
import MetricsRow from './components/MetricsRow';
import LastProductCard from './components/LastProductCard';
import CategoriesCard from './components/CategoriesCard';
import ProductsList from './components/ProductsList';
import UsersList from './components/UsersList';
import './App.css';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'https://dpfshectordauma-production.up.railway.app';

export default function App() {
  const [productsData, setProductsData] = useState({
    count: 0,
    countByCategory: {},
    products: []
  });
  const [usersData, setUsersData] = useState({
    count: 0,
    users: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [productsRes, usersRes] = await Promise.all([
          fetch(`${API_BASE_URL}/api/products`),
          fetch(`${API_BASE_URL}/api/users`)
        ]);

        if (!productsRes.ok || !usersRes.ok) {
          throw new Error('No se pudieron cargar los datos de la API');
        }

        const [productsJson, usersJson] = await Promise.all([
          productsRes.json(),
          usersRes.json()
        ]);

        setProductsData(productsJson);
        setUsersData(usersJson);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const lastProduct =
    productsData.products.length > 0
      ? productsData.products[productsData.products.length - 1]
      : null;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Insert Coin San Isidro — Dashboard</h1>
          <p className="muted">Panel administrativo conectado a API REST</p>
        </div>
      </header>

      {loading && <p className="status-msg">Cargando métricas desde la API...</p>}
      {error && <p className="error-msg">Error: {error}</p>}

      {!loading && !error && (
        <main className="dashboard-content">
          <MetricsRow
            totalProducts={productsData.count}
            totalUsers={usersData.count}
            totalCategories={Object.keys(productsData.countByCategory || {}).length}
          />

          <div className="two-cols">
            <LastProductCard product={lastProduct} />
            <CategoriesCard countByCategory={productsData.countByCategory} />
          </div>

          <ProductsList products={productsData.products} />
          <UsersList users={usersData.users} />
        </main>
      )}
    </div>
  );
}

