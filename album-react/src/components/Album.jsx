import Card from "./Card";

function Album() {
  const cards = Array.from({ length: 9 });

  return (
    <section className="py-5 dark-section">
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-4">
          {cards.map((_, i) => (
            <Card key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Album;
