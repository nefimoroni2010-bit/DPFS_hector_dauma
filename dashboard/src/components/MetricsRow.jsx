export default function MetricsRow({ totalProducts, totalUsers, totalCategories }) {
  const cards = [
    { title: 'Total de Productos', value: totalProducts, accent: '#b076eb' },
    { title: 'Total de Usuarios', value: totalUsers, accent: '#25d366' },
    { title: 'Total de Categorías', value: totalCategories, accent: '#ffd166' }
  ];

  return (
    <section className="metrics-grid">
      {cards.map((card) => (
        <article
          key={card.title}
          className="metric-card"
          style={{ borderTop: `4px solid ${card.accent}` }}
        >
          <span className="metric-label">{card.title}</span>
          <strong className="metric-value" style={{ color: card.accent }}>
            {card.value}
          </strong>
        </article>
      ))}
    </section>
  );
}
