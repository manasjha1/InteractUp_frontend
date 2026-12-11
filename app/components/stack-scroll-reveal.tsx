type Card = {
  index: string;
  title: string;
  description: string;
  image: string;
};

const IMG = "auto=format&fit=crop&w=1200&q=80";

const CARDS: Card[] = [
  {
    index: "01",
    title: "Thrown forms, quiet finishes",
    description:
      "Hand-built ceramics that reward a slow look — soft glaze, honest weight, and surfaces that feel made rather than manufactured.",
    image: `https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?${IMG}`,
  },
  {
    index: "02",
    title: "Light through linen and clay",
    description:
      "A studio catalog built around texture and restraint, where each frame leaves room for the object to breathe.",
    image: `https://images.unsplash.com/photo-1589939705384-5185137a7f0f?${IMG}`,
  },
  {
    index: "03",
    title: "Objects with a longer memory",
    description:
      "Pieces shaped to outlast trends — matte stoneware, warm ash glaze, and forms that settle into daily use.",
    image: `https://images.unsplash.com/photo-1541123603104-512919d6a96c?${IMG}`,
  },
  {
    index: "04",
    title: "A shelf worth returning to",
    description:
      "Curated vessels and tableware arranged like a small exhibition — tactile, calm, and easy to browse.",
    image: `https://images.unsplash.com/photo-1513519245088-0e12902e5a38?${IMG}`,
  },
];

export default function StackScrollReveal() {
  return (
    <section className="home-stack-section home-band-dark" aria-label="Discover the InteractUp experience">
      <div className="home-stack-container">
        <div className="home-stack-grid">
          {CARDS.map((card) => (
            <article className="home-stack-card" key={card.index}>
              <div className="home-stack-image">
                <img src={card.image} alt="" width="1200" height="800" loading="lazy" />
                <span>{card.index}</span>
              </div>
              <div className="home-stack-copy">
                <h2>{card.title}</h2>
                <p>{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
