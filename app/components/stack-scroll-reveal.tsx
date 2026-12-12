import { Link } from "react-router";

type Card = {
  index: string;
  title: string;
  description: string;
  image: string;
  href: string;
};

const CARDS: Card[] = [
  {
    index: "01",
    title: "Track your streak & earn badges",
    description:
      "Turn steady effort into a habit. Track your daily progress and keep your momentum going.",
    image: "https://i.pinimg.com/736x/5a/90/69/5a9069a3741e0f6b2b076b7099ddfc50.jpg",
    href: "/streak-arena",
  },
  {
    index: "02",
    title: "Find your match",
    description:
      "A studio catalog built around texture and restraint, where each frame leaves room for the object to breathe.",
    image: `https://i.pinimg.com/736x/be/5a/12/be5a12362f9ee1266fffd3ede93836be.jpg`,
    href: "/circle-match",
  },
  {
    index: "03",
    title: "Speak clearly & move confident",
    description:
      "Pieces shaped to outlast trends — matte stoneware, warm ash glaze, and forms that settle into daily use.",
    image: `https://i.pinimg.com/736x/1f/fa/0d/1ffa0d9f080bf7d90632ed30ff7b5612.jpg`,
    href: "/booth",
  },
  // {
  //   index: "04",
  //   title: "A shelf worth returning to",
  //   description:
  //     "Curated vessels and tableware arranged like a small exhibition — tactile, calm, and easy to browse.",
  //   image: "https://i.pinimg.com/736x/1c/86/1e/1c861e36eda929dd5c4af7dcf8f476f4.jpg",
  // },
];

export default function StackScrollReveal() {
  return (
    <section
      className="home-stack-section home-band-dark"
      aria-label="Discover the InteractUp experience"
    >
      <div className="home-stack-container">
        <header className="nc-wheel-heading">
          <p className="nc-wheel-eyebrow mb-2 font-geist-mono text-xs font-semibold tracking-[0.18em] text-white/60">
            INTERACTUP EXPERIENCES
          </p>
          <h2 className="text-left text-2xl md:text-5xl lg:text-7xl font-medium font-inter-tight">Find your <span className="text-orange-500">next</span> move.</h2>
          <p className="text-left text-sm font-medium font-inter-tight">
            Practise, connect, and build momentum with tools made for everyday
            growth.
          </p>
        </header>
        <div className="home-stack-grid">
          {CARDS.map((card, cardIndex) => {
            const isFeatured = cardIndex === 0;
            const cardClassName = isFeatured
              ? "home-stack-card home-stack-card--featured"
              : "home-stack-card";

            return (
              <Link
                to={card.href}
                className={cardClassName}
                key={card.index}
              >
                <div className="home-stack-image group">
                  <img src={card.image} alt="" loading="lazy" />
                  <span>{card.index}</span>
                </div>
                <div className="home-stack-copy">
                  <h2>{card.title}</h2>
                  <p>{card.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
