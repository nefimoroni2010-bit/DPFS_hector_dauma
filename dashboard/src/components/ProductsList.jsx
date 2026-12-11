export default function ProductsList({ products }) {
  return (
    <section className="panel-card">
      <h3>Listado de Productos ({products.length})</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id}>
                <td>#{prod.id}</td>
                <td>{prod.name}</td>
                <td>{prod.categories?.join(', ') || '-'}</td>
                <td>
                  {prod.price !== undefined
                    ? `$ ${Number(prod.price).toLocaleString('es-AR')}`
                    : '-'}
                </td>
                <td>{prod.stock ?? 1} un.</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
